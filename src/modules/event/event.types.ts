export interface Event {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: string; // pg returns NUMERIC as a string, e.g. "1500.00"
  organizer_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface Organizer {
  id: number;
  name: string;
  email: string;
}
