import {
  eachDayOfInterval,
  endOfMonth,
  format,
  getDay,
  isSameDay,
  isToday,
  parseISO,
  startOfMonth,
  startOfToday,
  addMonths,
  subMonths,
} from 'date-fns'
import { useState } from 'react'
import { clsx } from 'clsx'
import type { ClubEvent } from '@/content/calendar'

type CalendarGridProps = {
  events: ClubEvent[]
  onSelectDate: (date: Date | null) => void
  selectedDate: Date | null
}

const colStartClasses = [
  '',
  'col-start-2',
  'col-start-3',
  'col-start-4',
  'col-start-5',
  'col-start-6',
  'col-start-7',
]

export function CalendarGrid({ events, onSelectDate, selectedDate }: CalendarGridProps) {
  const today = startOfToday()
  const [currentMonth, setCurrentMonth] = useState(format(today, 'MMM-yyyy'))
  const firstDayCurrentMonth = parseISO(currentMonth)

  const days = eachDayOfInterval({
    start: startOfMonth(firstDayCurrentMonth),
    end: endOfMonth(firstDayCurrentMonth),
  })

  function previousMonth() {
    const firstDayNextMonth = subMonths(firstDayCurrentMonth, 1)
    setCurrentMonth(format(firstDayNextMonth, 'MMM-yyyy'))
    onSelectDate(null)
  }

  function nextMonth() {
    const firstDayNextMonth = addMonths(firstDayCurrentMonth, 1)
    setCurrentMonth(format(firstDayNextMonth, 'MMM-yyyy'))
    onSelectDate(null)
  }

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <h3 className="calendar-title">
          {format(firstDayCurrentMonth, 'MMMM yyyy')}
        </h3>
        <div className="calendar-nav">
          <button
            type="button"
            onClick={previousMonth}
            className="calendar-nav-btn"
          >
            <span className="sr-only">Previous month</span>
            ←
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="calendar-nav-btn"
          >
            <span className="sr-only">Next month</span>
            →
          </button>
        </div>
      </div>

      <div className="calendar-days-header">
        <div>S</div>
        <div>M</div>
        <div>T</div>
        <div>W</div>
        <div>T</div>
        <div>F</div>
        <div>S</div>
      </div>

      <div className="calendar-grid">
        {days.map((day, dayIdx) => {
          const dayEvents = events.filter((event) => isSameDay(parseISO(event.date), day))
          const hasEvents = dayEvents.length > 0
          const isSelected = selectedDate && isSameDay(day, selectedDate)

          return (
            <div
              key={day.toString()}
              className={clsx(
                dayIdx === 0 && colStartClasses[getDay(day)],
                'calendar-day-wrapper'
              )}
            >
              <button
                type="button"
                onClick={() => onSelectDate(day)}
                className={clsx(
                  'calendar-day',
                  isSelected && 'selected',
                  isToday(day) && !isSelected && 'today',
                  hasEvents && !isSelected && 'has-event'
                )}
              >
                <time dateTime={format(day, 'yyyy-MM-dd')}>{format(day, 'd')}</time>
                {hasEvents && (
                  <div className="event-dots">
                    {dayEvents.map((event) => (
                      <div key={event.id} className="event-dot" />
                    ))}
                  </div>
                )}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
