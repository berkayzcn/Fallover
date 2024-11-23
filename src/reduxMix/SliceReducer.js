// genderSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedGender: null,
  birthDate: null,
  relationship: null,

  username: null,
  profession: null,

  images: [null, null, null],

  email: null,

  falci: null,


  // name1: null,
  // name1: null,
  // birthDate1: null,
  // gender1: null,
  // relationshipStatus1: null,
  
};

const genderSlice = createSlice({
  name: 'user',

  initialState,


  reducers: {
    
  //   setUserData: (state, action) => {
  //     state.name1 = action.payload.name;
  //     state.relationshipStatus1 = action.payload.relationshipStatus;
  //     state.birthDate1 = action.payload.birthdate;
  //     state.gender1 = action.payload.gender;
  // },


    // setName1: (state, action) => {
    //   state.name1 = action.payload;
    // },

    // setBirthDate1: (state, action) => {
    //   state.birthDate1 = action.payload;
    // },

    // setGender1: (state, action) => {
    //   state.gender1 = action.payload;
    // },

    // setRelationship1: (state, action) => {
    //   state.relationshipStatus1 = action.payload;
    // },





    setBirthDate: (state, action) => {
      state.birthDate = action.payload
    },

    setRelationship: (state, action) => {
      state.relationship = action.payload
    },

    setName: (state, action) => {
      state.username = action.payload
    },

    setProfession: (state, action) => {
      state.profession = action.payload
    },

    setImages: (state, action) => {
      state.images = action.payload;
    },

    setEmail: (state, action) => {
      state.email = action.payload;
    },

    setFalci: (state, action) => {
      state.falci = action.payload;
    },

    setGender: (state, action) => {
      state.selectedGender = action.payload;
    },
    
    
  },

});

export const {
  setBirthDate,
  setGender,
  setRelationship,
  setName,
  setProfession,
  setImages,
  setEmail,
  setFalci,
  // setName1,
  // setGender1,
  // setBirthDate1,
  // setRelationship1
} = genderSlice.actions;

export default genderSlice.reducer;