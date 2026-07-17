const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const env = require("../config/env");
const ApiError = require("../utils/ApiError");

const ai = new GoogleGenAI({
  apiKey: env.geminiApiKey,
});

const responseSchema = z.object({
  basics: z.object({
    name: z.string().default(""),
    title: z.string().default(""),
    location: z.string().default(""),
    email: z.string().default(""),
    phone: z.string().default(""),
    links: z.array(
      z.object({
        label: z.string().default(""),
        url: z.string().default(""),
      })
    ).default([]),
  }),

  summary: z.string().default(""),

  experience: z.array(
    z.object({
      company: z.string().default(""),
      role: z.string().default(""),
      location: z.string().default(""),
      period: z.string().default(""),
      bullets: z.array(z.string()).default([]),
    })
  ).default([]),

  education: z.array(
    z.object({
      degree: z.string().default(""),
      school: z.string().default(""),
      location: z.string().default(""),
      period: z.string().default(""),
      details: z.string().default(""),
    })
  ).default([]),

  skills: z.array(z.string()).default([]),

  projects: z.array(
    z.object({
      name: z.string().default(""),
      description: z.string().default(""),
      tech: z.array(z.string()).default([]),
      links: z.array(
        z.object({
          label: z.string().default(""),
          url: z.string().default(""),
        })
      ).default([]),
    })
  ).default([]),

  certifications: z.array(
    z.object({
      name: z.string().default(""),
      issuer: z.string().default(""),
      year: z.string().default(""),
    })
  ).default([]),

  languages: z.array(z.string()).default([]),

  interests: z.array(z.string()).default([]),
});
const EMPTY = responseSchema.parse({});

function buildPrompt(resumeText) {
  return `
You are an expert ATS resume parser.

Extract all information from the resume and return ONLY valid JSON.

Rules:
- Do not invent information.
- Missing values should be empty string "".
- Missing arrays should be [].
- Preserve bullet points.
- Preserve project technologies.
- Normalize section names.
- Do not wrap JSON inside markdown.

Return JSON with this structure:

{
  "basics":{
    "name":"",
    "title":"",
    "location":"",
    "email":"",
    "phone":"",
    "links":[]
  },
  "summary":"",
  "experience":[],
  "education":[],
  "skills":[],
  "projects":[],
  "certifications":[],
  "languages":[],
  "interests":[]
}

Resume:

${resumeText}
`;
}

function extractJSON(text) {
  if (!text) return "{}";

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw ApiError.badRequest("Gemini did not return valid JSON.");
  }

  return cleaned.slice(start, end + 1);
}

function mergeDefaults(value, defaults) {
  if (Array.isArray(defaults)) {
    return Array.isArray(value) ? value : defaults;
  }

  if (
    defaults &&
    typeof defaults === "object" &&
    !Array.isArray(defaults)
  ) {
    const out = {};

    for (const key of Object.keys(defaults)) {
      out[key] = mergeDefaults(value?.[key], defaults[key]);
    }

    return out;
  }

  return value ?? defaults;
}

function safeParseJSON(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    throw ApiError.badRequest("Failed to parse Gemini response.");
  }
}

function normalize(parsed) {
  const merged = mergeDefaults(parsed, EMPTY);

  return responseSchema.parse(merged);
}

async function parseResume(resumeText) {
  if (!resumeText || resumeText.trim().length < 50) {
    throw ApiError.badRequest(
      "Resume text is too short to analyze."
    );
  }

  try {
    const prompt = buildPrompt(resumeText);

    const response = await ai.models.generateContent({
      model: env.geminiModel || "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.1,
        topP: 0.9,
        responseMimeType: "application/json",
      },
    });

    const text =
      response.text ||
      response.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("") ||
      "";

    if (!text) {
      throw ApiError.internal("Gemini returned an empty response.");
    }

    const jsonString = extractJSON(text);
    const parsed = safeParseJSON(jsonString);
    const structured = normalize(parsed);

    return structured;
  } catch (err) {
    if (err.isOperational) {
      throw err;
    }

    console.error("Structured parser failed:", err);

    throw ApiError.internal(
      "Unable to extract structured resume information."
    );
  }
}

module.exports = {
  parseResume,
};