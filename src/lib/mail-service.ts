const mailApiUrl = import.meta.env.VITE_MAIL_API_URL || "http://localhost:3000/api/send";
export async function sendContactEmail(input: { to: string; subject: string; text: string; replyTo: string; fromName: string }) {
  const form = new FormData();
  Object.entries(input).forEach(([key, value]) => form.append(key, value));
  const response = await fetch(mailApiUrl, { method: "POST", body: form });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Unable to send your message.");
  return result;
}
