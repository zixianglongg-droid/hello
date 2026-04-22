"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Sparkles, Clock, ListChecks } from "lucide-react"

type StartScreenProps = {
  onStart: () => void
}

export function StartScreen({ onStart }: StartScreenProps) {
  const { t } = useLanguage()
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <Card className="w-full max-w-lg text-center border-0 shadow-xl bg-card/90 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="space-y-4 pb-4">
          <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center animate-in zoom-in duration-500 delay-100">
            <Brain className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground">
            {t.title}
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            {t.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pb-8">
          <p className="text-muted-foreground leading-relaxed text-sm">
            {t.description}
          </p>
          
          <div className="grid grid-cols-2 gap-3 py-2">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 text-left">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <ListChecks className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-sm font-semibold text-foreground block">{t.testInfo}</span>
                <span className="text-xs text-muted-foreground">
                  {t.questionPrefix}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 text-left">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <span className="text-sm font-semibold text-foreground block">{t.timeInfo}</span>
                <span className="text-xs text-muted-foreground">MBTI</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 py-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs text-muted-foreground">16 MBTI Types</span>
          </div>
          
          <Button 
            onClick={onStart}
            size="lg"
            className="w-full text-base font-medium h-12 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            {t.startButton}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
