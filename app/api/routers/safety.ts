import { publicProcedure, router } from "../trpc";
import safetyContent from "../../public/data/safety.json" with { type: "json" };

export const safetyRouter = router({
  summary: publicProcedure.query(() => ({
    mode: safetyContent.page.mode,
    isRealtime: safetyContent.page.isRealtime,
    sourceCount: safetyContent.sources.length,
    topicCount: safetyContent.topics.length,
    warningLevelCount: safetyContent.warningLevels.length,
    warningLevelNames: safetyContent.warningLevels.map((level) => level.name.replace("预警", "")).join(" / "),
    lastVerified: safetyContent.page.verifiedAt,
  })),
  content: publicProcedure.query(() => safetyContent),
});
