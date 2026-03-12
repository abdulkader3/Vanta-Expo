import { User, AuthResponse, ApiResponse } from '@/types';

const BASE_URL = 'https://brandbackend.onrender.com';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@example.com',
    username: 'admin',
    avatar: 'https://picsum.photos/200',
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'user@example.com',
    username: 'user',
    avatar: 'https://picsum.photos/201',
    role: 'user',
    createdAt: new Date().toISOString(),
  },
];

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    await delay(500);
    const user = mockUsers.find(u => u.email === email) || mockUsers[0];
    return {
      user,
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  },

  async register(email: string, password: string, username: string): Promise<AuthResponse> {
    await delay(500);
    const newUser: User = {
      id: Date.now().toString(),
      email,
      username,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    return {
      user: newUser,
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  },

  async getCurrentUser(): Promise<User> {
    await delay(300);
    return mockUsers[0];
  },

  async getCurrentUserWithFallback(): Promise<User> {
    await delay(300);
    return mockUsers[0];
  },

  async getMe(): Promise<User> {
    await delay(300);
    return mockUsers[0];
  },

  async changeDetails(userData: Partial<User>): Promise<User> {
    await delay(300);
    return { ...mockUsers[0], ...userData };
  },

  async validateUserDetails(userData: Partial<User>): Promise<boolean> {
    await delay(200);
    return true;
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<boolean> {
    await delay(300);
    return true;
  },

  async validatePasswordStrength(password: string): Promise<{ valid: boolean; message: string }> {
    await delay(100);
    return {
      valid: password.length >= 6,
      message: password.length >= 6 ? 'Password is strong' : 'Password must be at least 6 characters',
    };
  },

  async getAccessToken(): Promise<string> {
    return 'mock-access-token';
  },

  async logout(): Promise<void> {
    // Clear tokens
  },
};

export const newAuthService = {
  async registerUser(userData: { email: string; password: string; username: string }): Promise<AuthResponse> {
    return authService.register(userData.email, userData.password, userData.username);
  },

  async showImagePickerOptions(): Promise<string | null> {
    return null;
  },
};
