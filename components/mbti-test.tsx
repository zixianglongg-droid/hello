"use client"

import { useState } from "react"
import { LanguageProvider } from "@/lib/language-context"
import { LanguageToggle } from "@/components/language-toggle"
import { StartScreen } from "@/components/start-screen"
import { TestScreen } from "@/components/test-screen"
import { ResultScreen } from "@/components/result-screen"
import { calculateMBTI, type CalculationResult } from "@/lib/mbti-calculator"

type Screen = "start" | "test" | "result"

function MBTITestContent() {
  const [screen, setScreen] = useState<Screen>("start")
  const [result, setResult] = useState<CalculationResult | null>(null)
  
  const handleStart = () => {
    setScreen("test")
  }
  
  const handleComplete = (answers: number[], hesitationData: number[]) => {
    const calculatedResult = calculateMBTI(answers, hesitationData)
    setResult(calculatedResult)
    setScreen("result")
  }
  
  const handleRestart = () => {
    setResult(null)
    setScreen("start")
  }
  
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      
      {/* Language toggle */}
      <div className="absolute top-4 right-4 z-50">
        <LanguageToggle />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {screen === "start" && <StartScreen onStart={handleStart} />}
        {screen === "test" && <TestScreen onComplete={handleComplete} />}
        {screen === "result" && result && (
          <ResultScreen result={result} onRestart={handleRestart} />
        )}
      </div>
    </main>
  )
}

export function MBTITest() {
  return (
    <LanguageProvider>
      <MBTITestContent />
    </LanguageProvider>
  )
}
