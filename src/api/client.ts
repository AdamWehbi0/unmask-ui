import axios, { AxiosInstance } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_BASE_URL } from '../utils/constants';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });

    // Add request interceptor to include token
    this.client.interceptors.request.use(async (config) => {
      const token = await SecureStore.getItemAsync('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          SecureStore.deleteItemAsync('auth_token');
        }
        return Promise.reject(error);
      }
    );
  }

  // ===== AUTH =====
  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  async signup(email: string, password: string, name: string, age: number, gender: string, location?: string, interests?: string[], bio?: string, height_cm?: number, looking_for?: string[], traits?: string[], values?: string[], green_flags?: string[], red_flags?: string[], religion?: string, politics?: string, languages?: string[], education?: string, job_title?: string, company?: string) {
    try {
      const response = await this.client.post('/auth/signup', { 
        email, 
        password,
        name,
        age,
        gender,
        location: location || '',
        interests: interests || [],
        bio: bio || '',
        height_cm: height_cm || null,
        looking_for: looking_for || [],
        traits: traits || [],
        values: values || [],
        green_flags: green_flags || [],
        red_flags: red_flags || [],
        religion: religion || null,
        politics: politics || null,
        languages: languages || [],
        education: education || null,
        job_title: job_title || null,
        company: company || null,
      });
      return response.data;
    } catch (error: any) {
      throw error;
    }
  }

  // ===== DISCOVERY =====
  async getDiscoveryProfiles(filters?: any) {
    const response = await this.client.get('/discover', { params: filters });
    return response.data;
  }

  // ===== SWIPE =====
  async likeUser(userId: string) {
    const response = await this.client.post(`/swipe/${userId}/like`);
    return response.data;
  }

  async passUser(userId: string) {
    const response = await this.client.post(`/swipe/${userId}/pass`);
    return response.data;
  }

  async undoAction(userId: string) {
    const response = await this.client.post(`/swipe/${userId}/undo`);
    return response.data;
  }

  // ===== MATCHES =====
  async getMatches() {
    const response = await this.client.get('/matches');
    return response.data;
  }

  async getMatch(matchId: string) {
    const response = await this.client.get(`/matches/${matchId}`);
    return response.data;
  }

  async revealMatch(matchId: string) {
    const response = await this.client.post(`/reveal/${matchId}/reveal`);
    return response.data;
  }

  // ===== MESSAGES =====
  async sendMessage(matchId: string, content: string) {
    const response = await this.client.post(`/matches/${matchId}/messages`, { content });
    return response.data;
  }

  async getMessages(matchId: string, limit = 50, offset = 0) {
    const response = await this.client.get(`/matches/${matchId}/messages`, {
      params: { limit, offset }
    });
    return response.data;
  }

  async markMessageRead(matchId: string, messageId: string) {
    const response = await this.client.post(`/matches/${matchId}/messages/${messageId}/read`);
    return response.data;
  }

  async getUnreadCount(matchId: string) {
    const response = await this.client.get(`/matches/${matchId}/unread-count`);
    return response.data;
  }

  // ===== PHOTOS =====
  async uploadPhoto(file: any, isPrimary = false) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('is_primary', isPrimary.toString());
    const response = await this.client.post('/photos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }

  async getUserPhotos() {
    const response = await this.client.get('/photos/list');
    return response.data;
  }

  async deletePhoto(photoId: string) {
    const response = await this.client.delete(`/photos/${photoId}`);
    return response.data;
  }

  async reorderPhotos(photoIds: string[]) {
    const response = await this.client.post('/photos/reorder', { photo_ids: photoIds });
    return response.data;
  }

  // ===== PROFILE =====
  async getProfile() {
    const response = await this.client.get('/profile');
    return response.data;
  }

  async updateProfile(data: any) {
    const response = await this.client.put('/profile', data);
    return response.data;
  }

  async getProfileCompletion() {
    const response = await this.client.get('/profile/completion');
    return response.data;
  }

  async setPets(petData: any) {
    const response = await this.client.post('/profile/pets', petData);
    return response.data;
  }

  async getPets() {
    const response = await this.client.get('/profile/pets');
    return response.data;
  }

  async setLifestyle(lifestyleData: any) {
    const response = await this.client.post('/profile/lifestyle', lifestyleData);
    return response.data;
  }

  async getLifestyle() {
    const response = await this.client.get('/profile/lifestyle');
    return response.data;
  }

  async setGoals(goalsData: any) {
    const response = await this.client.post('/profile/goals', goalsData);
    return response.data;
  }

  async getGoals() {
    const response = await this.client.get('/profile/goals');
    return response.data;
  }

  async setFilters(filterData: any) {
    const response = await this.client.post('/profile/filters', filterData);
    return response.data;
  }

  async getFilters() {
    const response = await this.client.get('/profile/filters');
    return response.data;
  }

  // ===== BLOCKS & REPORTS =====
  async blockUser(userId: string) {
    const response = await this.client.post(`/blocks/${userId}`);
    return response.data;
  }

  async unblockUser(userId: string) {
    const response = await this.client.delete(`/blocks/${userId}`);
    return response.data;
  }

  async reportUser(userId: string, reason: string, details?: string) {
    const response = await this.client.post('/reports', { 
      reported_id: userId, 
      reason, 
      details 
    });
    return response.data;
  }

  // ===== INTERESTS =====
  async getInterestCategories() {
    const response = await this.client.get('/interests/categories');
    return response.data;
  }

  async setUserInterests(interestIds: string[]) {
    const response = await this.client.post('/interests', { interest_ids: interestIds });
    return response.data;
  }

  async getUserInterests() {
    const response = await this.client.get('/interests');
    return response.data;
  }

  // ===== PREMIUM =====
  async getPremiumPlans() {
    const response = await this.client.get('/premium/plans');
    return response.data;
  }

  async purchasePremium(planId: string, paymentToken: string) {
    const response = await this.client.post('/premium/purchase', { plan_id: planId, payment_token: paymentToken });
    return response.data;
  }

  // ===== NOTIFICATIONS =====
  async getNotifications() {
    const response = await this.client.get('/notifications');
    return response.data;
  }

  // ===== REWIND =====
  async getRewindRemaining() {
    const response = await this.client.get('/rewind/remaining');
    return response.data;
  }

  async rewindAction(actionId: string) {
    const response = await this.client.post(`/rewind/${actionId}`);
    return response.data;
  }
}

export const apiClient = new ApiClient();
