//action -> icinde "type" ve "payload"  tasiyan js objesidir

//isim, cinsiyet, dogumtarihi, iliski durumu

export const SetName = (name) => {
    return {
        type: "SET_NAME",
        payload : name
    }
}

export const SetGender = (gender) => {
    return {
        type: "SET_GENDER",
        payload : gender
    }
}

export const SetBirthDate = (birthDate) => {
    return {
        type: "SET_BIRTHDATE",
        payload : birthDate
    }
}


export const SetRelationship = (relationShip) => {
    return {
        type: "SET_RSHP",
        payload : relationShip
    }
}  

