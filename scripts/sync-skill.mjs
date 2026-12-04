import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The skill is written once; the plugin folder and the Gemini CLI context file are copies of it.
const skill = readFileSync("skills/querying/SKILL.md", "utf8");
mkdirSync("plugins/querying/skills/querying", { recursive: true });
cpSync("skills/querying/SKILL.md", "plugins/querying/skills/querying/SKILL.md");
writeFileSync("GEMINI.md", skill.replace(/^---\n[\s\S]*?\n---\n\n/u, ""));
cpSync("README.md", "plugins/querying/README.md");
