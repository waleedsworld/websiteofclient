"use client"

import { useEffect, useState } from "react"
import { Clock, Phone } from "lucide-react"
import { RESTAURANT } from "@/lib/restaurant"

/**
 * Live "Open now / Closed" status pill.
 *
 * Shahi Dera is in Lakemba, Sydney, so opening hours are evaluated against
 * Australia/Sydney wall-clock time regardless of where the visitor is browsing
 * from. The pill re-computes every 30s and tells the visitor, at a glance,
 * whether the kitchen is open right now and when the status next changes.
 *
 * Weekly schedule (mirrors RESTAURANT.hours):
 *   Mon–Fri  08:00 – 23:00
 *   Sat–Sun  08:00 – 24:00 (closes at midnight)
 */

// Minutes-after-midnight open/close windows per weekday (0 = Sunday).
const SCHEDULE: Record<number, { open: number; close: number }> = {
  0: { open: 8 * 60, close: 24 * 60 }, // Sunday
  1: { open: 8 * 60, close: 23 * 60 }, // Monday
  2: { open: 8 * 60, close: 23 * 60 },
  3: { open: 8 * 60, close: 23 * 60 },
  4: { open: 8 * 60, close: 23 * 60 },
  5: { open: 8 * 60, close: 23 * 60 }, // Friday
  6: { open: 8 * 60, close: 24 * 60 }, // Saturday
}

const DAY_LABEL = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

function formatTime(totalMinutes: number): string {
  // Normalise 24:00 -> midnight for display.
  const m = totalMinutes % (24 * 60)
  const h24 = Math.floor(m / 60)
  const min = m % 60
  const period = h24 >= 12 ? "PM" : "AM"
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return min === 0 ? `${h12} ${period}` : `${h12}:${String(min).padStart(2, "0")} ${period}`
}

interface Status {
  open: boolean
  message: string
}

function computeStatus(now: Date): Status {
  // Read the current Sydney wall-clock time (day-of-week + minutes) so the
  // status is correct for the restaurant, not the visitor's local zone.
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now)

  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon"
  let hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0")
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0")
  if (hour === 24) hour = 0 // some engines emit "24" at midnight

  const day = DAY_LABEL.indexOf(weekdayStr)
  const nowMin = hour * 60 + minute
  const today = SCHEDULE[day]

  if (today && nowMin >= today.open && nowMin < today.close) {
    return { open: true, message: `Open now · closes ${formatTime(today.close)}` }
  }

  // Closed — find the next opening within the next 7 days.
  for (let ahead = 0; ahead < 8; ahead++) {
    const d = (day + ahead) % 7
    const slot = SCHEDULE[d]
    if (!slot) continue
    if (ahead === 0 && nowMin < slot.open) {
      return { open: false, message: `Closed · opens ${formatTime(slot.open)}` }
    }
    if (ahead > 0) {
      const dayName = ahead === 1 ? "tomorrow" : DAY_LABEL[d]
      return { open: false, message: `Closed · opens ${dayName} ${formatTime(slot.open)}` }
    }
  }
  return { open: false, message: "Closed" }
}

export function OpenStatus() {
  const [status, setStatus] = useState<Status | null>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const update = () => setStatus(computeStatus(new Date()))
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])

  // Render nothing until the first client-side computation to avoid any
  // server/client hydration mismatch (status is time-dependent).
  if (!status) return null

  return (
    <div className="fixed bottom-4 left-4 z-[60] print:hidden">
      <div
        className={[
          "rounded-full backdrop-blur-md border shadow-lg transition-all duration-300",
          status.open
            ? "bg-[#00A63E]/15 border-[#00A63E]/50"
            : "bg-black/60 border-white/15",
          expanded ? "px-4 py-3" : "px-3.5 py-2",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={`${status.message}. Tap for hours.`}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            {status.open && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00A63E] opacity-75" />
            )}
            <span
              className={[
                "relative inline-flex h-2.5 w-2.5 rounded-full",
                status.open ? "bg-[#00A63E]" : "bg-gray-400",
              ].join(" ")}
            />
          </span>
          <span
            className={[
              "text-sm font-medium whitespace-nowrap",
              status.open ? "text-white" : "text-gray-200",
            ].join(" ")}
          >
            {status.message}
          </span>
        </button>

        {expanded && (
          <div className="mt-3 border-t border-white/10 pt-3 space-y-2 text-xs text-gray-300 w-56">
            <div className="flex items-start gap-2">
              <Clock className="w-3.5 h-3.5 text-[#00A63E] mt-0.5 flex-shrink-0" />
              <div>
                <p>{RESTAURANT.hours.weekdays}</p>
                <p>{RESTAURANT.hours.weekends}</p>
              </div>
            </div>
            <a
              href={RESTAURANT.phoneHref}
              className="flex items-center gap-2 text-[#00A63E] font-medium hover:text-[#008A35] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 flex-shrink-0" />
              {RESTAURANT.phone}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
