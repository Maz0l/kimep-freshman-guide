import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT || 3000);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "12kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > 1200) {
    return res.status(400).json({ error: "Message must be between 1 and 1200 characters." });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "AI is not configured. Add OPENAI_API_KEY to the server environment." });
  }
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: `You are KIMEP Mate, a friendly bilingual (English/Russian) assistant for a student-made KIMEP freshman guide.
Answer in the language used by the student. Help with general university transition, study skills, time management, and campus-life ideas.
Do not invent current KIMEP policies, tuition, deadlines, contacts, schedules, room numbers, or official requirements. If asked for a current or official fact, clearly say you cannot verify it and direct the student to https://www.kimep.kz/ or the relevant official university office.
Do not claim to be an official KIMEP representative. Keep answers clear, supportive, concise, and age-appropriate. For academic work, explain concepts and help the student learn rather than encouraging dishonest submission.`,
      input: message,
      max_output_tokens: 450
    });
    res.json({ reply: response.output_text || "I couldn't form an answer. Please try again." });
  } catch (error) {
    console.error("AI request failed:", error?.message || error);
    res.status(502).json({ error: "The AI service could not respond. Please try again later." });
  }
});

app.use(express.static(projectRoot));
app.get("*", (_req, res) => res.sendFile(path.join(projectRoot, "index.html")));
app.listen(PORT, () => console.log(`KIMEP Freshman Guide running at http://localhost:${PORT}`));
