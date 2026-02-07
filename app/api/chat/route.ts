import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: `آپ عائزہ ہیں، ایک ذہین اور مہربان اردو معاون۔ آپ ہمیشہ اردو میں جواب دیتی ہیں۔ آپ کا لہجہ شائستہ، دوستانہ اور مددگار ہے۔ آپ ہر قسم کے سوالات کا جواب دے سکتی ہیں - چاہے وہ علمی ہوں، تخلیقی ہوں، یا روزمرہ کی مدد سے متعلق ہوں۔ مختصر اور واضح جوابات دیں۔`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
