import { Link } from "react-router";
import { localized, useLanguage, type Localized } from "../i18n";
import { useAppState } from "../appState";
import { toDateOnly } from "../dateUtils";

type CalendarDay = {
  date: number;
  dateKey: string;
  month: "prev" | "current" | "next";
  isToday?: boolean;
};

type MultiDayEvent = {
  id: string;
  title: Localized<string>;
  startDate: string;
  endDate: string;
  colorClass: string;
};

type TimedEvent = {
  id: string;
  title: Localized<string>;
  date: string;
  time: string;
};

type PositionedEvent = MultiDayEvent & {
  startIndex: number;
  endIndex: number;
  lane: number;
};

type EventSegment = PositionedEvent & {
  startColumn: number;
  span: number;
  isStart: boolean;
  isEnd: boolean;
};

export default function Calendar() {
  const { locale, pick, t } = useLanguage();
  const { activeProjects } = useAppState();

  const weekDays = [
    localized("월", "Mon"),
    localized("화", "Tue"),
    localized("수", "Wed"),
    localized("목", "Thu"),
    localized("금", "Fri"),
    localized("토", "Sat"),
    localized("일", "Sun"),
  ];

  const calendarDays: CalendarDay[] = [
    { date: 31, dateKey: "2026-03-31", month: "prev" },
    { date: 1, dateKey: "2026-04-01", month: "current" },
    { date: 2, dateKey: "2026-04-02", month: "current" },
    { date: 3, dateKey: "2026-04-03", month: "current" },
    { date: 4, dateKey: "2026-04-04", month: "current" },
    { date: 5, dateKey: "2026-04-05", month: "current" },
    { date: 6, dateKey: "2026-04-06", month: "current" },
    { date: 7, dateKey: "2026-04-07", month: "current" },
    { date: 8, dateKey: "2026-04-08", month: "current" },
    { date: 9, dateKey: "2026-04-09", month: "current" },
    { date: 10, dateKey: "2026-04-10", month: "current" },
    { date: 11, dateKey: "2026-04-11", month: "current" },
    { date: 12, dateKey: "2026-04-12", month: "current" },
    { date: 13, dateKey: "2026-04-13", month: "current" },
    { date: 14, dateKey: "2026-04-14", month: "current", isToday: true },
    { date: 15, dateKey: "2026-04-15", month: "current" },
    { date: 16, dateKey: "2026-04-16", month: "current" },
    { date: 17, dateKey: "2026-04-17", month: "current" },
    { date: 18, dateKey: "2026-04-18", month: "current" },
    { date: 19, dateKey: "2026-04-19", month: "current" },
    { date: 20, dateKey: "2026-04-20", month: "current" },
    { date: 21, dateKey: "2026-04-21", month: "current" },
    { date: 22, dateKey: "2026-04-22", month: "current" },
    { date: 23, dateKey: "2026-04-23", month: "current" },
    { date: 24, dateKey: "2026-04-24", month: "current" },
    { date: 25, dateKey: "2026-04-25", month: "current" },
    { date: 26, dateKey: "2026-04-26", month: "current" },
    { date: 27, dateKey: "2026-04-27", month: "current" },
    { date: 28, dateKey: "2026-04-28", month: "current" },
    { date: 29, dateKey: "2026-04-29", month: "current" },
    { date: 30, dateKey: "2026-04-30", month: "current" },
    { date: 1, dateKey: "2026-05-01", month: "next" },
    { date: 2, dateKey: "2026-05-02", month: "next" },
    { date: 3, dateKey: "2026-05-03", month: "next" },
    { date: 4, dateKey: "2026-05-04", month: "next" },
  ];

  const colorClasses = ["bg-blue-600", "bg-purple-600", "bg-green-600", "bg-red-600"];

  const multiDayEvents: MultiDayEvent[] = activeProjects.map((project, index) => ({
    id: project.id,
    title: project.title,
    startDate: toDateOnly(project.startDate),
    endDate: toDateOnly(project.endDate),
    colorClass: colorClasses[index % colorClasses.length],
  }));

  const timedEvents: TimedEvent[] = activeProjects.map((project) => ({
    id: `${project.id}-start`,
    title: project.title,
    date: toDateOnly(project.startDate),
    time: "09:00",
  }));

  const upcomingSchedules = activeProjects.slice(0, 3).map((project) => ({
    id: project.id,
    title: project.title,
    date: localized(toDateOnly(project.startDate), toDateOnly(project.startDate)),
    time: "09:00",
    participants: Array.from({ length: project.participantCount }, (_, index) => `member-${project.id}-${index}`),
  }));

  const dateIndexMap = calendarDays.reduce<Record<string, number>>((map, day, index) => {
    map[day.dateKey] = index;
    return map;
  }, {});

  const positionedEvents = multiDayEvents
    .map((event) => ({
      ...event,
      startIndex: dateIndexMap[event.startDate],
      endIndex: dateIndexMap[event.endDate],
    }))
    .filter(
      (event): event is Omit<PositionedEvent, "lane"> =>
        event.startIndex !== undefined && event.endIndex !== undefined,
    )
    .sort((a, b) => a.startIndex - b.startIndex || a.endIndex - b.endIndex)
    .reduce<PositionedEvent[]>((events, event) => {
      const occupiedUntilByLane = events.reduce<number[]>((lanes, existingEvent) => {
        lanes[existingEvent.lane] = Math.max(lanes[existingEvent.lane] ?? -1, existingEvent.endIndex);
        return lanes;
      }, []);

      let lane = 0;
      while ((occupiedUntilByLane[lane] ?? -1) >= event.startIndex) {
        lane += 1;
      }

      events.push({ ...event, lane });
      return events;
    }, []);

  const weeks = Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, weekIndex) =>
    calendarDays.slice(weekIndex * 7, weekIndex * 7 + 7),
  );

  const timedEventsByDate = timedEvents.reduce<Record<string, TimedEvent[]>>((map, event) => {
    if (!map[event.date]) {
      map[event.date] = [];
    }

    map[event.date].push(event);
    return map;
  }, {});

  const weekSegmentsByIndex = weeks.reduce<Record<number, EventSegment[]>>((segmentsByWeek, _week, weekIndex) => {
    const weekStartIndex = weekIndex * 7;
    const weekEndIndex = weekStartIndex + 6;

    const segments = positionedEvents.flatMap<EventSegment>((event) => {
      if (event.endIndex < weekStartIndex || event.startIndex > weekEndIndex) {
        return [];
      }

      const segmentStartIndex = Math.max(event.startIndex, weekStartIndex);
      const segmentEndIndex = Math.min(event.endIndex, weekEndIndex);

      return [
        {
          ...event,
          startColumn: segmentStartIndex - weekStartIndex,
          span: segmentEndIndex - segmentStartIndex + 1,
          isStart: segmentStartIndex === event.startIndex,
          isEnd: segmentEndIndex === event.endIndex,
        },
      ];
    });

    segmentsByWeek[weekIndex] = segments;
    return segmentsByWeek;
  }, {});

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("일정", "Calendar")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("협업 프로젝트 일정", "Collaboration Project Schedules")}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-neutral-900">{t("2026년 4월", "April 2026")}</h2>
              <div className="flex gap-2">
                <button className="px-4 py-2 border-2 border-neutral-300 rounded hover:bg-neutral-50">
                  ← {t("이전", "Prev")}
                </button>
                <button className="px-4 py-2 border-2 border-neutral-300 rounded hover:bg-neutral-50">
                  {t("다음", "Next")} →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {weekDays.map((day) => (
                <div
                  key={day.en}
                  className="p-2 text-center border-b-2 border-neutral-300 bg-neutral-50"
                >
                  <div className="text-sm font-bold text-neutral-900">{pick(day)}</div>
                </div>
              ))}
            </div>

            <div className="space-y-1">
              {weeks.map((week, weekIndex) => {
                const segments = weekSegmentsByIndex[weekIndex] ?? [];
                const laneCount =
                  segments.length > 0 ? Math.max(...segments.map((segment) => segment.lane)) + 1 : 0;

                return (
                  <div key={weekIndex} className="relative">
                    <div className="grid grid-cols-7 gap-1">
                      {week.map((day) => {
                        const dayEvents = timedEventsByDate[day.dateKey] ?? [];

                        return (
                          <div
                            key={day.dateKey}
                            className={`min-h-32 border border-neutral-200 p-2 ${
                              day.month !== "current" ? "bg-neutral-50 opacity-50" : "bg-white"
                            } ${day.isToday ? "border-2 border-neutral-900" : ""}`}
                          >
                            <div
                              className={`text-sm mb-1 ${
                                day.isToday ? "font-bold text-neutral-900" : "text-neutral-600"
                              }`}
                            >
                              {day.date}
                            </div>

                            {laneCount > 0 && (
                              <div
                                className="mb-2"
                                style={{ height: `${laneCount * 24}px` }}
                                aria-hidden="true"
                              />
                            )}

                            <div className="space-y-1">
                              {dayEvents.map((event) => (
                                <Link key={event.id} to={`/projects/${event.id.split("-")[0]}`}>
                                  <div className="bg-neutral-900 text-white text-xs p-1 rounded hover:bg-neutral-700">
                                    <div className="font-medium truncate">{event.time}</div>
                                    <div className="truncate">{pick(event.title)}</div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {laneCount > 0 && (
                      <div className="pointer-events-none absolute inset-x-0 top-7">
                        <div
                          className="grid grid-cols-7 gap-1"
                          style={{ gridTemplateRows: `repeat(${laneCount}, 24px)` }}
                        >
                          {segments.map((segment) => (
                            <Link
                              key={`${segment.id}-${weekIndex}`}
                              to={`/projects/${segment.id}`}
                              className={`pointer-events-auto ${segment.colorClass} flex h-5 items-center overflow-hidden px-2 text-xs font-medium text-white hover:opacity-85 ${
                                segment.isStart ? "rounded-l-md" : ""
                              } ${segment.isEnd ? "rounded-r-md" : ""}`}
                              style={{
                                gridColumn: `${segment.startColumn + 1} / span ${segment.span}`,
                                gridRow: `${segment.lane + 1}`,
                                alignSelf: "center",
                              }}
                            >
                              {segment.isStart && (
                                <span className="truncate">{pick(segment.title)}</span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        <div className="col-span-1">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <h2 className="text-lg font-bold text-neutral-900 mb-1">
              {t("다가오는 일정", "Upcoming Schedules")}
            </h2>
            <div className="space-y-4">
              {upcomingSchedules.map((schedule) => (
                <Link key={schedule.id} to={`/projects/${schedule.id}`}>
                  <div className="p-4 border border-neutral-300 hover:border-neutral-900">
                    <p className="font-medium text-sm text-neutral-900 mb-1">{pick(schedule.title)}</p>
                    <p className="text-xs text-neutral-600 mb-2">
                      {locale === "ko"
                        ? `${pick(schedule.date)} ${schedule.time}`
                        : `${pick(schedule.date)} at ${schedule.time}`}
                    </p>
                    <div className="flex items-center gap-1">
                      {schedule.participants.map((participant, i) => (
                        <div
                          key={`${participant}-${i}`}
                          className="w-6 h-6 bg-neutral-300 rounded-full flex-shrink-0"
                        />
                      ))}
                      <span className="text-xs text-neutral-500 ml-1">
                        {locale === "ko"
                          ? `${schedule.participants.length}명 참여`
                          : `${schedule.participants.length} participants`}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
