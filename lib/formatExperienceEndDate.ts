import moment from "moment";

/** Formats work-history end dates; ISO dates render as "MMM YYYY", ongoing roles as "Present". */
export function formatExperienceEndDate(endDate: string): string {
  if (endDate.toLowerCase() === "present") {
    return "Present";
  }
  return moment(endDate).format("MMM YYYY");
}