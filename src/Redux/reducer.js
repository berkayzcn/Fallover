//store yapisinida burada kuruyoruz
//reducer -> icinde state ve action i parametre olarak alir ve ardindan action.type ve payload a gore state i gunceller ardindan state i geri doner

const INITIAL_STATE = {
    name: "default",
    birthDate: "default",
    gender: "default",
    relationShip: "default",

    // guestName: "default",
    // guestBirth: "default",
    // guestGender: "default",
    // guestRelationShip: "default",
}

export default (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case "SET_NAME":
            return { ...state, name: action.payload } //name datasini guncelliyoruz

        case "SET_GENDER":
            return { ...state, gender: action.payload } //name datasini guncelliyoruz

        case "SET_BIRTHDATE":
            return { ...state, birthDate: action.payload } //name datasini guncelliyoruz

        case "SET_RSHP":
            return { ...state, relationShip: action.payload } //name datasini guncelliyoruz

        // //GuestPart

        // case "SET_GUESTNAME":
        //     return { ...state, guestName: action.payload } //name datasini guncelliyoruz

        // case "SET_GUESTGENDER":
        //     return { ...state, guestGender: action.payload } //name datasini guncelliyoruz

        // case "SET_BIRTH":
        //     return { ...state, guestBirth: action.payload } //name datasini guncelliyoruz

        // case "SET_GUESTRELATIONSHIP":
        //     return { ...state, guestRelationShip: action.payload } //name datasini guncelliyoruz





        default:
            return state
    }
};