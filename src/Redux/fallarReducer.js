

const INITIAL_STATE = {
    falTitle: [],
    falciAdi: [],
    fal: [],
    date: []
};

export default (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case 'SET_FALTITLE':
            return { ...state, falTitle: action.payload };

        case 'SET_FALCIADI':
            return { ...state, falciAdi: action.payload };

        case 'SET_FAL':
            return { ...state, fal: action.payload };

        case 'SET_DATE':
            return { ...state, date: action.payload };

        default:
            return state;
    }
};
