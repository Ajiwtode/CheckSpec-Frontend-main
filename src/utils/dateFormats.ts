/**
 * Converts ISO date string to DD/MM/YYYY format
 * @param {Date} isoDate - ISO date string, e.g., "2025-09-23T06:12:34.124916Z"
 * @returns {string} Formatted date, e.g., "23/09/2025"
 */
export const formatDateToDDMMYYYY = (isoDate: Date) => {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};


export const timeAgo = (inputDate: Date) => {
    const now:any = new Date();
    const date:any = new Date(inputDate); // ensure it's a Date object
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
        return `${diffInSeconds} sec ago`;
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        return `${diffInMinutes} min ago`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        return `${diffInHours} hr ago`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
}


/**
 * Convert a date string (e.g. from API) into the user's local time string.
 * Example input: "2025-11-13T10:30:12Z"
 * Example output (Australia/Sydney): "21:30:12"
 */
export function getLocalTimeOnly(
    dateString: string,
    locale: string = 'en-AU',
    timeZone: string = Intl.DateTimeFormat().resolvedOptions().timeZone
  ): string {
    if (!dateString) return '';
  
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid date';
  
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,  // set to true if you want AM/PM format
      timeZone,
    }).format(date);
  }
  