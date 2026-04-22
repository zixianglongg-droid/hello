"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RotateCcw, Sparkles, Briefcase, BarChart3 } from "lucide-react"
import type { CalculationResult } from "@/lib/mbti-calculator"
import { cn } from "@/lib/utils"

type ResultScreenProps = {
  result: CalculationResult
  onRestart: () => void
}

// Dimension bar visualization
function DimensionBar({ 
  leftLabel, 
  rightLabel, 
  leftPercent, 
  rightPercent 
}: { 
  leftLabel: string
  rightLabel: string
  leftPercent: number
  rightPercent: number 
}) {
  const isLeftDominant = leftPercent >= rightPercent
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-medium">
        <span className={cn(
          "transition-colors",
          isLeftDominant ? "text-primary" : "text-muted-foreground"
        )}>
          {leftLabel} ({leftPercent}%)
        </span>
        <span className={cn(
          "transition-colors",
          !isLeftDominant ? "text-primary" : "text-muted-foreground"
        )}>
          {rightLabel} ({rightPercent}%)
        </span>
      </div>
      <div className="relative h-3 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn(
            "absolute h-full transition-all duration-700 ease-out rounded-full",
            isLeftDominant ? "left-0 bg-primary" : "right-0 bg-primary"
          )}
          style={{ 
            width: `${isLeftDominant ? leftPercent : rightPercent}%`,
            ...(isLeftDominant ? {} : { left: 'auto', right: 0 })
          }}
        />
        {/* Center marker */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
      </div>
    </div>
  )
}

export function ResultScreen({ result, onRestart }: ResultScreenProps) {
  const { t } = useLanguage()
  
  const mbtiResult = t.results[result.type as keyof typeof t.results]
  
  if (!mbtiResult) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8">
      <Card className="w-full max-w-lg border-0 shadow-xl bg-card/90 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="text-center space-y-4 pb-4">
          <p className="text-sm text-muted-foreground uppercase tracking-wide">
            {t.resultTitle}
          </p>
          <div className="space-y-2">
            <CardTitle className="text-5xl font-bold text-primary tracking-wider animate-in zoom-in duration-500 delay-200">
              {result.type}
            </CardTitle>
            <p className="text-xl font-medium text-foreground">
              {mbtiResult.name}
            </p>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6 pb-8">
          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-center text-sm">
            {mbtiResult.description}
          </p>
          
          {/* Dimension Analysis */}
          <div className="space-y-4 p-4 bg-secondary/30 rounded-xl">
            <div className="flex items-center gap-2 text-foreground">
              <BarChart3 className="w-5 h-5 text-primary" />
              <span className="font-medium text-sm">{t.dimensionTitle}</span>
            </div>
            <div className="space-y-4">
              <DimensionBar 
                leftLabel={t.dimensions.EI.left}
                rightLabel={t.dimensions.EI.right}
                leftPercent={result.percentages.EI.left}
                rightPercent={result.percentages.EI.right}
              />
              <DimensionBar 
                leftLabel={t.dimensions.SN.left}
                rightLabel={t.dimensions.SN.right}
                leftPercent={result.percentages.SN.left}
                rightPercent={result.percentages.SN.right}
              />
              <DimensionBar 
                leftLabel={t.dimensions.TF.left}
                rightLabel={t.dimensions.TF.right}
                leftPercent={result.percentages.TF.left}
                rightPercent={result.percentages.TF.right}
              />
              <DimensionBar 
                leftLabel={t.dimensions.JP.left}
                rightLabel={t.dimensions.JP.right}
                leftPercent={result.percentages.JP.left}
                rightPercent={result.percentages.JP.right}
              />
            </div>
          </div>
          
          {/* Strengths */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-foreground">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="font-medium text-sm">{t.strengthsTitle}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {mbtiResult.strengths.map((strength, index) => (
                <Badge 
                  key={index} 
                  variant="secondary"
                  className="px-3 py-1.5 text-xs bg-secondary text-secondary-foreground animate-in fade-in duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {strength}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Careers */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-foreground">
              <Briefcase className="w-5 h-5 text-primary" />
              <span className="font-medium text-sm">{t.careersTitle}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {mbtiResult.careers.map((career, index) => (
                <Badge 
                  key={index} 
                  variant="outline"
                  className="px-3 py-1.5 text-xs border-primary/30 text-foreground animate-in fade-in duration-300"
                  style={{ animationDelay: `${index * 100 + 300}ms` }}
                >
                  {career}
                </Badge>
              ))}
            </div>
          </div>
          
          <Button 
            onClick={onRestart}
            variant="outline"
            size="lg"
            className="w-full h-12 text-base font-medium mt-4 border-2 hover:bg-secondary transition-all duration-200"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            {t.restartButton}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
