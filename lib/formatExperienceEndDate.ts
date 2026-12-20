import moment from 'moment';

/** Formats résumé end dates for the Experience section UI. */
export function formatExperienceEndDate(endDate: string): string {
  if (endDate.toLowerCase() === 'present') {
    return 'Present';
  }
  return moment(endDate).format('MMM YYYY');
}