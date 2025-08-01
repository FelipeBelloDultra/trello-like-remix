const MS_IN_SECOND = 1000;
const SECONDS_IN_MINUTE = 60;
const MINUTES_IN_HOUR = 60;
const HOURS_IN_DAY = 24;

const MS_IN_MINUTE = SECONDS_IN_MINUTE * MS_IN_SECOND;
const MS_IN_HOUR = MINUTES_IN_HOUR * MS_IN_MINUTE;
const MS_IN_DAY = HOURS_IN_DAY * MS_IN_HOUR;

export const MS = {
  second: MS_IN_SECOND,
  minute: MS_IN_MINUTE,
  hour: MS_IN_HOUR,
  day: MS_IN_DAY,
} as const;

export type TimeUnit = keyof typeof MS;

export const timeToMs = (value: number, unit: TimeUnit): number => value * MS[unit];
export const secondsToMs = (seconds: number) => timeToMs(seconds, "second");
export const minutesToMs = (minutes: number) => timeToMs(minutes, "minute");
export const hoursToMs = (hours: number) => timeToMs(hours, "hour");
export const daysToMs = (days: number) => timeToMs(days, "day");
