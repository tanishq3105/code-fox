import { openrouter } from "@/features/ai"
import {generateText} from "ai"
import { SYSTEM_PROMPT } from "../utils/system-prompt";
import { ReviewInput } from "../types/review";


const  REVIEW_MODEL="openrouter/free"

function buildRepoContextSection(repoContextSnippets: string[]) {
    if (repoContextSnippets.length === 0) {
        return "";
    }

    const repoContext = repoContextSnippets.join("\n\n---\n\n");

    return `
  
  Related code from the repository (for context only, not part of the change):
  
  ${repoContext}`;
}

export async function generateReview(input: ReviewInput) {
    const context = input.contextSnippets.join("\n\n---\n\n");
    const repoContextSection = buildRepoContextSection(input.repoContextSnippets);

    const { text } = await generateText({
        model: openrouter(REVIEW_MODEL),
        system: SYSTEM_PROMPT,
        prompt: `Repository: ${input.repoFullName}
  Pull request title: ${input.title}
  
  Code changes:
  
  ${context}${repoContextSection}`,
    });

    return text;
}