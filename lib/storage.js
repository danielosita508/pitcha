// LocalStorage helper for Pitcha cached analysis results.

const STORAGE_KEYS = {
  LAST_IDEA: "pitcha_last_idea",
  LAST_XRAY: "pitcha_last_xray_result",
  LAST_JUDGE: "pitcha_last_judge_result",
  LAST_PANEL: "pitcha_last_panel_review",
  LAST_DEMO_SCRIPT: "pitcha_last_demo_script",
};

// Safe wrapper for reading localStorage on the client
export function getStoredData() {
  if (typeof window === "undefined") {
    return {
      lastIdea: "",
      lastXray: null,
      lastJudge: null,
      lastPanel: null,
      lastDemoScript: null,
    };
  }

  try {
    return {
      lastIdea: localStorage.getItem(STORAGE_KEYS.LAST_IDEA) || "",
      lastXray: JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_XRAY) || "null"),
      lastJudge: JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_JUDGE) || "null"),
      lastPanel: JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_PANEL) || "null"),
      lastDemoScript: JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_DEMO_SCRIPT) || "null"),
    };
  } catch (e) {
    console.error("Failed to read from localStorage:", e);
    return {
      lastIdea: "",
      lastXray: null,
      lastJudge: null,
      lastPanel: null,
      lastDemoScript: null,
    };
  }
}

// Save last X-Ray result
export function saveXrayResult(idea, result) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_IDEA, idea);
    localStorage.setItem(STORAGE_KEYS.LAST_XRAY, JSON.stringify(result));
  } catch (e) {
    console.error("Failed to save X-Ray to localStorage:", e);
  }
}

// Save last judge evaluation
export function saveJudgeResult(judgeData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_JUDGE, JSON.stringify(judgeData));
  } catch (e) {
    console.error("Failed to save judge result:", e);
  }
}

// Save last 3-advisor panel review & discussion
export function savePanelReviewResult(panelData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_PANEL, JSON.stringify(panelData));
  } catch (e) {
    console.error("Failed to save panel review:", e);
  }
}

// Save last demo script result
export function saveDemoScriptResult(demoData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_DEMO_SCRIPT, JSON.stringify(demoData));
  } catch (e) {
    console.error("Failed to save demo script result:", e);
  }
}

// Reset cached Pitcha results
export function resetDemoUsage() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.LAST_XRAY);
    localStorage.removeItem(STORAGE_KEYS.LAST_JUDGE);
    localStorage.removeItem(STORAGE_KEYS.LAST_PANEL);
    localStorage.removeItem(STORAGE_KEYS.LAST_IDEA);
    localStorage.removeItem(STORAGE_KEYS.LAST_DEMO_SCRIPT);
  } catch (e) {
    console.error("Failed to reset usage:", e);
  }
}
