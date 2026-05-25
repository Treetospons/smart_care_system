import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TRequest } from '~/modules/request/models/request-model';

export type TInitialRequest = {
  data: TRequest[];
};

const initialState: TInitialRequest = {
  data: [],
};

const reqiestSlice = createSlice({
  name: 'reqiest',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<TRequest>) => {
      state.data.push(action.payload);
    },
    clear: state => {
      state.data = [];
    },
  },
});

export const { add, clear } = reqiestSlice.actions;

export default reqiestSlice.reducer;
