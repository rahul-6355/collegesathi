// If VITE_API_URL is provided, use it. Otherwise, use relative /api in production (Vercel) or localhost in development
export const API_URL = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api` 
  : (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

async function fetchAPI(endpoint, options = {}) {
  let url = `${API_URL}${endpoint}`;
  
  if (options.params) {
    const searchParams = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    }
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  const data = await response.json();
  if (!data.success) {
    throw new Error(data.message || 'API request failed');
  }

  return data;
}

export const getColleges = (params) => {
  return fetchAPI('/colleges', { params });
};

export const getCollegeById = (id) => {
  return fetchAPI(`/colleges/${id}`);
};

export const getCompareColleges = (ids) => {
  return fetchAPI('/colleges/compare', { params: { ids: ids.join(',') } });
};

export const predictColleges = (exam, category, rank) => {
  return fetchAPI('/predictor', { params: { exam, category, rank } });
};
