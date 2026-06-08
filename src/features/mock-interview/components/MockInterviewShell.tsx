"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Video, Settings, Play, CheckCircle, ChevronRight, Award, BrainCircuit, RefreshCw, Send, Check } from "lucide-react";
import { Button } from "@/shared/ui/button";

type Step = "setup" | "interview" | "feedback";

interface InterviewQuestion {
  question: string;
}

interface Feedback {
  score: number;
  feedback: string;
}

export function MockInterviewShell() {
  const [currentStep, setCurrentStep] = useState<Step>("setup");
  const [role, setRole] = useState("Software Engineer");
  const [industry, setIndustry] = useState("Technology");
  const [difficulty, setDifficulty] = useState("Mid-level");
  
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  
  const [feedbacks, setFeedbacks] = useState<Record<number, Feedback>>({});

  const generateQuestions = async () => {
    setIsGenerating(true);
    try {
      // MOCK API CALL
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockQuestions = [
        `Can you explain the core responsibilities of a ${difficulty} ${role} in the ${industry} industry?`,
        "Tell me about a time you faced a difficult technical challenge and how you overcame it.",
        "How do you stay updated with the latest trends and technologies in your field?"
      ];
      setQuestions(mockQuestions);
      setCurrentStep("interview");
    } catch (error) {
      console.error(error);
      alert("An error occurred while fetching questions.");
    } finally {
      setIsGenerating(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setIsEvaluating(true);
    try {
      // MOCK API CALL
      await new Promise(resolve => setTimeout(resolve, 1500));
      const wordCount = answer.trim().split(/\s+/).length;
      let score = 5;
      let feedback = "Your answer is quite brief. Try to elaborate more and use the STAR method (Situation, Task, Action, Result).";
      
      if (wordCount > 50) {
        score = 8;
        feedback = "Good detailed answer. You provided relevant context. To improve, focus on quantifying your impact.";
      } else if (wordCount > 20) {
        score = 6;
        feedback = "Decent answer, but it lacks specific details. Providing concrete examples would make it stronger.";
      }

      setFeedbacks((prev) => ({
        ...prev,
        [currentQuestionIndex]: { score, feedback }
      }));
    } catch (error) {
      console.error(error);
      alert("Failed to evaluate answer.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswer("");
    } else {
      setCurrentStep("feedback");
    }
  };

  const renderSetup = () => (
    <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-indigo-50">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-4 bg-indigo-100 rounded-2xl mb-4">
          <Settings className="w-8 h-8 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Configure Your Mock Interview</h2>
        <p className="text-slate-500 mt-2">Tailor the AI questions to your target job</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Target Role</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Frontend Developer"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Industry</label>
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="e.g. Fintech"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="Entry-level">Entry-level</option>
            <option value="Mid-level">Mid-level</option>
            <option value="Senior-level">Senior-level</option>
          </select>
        </div>

        <Button
          onClick={generateQuestions}
          disabled={isGenerating}
          className="w-full py-4 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
        >
          {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
          {isGenerating ? "Generating Questions..." : "Start Mock Interview"}
        </Button>
      </div>
    </div>
  );

  const renderInterview = () => {
    const currentQ = questions[currentQuestionIndex];
    const currentFeedback = feedbacks[currentQuestionIndex];

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Progress */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-slate-700 flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-indigo-500" />
            Question {currentQuestionIndex + 1} of {questions.length}
          </h3>
          <div className="flex gap-1">
            {questions.map((_, idx) => (
              <div key={idx} className={`w-12 h-1.5 rounded-full ${idx <= currentQuestionIndex ? 'bg-indigo-600' : 'bg-slate-200'}`} />
            ))}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-indigo-50">
          <h2 className="text-2xl font-bold text-slate-800 leading-relaxed">"{currentQ}"</h2>
        </div>

        {/* Answer Area */}
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-indigo-50">
          {!currentFeedback ? (
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 flex items-center gap-2">
                <Mic className="w-4 h-4 text-indigo-500" /> Your Answer
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                placeholder="Type your answer here... (In a real app, we could support audio recording!)"
              />
              <div className="flex justify-end">
                <Button
                  onClick={submitAnswer}
                  disabled={isEvaluating || !answer.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-2.5 font-bold flex items-center gap-2"
                >
                  {isEvaluating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  {isEvaluating ? "Evaluating..." : "Submit Answer"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <h4 className="font-bold text-emerald-800 flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5" /> AI Feedback (Score: {currentFeedback.score}/10)
                </h4>
                <p className="text-emerald-700">{currentFeedback.feedback}</p>
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={handleNextQuestion}
                  className="bg-slate-800 hover:bg-slate-900 text-white rounded-xl px-6 py-2.5 font-bold flex items-center gap-2"
                >
                  {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Interview"}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderFeedback = () => {
    const avgScore = Object.values(feedbacks).reduce((acc, curr) => acc + curr.score, 0) / (Object.keys(feedbacks).length || 1);

    return (
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm p-8 sm:p-12 rounded-3xl shadow-xl border border-indigo-50 text-center">
        <div className="inline-flex items-center justify-center p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-6 shadow-lg shadow-indigo-200">
          <Award className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Interview Complete!</h2>
        <p className="text-slate-500 mb-8">You answered {questions.length} questions. Here is your overall summary.</p>

        <div className="bg-slate-50 rounded-2xl p-8 mb-8 border border-slate-100">
          <div className="text-5xl font-black text-indigo-600 mb-2">{avgScore.toFixed(1)} <span className="text-2xl text-slate-400 font-bold">/ 10</span></div>
          <p className="font-semibold text-slate-600">Average Performance Score</p>
        </div>

        <div className="space-y-4 text-left mb-8">
          <h3 className="font-bold text-xl text-slate-800 border-b pb-2">Detailed Review</h3>
          {questions.map((q, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <p className="font-bold text-slate-700 mb-3">Q: {q}</p>
              {feedbacks[idx] && (
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600">
                    {feedbacks[idx].score}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{feedbacks[idx].feedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <Button
          onClick={() => {
            setCurrentStep("setup");
            setQuestions([]);
            setFeedbacks({});
            setCurrentQuestionIndex(0);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 py-3 font-bold text-lg"
        >
          Start Another Mock Interview
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/40 via-white to-indigo-50/40 pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="fixed top-20 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[30rem] h-[30rem] bg-indigo-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === "setup" && renderSetup()}
            {currentStep === "interview" && renderInterview()}
            {currentStep === "feedback" && renderFeedback()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
