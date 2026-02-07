"use client"

import type { UIMessage } from "ai"
import { User, Sparkles } from "lucide-react"

interface MessageBubbleProps {
  message: UIMessage
}

function getMessageText(message: UIMessage): string {
  if (!message.parts || !Array.isArray(message.parts)) return ""
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user"
  const text = getMessageText(message)

  return (
    <div
      className={`flex gap-3 animate-fade-in ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 mt-1 ${
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-accent text-accent-foreground"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
      </div>

      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 leading-relaxed ${
          isUser
            ? "bg-primary text-primary-foreground rounded-tr-sm"
            : "bg-card text-card-foreground border border-border rounded-tl-sm"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm">{text}</p>
      </div>
    </div>
  )
}
