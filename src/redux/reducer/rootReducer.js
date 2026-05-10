import { combineReducers } from '@reduxjs/toolkit';
import saleReducer from "../slice/salesSlice"


export const rootReducer=combineReducers({
    sale:saleReducer
})
