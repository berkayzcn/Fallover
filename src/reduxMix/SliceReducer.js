// genderSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedGender: null,
  birthDate : null,
  relationship : null,

  username : null,
  profession : null,

  images : [null, null, null],

  email : null,

  falci : null,


  name: '',
  birthdate: null,
  gender: '',
  relationshipStatus: '',
};

const genderSlice = createSlice({
  name: 'user',

  initialState,

  
  reducers: {

    setGender: (state, action) => {
      state.selectedGender = action.payload;
    },

    setBirthDate: (state, action) => {
        state.birthDate = action.payload
    },

    setRelationship: (state, action) => {
      state.relationship = action.payload
    },

    setName: (state, action) => {
      state.username = action.payload
    },

    setProfession : (state, action) => {
      state.profession = action.payload
    },

    setImages: (state, action) => {
      state.images = action.payload;
    },

    setEmail : (state, action) => {
      state.email = action.payload;
    },

    setFalci : (state, action) => {
      state.falci = action.payload;
    },
    
  },

});

export const { setGender, setBirthDate, setRelationship, setName, setProfession, setImages, setEmail, setFalci } = genderSlice.actions;

export default genderSlice.reducer;