

const INITIAL_STATE = {
    goldAmount : 0,
}

export default (state = INITIAL_STATE, action) => {
    switch (action.type) {

        case "SET_GOLDAMOUNT":

            return {...state, goldAmount: action.payload}

            default:
                return state
    }
}