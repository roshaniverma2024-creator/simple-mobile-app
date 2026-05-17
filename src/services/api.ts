import {Post, Comment} from '@types/index';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const TIMEOUT = 10000; // 10 seconds

function timeout(ms: number): Promise<never> {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Request timeout')), ms),
  );
}

async function fetchWithTimeout<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const response = await Promise.race([
    fetch(url, options),
    timeout(TIMEOUT),
  ]);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

export async function fetchPostsAPI(page: number): Promise<Post[]> {
  const skip = (page - 1) * 10;
  const url = `${API_BASE_URL}/posts?_start=${skip}&_limit=10`;
  return fetchWithTimeout<Post[]>(url);
}

export async function searchPostsAPI(query: string): Promise<Post[]> {
  const allPosts = await fetchWithTimeout<Post[]>(`${API_BASE_URL}/posts`);
  const lowerQuery = query.toLowerCase();
  return allPosts.filter(
    post =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.body.toLowerCase().includes(lowerQuery),
  );
}

export async function fetchCommentsAPI(postId: number): Promise<Comment[]> {
  const url = `${API_BASE_URL}/posts/${postId}/comments`;
  return fetchWithTimeout<Comment[]>(url);
}
