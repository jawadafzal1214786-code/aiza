"use client"

import { Sparkles, BookOpen, Lightbulb, PenTool, HelpCircle } from "lucide-react"

interface WelcomeScreenProps {
  onSuggestionClick: (text: string) => void
}

const suggestions = [
  {
    icon: BookOpen,
    label: "کہانی لکھیں",
    text: "مجھے ایک دلچسپ مختصر کہانی سنائیں",
  },
  {
    icon: Lightbulb,
    label: "معلومات دیں",
    text: "مصنوعی ذہانت کیا ہے؟ آسان الفاظ میں سمجھائیں",
  },
  {
    icon: PenTool,
    label: "شاعری کریں",
    text: "محبت کے موضوع پر ایک غزل لکھیں",
  },
  {
    icon: HelpCircle,
    label: "مدد کریں",
    text: "اردو زبان سیکھنے کے لیے بہترین طریقے بتائیں",
  },
]

export function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <div className="flex flex-col items-center gap-8 max-w-lg w-full">
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-foreground text-center text-balance">
            عائزہ میں خوش آمدید
          </h2>
          <p className="text-muted-foreground text-center text-pretty leading-relaxed">
            میں عائزہ ہوں، آپ کی اردو زبان میں ذہین مددگار۔ کوئی بھی سوال پوچھیں، میں آپ کی مدد کے لیے حاضر ہوں۔
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.label}
              onClick={() => onSuggestionClick(suggestion.text)}
              className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-accent hover:border-primary/30 transition-all text-right group"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                <suggestion.icon className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-sm font-semibold text-foreground">{suggestion.label}</span>
                <span className="text-xs text-muted-foreground truncate">{suggestion.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
