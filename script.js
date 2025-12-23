pdfjsLib.GlobalWorkerOptions.workerSrc =
"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

let pdfText = "";

document.getElementById("pdfInput").addEventListener("change", loadPDF);

async function loadPDF(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = async function () {
    const pdf = await pdfjsLib.getDocument(new Uint8Array(this.result)).promise;
    pdfText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      pdfText += content.items.map(i => i.str).join(" ") + "\n";
    }
  };

  reader.readAsArrayBuffer(file);
}

async function generateQuestions() {
  if (!pdfText) return alert("Upload a PDF first");

  const type = qType.value;
  const diff = difficulty.value;
  const num = count.value;

  const prompt = `
You are an expert exam-setter.

From the following study material, generate ${num} ${type.toUpperCase()} questions.
Difficulty: ${diff.toUpperCase()}.

Rules:
- Questions must be academic and exam-standard
- If MCQ, give 4 options (A–D)
- Clearly indicate the correct answer
- Provide a short explanation
- Use clear numbering

STUDY MATERIAL:
${pdfText}
`;

  document.getElementById("questions").innerHTML = "⏳ Generating AI questions...";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    })
  });

  const data = await response.json();
  const text = data.choices[0].message.content;

  localStorage.setItem("questionsLog", text);

  document.getElementById("questions").innerHTML =
    text.split("\n").map(line => `<div class="question">${line}</div>`).join("");
}
