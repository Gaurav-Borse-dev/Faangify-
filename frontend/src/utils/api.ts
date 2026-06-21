/**
 * API Client for FAANGify Backend
 * 
 * This module provides functions to interact with the Flask backend API.
 * All API sections: Auth, Progress, Bookmarks, StudyNotes, StudySessions,
 * Flashcards, Coding, Resume, Interview
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('faangify-token');
};

// Check if in demo mode
const isDemoMode = (): boolean => {
  return localStorage.getItem('faangify-demo-mode') === 'true';
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'An error occurred' }));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Helper to handle fetch errors with better messaging
const handleFetchError = (error: Error) => {
  if (error.message === 'Failed to fetch' || error.message.includes('NetworkError')) {
    throw new Error('Unable to connect to the server. Please ensure the backend is running on http://localhost:5000');
  }
  throw error;
};

// Helper function to make authenticated requests
const authFetch = async (url: string, options: RequestInit = {}) => {
  // In demo mode, throw to trigger fallback behavior
  if (isDemoMode() && !url.includes('/auth/')) {
    throw new Error('Demo mode - using local data');
  }

  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
    });
    
    return handleResponse(response);
  } catch (error) {
    handleFetchError(error as Error);
  }
};

const authFetchMultipart = async (url: string, formData: FormData) => {
  // In demo mode, throw to trigger fallback behavior
  if (isDemoMode() && !url.includes('/auth/')) {
    throw new Error('Demo mode - using local data');
  }

  const token = getAuthToken();
  const headers: Record<string, string> = {};
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  // Don't set Content-Type - browser will set it with boundary for FormData
  
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      method: 'POST',
      headers,
      body: formData,
    });
    
    return handleResponse(response);
  } catch (error) {
    handleFetchError(error as Error);
  }
};

// ============================================================================
// AUTHENTICATION API
// ============================================================================

export const authAPI = {
  /**
   * Register a new user
   */
  register: async (userData: {
    name: string;
    email?: string;
    phone?: string;
    password: string;
    contactMethod: 'email' | 'phone';
  }) => {
    const data = await authFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    // Store token
    if (data.access_token) {
      localStorage.setItem('faangify-token', data.access_token);
      localStorage.removeItem('faangify-demo-mode');
    }
    
    return data;
  },

  /**
   * Login user
   */
  login: async (credentials: {
    email?: string;
    phone?: string;
    password: string;
  }) => {
    const data = await authFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    // Store token
    if (data.access_token) {
      localStorage.setItem('faangify-token', data.access_token);
      localStorage.removeItem('faangify-demo-mode');
    }
    
    return data;
  },

  /**
   * Social login (Google, GitHub, LinkedIn)
   */
  socialLogin: async (socialData: {
    email: string;
    name: string;
    provider: 'google' | 'github' | 'linkedin';
    avatar?: string;
  }) => {
    const data = await authFetch('/auth/social-login', {
      method: 'POST',
      body: JSON.stringify(socialData),
    });
    
    // Store token
    if (data.access_token) {
      localStorage.setItem('faangify-token', data.access_token);
      localStorage.removeItem('faangify-demo-mode');
    }
    
    return data;
  },

  /**
   * Get current user info
   */
  getCurrentUser: async () => {
    return authFetch('/auth/me');
  },

  /**
   * Update user profile
   */
  updateProfile: async (updateData: {
    name?: string;
    avatar?: string;
    phone?: string;
    bio?: string;
    targetCompany?: string;
    targetRole?: string;
  }) => {
    return authFetch('/auth/update-profile', {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('faangify-token');
    localStorage.removeItem('faangify-demo-mode');
    localStorage.removeItem('faangify-user');
  },
};

// ============================================================================
// PROGRESS API
// ============================================================================

export const progressAPI = {
  /**
   * Get user's progress
   */
  getProgress: async () => {
    return authFetch('/progress/');
  },

  /**
   * Get progress for specific question
   */
  getQuestionProgress: async (questionId: string) => {
    return authFetch(`/progress/question/${questionId}`);
  },

  /**
   * Record question completion
   */
  completeQuestion: async (completionData: {
    question_id: string;
    code: string;
    time_taken: number;
    language?: string;
  }) => {
    return authFetch('/progress/complete', {
      method: 'POST',
      body: JSON.stringify(completionData),
    });
  },

  /**
   * Get user statistics
   */
  getStats: async () => {
    return authFetch('/progress/stats');
  },
};

// ============================================================================
// BOOKMARKS API
// ============================================================================

export const bookmarksAPI = {
  /**
   * Get all bookmarks
   */
  getBookmarks: async () => {
    return authFetch('/bookmarks/');
  },

  /**
   * Add a bookmark
   */
  addBookmark: async (bookmarkData: {
    question_id: string;
    notes?: string;
    tags?: string[];
  }) => {
    return authFetch('/bookmarks/', {
      method: 'POST',
      body: JSON.stringify(bookmarkData),
    });
  },

  /**
   * Update a bookmark
   */
  updateBookmark: async (bookmarkId: string, updateData: {
    notes?: string;
    tags?: string[];
  }) => {
    return authFetch(`/bookmarks/${bookmarkId}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  /**
   * Remove a bookmark
   */
  removeBookmark: async (bookmarkId: string) => {
    return authFetch(`/bookmarks/${bookmarkId}`, {
      method: 'DELETE',
    });
  },
};

// ============================================================================
// STUDY NOTES API
// ============================================================================

export const studyNotesAPI = {
  /**
   * Get all study notes
   */
  getNotes: async () => {
    return authFetch('/study-notes/');
  },

  /**
   * Create a new note
   */
  createNote: async (noteData: {
    title: string;
    content: string;
    category?: string;
    tags?: string[];
    question_id?: string;
  }) => {
    return authFetch('/study-notes/', {
      method: 'POST',
      body: JSON.stringify(noteData),
    });
  },

  /**
   * Update a note
   */
  updateNote: async (noteId: string, updateData: {
    title?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }) => {
    return authFetch(`/study-notes/${noteId}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  /**
   * Delete a note
   */
  deleteNote: async (noteId: string) => {
    return authFetch(`/study-notes/${noteId}`, {
      method: 'DELETE',
    });
  },
};

// ============================================================================
// STUDY SESSIONS API
// ============================================================================

export const studySessionsAPI = {
  /**
   * Get all study sessions
   */
  getSessions: async () => {
    return authFetch('/study-sessions/');
  },

  /**
   * Create a new study session
   */
  createSession: async (sessionData: {
    title: string;
    description?: string;
    date: string;
    startTime?: string;
    duration?: number;
    type: "coding" | "system-design" | "behavioral" | "revision" | "mock-interview";
    topics?: string[];
  }) => {
    return authFetch('/study-sessions/', {
      method: 'POST',
      body: JSON.stringify(sessionData),
    });
  },

  /**
   * Update a study session
   */
  updateSession: async (sessionId: string, updateData: any) => {
    return authFetch(`/study-sessions/${sessionId}`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  /**
   * Delete a study session
   */
  deleteSession: async (sessionId: string) => {
    return authFetch(`/study-sessions/${sessionId}`, {
      method: 'DELETE',
    });
  },
};

// ============================================================================
// FLASHCARDS API (flat model - matches FlashcardsPage.tsx)
// ============================================================================

export const flashcardsAPI = {
  /**
   * Get all flashcards (flat, no deck grouping)
   */
  getFlashcards: async () => {
    return authFetch('/flashcards/all');
  },

  /**
   * Create a new flashcard
   */
  createFlashcard: async (cardData: {
    question: string;
    answer: string;
    category?: string;
    difficulty?: string;
    tags?: string[];
  }) => {
    return authFetch('/flashcards/create', {
      method: 'POST',
      body: JSON.stringify(cardData),
    });
  },

  /**
   * Update a flashcard
   */
  updateFlashcard: async (cardId: string, updateData: {
    question?: string;
    answer?: string;
    category?: string;
    difficulty?: string;
    tags?: string[];
  }) => {
    return authFetch(`/flashcards/${cardId}/update`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  /**
   * Delete a flashcard
   */
  deleteFlashcard: async (cardId: string) => {
    return authFetch(`/flashcards/${cardId}/delete`, {
      method: 'DELETE',
    });
  },

  /**
   * Record review result (correct/incorrect)
   */
  recordReview: async (cardId: string, correct: boolean) => {
    return authFetch(`/flashcards/${cardId}/record-review`, {
      method: 'POST',
      body: JSON.stringify({ correct }),
    });
  },

  // Deck-based endpoints (legacy)
  getDecks: async () => {
    return authFetch('/flashcards/decks');
  },

  createDeck: async (deckData: {
    name: string;
    description?: string;
    category?: string;
  }) => {
    return authFetch('/flashcards/decks', {
      method: 'POST',
      body: JSON.stringify(deckData),
    });
  },

  getCards: async (deckId: string) => {
    return authFetch(`/flashcards/deck/${deckId}`);
  },

  createCard: async (cardData: {
    deck_id: string;
    front: string;
    back: string;
  }) => {
    return authFetch('/flashcards/', {
      method: 'POST',
      body: JSON.stringify(cardData),
    });
  },

  reviewCard: async (cardId: string, quality: number) => {
    return authFetch(`/flashcards/${cardId}/review`, {
      method: 'POST',
      body: JSON.stringify({ quality }),
    });
  },
};

// ============================================================================
// CODING API (code execution via Judge0)
// ============================================================================

export const codingAPI = {
  /**
   * Submit code for execution with test cases
   */
  submitCode: async (submissionData: {
    code: string;
    language: string;
    problemId?: string;
    stdin?: string;
    testCases?: Array<{ input: string; expected_output: string }>;
  }) => {
    return authFetch('/coding/submit', {
      method: 'POST',
      body: JSON.stringify(submissionData),
    });
  },

  /**
   * Run code without saving (for testing/playground)
   */
  runCode: async (runData: {
    code: string;
    language: string;
    stdin?: string;
  }) => {
    return authFetch('/coding/run', {
      method: 'POST',
      body: JSON.stringify(runData),
    });
  },

  /**
   * Get supported languages
   */
  getLanguages: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/coding/languages`);
      return handleResponse(response);
    } catch (error) {
      handleFetchError(error as Error);
    }
  },

  /**
   * Get user's submission history
   */
  getSubmissions: async (problemId?: string, limit?: number) => {
    const params = new URLSearchParams();
    if (problemId) params.append('problemId', problemId);
    if (limit) params.append('limit', limit.toString());
    
    return authFetch(`/coding/submissions?${params.toString()}`);
  },

  /**
   * Get async submission status
   */
  getSubmissionStatus: async (token: string) => {
    return authFetch(`/coding/status/${token}`);
  },
};

// ============================================================================
// RESUME API
// ============================================================================

export const resumeAPI = {
  /**
   * Upload and analyze resume
   */
  uploadResume: async (file: File, targetCompany?: string, targetRole?: string) => {
    const formData = new FormData();
    formData.append('resume', file);
    if (targetCompany) formData.append('targetCompany', targetCompany);
    if (targetRole) formData.append('targetRole', targetRole);
    
    return authFetchMultipart('/resume/upload', formData);
  },

  /**
   * Get analysis for a specific resume
   */
  getAnalysis: async (resumeId: string) => {
    return authFetch(`/resume/analyze/${resumeId}`);
  },

  /**
   * List user's uploaded resumes
   */
  listResumes: async () => {
    return authFetch('/resume/list');
  },
};

// ============================================================================
// INTERVIEW API (Mock Interview)
// ============================================================================

export const interviewAPI = {
  /**
   * Start a new mock interview session
   */
  startSession: async (sessionData: {
    interview_type?: string;
    company?: string;
    questions?: string[];
    duration_minutes?: number;
  }) => {
    return authFetch('/interview/start', {
      method: 'POST',
      body: JSON.stringify(sessionData),
    });
  },

  /**
   * Upload audio/video for interview analysis
   */
  uploadMedia: async (file: File, sessionId: string) => {
    const formData = new FormData();
    formData.append('media', file);
    formData.append('session_id', sessionId);
    
    return authFetchMultipart('/interview/upload', formData);
  },

  /**
   * Analyze interview and generate report
   */
  analyzeInterview: async (sessionId: string) => {
    return authFetch('/interview/analyze', {
      method: 'POST',
      body: JSON.stringify({ session_id: sessionId }),
    });
  },

  /**
   * Get interview report
   */
  getReport: async (sessionId: string) => {
    return authFetch(`/interview/${sessionId}/report`);
  },

  /**
   * Get interview history
   */
  getHistory: async () => {
    return authFetch('/interview/history');
  },
};

// ============================================================================
// HEALTH CHECK
// ============================================================================

export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/api/health`);
    return handleResponse(response);
  } catch (error) {
    handleFetchError(error as Error);
  }
};

export default {
  auth: authAPI,
  progress: progressAPI,
  bookmarks: bookmarksAPI,
  studyNotes: studyNotesAPI,
  studySessions: studySessionsAPI,
  flashcards: flashcardsAPI,
  coding: codingAPI,
  resume: resumeAPI,
  interview: interviewAPI,
  healthCheck,
};
