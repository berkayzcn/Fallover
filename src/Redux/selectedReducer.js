//store yapisinida burada kuruyoruz
//reducer -> icinde state ve action i parametre olarak alir ve ardindan action.type ve payload a gore state i gunceller ardindan state i geri doner

const INITIAL_STATE = {
    selectedName: "default",
    selectedGender: "default",
    selectedBirth: "default",
    selectedRelationShip: "default",
}

export default (state = INITIAL_STATE, action) => {
    switch (action.type) {


        case "SET_SELECTEDNAME":
            return { ...state, selectedName: action.payload } //name datasini guncelliyoruz

        case "SET_SELECTEDGENDER":
            return { ...state, selectedGender: action.payload } //name datasini guncelliyoruz

        case "SET_SELECTEDBIRTH":
            return { ...state, selectedBirth: action.payload } //name datasini guncelliyoruz

        case "SET_SELECTEDRELATIONSHIP":
            return { ...state, selectedRelationShip: action.payload } //name datasini guncelliyoruz


        default:
            return state
    }
};