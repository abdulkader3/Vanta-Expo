import { ApiResponse } from '@/types/api';

const BASE_URL = 'https://brandbackend.onrender.com/api/v1';

export interface User {
  _id: string;
  userName: string;
  fullName: string;
  email: string;
  avatar?: string;
  coverImage?: string;
  role: 'user' | 'admin' | 'developer_admin';
  isGuest: boolean;
  mobile?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

const getHeaders = (isMultipart = false): HeadersInit => {
  const headers: HeadersInit = {
    'Accept': 'application/json',
  };
  
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
};

export const authService = {
  async login(identifier: string, password: string): Promise<AuthResponse> {
    const isEmail = identifier.includes('@');
    
    const response = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({
        ...(isEmail ? { email: identifier } : { userName: identifier }),
        password,
      }),
    });

    const result: ApiResponse<AuthResponse> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Login failed');
    }
    
    return result.data;
  },

  async register(userData: {
    userName: string;
    fullName: string;
    email: string;
    password: string;
    avatar: string;
    coverImage?: string;
  }): Promise<User> {
    const formData = new FormData();
    formData.append('userName', userData.userName);
    formData.append('fullName', userData.fullName);
    formData.append('email', userData.email);
    formData.append('password', userData.password);
    
    const avatarUri = userData.avatar;
    const avatarFileName = avatarUri.split('/').pop() || 'avatar.jpg';
    const avatarMatch = /\.(\w+)$/.exec(avatarFileName);
    const avatarType = avatarMatch ? `image/${avatarMatch[1]}` : 'image/jpeg';
    
    formData.append('avatar', {
      uri: avatarUri,
      name: avatarFileName,
      type: avatarType,
    } as any);

    if (userData.coverImage) {
      const coverUri = userData.coverImage;
      const coverFileName = coverUri.split('/').pop() || 'cover.jpg';
      const coverMatch = /\.(\w+)$/.exec(coverFileName);
      const coverType = coverMatch ? `image/${coverMatch[1]}` : 'image/jpeg';
      
      formData.append('coverImage', {
        uri: coverUri,
        name: coverFileName,
        type: coverType,
      } as any);
    }

    const response = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: getHeaders(true),
      credentials: 'include',
      body: formData,
    });

    const result: ApiResponse<User> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Registration failed');
    }
    
    return result.data;
  },

  async logout(): Promise<void> {
    try {
      await fetch(`${BASE_URL}/users/logout`, {
        method: 'POST',
        headers: getHeaders(),
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  async getCurrentUser(): Promise<User> {
    const response = await fetch(`${BASE_URL}/users/current-user-data`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
    });

    const result: ApiResponse<User> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Unauthorized');
    }
    
    return result.data;
  },

  async restoreSession(): Promise<User | null> {
    try {
      const user = await this.getCurrentUser();
      return user;
    } catch (error) {
      console.log('restoreSession failed:', error);
      return null;
    }
  },

  async changeDetails(userData: { fullName: string; email: string }): Promise<User> {
    const response = await fetch(`${BASE_URL}/users/change-details`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify(userData),
    });

    const result: ApiResponse<User> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Update failed');
    }
    
    return result.data;
  },

  async changePassword(oldPassword: string, newPassword: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/users/change-password`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({
        oldPassword,
        newPassword,
      }),
    });

    const result: ApiResponse<{}> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Password change failed');
    }
  },

  async changeAvatar(avatarUri: string): Promise<string> {
    const formData = new FormData();
    const fileName = avatarUri.split('/').pop() || 'avatar.jpg';
    const match = /\.(\w+)$/.exec(fileName);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    formData.append('avatar', {
      uri: avatarUri,
      name: fileName,
      type,
    } as any);

    const response = await fetch(`${BASE_URL}/users/change-avatar`, {
      method: 'POST',
      headers: getHeaders(true),
      credentials: 'include',
      body: formData,
    });

    const result: ApiResponse<string> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Avatar change failed');
    }
    
    return result.data;
  },

  async changeCoverImage(coverImageUri: string): Promise<string> {
    const formData = new FormData();
    const fileName = coverImageUri.split('/').pop() || 'cover.jpg';
    const match = /\.(\w+)$/.exec(fileName);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    formData.append('coverImage', {
      uri: coverImageUri,
      name: fileName,
      type,
    } as any);

    const response = await fetch(`${BASE_URL}/users/change-coverImage`, {
      method: 'POST',
      headers: getHeaders(true),
      credentials: 'include',
      body: formData,
    });

    const result: ApiResponse<string> = await response.json();
    
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Cover image change failed');
    }
    
    return result.data;
  },
};

export const newAuthService = {
  async registerUser(userData: {
    email: string;
    password: string;
    username: string;
    fullName: string;
    avatar: string;
    coverImage?: string;
  }): Promise<User> {
    return authService.register({
      userName: userData.username,
      fullName: userData.fullName,
      email: userData.email,
      password: userData.password,
      avatar: userData.avatar,
      coverImage: userData.coverImage,
    });
  },

  async showImagePickerOptions(): Promise<string | null> {
    return null;
  },
};
