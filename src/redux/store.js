import { configureStore } from '@reduxjs/toolkit';
import {rootReducer} from './reducer/rootReducer.js';


export const store = configureStore({
  reducer: {
    reducer:rootReducer
  },
});
