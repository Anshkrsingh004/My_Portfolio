// ============================================================================
//  Assistant knowledge + local fallback responder.
//  Everything the assistant "knows" is derived from src/data/content.js,
//  so updating your content automatically updates the assistant.
// ============================================================================
import {
  profile,
  about,
  skills,
  projects,
  experience,
  education,
  certificates,
  achievements,
  involvement,
  socials,
} from "../data/content";

export const GREETING =
  "Hi! 👋 I'm Ansh's AI assistant. Ask me anything about his projects, skills, experience, or how to get in touch.";

export const SUGGESTED = [
  "What projects has Ansh built?",
  "What's his tech stack?",
  "Tell me about his AI/ML work",
  "Is he open to work?",
  "How can I contact him?",
];

// Compact profile text sent to the LLM as grounding context.
export function buildKnowledge() {
  const lines = [];
  lines.push(`Name: ${profile.name}`);
  lines.push(`Role: ${profile.role}`);
  lines.push(`Location: ${profile.location} (${profile.availability})`);
  lines.push(`Status: ${profile.status}`);
  lines.push(`Email: ${profile.email} | Phone: ${profile.phone}`);
  lines.push(`Tagline: ${profile.tagline}`);
  lines.push("");
  lines.push("About: " + about.paragraphs.join(" "));
  lines.push("Interests: " + about.interests.join(", "));
  lines.push("");
  lines.push("Skills:");
  skills.forEach((g) => lines.push(`- ${g.category}: ${g.items.join(", ")}`));
  lines.push("");
  lines.push(`Projects (${projects.length}):`);
  projects.forEach((p) =>
    lines.push(
      `- ${p.title} (${p.category}) — ${p.subtitle}. ${p.description} Tech: ${p.tech.join(", ")}.` +
        (p.live ? ` Live: ${p.live}` : "") +
        (p.github ? ` Code: ${p.github}` : "")
    )
  );
  lines.push("");
  lines.push("Experience:");
  experience.forEach((e) =>
    lines.push(`- ${e.role} at ${e.company} (${e.period}): ${e.points.join(" ")}`)
  );
  lines.push("");
  lines.push("Education:");
  education.forEach((e) =>
    lines.push(`- ${e.course}, ${e.institution} (${e.period}) — ${e.score}`)
  );
  lines.push("");
  lines.push("Certifications: " + certificates.map((c) => `${c.title} (${c.issuer})`).join("; "));
  lines.push("Achievements: " + achievements.join(" "));
  lines.push(
    "Leadership: " + involvement.map((i) => `${i.role} — ${i.org} (${i.period})`).join("; ")
  );
  lines.push("Links: " + socials.map((s) => `${s.name}: ${s.url}`).join(", "));
  return lines.join("\n");
}

// Offline keyword responder — used when the LLM API isn't available.
// Order matters: most specific / most easily-confused intents are checked first.
export function localAnswer(text) {
  const q = (text || "").toLowerCase().trim();
  const has = (...ks) => ks.some((k) => q.includes(k));
  // Whole-word match (avoids "available" matching "ai", "html" matching "ml", etc.)
  const word = (...ks) =>
    ks.some((k) => new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(q));

  // 1. Specific project by name
  const proj = projects.find(
    (p) => q.includes(p.title.toLowerCase()) || q.includes(p.slug.replace(/-/g, " "))
  );
  if (proj)
    return (
      `${proj.title} — ${proj.subtitle}. ${proj.description} Tech: ${proj.tech.join(", ")}.` +
      (proj.live ? ` Try it live: ${proj.live}` : "")
    );

  // 2. Greetings
  if (word("hi", "hello", "hey", "yo", "hola") || has("greet")) return GREETING;

  // 3. Availability / hiring / contact
  if (
    has(
      "open to work",
      "available",
      "availab",
      "hire",
      "hiring",
      "opportunit",
      "freelance",
      "recruit",
      "get in touch",
      "contact",
      "email",
      "reach him",
      "reach out",
      "connect with"
    )
  )
    return `Ansh is ${profile.status.toLowerCase()}. Reach him at ${profile.email} or ${profile.phone}. His links are in the Contact section too.`;

  // 4. Résumé
  if (has("resume", "résumé", "curriculum") || word("cv"))
    return `You can download Ansh's résumé here: ${profile.resumeUrl}`;

  // 5. Education
  if (
    has("education", "college", "university", "study", "studies", "nsut", "degree", "cgpa", "gpa", "b.tech", "btech", "school")
  )
    return education.map((e) => `${e.course}, ${e.institution} (${e.period}) — ${e.score}`).join(" • ");

  // 6. Certifications
  if (has("certif", "aws", "azure", "docker", "credential"))
    return "Certifications: " + certificates.map((c) => `${c.title} (${c.issuer})`).join("; ");

  // 7. Experience
  if (has("experience", "intern", "dronamaps", "employ", "worked at", "work experience") || word("job"))
    return `${experience[0].role} at ${experience[0].company} (${experience[0].period}). ${experience[0].points.join(" ")}`;

  // 8. DSA / competitive programming
  if (has("dsa", "leetcode", "codeforces", "competitive", "algorithm") || word("cp", "problem", "problems"))
    return "Ansh has solved 300+ DSA and competitive-programming problems across LeetCode and Codeforces.";

  // 9. AI / ML / Computer Vision
  if (
    word("ai", "ml", "rag", "llm", "llms", "nlp") ||
    has("machine learning", "artificial intelligence", "deep learning", "computer vision", "neural", "object detection", "yolo")
  ) {
    const ai = projects.filter((p) => p.category === "AI/ML" || p.category === "Computer Vision");
    return `Ansh does a lot of AI/ML work. Highlights: ${ai
      .map((p) => p.title)
      .join(", ")}. For example, ${ai[0].title} — ${ai[0].description}`;
  }

  // 10. Skills / tech
  if (has("skill", "tech", "stack", "language", "framework", "tool", "technolog", "proficien", "expert"))
    return "Ansh's toolkit — " + skills.map((g) => `${g.category}: ${g.items.join(", ")}`).join(" | ");

  // 11. Projects (general)
  if (has("project", "built", "build", "made", "portfolio", "his work", "what has he", "apps"))
    return `Ansh has built ${projects.length} projects across AI/ML, Full-Stack, and Computer Vision. A few: ${projects
      .slice(0, 5)
      .map((p) => `${p.title} (${p.subtitle})`)
      .join("; ")}. Ask me about any one for details!`;

  // 12. Location
  if (has("location", "based", "where", "city", "country", "relocat", "pan-india", "pan india"))
    return `Ansh is based in ${profile.location} and is ${profile.availability.toLowerCase()}.`;

  // 13. Interests
  if (has("interest", "hobby", "hobbies", "fun", "outside", "passion"))
    return "Outside of building things, Ansh enjoys: " + about.interests.join(", ") + ".";

  // 14. Who / about (general — broad, so checked late)
  if (has("who", "about", "yourself", "background", "summary", "introduce", "tell me"))
    return about.paragraphs.join(" ");

  // 15. Thanks
  if (has("thank", "cool", "awesome", "nice", "great job"))
    return "You're welcome! Anything else you'd like to know about Ansh?";

  return `I can tell you about Ansh's projects, skills, AI/ML work, experience, education, certifications, or how to reach him. What would you like to know? You can also email him directly at ${profile.email}.`;
}
