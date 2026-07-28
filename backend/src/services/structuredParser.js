const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const env = require("../config/env");
const ApiError = require("../utils/ApiError");

const ai = new GoogleGenAI({
  apiKey: env.geminiApiKey,
});

const responseSchema = z.object({
  basics: z
    .object({
      name: z.string().default(""),
      title: z.string().default(""),
      location: z.string().default(""),
      email: z.string().default(""),
      phone: z.string().default(""),
      links: z
      .array(
      z.union([
      z.string(),
      z.object({
        label: z.string().default(""),
        url: z.string().default(""),
      }),
    ])
  )
  .default([]),
    })
    .default({}),

  summary: z.string().default(""),

  experience: z
    .array(
      z.object({
        company: z.string().default(""),
        role: z.string().default(""),
        location: z.string().default(""),
        period: z.string().default(""),
        bullets: z.array(z.string()).default([]),
      })
    )
    .default([]),

  education: z
    .array(
      z.object({
        degree: z.string().default(""),
        school: z.string().default(""),
        location: z.string().default(""),
        period: z.string().default(""),
        details: z.string().default(""),
      })
    )
    .default([]),

  skills: z.array(z.string()).default([]),

  projects: z
    .array(
      z.object({
        name: z.string().default(""),
        description: z.string().default(""),
        tech: z.array(z.string()).default([]),
        links: z
        .array(
        z.union([
        z.string(),
        z.object({
        label: z.string().default(""),
        url: z.string().default(""),
      }),
    ])
  )
  .default([]),
      })
    )
    .default([]),

  certifications: z
    .array(
      z.object({
        name: z.string().default(""),
        issuer: z.string().default(""),
        year: z.string().default(""),
      })
    )
    .default([]),

  languages: z.array(z.string()).default([]),

  interests: z.array(z.string()).default([]),
});

const EMPTY = {
  basics: {
    name: "",
    title: "",
    location: "",
    email: "",
    phone: "",
    links: [],
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  interests: [],
};

function buildPrompt(resumeText) {
  return `
You are an expert ATS Resume Parser.

Your job is to convert an unstructured resume into structured JSON.

STRICT RULES:

1. Return ONLY valid JSON.
2. Never use markdown.
3. Never explain anything.
4. Never wrap JSON inside \`\`\`.
5. Never invent information.
6. Preserve all information exactly.
7. If something is missing:
   - string -> ""
   - array -> []
8. Preserve original capitalization.
9. Preserve bullet points.
10. Never merge multiple experiences.
11. Never merge multiple education entries.
12. Never skip any project.
13. Never skip achievements.
14. Extract ALL technologies mentioned.
15. Ignore page numbers and headers.

=========================
BASICS
=========================

Extract

- Full Name
- Professional Title
- Email
- Phone
- Current Location
- Links

Links must ALWAYS be objects.

Correct:

"links":[
 {
   "label":"GitHub",
   "url":"https://github.com/user"
 },
 {
   "label":"LinkedIn",
   "url":"https://linkedin.com/in/user"
 }
]

Never return

"links":[
 "github.com/user"
]

Detect labels automatically.

GitHub
LinkedIn
Portfolio
LeetCode
Codeforces
Website
Twitter
Medium
Devpost
Kaggle

=========================
SUMMARY
=========================

Extract professional summary/objective.

Return empty string if absent.

=========================
EXPERIENCE
=========================

For EVERY work experience extract

company

role

location

period

bullets

Example

{
 "company":"Google",
 "role":"Software Engineer Intern",
 "location":"Bangalore",
 "period":"May 2025 - Jul 2025",
 "bullets":[
   "...",
   "...",
   "..."
 ]
}

Rules

Role should NEVER be empty if written.

Period should NEVER be empty if written.

Include every bullet exactly.

Never summarize bullets.

=========================
EDUCATION
=========================

For EVERY education entry extract

degree

school

location

period

details

Details should contain

CGPA

Percentage

Grade

Major

Minor

Specialization

if available.

Example

{
 "degree":"Bachelor of Technology - Computer Science",
 "school":"IGDTUW",
 "location":"Delhi",
 "period":"Aug 2023 - May 2027",
 "details":"CGPA: 8.51"
}

=========================
SKILLS
=========================

Return ONE flat array.

Include ALL

Languages

Frameworks

Libraries

Databases

Developer Tools

Cloud

AI

Technologies

Platforms

Concepts

Do NOT group them.

Correct

[
"C++",
"Python",
"MongoDB",
"Express.js",
"React",
"Git",
"Docker"
]

=========================
PROJECTS
=========================

For EVERY project extract

name

description

tech

links

Description should be ALL project bullets combined.

Tech should contain every technology explicitly mentioned.

Links must be

[
{
"label":"GitHub",
"url":"..."
}
]

Never strings.

=========================
CERTIFICATIONS
=========================

Extract

name

issuer

year

If no certifications

return []

=========================
LANGUAGES
=========================

Extract spoken languages only.

Example

English

Hindi

French

Do NOT include C++

Python

Java

=========================
INTERESTS
=========================

Extract hobbies/interests.

Return [] if absent.

=========================
IMPORTANT
=========================

Achievements should NOT be added to certifications.

Do NOT lose information.

Return ONLY this JSON structure.

{
  "basics": {
    "name": "",
    "title": "",
    "location": "",
    "email": "",
    "phone": "",
    "links": []
  },
  "summary": "",
  "experience": [],
  "education": [],
  "skills": [],
  "projects": [],
  "certifications": [],
  "languages": [],
  "interests": []
}

Resume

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

  // ---------- Basics Links ----------
  if (Array.isArray(parsed?.basics?.links)) {
    parsed.basics.links = parsed.basics.links.map((link) => {

      if (typeof link === "string") {

        let label = "Website";

        if (link.includes("github.com"))
          label = "GitHub";

        else if (link.includes("linkedin.com"))
          label = "LinkedIn";

        else if (link.includes("leetcode.com"))
          label = "LeetCode";

        else if (link.includes("codeforces.com"))
          label = "Codeforces";

        else if (link.includes("portfolio"))
          label = "Portfolio";

        return {
          label,
          url: link,
        };
      }

      return link;
    });
  }

  // ---------- Project Links ----------
  if (Array.isArray(parsed?.projects)) {

    parsed.projects = parsed.projects.map(project => {

      if (Array.isArray(project.links)) {

        project.links = project.links.map(link => {

          if (typeof link === "string") {

            return {
              label: "Project",
              url: link,
            };

          }

          return link;
        });
      }

      return project;

    });
  }

  const merged = mergeDefaults(parsed, EMPTY);

  return responseSchema.parse(merged);
}

async function parseResume(resumeText) {
  if (!resumeText || resumeText.trim().length < 50) {
    throw ApiError.badRequest("Resume text is too short to analyze.");
  }

  try {
    const prompt = buildPrompt(resumeText);

    const response = await ai.models.generateContent({
      model: env.geminiModel || "gemini-flash-latest",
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

    return normalize(parsed);
  } catch (err) {
  console.log("\n========== GEMINI ERROR ==========\n");

  console.error(err);

  if (err.response) {
    console.error("\nResponse:");
    console.error(err.response);
  }

  if (err.cause) {
    console.error("\nCause:");
    console.error(err.cause);
  }

  if (err.stack) {
    console.error("\nStack:");
    console.error(err.stack);
  }

  throw err;
}
}

module.exports = {
  parseResume,
};