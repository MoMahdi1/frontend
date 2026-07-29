const API_URL = "https://web-production-9daff.up.railway.app";

export async function sendMessage(question: string, code: string = "") {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question,
      code,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get response");
  }

  return response.json();
}

