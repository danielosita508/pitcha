"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import {
  getStoredData,
  saveXrayResult,
  saveJudgeResult,
  savePanelReviewResult,
  saveDemoScriptResult,
  resetDemoUsage,
} from "@/lib/storage";

const PitchaContext = createContext(null);
const emptySubscribe = () => () => {};

export function PitchaProvider({ children }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [idea, setIdea] = useState("");
  const [market, setMarket] = useState("nigeria");
  const [xrayResult, setXrayResult] = useState(null);
  const [savedJudgeData, setSavedJudgeData] = useState(null);
  const [savedPanelReview, setSavedPanelReview] = useState(null);
  const [savedDemoScript, setSavedDemoScript] = useState(null);
  const [isLoadingXray, setIsLoadingXray] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const data = getStoredData();
      if (data.lastIdea) setIdea(data.lastIdea);
      if (data.lastXray) setXrayResult(data.lastXray);
      if (data.lastJudge) setSavedJudgeData(data.lastJudge);
      if (data.lastPanel) setSavedPanelReview(data.lastPanel);
      if (data.lastDemoScript) setSavedDemoScript(data.lastDemoScript);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((message, type = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 6000);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const runXray = useCallback(
    async (overrideIdea) => {
      const targetIdea = (overrideIdea ?? idea ?? "").trim();
      if (targetIdea.length < 10) {
        showToast("Idea must be at least 10 characters long.");
        return null;
      }

      setIsLoadingXray(true);
      try {
        const response = await fetch("/api/xray", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idea: targetIdea, market }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to analyze idea.");
        }

        setIdea(targetIdea);
        setXrayResult(data);
        saveXrayResult(targetIdea, data);
        showToast("Business breakdown is ready!", "success");
        return data;
      } catch (err) {
        showToast(err.message || "Something went wrong reviewing your idea.");
        return null;
      } finally {
        setIsLoadingXray(false);
      }
    },
    [idea, market, showToast]
  );

  const handleSaveJudgeData = useCallback((judgeData) => {
    setSavedJudgeData(judgeData);
    saveJudgeResult(judgeData);
  }, []);

  const handleSavePanelReview = useCallback((panelData) => {
    setSavedPanelReview(panelData);
    savePanelReviewResult(panelData);
  }, []);

  const handleSaveDemoScript = useCallback((demoData) => {
    setSavedDemoScript(demoData);
    saveDemoScriptResult(demoData);
  }, []);

  const resetWorkspace = useCallback(() => {
    resetDemoUsage();
    setIdea("");
    setXrayResult(null);
    setSavedJudgeData(null);
    setSavedPanelReview(null);
    setSavedDemoScript(null);
    showToast("Started a fresh business workspace.", "info");
  }, [showToast]);

  const currencySymbol =
    market === "nigeria"
      ? "₦"
      : market === "kenya"
        ? "KSh "
        : market === "india"
          ? "₹"
          : "$";

  return (
    <PitchaContext.Provider
      value={{
        mounted,
        idea,
        setIdea,
        market,
        setMarket,
        currencySymbol,
        xrayResult,
        savedJudgeData,
        savedPanelReview,
        savedDemoScript,
        isLoadingXray,
        toast,
        showToast,
        dismissToast,
        runXray,
        saveJudgeData: handleSaveJudgeData,
        savePanelReview: handleSavePanelReview,
        saveDemoScript: handleSaveDemoScript,
        resetWorkspace,
      }}
    >
      {children}
    </PitchaContext.Provider>
  );
}

export function usePitcha() {
  const ctx = useContext(PitchaContext);
  if (!ctx) {
    throw new Error("usePitcha must be used within a PitchaProvider");
  }
  return ctx;
}
