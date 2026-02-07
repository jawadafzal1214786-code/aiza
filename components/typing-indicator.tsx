"use client"

import { Sparkles } from "lucide-react"

export function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-accent-foreground shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse-dot" />
        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse-dot [animation-delay:0.2s]" />
        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse-dot [animation-delay:0.4s]" />
      </div>
    </div>
  )
}
