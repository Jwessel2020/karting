import { useState } from 'react'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'
import { Tag } from '@/components/common/Tag'
import { type ClubEvent, upcomingEvents } from '@/content/calendar'

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  // Find events for the current view
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate })

  const eventsInMonth = upcomingEvents.filter((event) =>
    isSameMonth(parseISO(event.date), currentDate)
  )

  const eventsOnSelectedDate = selectedDate
    ? upcomingEvents.filter((event) => isSameDay(parseISO(event.date), selectedDate))
    : []

  const displayEvents = selectedDate ? eventsOnSelectedDate : eventsInMonth

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

  const hasEvent = (date: Date) =>
    upcomingEvents.some((event) => isSameDay(parseISO(event.date), date))

  return (
    <div className="calendar-container">
      <div className="calendar-grid-wrapper">
        <div className="calendar-header">
          <button onClick={prevMonth} className="nav-btn" aria-label="Previous month">
            ←
          </button>
          <h3>{format(currentDate, 'MMMM yyyy')}</h3>
          <button onClick={nextMonth} className="nav-btn" aria-label="Next month">
            →
          </button>
        </div>

        <div className="days-header">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
            <div key={day} className="day-label">
              {day}
            </div>
          ))}
        </div>

        <div className="days-grid">
          {calendarDays.map((day) => {
            const isSelected = selectedDate && isSameDay(day, selectedDate)
            const isCurrentMonth = isSameMonth(day, currentDate)
            const isEventDay = hasEvent(day)

            return (
              <button
                key={day.toString()}
                onClick={() => {
                  setSelectedDate(isSelected ? null : day)
                }}
                className={clsx(
                  'day-cell',
                  !isCurrentMonth && 'other-month',
                  isSelected && 'selected',
                  isEventDay && 'has-event'
                )}
              >
                <span>{format(day, 'd')}</span>
                {isEventDay && <span className="event-dot" />}
              </button>
            )
          })}
        </div>
        
        <div className="calendar-legend">
            <span className="legend-dot" /> Event
        </div>
      </div>

      <div className="calendar-events-list">
        <div className="events-header">
            <h4>
                {selectedDate 
                    ? `Events on ${format(selectedDate, 'MMM d')}` 
                    : `Events in ${format(currentDate, 'MMMM')}`
                }
            </h4>
            {selectedDate && (
                <button onClick={() => setSelectedDate(null)} className="clear-btn">
                    View all month
                </button>
            )}
        </div>
        
        <div className="events-scroll">
            <AnimatePresence mode="wait">
            {displayEvents.length > 0 ? (
                <motion.div
                key={selectedDate ? selectedDate.toISOString() : currentDate.toISOString()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="events-stack"
                >
                {displayEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
                </motion.div>
            ) : (
                <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="no-events"
                >
                <p>No events scheduled for this {selectedDate ? 'day' : 'month'}.</p>
                </motion.div>
            )}
            </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function EventCard({ event }: { event: ClubEvent }) {
    return (
        <article className="mini-event-card">
            <div className="mini-event-date">
                <span className="day">{format(parseISO(event.date), 'dd')}</span>
                <span className="month">{format(parseISO(event.date), 'MMM')}</span>
            </div>
            <div className="mini-event-content">
                <h5>{event.title}</h5>
                <div className="mini-tags">
                    {event.tags.map(tag => <Tag key={tag} label={tag} />)}
                </div>
                <p className="location">{event.location}</p>
                <p className="desc">{event.description}</p>
                {event.link && (
                    <a href={event.link} target="_blank" rel="noreferrer" className="text-link">
                        Details →
                    </a>
                )}
            </div>
        </article>
    )
}
