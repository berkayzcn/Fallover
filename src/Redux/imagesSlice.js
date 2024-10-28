import { createSlice } from '@reduxjs/toolkit';

const imagesSlice = createSlice({

  name: 'images',
  
  initialState: [null, null, null],
  reducers: {
    setImages: (state, action) => {
      return action.payload;
    },
  },
});

export const { setImages } = imagesSlice.actions;
export default imagesSlice.reducer;
