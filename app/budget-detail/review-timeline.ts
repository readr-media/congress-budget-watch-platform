import type { TimelineItem } from "./helpers";
import {
  discussionEntries,
  meetingLabel,
  safeSourceUrl,
  type DiscussionEntry,
} from "./discussion-data";

export interface ReviewEvent {
  id: string;
  meetingId: string;
  label: string;
  title?: string;
  meetingDate?: string | null;
  meetingRecordUrl?: string;
  historicalProposalId?: string;
  isUnfreeze?: boolean;
  excerpts: DiscussionEntry[];
}

// Match by actual Meeting ID only: different meetings on the same date stay separate.
export function buildReviewTimeline(
  timeline: TimelineItem[],
  records: unknown
): ReviewEvent[] {
  const events = new Map<string, ReviewEvent>();
  for (const item of timeline) {
    const meetingId = String(item.id);
    const key = `meeting:${meetingId}`;
    const existing = events.get(key);
    events.set(key, {
      id: key,
      meetingId,
      label: item.meetingDate
        ? meetingLabel({
            meeting: {
              id: meetingId,
              meetingDate: item.meetingDate,
              location: item.location,
              displayName: item.title,
            },
          })
        : `${item.date}｜${item.title}`,
      title: item.location ? item.title : undefined,
      meetingDate: item.meetingDate,
      meetingRecordUrl:
        safeSourceUrl(item.meetingRecordUrl) || existing?.meetingRecordUrl,
      historicalProposalId:
        item.historicalProposalId || existing?.historicalProposalId,
      isUnfreeze: item.isUnfreeze || existing?.isUnfreeze,
      excerpts: existing?.excerpts || [],
    });
  }
  for (const entry of discussionEntries(records)) {
    // Unknown Meeting IDs belong only to the explicitly labelled preview, never a date-based guess.
    const key = entry.meeting.id
      ? `meeting:${entry.meeting.id}`
      : `excerpt:${entry.id}`;
    let event = events.get(key);
    if (!event) {
      event = {
        id: key,
        meetingId: entry.meeting.id,
        label: meetingLabel(entry),
        meetingDate: entry.meeting.meetingDate,
        meetingRecordUrl: safeSourceUrl(entry.meeting.meetingRecordUrl),
        excerpts: [],
      };
      events.set(key, event);
    }
    // A cached legacy proposal response can lack metadata now available from
    // the related Meeting; fill gaps without replacing existing history.
    event.meetingRecordUrl ||= safeSourceUrl(entry.meeting.meetingRecordUrl);
    if (
      !Number.isFinite(Date.parse(event.meetingDate ?? "")) &&
      Number.isFinite(Date.parse(entry.meeting.meetingDate ?? ""))
    ) {
      event.meetingDate = entry.meeting.meetingDate;
      event.label = meetingLabel(entry);
    }
    if (!event.excerpts.some((excerpt) => excerpt.id === entry.id))
      event.excerpts.push(entry);
  }
  return [...events.values()].sort((a, b) => {
    const first = Date.parse(a.meetingDate ?? ""),
      second = Date.parse(b.meetingDate ?? "");
    return (
      (Number.isFinite(first) ? first : Infinity) -
      (Number.isFinite(second) ? second : Infinity)
    );
  });
}
