import { useState } from "react";
import { ProposalDetailContent } from "~/budget-detail";
import type { Proposal } from "~/graphql/graphql";
import preview from "~/budget-detail/fixtures/discussion-preview.json";
import longPreview from "~/budget-detail/fixtures/discussion-long-preview.json";

export function clientLoader() {
  if (import.meta.env.VITE_DISCUSSION_PREVIEW !== "true")
    throw new Response("Not found", { status: 404 });
  return null;
}

export default function DiscussionPreview() {
  const [mode, setMode] = useState("long");
  const records =
    mode === "long"
      ? longPreview.discussions
      : mode === "none"
        ? []
        : mode === "single"
          ? preview.discussions.slice(0, 1)
          : preview.discussions;
  const proposal =
    mode === "long"
      ? longPreview.proposal
      : {
          ...preview.proposal,
          meetings: [
            {
              ...preview.discussions[0].meeting,
              type: "budget_review",
              committee: [],
            },
          ],
        };
  return (
    <>
      <aside
        className="mx-2.5 mb-8 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-7 md:mx-8"
        aria-label="測試版預覽"
      >
        <p className="font-bold">審議過程・測試版預覽</p>
        <p>
          {mode === "long"
            ? "此頁使用你提供的內政第 181 案，共 17 段討論原文與一處中略，展示長篇閱讀。內容僅供版面預覽，不會寫入提案資料。"
            : "此頁使用真實提案與會議文字展示版面，並示範段落中略。第二場會議的配對及結果尚待確認，預覽內容不會寫入提案資料。"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            ["long", "第181案・長篇"],
            ["multiple", "多場會議"],
            ["single", "單場會議"],
            ["none", "只有審議階段"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={mode === value}
              onClick={() => setMode(value)}
              className={`rounded border border-black px-3 py-1 ${mode === value ? "bg-black text-white" : "bg-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <a href="#discussion-heading" className="mt-3 inline-block underline">
          跳至審議過程 ↓
        </a>
      </aside>
      <ProposalDetailContent
        proposal={proposal as unknown as Proposal}
        discussions={records}
        isPreview
      />
    </>
  );
}
