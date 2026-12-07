export function formatDate(dateValue) {
  if (!dateValue) {
    return "N/A";
  }

  return new Date(dateValue).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(dateValue) {
  if (!dateValue) {
    return "N/A";
  }

  return new Date(dateValue).toLocaleTimeString("en-PH", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDateTime(dateValue) {
  if (!dateValue) {
    return "N/A";
  }

  return `${formatDate(dateValue)} ${formatTime(dateValue)}`;
}

const pad2 = (value) => String(value).padStart(2, "0");

// Uses the phone's local date. toISOString() is UTC, which in the Philippines (UTC+8)
// returns yesterday's date for anything filed before 8:00 AM.
export function getTodayDate() {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

export function getCurrentTime() {
  const now = new Date();
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
}

// Returns an error message, or "" when the value is a real YYYY-MM-DD date not in the future.
export function validateReportDate(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) {
    return "Use the format YYYY-MM-DD (e.g. 2026-11-25).";
  }

  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return "Please enter a real calendar date.";
  }

  if (text > getTodayDate()) {
    return "The incident date cannot be in the future.";
  }

  return "";
}

// Returns an error message, or "" when the value is a valid 24-hour HH:MM time.
export function validateReportTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(value || "").trim())
    ? ""
    : "Use 24-hour HH:MM format (e.g. 09:30 or 18:45).";
}

export function startOfWeek(dateValue) {
  const date = new Date(dateValue);
  date.setHours(0, 0, 0, 0);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff));
}

export function isWithinCurrentWeek(dateValue) {
  const now = new Date();
  const start = startOfWeek(now);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  const target = new Date(dateValue);
  return target >= start && target < end;
}

export function isWithinCurrentMonth(dateValue) {
  const now = new Date();
  const target = new Date(dateValue);
  return target.getMonth() === now.getMonth() && target.getFullYear() === now.getFullYear();
}

export function isWithinCurrentYear(dateValue) {
  const now = new Date();
  const target = new Date(dateValue);
  return target.getFullYear() === now.getFullYear();
}
