// ResCoreAi — Secure HuggingFace Proxy (Japanese bot)
// This code runs ONLY on Netlify servers. Your HF token stays hidden.

export async function handler(event, context) {
  try {
    const HF_URL = "https://api-inference.huggingface.co/models/qwen2.5-7b-instruct";
    const HF_TOKEN = process.env.HF_TOKEN;  // Secure: stored in Netlify env variables

    const body = JSON.parse(event.body);

    const hfResp = await fetch(HF_URL, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + HF_TOKEN,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const text = await hfResp.text();
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: text
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
}
