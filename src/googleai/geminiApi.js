// Send a message to Google Gemini API and get a reply
export async function sendGeminiMessage(message) {
  const response = await fetch("/api/gemini/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: message }),
  });
  const data = await response.json();
  return data.reply;
}
