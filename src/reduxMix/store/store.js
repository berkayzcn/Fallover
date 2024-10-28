// src/redux/store/store.js
//import { createStore, combineReducers } from 'redux';

// store.js
import { configureStore } from '@reduxjs/toolkit';
import genderReducer from '../SliceReducer';

const store = configureStore({
  reducer: {
    gender: genderReducer,
    
  },
});

export default store;


// import { legacy_createStore, combineReducers } from 'redux';
// import genderReducer from '../reducers/genderReducer';

// const rootReducer = combineReducers({
//   gender: genderReducer,
// });

// const store = legacy_createStore(rootReducer);

// export default store;
