import {configureStore} from '@reduxjs/toolkit';
import postsReducer from './slices/postsSlice';
import appReducer from './slices/appSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    app: appReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootStateType = ReturnType<typeof store.getState>;
