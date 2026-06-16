export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  projectType: string;
  propertyType: string;
  budget: string;
  date: string;
  message: string;
  submittedAt: string;
}

const LOCAL_STORAGE_KEY = 'lumera_inquiries';

export function getInquiries(): Inquiry[] {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading inquiries from localStorage:', error);
    return [];
  }
}

export function saveInquiry(inquiry: Omit<Inquiry, 'id' | 'submittedAt'>): Inquiry {
  const newInquiry: Inquiry = {
    ...inquiry,
    id: 'inq_' + Math.random().toString(36).substring(2, 11),
    submittedAt: new Date().toISOString()
  };

  try {
    const current = getInquiries();
    const updated = [...current, newInquiry];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving inquiry to localStorage:', error);
  }

  return newInquiry;
}
