"use client"

import { Sparkles, Trash2 } from "lucide-react"

interface ChatHeaderProps {
  onClear: () => void
  hasMessages: boolean
}

export function ChatHeader({ onClear, hasMessages }: ChatHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground leading-tight">عائزہ</h1>
          <p className="text-xs text-muted-foreground">اے آئی معاون</p>
        </div>
      </div>
      {hasMessages && (
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          aria-label="گفتگو صاف کریں"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">صاف کریں</span>
        </button>
      )}
    </header>
  )
}
