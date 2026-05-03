export type Language = 'hindi' | 'english' | 'local';

export type ActivityType = 'ploughing' | 'irrigation' | 'fertilizer' | 'sowing' | 'harvesting';

export interface User {
  uid: string;
  fullName: string;
  phoneNumber: string;
  village: string;
  farmingExperience: string;
  role: 'farmer' | 'admin';
  language: Language;
  trustScore: number;
  totalEarnings: number;
  totalCarbonCredits: number;
  createdAt: string;
}

export interface Activity {
  id: string;
  userId: string;
  type: ActivityType;
  photoUrl: string;
  location: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  notes?: string;
  status: 'pending' | 'verified' | 'rejected';
  carbonCreditsEarned: number;
  earningsEst: number;
}

export interface Land {
  id: string;
  userId: string;
  area: number;
  boundary: { lat: number; lng: number }[];
  cropType: string;
  createdAt: string;
}
