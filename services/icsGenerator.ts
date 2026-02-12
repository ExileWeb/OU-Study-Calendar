
import { Deadline } from "../types";

export const generateICS = (deadlines: Deadline[]): string => {
  const formatDate = (date: string, time: string) => {
    // Input: 2023-10-25, 12:00
    // Output: 20231025T120000Z (simplified UTC)
    const cleanDate = date.replace(/-/g, '');
    const cleanTime = time.replace(/:/g, '');
    return `${cleanDate}T${cleanTime}00Z`;
  };

  let icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//OU Deadline Converter//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  deadlines.forEach((dl) => {
    const start = formatDate(dl.date, dl.time);
    // End is 1 hour later for a "deadline" event
    const end = formatDate(dl.date, dl.time); 

    icsLines.push('BEGIN:VEVENT');
    icsLines.push(`UID:${dl.id}@oudeadlineconverter.app`);
    icsLines.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`);
    icsLines.push(`DTSTART:${start}`);
    icsLines.push(`DTEND:${end}`);
    icsLines.push(`SUMMARY:${dl.moduleCode ? `[${dl.moduleCode}] ` : ''}${dl.title}`);
    icsLines.push(`DESCRIPTION:${dl.description.replace(/\n/g, '\\n')}`);
    icsLines.push('STATUS:CONFIRMED');
    icsLines.push('TRANSP:OPAQUE');
    icsLines.push('END:VEVENT');
  });

  icsLines.push('END:VCALENDAR');

  return icsLines.join('\r\n');
};

export const downloadICSFile = (content: string, filename: string = 'ou-deadlines.ics') => {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
