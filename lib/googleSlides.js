import crypto from "node:crypto";
import https from "node:https";

const SCOPES = [
  "https://www.googleapis.com/auth/presentations",
  "https://www.googleapis.com/auth/drive.file",
].join(" ");

export function isGoogleSlidesConfigured() {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
}

function httpsJson({ hostname, path, method = "POST", headers = {}, body = null }) {
  return new Promise((resolve, reject) => {
    const payload =
      body === null
        ? null
        : typeof body === "string"
          ? body
          : JSON.stringify(body);

    const reqHeaders = { ...headers };
    if (payload !== null && !reqHeaders["Content-Length"]) {
      reqHeaders["Content-Length"] = Buffer.byteLength(payload);
    }

    const req = https.request(
      {
        hostname,
        port: 443,
        path,
        method,
        family: 4,
        timeout: 30000,
        headers: reqHeaders,
      },
      (res) => {
        let raw = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => {
          raw += chunk;
        });
        res.on("end", () => {
          try {
            const parsed = raw ? JSON.parse(raw) : {};
            if (res.statusCode < 200 || res.statusCode >= 300) {
              const msg =
                parsed?.error?.message ||
                parsed?.error_description ||
                `Google API HTTP ${res.statusCode}`;
              const err = new Error(msg);
              err.status = res.statusCode;
              reject(err);
              return;
            }
            resolve(parsed);
          } catch (err) {
            reject(err);
          }
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("Google Slides API request timed out."));
    });
    req.on("error", reject);

    if (payload !== null) {
      req.write(payload);
    }
    req.end();
  });
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getServiceAccountAccessToken() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const rawKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();

  if (!clientEmail || !rawKey) {
    throw new Error(
      "Google Slides Service Account is not configured. Add GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY in .env.local or Vercel."
    );
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: SCOPES,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );

  const signingInput = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(signingInput);
  const signature = signer
    .sign(rawKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const assertion = `${signingInput}.${signature}`;
  const formBody = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  }).toString();

  const tokenRes = await httpsJson({
    hostname: "oauth2.googleapis.com",
    path: "/token",
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody,
  });

  if (!tokenRes.access_token) {
    throw new Error("Failed to obtain Google OAuth access token.");
  }

  return tokenRes.access_token;
}

// Helper for EMU (English Metric Units): 1 pt = 12700 EMU; 16:9 presentation = 9144000 x 5143500 EMU (720pt x 405pt)
const pt = (v) => Math.round(v * 12700);

const C_BG = { red: 0.973, green: 0.98, blue: 0.988 }; // #F8FAFC
const C_WHITE = { red: 1, green: 1, blue: 1 };
const C_INK = { red: 0.059, green: 0.09, blue: 0.165 }; // #0F172A
const C_BODY = { red: 0.2, green: 0.255, blue: 0.333 }; // #334155
const C_MUTED = { red: 0.392, green: 0.455, blue: 0.545 }; // #64748B
const C_BORDER = { red: 0.886, green: 0.91, blue: 0.941 }; // #E2E8F0
const C_EMERALD = { red: 0.02, green: 0.588, blue: 0.412 }; // #059669
const C_SOFT_EMERALD = { red: 0.925, green: 0.992, blue: 0.961 }; // #ECFDF5

function addRect({ objectId, pageId, x, y, w, h, fill, borderColor = null, borderWeight = 1 }) {
  const reqs = [
    {
      createShape: {
        objectId,
        shapeType: "ROUND_RECTANGLE",
        elementProperties: {
          pageObjectId: pageId,
          size: { width: { magnitude: pt(w), unit: "EMU" }, height: { magnitude: pt(h), unit: "EMU" } },
          transform: { scaleX: 1, scaleY: 1, translateX: pt(x), translateY: pt(y), unit: "EMU" },
        },
      },
    },
    {
      updateShapeProperties: {
        objectId,
        shapeProperties: {
          shapeBackgroundFill: { solidFill: { color: { rgbColor: fill } } },
          outline: borderColor
            ? {
                outlineFill: { solidFill: { color: { rgbColor: borderColor } } },
                weight: { magnitude: borderWeight, unit: "PT" },
              }
            : { propertyState: "NOT_RENDERED" },
        },
        fields: "shapeBackgroundFill,outline",
      },
    },
  ];
  return reqs;
}

