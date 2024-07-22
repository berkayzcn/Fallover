import { createStore } from 'redux';

const initialState = {
  selectedItem: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_SELECTED_ITEM':
      return {
        ...state,
        selectedItem: action.payload,
      };
    default:
      return state;
  }
};

const store = createStore(reducer);

export default store;
