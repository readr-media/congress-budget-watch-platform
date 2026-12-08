import { NavLink } from "react-router";
import type { TimelineItem } from "./helpers";
import { excerptReadingInfo, type DiscussionEntry } from "./discussion-data";
import { buildReviewTimeline } from "./review-timeline";

function DiscussionExcerpt({
  entry,
  url,
  initiallyOpen,
}: {
  entry: DiscussionEntry;
  url?: string;
  initiallyOpen: boolean;
}) {
  const confirmed = ["confirmed", "corrected"].includes(
    entry.outcomeConfirmation
  );
  const { paragraphCount, isLong, previewText } = excerptReadingInfo(entry);
  return (
    <div className="border-t border-black/10">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3 md:px-5">
        <p className="text-sm text-neutral-500">
          {[
            entry.committee,
            entry.caseNumber ? `第 ${entry.caseNumber} 案` : "",
          ]
            .filter(Boolean)
            .join("・")}
        </p>
        {confirmed && entry.outcome && (
          <p className="border-brand-accent text-brand-accent rounded border px-2 py-1 text-xs">
            本次會議：{entry.outcome}
          </p>
        )}
      </div>
      <details open={initiallyOpen && !isLong} className="group/discussion">
        <summary className="cursor-pointer px-4 py-3 text-sm font-semibold md:px-5">
          <span className="group-open/discussion:hidden">
            展開完整討論（{paragraphCount} 段）
          </span>
          <span className="hidden group-open/discussion:inline">
            收合討論（{paragraphCount} 段）
          </span>
          {isLong && (
            <span className="mt-3 line-clamp-3 text-sm leading-7 font-normal text-neutral-600 group-open/discussion:hidden">
              {previewText}
            </span>
          )}
        </summary>
        <div className="space-y-5 px-4 pb-5 text-sm leading-8 md:px-5">
          {entry.blocks.map((block, index) =>
            block.type === "omission" ? (
              <p
                key={`omission-${index}`}
                className="border-l-2 border-black/20 bg-black/[0.03] px-4 py-1 text-neutral-500"
              >
                <span aria-hidden="true">⋯⋯</span>{" "}
                <span>
                  {block.reason === "document_boundary"
                    ? "（轉接另一份紀錄）"
                    : "（中略）"}
                </span>
              </p>
            ) : (
              <div key={`${block.paragraph_id}-${index}`}>
                <p className="[overflow-wrap:anywhere] whitespace-pre-wrap">
                  {block.text.replace(
                    /\[image: image\d+\.jpg\]|\[\[IMAGE .*?\]\]/g,
                    "〔附圖見會議記錄〕"
                  )}
                </p>
                {block.images?.length ? (
                  <p className="mt-1 text-xs text-neutral-500">
                    此段附圖請見
                    {url ? (
                      <a
                        className="underline"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        會議記錄
                      </a>
                    ) : (
                      "原始會議記錄"
                    )}
                    。
                  </p>
                ) : null}
              </div>
            )
          )}
          <p className="border-t border-black/10 pt-3 text-xs leading-6 text-neutral-500">
            以上為會議記錄節錄
            {entry.blocks.some((block) => block.type === "omission")
              ? "，「⋯⋯」表示中間有省略或轉接其他紀錄"
              : ""}
            。本次會議的處理結果請與頁面上方的審議結果分別參照。
          </p>
          <button
            type="button"
            className="rounded border border-black/30 px-3 py-1 text-sm underline"
            onClick={({ currentTarget }) => {
              const details = currentTarget.closest("details");
              if (!details) return;
              details.open = false;
              details.scrollIntoView({ block: "nearest" });
              details.querySelector("summary")?.focus({ preventScroll: true });
            }}
          >
            收合討論 ↑
          </button>
        </div>
      </details>
    </div>
  );
}

export default function ProposalDiscussions({
  records,
  timelineData = [],
}: {
  records: unknown;
  timelineData?: TimelineItem[];
}) {
  const events = buildReviewTimeline(timelineData, records);
  if (!events.length) return null;
  const firstExcerptId = events.flatMap((event) => event.excerpts)[0]?.id;

  return (
    <section aria-labelledby="discussion-heading" className="min-w-0">
      <h2
        id="discussion-heading"
        className="bg-brand-accent w-fit rounded-t-lg border-2 border-black px-2.5 py-1 font-bold text-white"
      >
        審議過程
      </h2>
      <div className="border-t border-black pt-4">
        <p className="mb-4 text-sm text-neutral-500">
          依會議日期呈現審議歷程，有討論節錄的會議可展開閱讀。
        </p>
        <ol className="ml-2">
          {events.map((event, index) => (
            <li
              key={event.id}
              data-meeting-id={event.meetingId || undefined}
              className={`relative border-l-2 pb-5 pl-5 md:pl-6 ${index === events.length - 1 ? "border-transparent" : "border-black/20"}`}
            >
              {index === events.length - 1 && index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 -left-0.5 h-6 border-l-2 border-black/20"
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute top-5 -left-[7px] size-3 ${event.isUnfreeze ? "bg-brand-primary rotate-45" : "rounded-full bg-black"}`}
              />
              <article className="min-w-0 overflow-hidden rounded-lg border border-black/20">
                <header className="flex flex-wrap items-center justify-between gap-3 bg-black/[0.03] px-4 py-4 md:px-5">
                  <div className="min-w-0 space-y-2">
                    <h3 className="font-bold">
                      {event.isUnfreeze && (
                        <span className="text-brand-primary mr-1">
                          【解凍案】
                        </span>
                      )}
                      {event.meetingRecordUrl ? (
                        <a
                          href={event.meetingRecordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-primary underline decoration-1 underline-offset-4"
                        >
                          {event.label}
                          <span className="ml-2 text-xs font-normal">
                            會議記錄 ↗
                          </span>
                        </a>
                      ) : (
                        event.label
                      )}
                    </h3>
                    {event.title && (
                      <p className="text-sm text-neutral-500">{event.title}</p>
                    )}
                  </div>
                  {event.historicalProposalId && (
                    <NavLink
                      to={`/budget/${event.historicalProposalId}`}
                      className="shrink-0 rounded border border-black px-2 py-1 text-xs underline"
                    >
                      看版本變更
                    </NavLink>
                  )}
                </header>
                {event.excerpts.map((entry) => (
                  <DiscussionExcerpt
                    key={entry.id}
                    entry={entry}
                    url={event.meetingRecordUrl}
                    initiallyOpen={entry.id === firstExcerptId}
                  />
                ))}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
