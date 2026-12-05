"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import {
  IconCpu,
  IconBriefcase,
  IconUsers,
  IconMessageCircle,
  IconVolume,
  IconMic,
  IconSpinner,
  IconArrowRight,
  IconLightbulb,
  IconAlert,
  IconCheck,
  IconRotateCcw,
} from "./Icons";

const emptySubscribe = () => () => {};

const ADVISOR_META = {
  ada: {
    id: "ada",
    name: "Ada",
    initial: "A",
    role: "Operations & Tech Advisor",
    badge: "Tools & Operations",
    Icon: IconCpu,
    avatarBg: "bg-cyan-50 text-cyan-800 border-cyan-200",
    badgeBg: "bg-cyan-50 text-cyan-800 border-cyan-200",
    borderAccent: "border-l-cyan-600",
    description:
      "Reviews how your product works day-to-day, stays reliable, and scales smoothly.",
  },
  tunde: {
    id: "tunde",
    name: "Tunde",
    initial: "T",
    role: "Business & Money Advisor",
    badge: "Pricing & Profit",
    Icon: IconBriefcase,
    avatarBg: "bg-amber-50 text-amber-800 border-amber-200",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    borderAccent: "border-l-amber-500",
    description:
      "Focuses on clear pricing, winning paying customers, and keeping healthy cashflow.",
  },
  sarah: {
    id: "sarah",
    name: "Sarah",
    initial: "S",
    role: "Customer & Growth Advisor",
    badge: "Ease of Use & Trust",
    Icon: IconUsers,
    avatarBg: "bg-rose-50 text-rose-800 border-rose-200",
    badgeBg: "bg-rose-50 text-rose-800 border-rose-200",
    borderAccent: "border-l-rose-500",
    description:
      "Makes sure everyday customers can easily understand, trust, and use your business.",
  },
};

