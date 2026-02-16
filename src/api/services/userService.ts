import apiClient from '../apiClient';
import { ENDPOINTS } from '../endpoints';

export interface User {
  id: number;
  name: string;
  email: string;
}

export const fetchUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>(ENDPOINTS.USERS);
  //console.log('API response:', response.data);
  return response.data;
};
