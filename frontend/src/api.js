import { mockData } from './mockData';

const API_BASE_URL = 'http://localhost:5000/api';

// 1. جلب بيانات الـ Graph من الباك إند
export const fetchGraphData = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/graph`);
    if (!response.ok) throw new Error('Network response was not ok');
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching graph data, falling back to mockData:', error);
    return mockData;
  }
};

// 2. جلب قائمة الوظائف
export const fetchJobs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs`);
    if (!response.ok) throw new Error('Network response was not ok');
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching jobs, falling back to mockData:', error);
    return mockData.jobs || [];
  }
};

// 3. إضافة مهارة جديدة للـ Graph عبر POST request
export const addSkillNode = async (newSkill) => {
  try {
    const response = await fetch(`${API_BASE_URL}/skills`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(typeof newSkill === 'string' ? { name: newSkill } : newSkill),
    });
    
    if (!response.ok) throw new Error('Failed to add skill');
    return await response.json();
  } catch (error) {
    console.error('Error adding skill node:', error);
    return { success: false, error: error.message };
  }
};

// 4. جلب توصيات الوظائف المحسوبة بنسبة المطابقة Match Percentage من Neo4j
export const fetchRecommendations = async (personName = 'Amira Badr') => {
  try {
    const response = await fetch(`${API_BASE_URL}/recommendations/${encodeURIComponent(personName)}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching recommendations, falling back to mockData:', error);
    return mockData.recommendations || [];
  }
};

// 5. جلب إحصائيات الـ Dashboard الحقيقية
export const fetchStats = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/stats`);
    if (!response.ok) throw new Error('Network response was not ok');
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching stats, falling back to mockData stats:', error);
    return {
      people: mockData.nodes ? mockData.nodes.filter(n => n.type === 'person').length : 0,
      skills: mockData.nodes ? mockData.nodes.filter(n => n.type === 'skill').length : 0,
      jobs: mockData.nodes ? mockData.nodes.filter(n => n.type === 'job').length : 0,
      companies: mockData.nodes ? mockData.nodes.filter(n => n.type === 'company').length : 0,
      projects: mockData.nodes ? mockData.nodes.filter(n => n.type === 'project').length : 0,
    };
  }
};

// 6. تنفيذ استعلامات Cypher حقيقية من QueryExecutor
export const executeCypherQuery = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });
    return await response.json();
  } catch (error) {
    console.error('Error executing cypher query:', error);
    return { success: false, error: error.message };
  }
};