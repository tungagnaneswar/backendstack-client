import { apiClient } from '../api/client';

export interface ProfileData {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  bio?: string;
  avatar_url?: string;
  preferences?: {
    autoPlay: boolean;
    codeExplain: boolean;
    darkMode: boolean;
    compactView: boolean;
  };
  notifications?: {
    courseUpdates: boolean;
    discussions: boolean;
    achievements: boolean;
    weeklyDigest: boolean;
  };
}

export const profileService = {
  getProfile: async (): Promise<ProfileData> => {
    const response = await apiClient.get('/profile/me');
    return response.data.data;
  },

  updateProfile: async (data: Partial<ProfileData>): Promise<ProfileData> => {
    const response = await apiClient.post('/profile/me/update', data);
    return response.data.data;
  }
};
