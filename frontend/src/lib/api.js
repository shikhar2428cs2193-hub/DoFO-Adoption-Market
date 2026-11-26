const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export async function fetchApi(endpoint, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`API Request Failed [${endpoint}]:`, error);
    return {
      success: false,
      message: error.message || 'Network connection failed',
    };
  }
}

export const api = {
  health: () => fetchApi('/health'),
  getPets: (params = '') => fetchApi(`/pets${params ? `?${params}` : ''}`),
  getFeaturedPets: () => fetchApi('/pets/featured'),
  getPetById: (id) => fetchApi(`/pets/${id}`),
  createPet: (data, token) => fetchApi('/pets', { method: 'POST', body: JSON.stringify(data) }, token),
  updatePet: (id, data, token) => fetchApi(`/pets/${id}`, { method: 'PATCH', body: JSON.stringify(data) }, token),
  deletePet: (id, token) => fetchApi(`/pets/${id}`, { method: 'DELETE' }, token),
  getLeaderboard: (page = 1, limit = 10, filter = 'all') =>
    fetchApi(`/users/leaderboard?page=${page}&limit=${limit}&filter=${filter}`),
  syncUser: (token) => fetchApi('/users/sync', { method: 'POST' }, token),
  getProfile: (token) => fetchApi('/users/profile', { method: 'GET' }, token),
  updateProfile: (data, token) => fetchApi('/users/profile', { method: 'PATCH', body: JSON.stringify(data) }, token),
  deleteAccount: (token) => fetchApi('/users/profile', { method: 'DELETE' }, token),
  createAdoption: (data, token) => fetchApi('/adoptions', { method: 'POST', body: JSON.stringify(data) }, token),
  getMyRequests: (token) => fetchApi('/adoptions/my-requests', { method: 'GET' }, token),
};
