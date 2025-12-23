import { OPENAI_API_KEY } from "./config.js";

export async function generateAIQuestions(bloom) {
  const prompt = `
Generate 10 MCQs at Bloom level: ${bloom}.
Return JSON array with:
question, options[], answer
`;

  const res = await fetch("https://api.openai.com/v1/chat/completions",{
    method:"POST",
    headers:{
      "Authorization":`Bearer ${OPENAI_API_KEY}`,
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      model:"gpt-4o-mini",
      messages:[{role:"user",content:prompt}],
      temperature:0.6
    })
  });

  const data = await res.json();
  return JSON.parse(data.choices[0].message.content);
}
