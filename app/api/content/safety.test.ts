import { describe, expect, it } from "vitest";
import safetyContent from "../../public/data/safety.json" with { type: "json" };

describe("海洋预警监测内容底稿", () => {
  it("明确声明非实时，并使用可识别的核验日期", () => {
    expect(safetyContent.page.isRealtime).toBe(false);
    expect(safetyContent.page.mode).toBe("公开信息导航");
    expect(safetyContent.page.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(safetyContent.page.notice).toContain("未接入官方实时预警数据流");
  });

  it("来源 ID 与专题 ID 均唯一，链接使用 HTTPS", () => {
    const sourceIds = safetyContent.sources.map((source) => source.id);
    const topicIds = safetyContent.topics.map((topic) => topic.id);
    expect(new Set(sourceIds).size).toBe(sourceIds.length);
    expect(new Set(topicIds).size).toBe(topicIds.length);
    for (const source of safetyContent.sources) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.name.length).toBeGreaterThan(0);
      expect(source.accessNote).toContain("2026-12-09");
    }
  });

  it("所有专题的关联来源都存在", () => {
    const sourceIds = new Set(safetyContent.sources.map((source) => source.id));
    for (const topic of safetyContent.topics) {
      expect(topic.sourceIds.length).toBeGreaterThan(0);
      for (const sourceId of topic.sourceIds) {
        expect(sourceIds.has(sourceId)).toBe(true);
      }
    }
  });

  it("四色预警顺序固定为蓝、黄、橙、红", () => {
    expect(safetyContent.warningLevels.map((level) => level.code)).toEqual([
      "blue", "yellow", "orange", "red",
    ]);
    expect(safetyContent.usageRules.join("")).toContain("预警等级不等于应急响应等级");
  });

  it("保留国家六类灾种，同时明确海冰不属于广州常态专题", () => {
    expect(safetyContent.nationalCatalog.map((item) => item.name)).toEqual([
      "风暴潮", "海浪", "赤潮", "绿潮", "海啸", "海冰",
    ]);
    const seaIce = safetyContent.nationalCatalog.find((item) => item.name === "海冰");
    expect(seaIce?.localRole).toContain("不列为广州常态专题");
  });

  it("广州规划背景有原文链接与历史数据使用限制", () => {
    expect(safetyContent.planningBasis.url).toMatch(/^https:\/\/www\.gz\.gov\.cn\//);
    expect(safetyContent.planningBasis.publishedAt).toBe("2023-12-07");
    expect(safetyContent.planningBasis.note).toContain("不能写成 2026 年现状");
  });
});
