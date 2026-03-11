import { projectId, publicAnonKey } from '/utils/supabase/info.tsx';
import { Enumerator, BlockchainTransaction } from '@/app/data/mockData';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-592d9bd9`;

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  skipped?: boolean;
}

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'API request failed');
    }

    return data.data;
  } catch (error) {
    console.error('Fetch API Error:', {
      url,
      error: error instanceof Error ? error.message : 'Unknown error',
      endpoint
    });
    throw error;
  }
}

export const api = {
  // Initialize database with sample data
  async initializeDatabase(): Promise<{ message: string; skipped?: boolean }> {
    const url = `${API_BASE_URL}/initialize`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    
    const data = await response.json();
    return data;
  },

  async deleteEnumerator(
    id: string,
    userName: string
  ): Promise<{ message: string; transaction: BlockchainTransaction }> {
    return fetchApi(`/enumerators/${id}`, {
      method: 'DELETE',
      body: JSON.stringify({ userName }),
    });
  },

  // Enumerator endpoints
  async getEnumerators(): Promise<Enumerator[]> {
    return fetchApi<Enumerator[]>('/enumerators');
  },

  async getEnumerator(id: string): Promise<Enumerator> {
    return fetchApi<Enumerator>(`/enumerators/${id}`);
  },

  async createEnumerator(
    enumerator: Enumerator,
    userName: string
  ): Promise<{ enumerator: Enumerator; transaction: BlockchainTransaction }> {
    return fetchApi('/enumerators', {
      method: 'POST',
      body: JSON.stringify({ enumerator, userName }),
    });
  },

  async updateEnumerator(
    id: string,
    enumerator: Partial<Enumerator>,
    userName: string
  ): Promise<{ enumerator: Enumerator; transaction: BlockchainTransaction }> {
    return fetchApi(`/enumerators/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ enumerator, userName }),
    });
  },

  async recommendEnumerator(
    id: string,
    userName: string
  ): Promise<{ enumerator: Enumerator; transaction: BlockchainTransaction }> {
    return fetchApi(`/enumerators/${id}/recommend`, {
      method: 'POST',
      body: JSON.stringify({ userName }),
    });
  },

  async logEditAttempt(
    id: string,
    attemptedBy: string,
    lockedBy: string
  ): Promise<{ transaction: BlockchainTransaction }> {
    return fetchApi(`/enumerators/${id}/log-edit-attempt`, {
      method: 'POST',
      body: JSON.stringify({ attemptedBy, lockedBy }),
    });
  },

  async updateEnumeratorStatus(
    id: string,
    status: 'Available' | 'Recommended' | 'Hired',
    userName: string
  ): Promise<{ enumerator: Enumerator; transaction: BlockchainTransaction }> {
    return fetchApi(`/enumerators/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, userName }),
    });
  },

  // Transaction endpoints
  async getTransactions(): Promise<BlockchainTransaction[]> {
    return fetchApi<BlockchainTransaction[]>('/transactions');
  },
};