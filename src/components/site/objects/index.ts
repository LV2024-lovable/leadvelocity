import type { ComponentType } from "react";
import type { ObjectFallbackKind } from "@/content/objects";
import { StackToList } from "./StackToList";
import { PlanDocument } from "./PlanDocument";
import {
  InboxObject, ClockObject, CheckObject, QuoteDocumentObject, ChatObject, FollowUpObject, BarChartObject, CalendarObject,
} from "./IconObjects";

/** CSS/SVG-basis per `fallback` uit src/content/objects.ts. */
export const objectFallbacks: Record<ObjectFallbackKind, ComponentType> = {
  "stack-to-list": StackToList,
  "plan-document": PlanDocument,
  inbox: InboxObject,
  clock: ClockObject,
  check: CheckObject,
  "quote-document": QuoteDocumentObject,
  chat: ChatObject,
  "follow-up": FollowUpObject,
  "bar-chart": BarChartObject,
  calendar: CalendarObject,
};
