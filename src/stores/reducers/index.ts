import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './auth';
import reqiestReducer from './reqiest';

const rootReducer = combineReducers({
  authReducer,
  reqiestReducer,
});

export default rootReducer;
