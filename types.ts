
export interface Deadline {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  description: string;
  moduleCode?: string;
}

export interface ParsingResult {
  deadlines: Omit<Deadline, 'id'>[];
}
