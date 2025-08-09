//action -> icinde "type" ve "payload"  tasiyan js objesidir

import { Platform } from "react-native";

//isim, cinsiyet, dogumtarihi, iliski durumu

export const SetName = name => {
  return {
    type: 'SET_NAME',
    payload: name,
  };
};

export const SetGender = gender => {
  return {
    type: 'SET_GENDER',
    payload: gender,
  };
};

export const SetZodiacSign = zodiacSign => {
  return {
    type: 'SET_ZODIACSIGN',
    payload: zodiacSign,
  };
};

export const SetBirthDate = birthDate => {
  return {
    type: 'SET_BIRTHDATE',
    payload: birthDate,
  };
};

export const SetRelationship = relationShip => {
  return {
    type: 'SET_RSHP',
    payload: relationShip,
  };
};

export const SetSelectedName = selectedName => {
  return {
    type: 'SET_SELECTEDNAME',
    payload: selectedName,
  };
};

export const SetSelectedGender = selectedGender => {
  return {
    type: 'SET_SELECTEDGENDER',
    payload: selectedGender,
  };
};

export const SetSelectedBirth = selectedBirth => {
  return {
    type: 'SET_SELECTEDBIRTH',
    payload: selectedBirth,
  };
};

export const SetSelectedRelationship = selectedRelationShip => {
  return {
    type: 'SET_SELECTEDRELATIONSHIP',
    payload: selectedRelationShip,
  };
};

export const SetSelectedImages = selectedImages => {
  return {
    type: 'SET_SELECTEDIMAGES',
    payload: selectedImages,
  };
};

export const SetSelectedFalci = selectedFalci => {
  return {
    type: 'SET_SELECTEDFALCI',
    payload: selectedFalci,
  };
};

export const SetSelectedZodiac = selectedZodiac => {
  return {
    type: 'SET_SELECTEDZODIAC',
    payload: selectedZodiac,
  };
};

export const SetSelectedTopic = selectedTopic => {
  return {
    type: 'SET_SELECTEDTOPIC',
    payload: selectedTopic,
  };
};

export const SetGoldAmount = goldAmount => {
  return {
    type: 'SET_GOLDAMOUNT',
    payload: goldAmount,
  };
};

export const SetFalTitle = falTitle => {
  return {
    type: 'SET_FALTITLE',
    payload: falTitle,
  };
};

export const SetFalciAdi = falciAdi => {
  return {
    type : 'SET_FALCIADI',
    payload: falciAdi,
  };
};

export const SetFal = fal => {
  return{
    type : 'SET_FAL',
    payload : fal,
  };
};

export const SetDate = date => {
  return{
    type : 'SET_DATE',
    payload : date,
  };
};


export const SetMemberShip = goldMembership => {
  return{
    type : 'SET_MEMBERSHIP',
    payload : goldMembership,
  };
};

export const SetGoldExpirationsDate = goldExpirationsDate => {
  return{
    type : 'SET_GOLD_EXPIRATIONSDATE',
    payload : goldExpirationsDate,
  };
};


export const SetDailyHak = dailyFalHakki => {
  return{
    type : 'SET_DAILYHAK',
    payload : dailyFalHakki,
  };
};







// images : [null, null, null],
// setImages: (state, action) => {
//   state.images = action.payload;
// },
