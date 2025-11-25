export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'NB';
  bio?: string;
  job_title?: string;
  company?: string;
  education?: string;
  height_cm?: number;
  location?: string;
  profile_completion?: number;
  subscription_level?: 'free' | 'premium';
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface LoginResponse {
  access_token: string;
  user_id: string;
  email: string;
  token_type?: string;
}

export interface Profile {
  id: string;
  user_id: string;
  bio: string;
  job_title: string;
  company: string;
  education: string;
  height_cm: number;
}

export interface Photo {
  id: string;
  user_id: string;
  url: string;
  is_primary: boolean;
  created_at: string;
}

export interface DiscoveryProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bio: string;
  photos: Photo[];
  distance_km?: number;
  profile_completion: number;
}

export interface Match {
  id: string;
  user_id: string;
  matched_user_id: string;
  matched_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  created_at: string;
  read_at?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'match' | 'message' | 'like' | 'rewind';
  content: string;
  read: boolean;
  created_at: string;
}

export interface SignUpData {
  email: string;
  password: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'NB';
  interests: string[];
  location: string;
  bio?: string;
  height_cm?: number;
  looking_for?: string[];
  traits?: string[];
  values?: string[];
  green_flags?: string[];
  red_flags?: string[];
  religion?: string;
  politics?: string;
  languages?: string[];
  education?: string;
  job_title?: string;
  company?: string;
}
