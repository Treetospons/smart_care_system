import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TAuth = {
  isLogedIn: boolean;
  userToken?: string | null;
};

const initialState: TAuth = {
  isLogedIn: false,
  userToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ userToken: string }>) => {
      state.isLogedIn = true;
      state.userToken = action.payload.userToken;
    },
    logout: state => {
      state.isLogedIn = false;
      state.userToken = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
