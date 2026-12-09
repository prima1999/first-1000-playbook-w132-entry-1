import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Day 1: your agent finds 120 Shopify stores with no live chat and slow replies, pulled from store directories, and notes each owner's email.",
  "Day 2: it builds a demo chatbot from one store's FAQ in under an hour and emails the owner a 60-second video of it answering real questions.",
  "Day 3–4: send 60 demos; the agent tracks opens and drafts replies.",
  "Day 5: offer a $250 setup: chatbot live in 24 hours, trained on their FAQ and policies.",
  "Close 4 stores by day 7 and you have $1,000, paid by card link before go-live.",
  "Cost to start: $0 — free chatbot tier, free screen recorder, free email.",
  "The agent does the finding, building, and follow-ups; you record the demos.",
  "First step today: list 120 stores with no live chat.",
  "Expect half ignored and 1 in 8 replies to buy — at 60 demos the maths still lands 4 sales.",
  "Card fees take ~3%, so a 5th sale clears $1,000 net.",
];

const entry = lines.join(" ");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
