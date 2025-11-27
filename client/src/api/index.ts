const API_URL = 'http://localhost:3000/api';

// Auth
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return response.json();
  },
  
  register: async (data: any) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Sales
export const salesAPI = {
  getAll: async (token: string) => {
    const response = await fetch(`${API_URL}/sales`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
  
  create: async (token: string, data: any) => {
    const response = await fetch(`${API_URL}/sales`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  delete: async (token: string, id: number) => {
    const response = await fetch(`${API_URL}/sales/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};

// Stock
export const stockAPI = {
  getAll: async (token: string) => {
    const response = await fetch(`${API_URL}/stock`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
  
  create: async (token: string, data: any) => {
    const response = await fetch(`${API_URL}/stock`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  update: async (token: string, id: number, data: any) => {
    const response = await fetch(`${API_URL}/stock/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Waste
export const wasteAPI = {
  getAll: async (token: string) => {
    const response = await fetch(`${API_URL}/waste`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
  
  create: async (token: string, data: any) => {
    const response = await fetch(`${API_URL}/waste`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Customers (para oficina)
export const customersAPI = {
  getAll: async (token: string) => {
    const response = await fetch(`${API_URL}/customers`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
  
  create: async (token: string, data: any) => {
    const response = await fetch(`${API_URL}/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Analytics
export const analyticsAPI = {
  getDashboard: async (token: string) => {
    const response = await fetch(`${API_URL}/analytics/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
  
  getABCAnalysis: async (token: string) => {
    const response = await fetch(`${API_URL}/analytics/abc`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};