function addTextBox({
  objectId,
  pageId,
  x,
  y,
  w,
  h,
  text,
  fontSize = 12,
  bold = false,
  color = C_INK,
  align = "START",
}) {
  return [
    {
      createShape: {
        objectId,
        shapeType: "TEXT_BOX",
        elementProperties: {
          pageObjectId: pageId,
          size: { width: { magnitude: pt(w), unit: "EMU" }, height: { magnitude: pt(h), unit: "EMU" } },
          transform: { scaleX: 1, scaleY: 1, translateX: pt(x), translateY: pt(y), unit: "EMU" },
        },
      },
    },
    {
      insertText: {
        objectId,
        insertionIndex: 0,
        text: text || " ",
      },
    },
    {
      updateTextStyle: {
        objectId,
        textRange: { type: "ALL" },
        style: {
          fontFamily: "Plus Jakarta Sans",
          fontSize: { magnitude: fontSize, unit: "PT" },
          bold,
          foregroundColor: { opaqueColor: { rgbColor: color } },
        },
        fields: "fontFamily,fontSize,bold,foregroundColor",
      },
    },
    {
      updateParagraphStyle: {
        objectId,
        textRange: { type: "ALL" },
        style: { alignment: align },
        fields: "alignment",
      },
    },
  ];
}

/**
 * Create a styled 12-slide presentation directly in Google Slides via the Google Slides REST API.
 */
