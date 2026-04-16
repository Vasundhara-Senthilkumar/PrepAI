const Groq = require("groq-sdk");
const mammoth = require("mammoth");
const pdfParse = require("pdf-parse");

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const extractResumeText = async (file) => {
  const filename = file.originalname?.toLowerCase?.() || "";

  if (filename.endsWith(".pdf")) {
    const pdf = await pdfParse(file.buffer);
    return pdf.text.trim();
  }

  if (filename.endsWith(".docx")) {
    const { value } = await mammoth.extractRawText({ buffer: file.buffer });
    return value.trim();
  }

  if (filename.endsWith(".txt") || filename.endsWith(".md")) {
    return file.buffer.toString("utf-8").trim();
  }

  throw new Error("Unsupported resume format. Please upload PDF, DOCX, TXT, or MD.")
};

const getFeedback = async (question, answer) => {
  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 500,
    messages: [{
      role: "user",
      content: `You are an expert interview coach. Evaluate this interview answer strictly.

Question: "${question}"
Answer: "${answer}"

Respond ONLY with this JSON format, no extra text:
{
  "relevance": <score 1-10>,
  "clarity": <score 1-10>,
  "confidence": <score 1-10>,
  "tip": "<one specific improvement tip in 1-2 sentences>"
}`
    }]
  });

  const text = response.choices[0].message.content;
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};

const generateQuestions = async (type, difficulty, jobRole, count = 6, resumeText = "") => {
  const resumeSection = resumeText
    ? `Candidate resume context:
${resumeText}

Use the resume to ask specific questions about projects, skills, achievements, decisions, and impact.`
    : "No resume was provided. Ask role-relevant questions only.";

  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 1000,
    messages: [{
      role: "user",
      content: `Generate ${count} interview questions for a ${jobRole} role.
Type: ${type}
Difficulty: ${difficulty}
${resumeSection}

Rules:
- Return exactly ${count} questions.
- Keep questions concise but specific.
- If resume context exists, make most questions explicitly tied to the candidate's resume.
- Mix behavioral and technical follow-ups naturally when type is "Both".

Respond ONLY with this JSON format, no extra text:
{
  "questions": [
    { "question": "question 1" },
    { "question": "question 2" },
    { "question": "question 3" },
    { "question": "question 4" },
    { "question": "question 5" },
    { "question": "question 6" }
  ]
}`
    }]
  });

  const text = response.choices[0].message.content;
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};

module.exports = { extractResumeText, getFeedback, generateQuestions };
