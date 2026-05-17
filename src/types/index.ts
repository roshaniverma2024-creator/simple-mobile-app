export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

export interface PostsState {
  items: Post[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  searchResults: Post[];
  searchLoading: boolean;
  searchError: string | null;
  selectedPost: Post | null;
  selectedPostComments: Comment[];
  commentsLoading: boolean;
  commentsError: string | null;
}

export interface AppState {
  appState: 'active' | 'background' | 'inactive';
  isOnline: boolean;
  hasInitialized: boolean;
}

export interface RootState {
  posts: PostsState;
  app: AppState;
}

export type NavigationProps = {
  Home: undefined;
  Details: {postId: number};
  Search: undefined;
};
