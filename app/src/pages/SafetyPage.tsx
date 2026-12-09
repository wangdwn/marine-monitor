import { useEffect, useState } from "react";
import {
  Activity, AlertTriangle, ArrowUpRight, Clock3, Database,
  ExternalLink, FileText, Info, Layers3, Radar, ShieldCheck, Waves,
} from "lucide-react";

type SafetyData = typeof import("../../public/data/safety.json");

const topicKindStyles: Record<string, { background: string; color: string }> = {
  "预报预警": { background: "#B5484810", color: "#B54848" },
  "生态监测": { background: "#4A8B5C10", color: "#4A8B5C" },
  "长期监测": { background: "#1B3A5C10", color: "#1B3A5C" },
  "河口监测": { background: "#2E7D9A10", color: "#2E7D9A" },
};

export default function SafetyPage() {
  const [data, setData] = useState<SafetyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}data/safety.json`, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<SafetyData>;
      })
      .then((next) => { if (!cancelled) setData(next); })
      .catch(() => { if (!cancelled) setData(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [reloadKey]);

  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true">
        <div className="h-16 w-2/3 animate-pulse rounded-lg bg-[#E2E5EA]" />
        <div className="h-28 animate-pulse rounded-xl bg-[#E2E5EA]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => <div key={item} className="h-32 animate-pulse rounded-xl bg-[#E2E5EA]" />)}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-[#B54848]/20 bg-white p-8 text-center">
        <AlertTriangle className="mx-auto mb-3 h-6 w-6 text-[#B54848]" />
        <h1 className="text-lg font-semibold text-[#1A1D21]">海洋预警监测内容暂时未能加载</h1>
        <p className="mt-2 text-xs text-[#6B7280]">不使用本地假数据兜底。请重新加载，或直接前往主管部门官方渠道查询。</p>
        <button
          type="button"
          onClick={() => { setLoading(true); setReloadKey((key) => key + 1); }}
          className="mt-5 rounded-lg bg-[#1B3A5C] px-4 py-2 text-sm text-white hover:bg-[#152D49]"
        >
          重新加载
        </button>
      </div>
    );
  }

  const stats = [
    { label: "官方公开入口", value: String(data.sources.length), unit: "个", sub: "海区、国家、省、市分级入口", icon: Database },
    { label: "重点监测专题", value: String(data.topics.length), unit: "项", sub: "预警、生态与长期监测分开", icon: Layers3 },
    { label: "四色预警标识", value: "蓝黄橙红", unit: "", sub: "风暴潮、海浪按官方文本读取", icon: Radar },
    { label: "实时预警流", value: "未接入", unit: "", sub: "不生成当前警报数与风险结论", icon: Activity },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#1B3A5C]" />
            <h1 className="text-lg font-semibold text-[#1A1D21]">{data.page.title}</h1>
          </div>
          <p className="text-xs text-[#6B7280]">{data.page.subtitle}</p>
          <p className="mt-2 max-w-4xl text-xs leading-relaxed text-[#6B7280]">{data.page.scope}</p>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2 text-xs">
          <span className="rounded-lg bg-[#1B3A5C]/10 px-3 py-1.5 font-medium text-[#1B3A5C]">{data.page.mode}</span>
          <span className="flex items-center gap-1 rounded-lg bg-[#F0F2F5] px-3 py-1.5 text-[#6B7280]">
            <Clock3 className="h-3 w-3" />内容核验 {data.page.verifiedAt}
          </span>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#2E7D9A]/20 bg-[#2E7D9A]/5 p-4">
        <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#2E7D9A]" />
        <div>
          <p className="text-sm font-medium text-[#1A1D21]">先查正式预警，再采取防御行动</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{data.page.notice}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl bg-white p-5 shadow-card">
              <div className="mb-3 flex items-center gap-2">
                <Icon className="h-4 w-4 text-[#1B3A5C]" />
                <span className="text-xs text-[#6B7280]">{card.label}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-xl font-semibold text-[#1A1D21]">{card.value}</span>
                {card.unit && <span className="text-xs text-[#6B7280]">{card.unit}</span>}
              </div>
              <p className="mt-1 text-[10px] text-[#6B7280]">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <section className="rounded-xl bg-white p-6 shadow-card">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Waves className="h-4 w-4 text-[#1B3A5C]" />
              <h2 className="text-sm font-semibold text-[#1A1D21]">官方发布与公开信息入口</h2>
            </div>
            <p className="mt-1 text-xs text-[#6B7280]">先海区和国家业务入口，后省、市属地信息；每个入口均注明用途与访问边界。</p>
          </div>
          <span className="hidden rounded bg-[#F0F2F5] px-2 py-1 text-[10px] text-[#6B7280] sm:block">新窗口打开</span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.sources.map((source) => (
            <a
              key={source.id}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col rounded-xl border border-[#E2E5EA] p-4 transition-all hover:border-[#2E7D9A]/40 hover:shadow-card-hover"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded bg-[#1B3A5C]/8 px-2 py-1 text-[10px] font-medium text-[#1B3A5C]">{source.category}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#9CA3AF] group-hover:text-[#2E7D9A]" />
              </div>
              <h3 className="text-sm font-semibold leading-relaxed text-[#1A1D21]">{source.name}</h3>
              <p className="mt-1 text-[10px] text-[#2E7D9A]">{source.alias}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">{source.coverage}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{source.usage}</p>
              <p className="mt-auto pt-3 text-[10px] leading-relaxed text-[#9CA3AF]">{source.accessNote}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow-card">
        <div className="mb-5">
          <div className="flex items-center gap-2">
            <Radar className="h-4 w-4 text-[#1B3A5C]" />
            <h2 className="text-sm font-semibold text-[#1A1D21]">广州重点监测专题</h2>
          </div>
          <p className="mt-1 text-xs text-[#6B7280]">指标用于读图和查报告，不代表本站正在实时采集这些指标。</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.topics.map((topic) => {
            const kind = topicKindStyles[topic.kind] ?? { background: "#6B728010", color: "#6B7280" };
            return (
              <article key={topic.id} className="rounded-xl border border-[#E2E5EA] p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#1A1D21]">{topic.name}</h3>
                  <span className="rounded px-2 py-1 text-[10px] font-medium" style={{ backgroundColor: kind.background, color: kind.color }}>{topic.kind}</span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">{topic.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {topic.indicators.map((indicator) => (
                    <span key={indicator} className="rounded bg-[#F0F2F5] px-2 py-1 text-[10px] text-[#4B5563]">{indicator}</span>
                  ))}
                </div>
                <div className="mt-4 border-t border-[#F0F2F5] pt-3">
                  <p className="text-[10px] text-[#6B7280]">广州关注：{topic.localFocus}</p>
                  <p className="mt-1 text-[10px] text-[#9CA3AF]">关联公开来源 {topic.sourceIds.length} 个</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <section className="rounded-xl bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Layers3 className="h-4 w-4 text-[#1B3A5C]" />
            <h2 className="text-sm font-semibold text-[#1A1D21]">国家灾种口径与广州取舍</h2>
          </div>
          <p className="mt-1 text-xs text-[#6B7280]">保留国家六类口径，但不把非本地灾种硬塞成广州重点。</p>
          <div className="mt-5 space-y-3">
            {data.nationalCatalog.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-4 border-b border-[#F0F2F5] pb-3 last:border-0 last:pb-0">
                <span className="text-sm font-medium text-[#1A1D21]">{item.name}</span>
                <span className="text-right text-xs leading-relaxed text-[#6B7280]">{item.localRole}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[#D4823D]" />
            <h2 className="text-sm font-semibold text-[#1A1D21]">四色预警标识</h2>
          </div>
          <p className="mt-1 text-xs text-[#6B7280]">风暴潮、海浪按官方预警文本读取，不把预警颜色改写成应急响应等级。</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {data.warningLevels.map((level) => (
              <div key={level.code} className="flex items-center gap-3 rounded-lg border border-[#E2E5EA] p-3">
                <span className="h-3 w-3 flex-shrink-0 rounded-full" style={{ backgroundColor: level.color }} />
                <span className="text-sm font-medium" style={{ color: level.color }}>{level.name}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#6B7280]">等级本身不足以指导行动，必须同时读取灾种、影响区域、起止时间、预报值与防御指引。</p>
        </section>
      </div>

      <section className="rounded-xl bg-white p-6 shadow-card">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#1B3A5C]" />
          <h2 className="text-sm font-semibold text-[#1A1D21]">从监测到响应的阅读顺序</h2>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {data.workflow.map((item) => (
            <div key={item.step} className="relative rounded-lg bg-[#F7F9FA] p-4">
              <span className="font-mono text-[10px] text-[#2E7D9A]">{item.step}</span>
              <h3 className="mt-1 text-sm font-semibold text-[#1A1D21]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow-card">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#1B3A5C]" />
              <h2 className="text-sm font-semibold text-[#1A1D21]">使用边界</h2>
            </div>
            <ul className="mt-4 space-y-3">
              {data.usageRules.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-xs leading-relaxed text-[#4B5563]">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#2E7D9A]" />{rule}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-[#F7F9FA] p-5">
            <p className="text-[10px] font-medium tracking-wide text-[#2E7D9A]">广州本地规划背景</p>
            <a href={data.planningBasis.url} target="_blank" rel="noreferrer" className="group mt-2 flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold leading-relaxed text-[#1A1D21] group-hover:text-[#2E7D9A]">{data.planningBasis.title}</h3>
              <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-[#6B7280] group-hover:text-[#2E7D9A]" />
            </a>
            <p className="mt-1 text-xs text-[#6B7280]">发布日期：{data.planningBasis.publishedAt}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">{data.planningBasis.note}</p>
          </div>
        </div>
      </section>

      <p className="pb-2 text-center text-[10px] text-[#9CA3AF]">
        内容 schema v{data.schemaVersion} · 核验日期 {data.page.verifiedAt} · 本页不提供实时预警服务
      </p>
    </div>
  );
}
