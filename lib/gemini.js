import https from "node:https";

// Read and validate the server-side Gemini API key
function getApiKey() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in .env.local");
  }
  return apiKey.trim();
}

// Execute a Gemini generateContent REST call over IPv4 to avoid Node undici IPv6/10s connect timeouts
function postGenerateContent({ apiKey, modelName, prompt, systemInstruction }) {
  return new Promise((resolve, reject) => {
    const payload = {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [{ text: systemInstruction }],
      };
    }

    const bodyStr = JSON.stringify(payload);

    const req = https.request(
      {
        hostname: "generativelanguage.googleapis.com",
        port: 443,
        path: `/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
        method: "POST",
        family: 4, // Force IPv4 for reliable TLS handshake
        timeout: 45000,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(bodyStr),
          "x-goog-api-key": apiKey,
        },
      },
      (res) => {
        let rawBody = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          rawBody += chunk;
        });
        res.on("end", () => {
          try {
            const parsed = JSON.parse(rawBody || "{}");
            if (res.statusCode < 200 || res.statusCode >= 300) {
              const errMsg =
                parsed?.error?.message ||
                `Gemini API returned HTTP ${res.statusCode}`;
              const err = new Error(errMsg);
              err.status = res.statusCode;
              reject(err);
              return;
            }

            const text =
              parsed?.candidates?.[0]?.content?.parts
                ?.map((p) => p.text || "")
                .join("") || "";

            if (!text) {
              reject(new Error("Gemini returned an empty response."));
              return;
            }

            resolve(text);
          } catch (parseErr) {
            reject(parseErr);
          }
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("Gemini API request timed out after 45s."));
    });

    req.on("error", (err) => {
      reject(err);
    });

    req.write(bodyStr);
    req.end();
  });
}

// Strip markdown code fences (like ```json ... ```) from Gemini text
function cleanJSONString(text) {
  if (!text) return "";
  let cleaned = text.trim();

  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "");
  }

  if (cleaned.endsWith("```")) {
    cleaned = cleaned.replace(/\s*```$/, "");
  }

  return cleaned.trim();
}

/**
 * Shared helper to call Gemini in JSON output mode.
 * Strips code fences, parses JSON, and falls back across models on transient errors.
 *
 * @param {string} prompt - The user prompt
 * @param {string} systemInstruction - Optional persona/system instructions
 * @returns {Promise<object>} Parsed JSON object
 */
export async function generateJSON(prompt, systemInstruction = "") {
  const apiKey = getApiKey();

  const candidateModels = [
    process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-flash-latest",
  ];

  let lastError = null;

  for (const modelName of candidateModels) {
    try {
      let rawText = "";
      try {
        rawText = await postGenerateContent({
          apiKey,
          modelName,
          prompt,
          systemInstruction,
        });
      } catch (genError) {
        const msg = (genError.message || "").toLowerCase();
        const status = genError.status;
        if (
          status === 503 ||
          status === 404 ||
          status === 429 ||
          msg.includes("503") ||
          msg.includes("404") ||
          msg.includes("429") ||
          msg.includes("quota") ||
          msg.includes("timed out")
        ) {
          lastError = genError;
          continue;
        }
        throw genError;
      }

      try {
        const cleaned = cleanJSONString(rawText);
        return JSON.parse(cleaned);
      } catch {
        const retryPrompt = `${prompt}\n\nCRITICAL: Return ONLY valid, RFC 8259 JSON. Do not wrap in markdown or backticks.`;
        const retryText = await postGenerateContent({
          apiKey,
          modelName,
          prompt: retryPrompt,
          systemInstruction,
        });
        const retryCleaned = cleanJSONString(retryText);
        return JSON.parse(retryCleaned);
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Failed to generate valid response from Gemini");
}
