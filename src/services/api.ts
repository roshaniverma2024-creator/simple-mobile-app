import {Post, Comment} from '@src/types';

const API_BASE_URL = 'https://dummyjson.com';
const TIMEOUT = 10000; // 10 seconds

interface DummyPostsResponse {
  posts: Post[];
}

interface DummyComment {
  id: number;
  body: string;
  postId: number;
  user?: {
    username?: string;
    fullName?: string;
  };
}

interface DummyCommentsResponse {
  comments: DummyComment[];
}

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
  const url = `${API_BASE_URL}/posts?skip=${skip}&limit=10`;
  const response = await fetchWithTimeout<DummyPostsResponse>(url);
  return response.posts;
}

export async function searchPostsAPI(query: string): Promise<Post[]> {
  const url = `${API_BASE_URL}/posts/search?q=${encodeURIComponent(query)}`;
  const response = await fetchWithTimeout<DummyPostsResponse>(url);
  return response.posts;
}

export async function fetchCommentsAPI(postId: number): Promise<Comment[]> {
  const url = `${API_BASE_URL}/comments/post/${postId}`;
  const response = await fetchWithTimeout<DummyCommentsResponse>(url);
  return response.comments.map(comment => ({
    id: comment.id,
    postId: comment.postId,
    name: comment.user?.fullName || comment.user?.username || 'Reader',
    email: comment.user?.username
      ? `${comment.user.username}@example.com`
      : 'reader@example.com',
    body: comment.body,
  }));
}
