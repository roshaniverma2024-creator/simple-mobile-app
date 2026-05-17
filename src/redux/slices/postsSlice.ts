import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {PostsState, Post, Comment} from '@types/index';
import {fetchPostsAPI, searchPostsAPI, fetchCommentsAPI} from '@services/api';
import {persistPostsState, loadPostsState} from '@services/storage';

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (page: number) => {
    const response = await fetchPostsAPI(page);
    return response;
  },
);

export const searchPosts = createAsyncThunk(
  'posts/searchPosts',
  async (query: string) => {
    const response = await searchPostsAPI(query);
    return response;
  },
);

export const fetchPostDetails = createAsyncThunk(
  'posts/fetchPostDetails',
  async (postId: number) => {
    const response = await fetchCommentsAPI(postId);
    return {postId, comments: response};
  },
);

export const loadPersistedPosts = createAsyncThunk(
  'posts/loadPersistedPosts',
  async () => {
    const state = await loadPostsState();
    return state;
  },
);

const initialState: PostsState = {
  items: [],
  loading: false,
  error: null,
  currentPage: 1,
  pageSize: 10,
  hasMore: true,
  searchResults: [],
  searchLoading: false,
  searchError: null,
  selectedPost: null,
  selectedPostComments: [],
  commentsLoading: false,
  commentsError: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearSearch: state => {
      state.searchResults = [];
      state.searchError = null;
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload;
    },
    resetPagination: state => {
      state.currentPage = 1;
      state.items = [];
      state.hasMore = true;
      state.error = null;
    },
  },
  extraReducers: builder => {
    // Fetch Posts
    builder
      .addCase(fetchPosts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        const newPosts = action.payload;
        if (state.currentPage === 1) {
          state.items = newPosts;
        } else {
          state.items = [...state.items, ...newPosts];
        }
        state.hasMore = newPosts.length === state.pageSize;
        state.currentPage += 1;
        persistPostsState(state);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch posts';
      });

    // Search Posts
    builder
      .addCase(searchPosts.pending, state => {
        state.searchLoading = true;
        state.searchError = null;
      })
      .addCase(searchPosts.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchPosts.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchError = action.error.message || 'Search failed';
      });

    // Fetch Post Comments
    builder
      .addCase(fetchPostDetails.pending, state => {
        state.commentsLoading = true;
        state.commentsError = null;
      })
      .addCase(fetchPostDetails.fulfilled, (state, action) => {
        state.commentsLoading = false;
        state.selectedPostComments = action.payload.comments;
      })
      .addCase(fetchPostDetails.rejected, (state, action) => {
        state.commentsLoading = false;
        state.commentsError = action.error.message || 'Failed to fetch comments';
      });

    // Load Persisted Posts
    builder
      .addCase(loadPersistedPosts.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload.items || [];
          state.currentPage = action.payload.currentPage || 1;
          state.hasMore = action.payload.hasMore !== false;
        }
      });
  },
});

export const {clearSearch, setSelectedPost, resetPagination} = postsSlice.actions;
export default postsSlice.reducer;
