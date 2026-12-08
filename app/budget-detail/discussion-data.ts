export type DiscussionBlock =
  | {
      type: "paragraph";
      paragraph_id: string;
      text: string;
      images?: string[];
      source_url?: string;
    }
  | {
      type: "omission";
      marker: "⋯⋯";
      reason: string;
    };

export interface DiscussionEntry {
  id: string;
  committee: string;
  caseNumber: string;
  outcome: string | null;
  outcomeConfirmation: string;
  meeting: {
    id: string;
    meetingDate?: string | null;
    location?: string | null;
    meetingRecordUrl?: string | null;
    displayName?: string | null;
  };
  blocks: DiscussionBlock[];
}

export function excerptReadingInfo(entry: DiscussionEntry) {
  const paragraphs = entry.blocks.filter((block) => block.type === "paragraph");
  const textLength = paragraphs.reduce(
    (total, block) => total + block.text.length,
    0
  );
  return {
    paragraphCount: paragraphs.length,
    isLong: paragraphs.length > 5 || textLength > 1200,
    previewText: paragraphs.at(-1)?.text ?? "",
  };
}

export function safeSourceUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  try {
    const url = new URL(value);
    if (["https:", "http:"].includes(url.protocol)) return url.href;
  } catch {
    // Incomplete source links remain plain text until corrected in the CMS.
  }
}

// JSON is validated in the CMS; also check it at the display boundary.
export function discussionEntries(records: unknown): DiscussionEntry[] {
  if (!Array.isArray(records)) return [];
  return records
    .flatMap((record) => {
      if (
        !record ||
        typeof record.id !== "string" ||
        !record.meeting ||
        !Array.isArray(record.excerpt?.blocks)
      )
        return [];
      const blocks = record.excerpt.blocks.filter(
        (block: DiscussionBlock) =>
          block &&
          ((block.type === "paragraph" && typeof block.text === "string") ||
            (block.type === "omission" && block.marker === "⋯⋯"))
      );
      if (
        !blocks.some(
          (block: DiscussionBlock) =>
            block.type === "paragraph" && block.text.trim()
        )
      )
        return [];
      return [{ ...record, blocks } as DiscussionEntry];
    })
    .sort((a, b) => {
      const dateA = Date.parse(a.meeting.meetingDate ?? "");
      const dateB = Date.parse(b.meeting.meetingDate ?? "");
      return (
        (Number.isFinite(dateA) ? dateA : Infinity) -
          (Number.isFinite(dateB) ? dateB : Infinity) ||
        a.id.localeCompare(b.id)
      );
    });
}

export function meetingLabel(entry: Pick<DiscussionEntry, "meeting">): string {
  const date = entry.meeting.meetingDate;
  const parsed = date ? new Date(date) : undefined;
  const day =
    parsed && Number.isFinite(parsed.getTime())
      ? new Intl.DateTimeFormat("zh-TW", {
          timeZone: "Asia/Taipei",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(parsed)
      : "";
  const stage = (
    {
      committee: "委員會審議",
      negotiation: "黨團協商",
      plenary: "院會",
    } as Record<string, string>
  )[entry.meeting.location ?? ""];
  return [day, stage || entry.meeting.displayName || "會議記錄"]
    .filter(Boolean)
    .join("｜");
}
