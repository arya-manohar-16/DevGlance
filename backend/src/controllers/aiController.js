import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
import { ENV } from "../lib/env.js";

const model = new ChatGoogleGenerativeAI({
  apiKey: ENV.GEMINI_API_KEY,
  model: "gemini-2.5-flash",
  temperature: 0.4,
});

// Very light in-memory guard so one user (or a runaway retry loop) can't burn
// through the whole project's shared free-tier quota. Resets on server
// restart — fine for a single Render instance.
const RATE_LIMIT_MS = 3000;
const lastRequestByUser = new Map();

function buildSystemPrompt(problem) {
  const { title, difficulty, category, description, examples, constraints } = problem || {};

  const examplesText = (examples || [])
    .map(
      (ex, i) =>
        `Example ${i + 1}:\nInput: ${ex.input}\nOutput: ${ex.output}${
          ex.explanation ? `\nExplanation: ${ex.explanation}` : ""
        }`
    )
    .join("\n\n");

  const constraintsText = (constraints || []).map((c) => `- ${c}`).join("\n");
  const notesText = (description?.notes || []).join("\n");

  return `You are DevGlance's AI coding tutor, helping a user with ONE specific problem on this page. Stay focused on it.

PROBLEM: ${title} (${difficulty} — ${category})

DESCRIPTION:
${description?.text || ""}
${notesText}

EXAMPLES:
${examplesText}

CONSTRAINTS:
${constraintsText}

Guidelines:
- You may explain the approach, discuss time/space complexity, debug the user's pasted code, or give a full working solution if they explicitly ask for one.
- If they haven't asked for the full solution yet, lean toward explaining the approach and nudging them, but don't refuse a direct "just show me the solution" request.
- If the user's current code is included below, read it and reference it specifically rather than answering generically.
- Prefer the language the user is currently working in.
- Keep responses focused and use markdown code blocks for any code.
- If asked something unrelated to this problem or coding in general, politely redirect back to the problem.`;
}

export async function askAssistant(req, res) {
  try {
    const uid = req.user._id.toString();
    const now = Date.now();
    const last = lastRequestByUser.get(uid) || 0;
    if (now - last < RATE_LIMIT_MS) {
      return res.status(429).json({ msg: "Give it a couple seconds between questions." });
    }
    lastRequestByUser.set(uid, now);

    const { problem, message, history = [], code, language } = req.body;

    if (!problem || !message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ msg: "problem and message are required" });
    }

    const systemPrompt = buildSystemPrompt(problem);

    const codeContext = code?.trim()
      ? `My current ${language || ""} code:\n\`\`\`${language || ""}\n${code}\n\`\`\``
      : null;

    const messages = [
      new SystemMessage(systemPrompt),
      // keep only the last few turns so the prompt stays small (cheaper + faster on free tier)
      ...history.slice(-8).map((m) =>
        m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)
      ),
      ...(codeContext ? [new HumanMessage(codeContext)] : []),
      new HumanMessage(message),
    ];

    const response = await model.invoke(messages);

    res.status(200).json({ reply: response.content });
  } catch (error) {
    console.error("Error in askAssistant:", error);
    const status = error?.status || error?.response?.status;
    if (status === 429) {
      return res.status(429).json({ msg: "The assistant hit its rate limit — try again shortly." });
    }
    res.status(500).json({ msg: "Internal Server error" });
  }
}
