"use client"

import { useState, useEffect, useCallback } from "react"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

type TestScreenProps = {
  onComplete: (answers: number[], hesitationData: number[]) => void
}

const TIMER_DURATION = 20 // seconds per question

// Animated emoji component
function AnimatedEmoji({ type, show }: { type: "quick" | "thoughtful" | "selecting" | null; show: boolean }) {
  if (!show || !type) return null
  
  const emojis = {
    quick: { emoji: "⚡", text: "" },
    thoughtful: { emoji: "🤔", text: "" },
    selecting: { emoji: "✨", text: "" }
  }
  
  const current = emojis[type]
  
  return (
    <div className={cn(
      "absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-500",
      type === "quick" && "bg-accent/20 text-accent animate-bounce",
      type === "thoughtful" && "bg-primary/20 text-primary animate-pulse",
      type === "selecting" && "bg-accent/30 text-accent scale-110"
    )}>
      <span className="text-lg">{current.emoji}</span>
      <span className="hidden sm:inline">{current.text}</span>
    </div>
  )
}

export function TestScreen({ onComplete }: TestScreenProps) {
  const { t } = useLanguage()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [hesitationData, setHesitationData] = useState<number[]>([])
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION)
  const [questionStartTime, setQuestionStartTime] = useState(Date.now())
  const [emojiType, setEmojiType] = useState<"quick" | "thoughtful" | "selecting" | null>(null)
  const [showEmoji, setShowEmoji] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  
  const totalQuestions = t.questions.length
  const question = t.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / totalQuestions) * 100
  
  // Timer countdown
  useEffect(() => {
    if (selectedAnswer !== null) return
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Auto-select random answer if time runs out
          const randomAnswer = Math.floor(Math.random() * 2)
          handleSelectAnswer(randomAnswer, true)
          return TIMER_DURATION
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [selectedAnswer, currentQuestion])
  
  // Reset timer on new question
  useEffect(() => {
    setTimeLeft(TIMER_DURATION)
    setQuestionStartTime(Date.now())
  }, [currentQuestion])
  
  const handleSelectAnswer = useCallback((answerIndex: number, isTimeout = false) => {
    if (selectedAnswer !== null || isTransitioning) return
    
    const responseTime = (Date.now() - questionStartTime) / 1000
    
    // Determine emoji based on response time
    if (!isTimeout) {
      if (responseTime < 3) {
        setEmojiType("quick")
      } else if (responseTime > 8) {
        setEmojiType("thoughtful")
      } else {
        setEmojiType("selecting")
      }
      setShowEmoji(true)
    }
    
    setSelectedAnswer(answerIndex)
    
    // Auto-proceed to next question after a short delay
    setTimeout(() => {
      setShowEmoji(false)
      setIsTransitioning(true)
      
      setTimeout(() => {
        const newAnswers = [...answers, answerIndex]
        const newHesitationData = [...hesitationData, responseTime]
        
        if (currentQuestion === totalQuestions - 1) {
          onComplete(newAnswers, newHesitationData)
        } else {
          setAnswers(newAnswers)
          setHesitationData(newHesitationData)
          setCurrentQuestion(currentQuestion + 1)
          setSelectedAnswer(null)
          setEmojiType(null)
          setIsTransitioning(false)
        }
      }, 300)
    }, 600)
  }, [selectedAnswer, isTransitioning, questionStartTime, answers, hesitationData, currentQuestion, totalQuestions, onComplete])
  
  // Timer color based on remaining time
  const timerColor = timeLeft > 10 ? "text-muted-foreground" : timeLeft > 5 ? "text-amber-500" : "text-red-500"
  const timerBgColor = timeLeft > 10 ? "bg-primary" : timeLeft > 5 ? "bg-amber-500" : "bg-red-500"
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <Card className={cn(
        "w-full max-w-lg border-0 shadow-xl bg-card/90 backdrop-blur-sm relative overflow-hidden transition-all duration-300",
        isTransitioning && "opacity-0 translate-y-4"
      )}>
        <AnimatedEmoji type={emojiType} show={showEmoji} />
        
        <CardHeader className="space-y-4 pb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-medium">
              {t.questionPrefix} {currentQuestion + 1} / {totalQuestions}
            </span>
            <div className={cn("flex items-center gap-2 font-mono transition-colors", timerColor)}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>{timeLeft}s</span>
            </div>
          </div>
          
          {/* Timer progress bar */}
          <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-1000 ease-linear rounded-full", timerBgColor)}
              style={{ width: `${(timeLeft / TIMER_DURATION) * 100}%` }}
            />
          </div>
          
          {/* Question progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t.progress}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          
          <CardTitle className="text-lg font-semibold text-foreground leading-relaxed pt-2">
            {question.question}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-3 pb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelectAnswer(index)}
              disabled={selectedAnswer !== null}
              className={cn(
                "w-full p-4 text-left rounded-xl border-2 transition-all duration-300 group relative overflow-hidden",
                selectedAnswer === index
                  ? "border-primary bg-primary text-primary-foreground scale-[1.02] shadow-lg"
                  : selectedAnswer !== null
                    ? "border-border bg-muted/30 text-muted-foreground opacity-50"
                    : "border-border bg-secondary/30 text-foreground hover:border-primary/50 hover:bg-secondary/50 hover:scale-[1.01] active:scale-[0.99]"
              )}
            >
              {/* Selection ripple effect */}
              {selectedAnswer === index && (
                <div className="absolute inset-0 bg-primary-foreground/10 animate-pulse" />
              )}
              
              <span className="text-sm leading-relaxed relative z-10 block">
                {option}
              </span>
              
              {/* Hover indicator */}
              {selectedAnswer === null && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
          
          {selectedAnswer === null && (
            <p className="text-center text-sm text-muted-foreground pt-2 animate-pulse">
              {t.selectAnswer}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
