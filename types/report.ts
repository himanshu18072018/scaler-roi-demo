export interface LeadFormValues {
  name: string;
  email: string;
  phone: string;
  currentRole: string;
  yearsOfExperience: string;
  currentSalary: string;
  targetRoles: string;
}

export interface CareerSnapshot {
  name: string;
  email: string;
  phone: string;
  currentRole: string;
  yearsOfExperience: string;
  currentSalary: string;
  targetRoles?: string;
}

export interface RoiSummary {
  projectedSalary: string;
  expectedHike: string;
  paybackTimeline: string;
  note: string;
}

export interface AlumniStory {
  name: string;
  previousRole: string;
  currentRole: string;
  hike: string;
  payback: string;
  quote: string;
}

/**
 * Shape returned by the placeholder /api/generate endpoint.
 * This is intentionally simple and stable so it can later
 * be powered by Gemini without breaking the UI.
 */
export interface CareerReportPayload {
  snapshot: CareerSnapshot;
  marketRoles: string[];
  skills: string[];
  roi: RoiSummary;
  alumni: AlumniStory[];
}


