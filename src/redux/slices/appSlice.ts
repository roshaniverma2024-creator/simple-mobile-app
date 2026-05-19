import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {AppState as AppStateType} from '@src/types';
import {loadPersistedState} from '@services/storage';

export const initializeApp = createAsyncThunk(
  'app/initialize',
  async () => {
    return await loadPersistedState();
  },
);

export const handleAppStateChange = createAsyncThunk(
  'app/handleStateChange',
  async (state: AppStateType['appState']) => {
    // Could persist data or perform cleanup when app goes to background
    return state;
  },
);

const initialState: AppStateType = {
  appState: 'active',
  isOnline: true,
  hasInitialized: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnlineStatus: (state, action) => {
      state.isOnline = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(initializeApp.fulfilled, (state, action) => {
        state.hasInitialized = true;
      })
      .addCase(handleAppStateChange.fulfilled, (state, action) => {
        state.appState = action.payload;
      });
  },
});

export const {setOnlineStatus} = appSlice.actions;
export default appSlice.reducer;
