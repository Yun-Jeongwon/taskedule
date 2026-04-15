export function toDateOnly(value: string) {
  return value.includes("T") ? value.split("T")[0] : value;
}

export function toTimeOnly(value: string) {
  if (!value.includes("T")) return "";
  return value.split("T")[1]?.slice(0, 5) ?? "";
}

export function toDateTimeLocal(value: string) {
  if (!value) return "";
  return value.includes("T") ? value.slice(0, 16) : `${value}T09:00`;
}

export function fromDateAndTime(date: string, time: string) {
  const safeDate = date || "2026-04-15";
  const safeTime = time || "09:00";
  return `${safeDate}T${safeTime}:00+09:00`;
}

export function toDateTimeDisplay(value: string) {
  if (!value) return "";

  if (value.includes("T")) {
    const [date, timePart] = value.split("T");
    return `${date} ${timePart.slice(0, 5)}`;
  }

  return value;
}

export function getApproxDurationParts(startValue: string, endValue: string) {
  const start = new Date(startValue);
  const end = new Date(endValue);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { weeks: 0, days: 0, totalDays: 0 };
  }

  const diffMs = Math.max(0, end.getTime() - start.getTime());
  const totalDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;

  return { weeks, days, totalDays };
}
