import AsyncStorage from '@react-native-async-storage/async-storage';
import {PostsState} from '@src/types';

const POSTS_STATE_KEY = '@simple_mobile_app/posts_v2';
const PERSISTED_STATE_KEY = '@simple_mobile_app/state';

export async function persistPostsState(state: PostsState): Promise<void> {
  try {
    const stateToStore = {
      items: state.items,
      currentPage: state.currentPage,
      hasMore: state.hasMore,
    };
    await AsyncStorage.setItem(
      POSTS_STATE_KEY,
      JSON.stringify(stateToStore),
    );
  } catch (error) {
    console.warn('Failed to persist posts state:', error);
  }
}

export async function loadPostsState(): Promise<Partial<PostsState> | null> {
  try {
    const data = await AsyncStorage.getItem(POSTS_STATE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.warn('Failed to load posts state:', error);
    return null;
  }
}

export async function loadPersistedState(): Promise<void> {
  try {
    const data = await AsyncStorage.getItem(PERSISTED_STATE_KEY);
    if (data) {
      // Data is already loaded via loadPostsState in postsSlice
    }
  } catch (error) {
    console.warn('Failed to load persisted state:', error);
  }
}

export async function clearAllStorage(): Promise<void> {
  try {
    await AsyncStorage.multiRemove([POSTS_STATE_KEY, PERSISTED_STATE_KEY]);
  } catch (error) {
    console.warn('Failed to clear storage:', error);
  }
}
