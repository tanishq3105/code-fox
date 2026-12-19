import { inngest } from "@/features/inngest/client";
import { processTask } from "@/features/inngest/functions";
import { syncRepo } from "@/features/repo-sync/server/repo-sync-function";
import { reviewPullRequest } from "@/features/reviews/server/review-pr-function";
import { serve } from "inngest/next";
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [processTask, reviewPullRequest,syncRepo],
});
