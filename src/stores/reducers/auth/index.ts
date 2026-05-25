import { combineReducers } from '@reduxjs/toolkit';
import authSlice from './auth-slice';

const authReducer = combineReducers({
  authSlice,
});

export default authReducer;
