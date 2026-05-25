import { combineReducers } from '@reduxjs/toolkit';
import reqiestSlice from './reqiest-slice';

const reqiestReducer = combineReducers({
  reqiestSlice,
});

export default reqiestReducer;
