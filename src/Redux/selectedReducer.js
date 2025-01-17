//store yapisinida burada kuruyoruz
//reducer -> icinde state ve action i parametre olarak alir ve ardindan action.type ve payload a gore state i gunceller ardindan state i geri doner

const INITIAL_STATE = {
    selectedName: "default",
    selectedGender: "default",
    selectedBirth: "default",
    selectedRelationShip: "default",
    selectedFalci: "default",
    selectedImages: [null, null, null],
    selectedZodiac: "default",
    selectedTopic: "default"
}

export default (state = INITIAL_STATE, action) => {
    switch (action.type) {


        case "SET_SELECTEDNAME":
            return { ...state, selectedName: action.payload }

        case "SET_SELECTEDGENDER":
            return { ...state, selectedGender: action.payload }

        case "SET_SELECTEDBIRTH":
            return { ...state, selectedBirth: action.payload }

        case "SET_SELECTEDRELATIONSHIP":
            return { ...state, selectedRelationShip: action.payload }

        case "SET_SELECTEDIMAGES":
            return { ...state, selectedImages: action.payload }

        case "SET_SELECTEDFALCI":
            return { ...state, selectedFalci: action.payload }

        case "SET_SELECTEDZODIAC":
            return { ...state, selectedZodiac: action.payload }

        case "SET_SELECTEDTOPIC":
            return { ...state, selectedTopic: action.payload }

        default:
            return state
    }
};