export default function JudgeSimulator({
  idea,
  savedJudgeData,
  onSaveJudgeData,
  savedPanelReview,
  onSavePanelReview,
  market = "nigeria",
}) {
  // Panel Review + Live Discussion Sidebar State
  const [panelReview, setPanelReview] = useState(savedPanelReview || null);
  const [loadingPanel, setLoadingPanel] = useState(false);
  const [panelError, setPanelError] = useState("");
  const [visibleMessageCount, setVisibleMessageCount] = useState(() =>
    savedPanelReview?.discussion ? savedPanelReview.discussion.length : 0
  );
  const [isStreamingDiscussion, setIsStreamingDiscussion] = useState(false);
  const discussionEndRef = useRef(null);

  // 1-on-1 Q&A Practice State
  const [selectedJudge, setSelectedJudge] = useState("ada");
  const [question, setQuestion] = useState(savedJudgeData?.question || "");
  const [answer, setAnswer] = useState(savedJudgeData?.answer || "");
  const [scoreResult, setScoreResult] = useState(savedJudgeData?.scoreResult || null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingScore, setLoadingScore] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Voice Interaction State
  const [isListening, setIsListening] = useState(false);
  const [speakingKey, setSpeakingKey] = useState(null);
  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    () => Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    () => false
  );
  const synthSupported = useSyncExternalStore(
    emptySubscribe,
    () => "speechSynthesis" in window,
    () => false
  );
  const recognitionRef = useRef(null);

  function stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
  }

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  // Sequentially reveal individual advisor discussion messages in the sidebar
  // before displaying the final conclusion
  useEffect(() => {
    if (!isStreamingDiscussion || !panelReview?.discussion) return;

    const total = panelReview.discussion.length;
    if (visibleMessageCount >= total) {
      const doneTimer = setTimeout(() => {
        setIsStreamingDiscussion(false);
      }, 400);
      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => {
      setVisibleMessageCount((prev) => prev + 1);
    }, 1100);

    return () => clearTimeout(timer);
  }, [isStreamingDiscussion, visibleMessageCount, panelReview]);

  // Keep sidebar scrolled to newest message while streaming
  useEffect(() => {
    if (isStreamingDiscussion && discussionEndRef.current) {
      discussionEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [visibleMessageCount, isStreamingDiscussion]);

  function handleSpeakText(textToSpeak, judgeId, key) {
    if (!synthSupported || !textToSpeak) return;

    if (speakingKey === key) {
      window.speechSynthesis.cancel();
      setSpeakingKey(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    if (judgeId === "ada") {
      utterance.pitch = 1.08;
      utterance.rate = 1.04;
    } else if (judgeId === "tunde") {
      utterance.pitch = 0.92;
      utterance.rate = 1.06;
    } else {
      utterance.pitch = 1.0;
      utterance.rate = 0.98;
    }

    utterance.onstart = () => setSpeakingKey(key);
    utterance.onend = () => setSpeakingKey(null);
    utterance.onerror = () => setSpeakingKey(null);

    window.speechSynthesis.speak(utterance);
  }

  function handleToggleListening() {
    if (!speechSupported) return;

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        setErrorMessage("");
      };

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (transcript) {
          setAnswer(transcript);
        }
      };

      recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
          setErrorMessage("Microphone permission denied. Please allow microphone access to speak.");
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  }

  // Run full 3-advisor board review + sidebar discussion
  async function handleRunPanelReview() {
    if (!idea || idea.trim().length < 10) {
      setPanelError("Please enter or speak a business idea with at least 10 characters above first.");
      return;
    }

    stopSpeaking();
    setLoadingPanel(true);
    setPanelError("");

    try {
      const res = await fetch("/api/judge/panel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea.trim(),
          market,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate advisor board review.");
      }

      setPanelReview(data);
      setVisibleMessageCount(data.discussion?.length ? 1 : 0);
      setIsStreamingDiscussion(Boolean(data.discussion?.length));
      if (onSavePanelReview) {
        onSavePanelReview(data);
      }
    } catch (err) {
      setPanelError(err.message || "Something went wrong generating the review.");
    } finally {
      setLoadingPanel(false);
    }
  }

  function handleReplayDiscussion() {
    if (!panelReview?.discussion?.length) return;
    setVisibleMessageCount(1);
    setIsStreamingDiscussion(true);
  }

  function handleSkipToConclusion() {
    if (!panelReview?.discussion) return;
    setVisibleMessageCount(panelReview.discussion.length);
    setIsStreamingDiscussion(false);
  }

  const judges = [ADVISOR_META.ada, ADVISOR_META.tunde, ADVISOR_META.sarah];
  const currentJudgeConfig = ADVISOR_META[selectedJudge] || ADVISOR_META.ada;
  const CurrentAdvisorIcon = currentJudgeConfig.Icon;

  async function handleGetQuestion() {
    if (!idea || idea.trim().length < 10) {
      setErrorMessage("Please enter a business idea with at least 10 characters above first.");
      return;
    }

    stopSpeaking();
    setLoadingQuestion(true);
    setErrorMessage("");
    setScoreResult(null);

    try {
      const res = await fetch("/api/judge/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea.trim(),
          judge: selectedJudge,
          market,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to get question.");
      }

      setQuestion(data.question);
      setAnswer("");

      if (onSaveJudgeData) {
        onSaveJudgeData({
          judge: selectedJudge,
          question: data.question,
          answer: "",
          scoreResult: null,
        });
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoadingQuestion(false);
    }
  }

  async function handleSubmitAnswer(e) {
    e.preventDefault();
    if (!answer.trim() || loadingScore) return;

    setLoadingScore(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/judge/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea: idea.trim(),
          judge: selectedJudge,
          question: question.trim(),
          answer: answer.trim(),
          market,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to score answer.");
      }

      setScoreResult(data);

      if (onSaveJudgeData) {
        onSaveJudgeData({
          judge: selectedJudge,
          question,
          answer,
          scoreResult: data,
        });
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoadingScore(false);
    }
  }

  const totalMessages = panelReview?.discussion?.length || 0;
  const visibleMessages = panelReview?.discussion
    ? panelReview.discussion.slice(0, visibleMessageCount)
    : [];
  const discussionFinished =
    Boolean(panelReview) && !isStreamingDiscussion && visibleMessageCount >= totalMessages;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT MAIN COLUMN: Full 3-Advisor Detailed Reviews + 1-on-1 Practice */}
      <div className="lg:col-span-8 flex flex-col gap-8">
        {/* 1. Full 3-Advisor Board Review Launcher */}
        <section className="editorial-card p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="section-eyebrow text-emerald-700 block mb-1">
                Full Advisory Board Review
              </span>
              <h2 className="font-outfit text-lg sm:text-xl font-extrabold text-slate-900">
                Detailed 3-Advisor Review &amp; Advice
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Ada, Tunde, and Sarah discuss your business individually in the sidebar before delivering their detailed reviews, practical advice, and final conclusion.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunPanelReview}
              disabled={loadingPanel}
              className="btn-primary shrink-0"
            >
              {loadingPanel ? (
                <>
                  <IconSpinner className="w-4 h-4 animate-spin" />
                  <span>Convening Advisors...</span>
                </>
              ) : (
                <>
                  <span>{panelReview ? "Re-run Board Review" : "Start 3-Advisor Review"}</span>
                  <IconArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {panelError && (
            <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-center gap-2.5">
              <IconAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{panelError}</span>
            </div>
          )}

          {/* Status Banner while advisors are actively discussing in sidebar */}
          {loadingPanel && (
            <div role="status" className="editorial-subpanel p-5 flex items-center gap-3">
              <IconSpinner className="w-5 h-5 text-slate-900 animate-spin shrink-0" />
              <div>
                <p className="text-sm font-outfit font-bold text-slate-900">
                  Ada, Tunde, and Sarah are reviewing your business...
                </p>
                <p className="text-xs text-slate-600">
                  Preparing their individual discussion, detailed written reviews, and final conclusion.
                </p>
              </div>
            </div>
          )}

          {!loadingPanel && panelReview && isStreamingDiscussion && (
            <div className="editorial-subpanel p-5 border-l-4 border-l-slate-900 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
                <div>
                  <p className="text-sm font-outfit font-bold text-slate-900">
                    Advisors are discussing your business in the sidebar ({visibleMessageCount}/{totalMessages})
                  </p>
                  <p className="text-xs text-slate-600">
                    Watch each advisor share their individual thoughts before the final conclusion appears.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSkipToConclusion}
                className="btn-secondary text-xs min-h-[34px]"
              >
                Skip to Conclusion
              </button>
            </div>
          )}

          {/* Final Conclusion + Detailed Reviews (revealed once discussion finishes) */}
          {!loadingPanel && discussionFinished && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              {/* Board Conclusion Summary */}
              {panelReview.conclusion && (
                <div className="bg-slate-900 text-white rounded-xl p-6 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                        Final Board Conclusion
                      </span>
                      <h3 className="font-outfit text-lg sm:text-xl font-extrabold text-white">
                        {panelReview.conclusion.headline}
                      </h3>
                    </div>

                    <div className="px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-right shrink-0">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">
                        Readiness Score
                      </span>
                      <span className="text-2xl font-extrabold font-mono text-emerald-400">
                        {panelReview.conclusion.overallScore}/100
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    {panelReview.conclusion.summary}
                  </p>

                  {Array.isArray(panelReview.conclusion.topPriorities) &&
                    panelReview.conclusion.topPriorities.length > 0 && (
                      <div className="pt-2 border-t border-slate-800">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                          Top 3 Priorities Next
                        </span>
                        <ul className="space-y-2">
                          {panelReview.conclusion.topPriorities.map((prio, pIdx) => (
                            <li key={pIdx} className="text-xs sm:text-sm text-slate-100 flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {pIdx + 1}
                              </span>
                              <span>{prio}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}

              {/* 3 Detailed Individual Advisor Reviews & Advice */}
              <div className="flex flex-col gap-4">
                <h3 className="font-outfit text-base font-bold text-slate-900">
                  Individual Advisor Reviews &amp; Advice
                </h3>

                {Array.isArray(panelReview.individualReviews) &&
                  panelReview.individualReviews.map((rev) => {
                    const meta = ADVISOR_META[rev.id] || ADVISOR_META.ada;
                    const RevIcon = meta.Icon;
                    const speakId = `panel-${rev.id}`;
                    const fullSpeech = `${rev.name}, ${rev.role}. ${rev.detailedReview} Advice: ${(rev.keyAdvice || []).join(". ")}`;

                    return (
                      <article
                        key={rev.id}
                        className={`editorial-card p-5 sm:p-6 border-l-4 ${meta.borderAccent} flex flex-col gap-4`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                          <div className="flex items-center gap-3">
                            <span className={`w-9 h-9 rounded-lg border flex items-center justify-center ${meta.avatarBg}`}>
                              <RevIcon className="w-4 h-4" />
                            </span>
                            <div>
                              <h4 className="font-outfit text-base font-bold text-slate-900">
                                {rev.name}
                              </h4>
                              <p className="text-xs text-slate-500">{rev.role}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {synthSupported && (
                              <button
                                type="button"
                                onClick={() => handleSpeakText(fullSpeech, rev.id, speakId)}
                                className="btn-secondary text-xs min-h-[32px] px-2.5 py-1"
                              >
                                <IconVolume className="w-3.5 h-3.5" />
                                <span>{speakingKey === speakId ? "Stop" : "Listen"}</span>
                              </button>
                            )}
                            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-900 border border-slate-200">
                              {rev.score}/100 · {rev.verdict}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-slate-700 leading-relaxed">
                          {rev.detailedReview}
                        </p>

                        {Array.isArray(rev.keyAdvice) && rev.keyAdvice.length > 0 && (
                          <div className="editorial-subpanel p-4">
                            <span className="section-eyebrow text-emerald-800 block mb-2">
                              {rev.name}&apos;s Advice for Your Business
                            </span>
                            <ul className="space-y-2">
                              {rev.keyAdvice.map((step, sIdx) => (
                                <li key={sIdx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </article>
                    );
                  })}
              </div>
            </div>
          )}

          {!loadingPanel && !panelReview && (
            <div className="editorial-subpanel p-6 text-center text-xs sm:text-sm text-slate-600">
              Click <strong className="text-slate-900">&ldquo;Start 3-Advisor Review&rdquo;</strong> above to watch Ada, Tunde, and Sarah discuss your business individually in the sidebar and give you their detailed written reviews.
            </div>
          )}
        </section>

        {/* 2. Interactive 1-on-1 Q&A Practice */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2.5">
              <IconMessageCircle className="w-4.5 h-4.5 text-slate-600" />
              <div>
                <h2 className="font-outfit text-lg font-bold text-slate-900">
                  1-on-1 Advisor Q&amp;A Practice
                </h2>
                <p className="text-xs text-slate-500">
                  Ask an individual advisor to question you and review your spoken or written response.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Advisor Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {judges.map((j) => {
              const isSelected = selectedJudge === j.id;
              const AdvisorIcon = j.Icon;

              return (
                <button
                  type="button"
                  key={j.id}
                  onClick={() => {
                    stopSpeaking();
                    setSelectedJudge(j.id);
                    setQuestion("");
                    setAnswer("");
                    setScoreResult(null);
                  }}
                  aria-pressed={isSelected}
                  className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white border-slate-900 ring-1 ring-slate-900 shadow-xs"
                      : "bg-white hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                        isSelected
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      <AdvisorIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-outfit font-bold text-slate-900 text-sm leading-tight">
                        {j.name}
                      </h3>
                      <p className="text-[11px] text-slate-500">{j.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {j.description}
                  </p>
                </button>
              );
            })}
          </div>

          {errorMessage && (
            <div role="alert" className="editorial-card border-l-4 border-l-rose-600 p-4 text-xs sm:text-sm text-rose-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <IconAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setErrorMessage("")}
                className="text-xs font-semibold underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Active Advisor Practice Card */}
          <div className="editorial-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <CurrentAdvisorIcon className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-outfit text-base font-bold text-slate-900">
                    Practice with {currentJudgeConfig.name}
                  </h3>
                  <p className="text-xs text-slate-500">{currentJudgeConfig.role}</p>
                </div>
              </div>

              {!question && (
                <button
                  type="button"
                  onClick={handleGetQuestion}
                  disabled={loadingQuestion}
                  className="btn-primary text-xs"
                >
                  {loadingQuestion ? (
                    <>
                      <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                      <span>{currentJudgeConfig.name} is thinking...</span>
                    </>
                  ) : (
                    <>
                      <span>Ask {currentJudgeConfig.name} a Question</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              )}
            </div>

            {question ? (
              <div className="flex flex-col gap-5">
                <div className="editorial-subpanel p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="section-eyebrow">Question from {currentJudgeConfig.name}</span>
                    {synthSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeakText(question, currentJudgeConfig.id, "qa-question")
                        }
                        className="btn-secondary text-xs min-h-[32px] px-2.5 py-1"
                      >
                        <IconVolume className="w-3.5 h-3.5" />
                        <span>{speakingKey === "qa-question" ? "Stop" : "Listen"}</span>
                      </button>
                    )}
                  </div>
                  <p className="text-sm sm:text-base text-slate-900 font-semibold leading-relaxed">
                    &ldquo;{question}&rdquo;
                  </p>
                </div>

                <form onSubmit={handleSubmitAnswer} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="founder-answer" className="section-eyebrow text-slate-700">
                      Your Answer
                    </label>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={handleToggleListening}
                        className={`btn-secondary text-xs min-h-[32px] px-2.5 py-1 ${
                          isListening ? "bg-rose-50 text-rose-700 border-rose-300" : ""
                        }`}
                      >
                        <IconMic className="w-3.5 h-3.5" />
                        <span>{isListening ? "Stop Recording" : "Speak Answer"}</span>
                      </button>
                    )}
                  </div>

                  <textarea
                    id="founder-answer"
                    rows={3}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder={
                      isListening
                        ? "Listening to your voice... speak your answer now!"
                        : "Give a clear, practical answer in plain words..."
                    }
                    className={`w-full bg-slate-50 focus:bg-white border rounded-xl p-3.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none resize-none leading-relaxed transition ${
                      isListening
                        ? "border-rose-400 ring-2 ring-rose-100"
                        : "border-slate-200 focus:border-slate-500"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleGetQuestion}
                      disabled={loadingQuestion || loadingScore}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer"
                    >
                      Ask a different question
                    </button>
                    <button
                      type="submit"
                      disabled={!answer.trim() || loadingScore}
                      className="btn-accent text-xs"
                    >
                      {loadingScore ? (
                        <>
                          <IconSpinner className="w-3.5 h-3.5 animate-spin" />
                          <span>Reviewing Answer...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Answer</span>
                          <IconArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {scoreResult && (
                  <div className="pt-4 border-t border-slate-200 flex flex-col gap-3 animate-fadeIn">
                    <div className="editorial-subpanel p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-extrabold font-mono text-slate-900">
                          {scoreResult.score}/100
                        </span>
                        <span
                          className={`text-xs font-mono font-bold uppercase px-2.5 py-1 rounded border ${
                            scoreResult.score >= 80
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : scoreResult.score >= 50
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : "bg-rose-50 text-rose-800 border-rose-200"
                          }`}
                        >
                          {scoreResult.score >= 80
                            ? "Strong Answer"
                            : scoreResult.score >= 50
                              ? "Good Start · Add Detail"
                              : "Needs More Clarity"}
                        </span>
                      </div>

                      {synthSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeakText(
                              scoreResult.feedback,
                              currentJudgeConfig.id,
                              "qa-feedback"
                            )
                          }
                          className="btn-secondary text-xs min-h-[32px] px-2.5 py-1"
                        >
                          <IconVolume className="w-3.5 h-3.5" />
                          <span>{speakingKey === "qa-feedback" ? "Stop" : "Read Aloud"}</span>
                        </button>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed editorial-subpanel p-4">
                      {scoreResult.feedback}
                    </p>

                    {scoreResult.betterAnswer && (
                      <div className="bg-white border border-slate-200 border-l-4 border-l-emerald-600 rounded-xl p-4">
                        <span className="section-eyebrow text-emerald-800 flex items-center gap-1.5 mb-1">
                          <IconLightbulb className="w-3.5 h-3.5" />
                          <span>Example Strong Answer</span>
                        </span>
                        <p className="text-sm text-slate-800 leading-relaxed italic">
                          &ldquo;{scoreResult.betterAnswer}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-6 text-center text-slate-500 text-xs sm:text-sm">
                Click <strong className="text-slate-800">&ldquo;Ask {currentJudgeConfig.name} a Question&rdquo;</strong> for 1-on-1 practice.
              </div>
            )}
          </div>
        </section>
      </div>

      {/* RIGHT SIDEBAR: Individual Advisor Discussion Thread */}
      <aside
        aria-label="Advisor discussion sidebar"
        className="lg:col-span-4 lg:sticky lg:top-24 editorial-card flex flex-col overflow-hidden"
      >
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-white flex items-center justify-between gap-2">
          <div>
            <span className="section-eyebrow block">Boardroom Thread</span>
            <h2 className="font-outfit text-base font-bold text-slate-900">
              Advisor Discussion
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {isStreamingDiscussion ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>Live</span>
              </span>
            ) : discussionFinished ? (
              <button
                type="button"
                onClick={handleReplayDiscussion}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition cursor-pointer"
                title="Replay advisor discussion"
              >
                <IconRotateCcw className="w-3 h-3" />
                <span>Replay</span>
              </button>
            ) : (
              <span className="text-[11px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                Standby
              </span>
            )}
          </div>
        </div>

        {/* Discussion Messages Feed */}
        <div className="p-4 sm:p-5 bg-slate-50/70 max-h-[540px] overflow-y-auto flex flex-col gap-3.5">
          {loadingPanel && (
            <div className="py-10 flex flex-col items-center justify-center text-center gap-2.5 text-slate-500">
              <IconSpinner className="w-5 h-5 animate-spin text-slate-700" />
              <p className="text-xs font-medium">
                Ada, Tunde, and Sarah are starting their discussion...
              </p>
            </div>
          )}

          {!loadingPanel && visibleMessages.length === 0 && (
            <div className="py-8 text-center flex flex-col items-center gap-3">
              <div className="flex items-center -space-x-2">
                {judges.map((j) => (
                  <span
                    key={j.id}
                    className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-mono font-bold ${j.avatarBg}`}
                  >
                    {j.initial}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
                When you start the 3-Advisor Review, you will see Ada, Tunde, and Sarah talk through your business here message by message before reaching a conclusion.
              </p>
            </div>
          )}

          {!loadingPanel &&
            visibleMessages.map((msg, idx) => {
              const speakerKey = (msg.speakerId || "").toLowerCase();
              const meta = ADVISOR_META[speakerKey] || ADVISOR_META.ada;

              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col gap-2 shadow-2xs animate-fadeIn"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-md border flex items-center justify-center text-[11px] font-mono font-bold ${meta.avatarBg}`}
                      >
                        {meta.initial}
                      </span>
                      <span className="font-outfit text-xs font-bold text-slate-900">
                        {msg.speakerName || meta.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {msg.speakerRole || meta.role}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              );
            })}

          {!loadingPanel && isStreamingDiscussion && visibleMessageCount < totalMessages && (
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 px-1 py-1">
              <IconSpinner className="w-3.5 h-3.5 animate-spin text-slate-500" />
              <span>Next advisor is replying...</span>
            </div>
          )}

          {!loadingPanel && discussionFinished && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-medium text-emerald-900 flex items-center gap-2">
              <IconCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>Discussion finished. Final conclusion &amp; reviews are ready.</span>
            </div>
          )}

          <div ref={discussionEndRef} />
        </div>
      </aside>
    </div>
  );
}
