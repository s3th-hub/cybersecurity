
export interface SlidePoint {
  heading: string;
  description: string;
}

export interface PolicySection {
  title: string;
  points: string[];
}

export interface SlideData {
  id: number;
  type: 'title' | 'overview' | 'content' | 'policy' | 'conclusion';
  title: string;
  subtitle?: string;
  presenter?: string;
  date?: string;
  intro?: string;
  points?: (string | SlidePoint)[];
  policySections?: PolicySection[];
  conclusion?: string;
}