export async function createGoogleSlidesDeck({ idea, xrayData }) {
  if (!xrayData) {
    throw new Error("No business breakdown data provided.");
  }

  const token = await getServiceAccountAccessToken();
  const titleText = `Pitcha — ${(idea || "Business Growth Plan").slice(0, 50)}`;

  // 1. Create empty presentation
  const presentation = await httpsJson({
    hostname: "slides.googleapis.com",
    path: "/v1/presentations",
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: { title: titleText },
  });

  const presentationId = presentation.presentationId;
  const defaultSlideId = presentation.slides?.[0]?.objectId;

  const slides = xrayData.slideOutline || [];
  const totalSlides = 1 + slides.length + 1;
  const requests = [];

  // Create blank slides for cover, each outline slide, and closing summary
  const slideIds = [];
  for (let i = 0; i < totalSlides; i++) {
    const sid = `pitcha_slide_${i}`;
    slideIds.push(sid);
    requests.push({
      createSlide: {
        objectId: sid,
        insertionIndex: i,
        slideLayoutReference: { predefinedLayout: "BLANK" },
      },
    });
    requests.push({
      updatePageProperties: {
        objectId: sid,
        pageProperties: {
          pageBackgroundFill: { solidFill: { color: { rgbColor: C_BG } } },
        },
        fields: "pageBackgroundFill",
      },
    });
  }

  if (defaultSlideId) {
    requests.push({ deleteObject: { objectId: defaultSlideId } });
  }

  // ---- SLIDE 0: COVER HERO ----
  const coverId = slideIds[0];
  requests.push(...addRect({ objectId: "cover_top_bar", pageId: coverId, x: 0, y: 0, w: 720, h: 6, fill: C_EMERALD }));
  requests.push(...addRect({ objectId: "cover_badge", pageId: coverId, x: 48, y: 36, w: 175, h: 24, fill: C_INK }));
  requests.push(
    ...addTextBox({
      objectId: "cover_badge_txt",
      pageId: coverId,
      x: 54,
      y: 39,
      w: 163,
      h: 18,
      text: "BUSINESS GROWTH PLAN",
      fontSize: 9,
      bold: true,
      color: C_WHITE,
      align: "CENTER",
    })
  );
  requests.push(
    ...addTextBox({
      objectId: "cover_title",
      pageId: coverId,
      x: 48,
      y: 78,
      w: 624,
      h: 90,
      text: (idea || "Business Growth Plan").trim().slice(0, 160),
      fontSize: 24,
      bold: true,
      color: C_INK,
    })
  );
  requests.push(
    ...addTextBox({
      objectId: "cover_def",
      pageId: coverId,
      x: 48,
      y: 175,
      w: 624,
      h: 65,
      text: (xrayData.businessDefinition || "Clear market analysis, pricing, and growth roadmap.").slice(0, 260),
      fontSize: 12,
      color: C_BODY,
    })
  );
  // KPI cards on cover
  requests.push(...addRect({ objectId: "cover_kpi_1", pageId: coverId, x: 48, y: 260, w: 190, h: 95, fill: C_WHITE, borderColor: C_BORDER }));
  requests.push(...addTextBox({ objectId: "cover_kpi_1_lbl", pageId: coverId, x: 62, y: 274, w: 160, h: 18, text: "STRENGTH SCORE", fontSize: 9, bold: true, color: C_MUTED }));
  requests.push(...addTextBox({ objectId: "cover_kpi_1_val", pageId: coverId, x: 62, y: 300, w: 160, h: 42, text: `${xrayData.problemScore || 8} / 10`, fontSize: 26, bold: true, color: C_EMERALD }));

  requests.push(...addRect({ objectId: "cover_kpi_2", pageId: coverId, x: 254, y: 260, w: 418, h: 95, fill: C_WHITE, borderColor: C_BORDER }));
  requests.push(...addTextBox({ objectId: "cover_kpi_2_lbl", pageId: coverId, x: 270, y: 274, w: 380, h: 18, text: "MARKET OPPORTUNITY", fontSize: 9, bold: true, color: C_MUTED }));
  requests.push(...addTextBox({ objectId: "cover_kpi_2_val", pageId: coverId, x: 270, y: 298, w: 385, h: 48, text: (xrayData.marketSize || "Regional growth opportunity").slice(0, 175), fontSize: 11, color: C_INK }));

  // ---- SLIDES 1..N: CONTENT SLIDES ----
  slides.forEach((slide, idx) => {
    const sid = slideIds[idx + 1];
    const p = `s${idx}_`;

    requests.push(...addRect({ objectId: `${p}bar`, pageId: sid, x: 0, y: 0, w: 720, h: 5, fill: C_INK }));
    requests.push(...addRect({ objectId: `${p}pill`, pageId: sid, x: 48, y: 30, w: 72, h: 22, fill: C_SOFT_EMERALD, borderColor: C_EMERALD }));
    requests.push(...addTextBox({ objectId: `${p}pill_t`, pageId: sid, x: 48, y: 33, w: 72, h: 16, text: `SLIDE ${String(idx + 1).padStart(2, "0")}`, fontSize: 9, bold: true, color: C_EMERALD, align: "CENTER" }));
    requests.push(...addTextBox({ objectId: `${p}title`, pageId: sid, x: 132, y: 24, w: 540, h: 34, text: slide.title || `Section ${idx + 1}`, fontSize: 20, bold: true, color: C_INK }));

    // Structured multi-card grid for bullets (1 card per bullet)
    const bullets = Array.isArray(slide.bullets) ? slide.bullets.slice(0, 3) : [];
    const cardCount = Math.max(1, bullets.length);
    const gap = 14;
    const totalW = 624;
    const cardW = (totalW - gap * (cardCount - 1)) / cardCount;

    bullets.forEach((b, bIdx) => {
      const cx = 48 + bIdx * (cardW + gap);
      requests.push(...addRect({ objectId: `${p}c_${bIdx}`, pageId: sid, x: cx, y: 78, w: cardW, h: 255, fill: C_WHITE, borderColor: C_BORDER }));
      requests.push(...addRect({ objectId: `${p}ca_${bIdx}`, pageId: sid, x: cx, y: 78, w: cardW, h: 4, fill: bIdx === 0 ? C_INK : C_EMERALD }));
      requests.push(...addTextBox({ objectId: `${p}cn_${bIdx}`, pageId: sid, x: cx + 14, y: 94, w: cardW - 28, h: 18, text: `KEY POINT 0${bIdx + 1}`, fontSize: 9, bold: true, color: C_MUTED }));
      requests.push(...addTextBox({ objectId: `${p}cb_${bIdx}`, pageId: sid, x: cx + 14, y: 120, w: cardW - 28, h: 196, text: b, fontSize: 12, color: C_INK }));
    });

    requests.push(...addTextBox({ objectId: `${p}ftr`, pageId: sid, x: 48, y: 368, w: 624, h: 18, text: `Pitcha · Business Growth Plan   |   Slide ${idx + 2} of ${totalSlides}`, fontSize: 9, color: C_MUTED }));
  });

  // ---- FINAL SLIDE: 60s SUMMARY ----
  const endId = slideIds[slideIds.length - 1];
  requests.push(...addRect({ objectId: "end_bar", pageId: endId, x: 0, y: 0, w: 720, h: 5, fill: C_EMERALD }));
  requests.push(...addTextBox({ objectId: "end_lbl", pageId: endId, x: 48, y: 28, w: 220, h: 18, text: "60-SECOND BUSINESS SUMMARY", fontSize: 9, bold: true, color: C_EMERALD }));
  requests.push(...addTextBox({ objectId: "end_title", pageId: endId, x: 48, y: 48, w: 624, h: 34, text: "Spoken Summary & Next Steps", fontSize: 20, bold: true, color: C_INK }));
  requests.push(...addRect({ objectId: "end_card", pageId: endId, x: 48, y: 95, w: 624, h: 245, fill: C_WHITE, borderColor: C_BORDER }));
  requests.push(...addTextBox({ objectId: "end_body", pageId: endId, x: 70, y: 118, w: 580, h: 205, text: `"${xrayData.pitchScript || "Clear summary of your business value and growth plan."}"`, fontSize: 14, color: C_INK }));

  await httpsJson({
    hostname: "slides.googleapis.com",
    path: `/v1/presentations/${encodeURIComponent(presentationId)}:batchUpdate`,
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: { requests },
  });

  // Make viewable/copyable via link so end-users don't need any Google Cloud sign-in
  await httpsJson({
    hostname: "www.googleapis.com",
    path: `/drive/v3/files/${encodeURIComponent(presentationId)}/permissions`,
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: {
      role: "reader",
      type: "anyone",
    },
  });

  return {
    presentationId,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    exportPdfUrl: `https://docs.google.com/presentation/d/${presentationId}/export/pdf`,
    exportPptxUrl: `https://docs.google.com/presentation/d/${presentationId}/export/pptx`,
  };
}
