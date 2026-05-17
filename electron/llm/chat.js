import ollama from "ollama";

export async function chat(message) {
  const response = await ollama.chat({
    model: "qwen2.5:7b",
    messages: [
      {
        role: "system",
        content: `
You are an anime AI assistant.
Cute, intelligent, helpful.
`
      },
      {
        role: "user",
        content: message
      }
    ]
  });

  return response.message.content;
}