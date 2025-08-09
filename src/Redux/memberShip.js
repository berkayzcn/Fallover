



const INITIAL_STATE = {
    goldMembership: false,   // Kullanıcının Gold üye olup olmadığı
    goldExpirationDate: null, // Gold üyelik bitiş tarihi
    dailyFalHakki: 0,        // Günlük kalan fal hakkı
};


export default (state = INITIAL_STATE, action) => {
    switch (action.type) {
        case 'SET_MEMBERSHIP':
            return { ...state, goldMembership: action.payload };

        case 'SET_GOLD_EXPIRATIONSDATE':
            return { ...state, goldExpirationDate: action.payload };

        case 'SET_DAILYHAK':
            return { ...state, dailyFalHakki: action.payload };

        case "DECREMENT_FAL_HAKKI":
            return { ...state, dailyFalHakki: state.dailyFalHakki > 0 ? state.dailyFalHakki - 1 : 0 };


        default:
            return state;
    }
};
