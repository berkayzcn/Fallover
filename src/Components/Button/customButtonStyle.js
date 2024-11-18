
// import { StyleSheet } from "react-native";

// const base_style = StyleSheet.create({
//     container: {
//         //backgroundColor : '#00897b',  
//         padding: 8,
//         margin: 10,
//         alignItems: 'center',
//         borderRadius: 5,

//     },
//     button_container: {
//         flexDirection: 'row',
//         alignItems: 'center'
//     },
//     title: {
//         marginLeft: 5,
//         color: 'white',
//         fontWeight: 'bold',
//         //fontSize: 17,
//     },
// })


// export default {

//     primary: StyleSheet.create({
//         ...base_style,
//         container: {
//             ...base_style.container,
//             //backgroundColor: '#00897b',
//             //backgroundColor: '#e0752d',
//             //backgroundColor: 'blue',
//             //backgroundColor: '#4c89d9',
//             backgroundColor: '#3369b0',
//             //color : "blue"
//         },

//         title: {
//             ...base_style.title,
//             color: 'white',
//         },
//     }),


//     secondary: StyleSheet.create({
//         ...base_style,
//         container: {
//             ...base_style.container,
//             backgroundColor: 'white',
//             borderColor: '#00897b',
//             borderColor: '#e0752d',
//             borderWidth: 1,
//         },


//         title: {
//             ...base_style.title,
//             // color: '#e0752d',
//             color: 'black',


//         },
//     }),

//     third: StyleSheet.create({
//         ...base_style,
//         container: {
//             ...base_style.container,
//             //backgroundColor: 'white',
//             //backgroundColor: '#7C1041',
//             //backgroundColor: '#222489',
//             //backgroundColor: '#fcc203',
//             backgroundColor: '#6856c2',
//             //borderColor: '#00897b',
//             //borderWidth: 1,
//             marginTop: 18,
//             borderRadius: 10
//         },


//         title: {
//             ...base_style.title,
//             fontSize: 15,
//             // color: '#e0752d',
//             // color: 'white',
//             color: 'white',
//             // color: 'black',



//         },
//     }),

//     disabledTheme: StyleSheet.create({
//         ...base_style,
//         container: {
//             ...base_style.container,
//             //backgroundColor: 'white',
//             //backgroundColor: '#7C1041',
//             //backgroundColor: '#222489',
//             //backgroundColor: '#fcc203',
//             backgroundColor: 'grey',
//             //borderColor: '#00897b',
//             //borderWidth: 1,
//             marginTop: 18,
//             borderRadius: 10
//         },


//         title: {
//             ...base_style.title,
//             fontSize: 15,
//             // color: '#e0752d',
//             // color: 'white',
//             color: 'grey',
//             // color: 'black',



//         },
//     }),

//     fourth: StyleSheet.create({
//         ...base_style,
//         container: {
//             // ...base_style.container,
//             //backgroundColor: 'white',
//             //backgroundColor: '#7C1041',
//             //backgroundColor: '#222489',
//             //backgroundColor: '#fcc203',
//             backgroundColor: '#2d4cb3',
//             backgroundColor: '#2d4cb3',
//             backgroundColor: 'woodgreen',
//             backgroundColor: 'rgba(0, 0, 0, 0.3)',
//             //backgroundColor: 'transparant',

//             //borderColor: '#00897b',
//             //   borderColor: '#ffa38c',
//               borderColor: 'white',
//             //  borderColor: '#fde4dd',
//             //borderColor: 'white',
//             borderWidth: 1,
//             borderRadius: 15,


//             marginTop: 13,

//             padding: 8,

//             alignItems: 'center',
//         },


//         title: {
//             ...base_style.title,
//             fontSize: 12,
//             color: 'white',



//         },
//     }),


//     fiveth: StyleSheet.create({
//         ...base_style,
//         container: {
//             // ...base_style.container,
//             //backgroundColor: 'white',
//             //backgroundColor: '#7C1041',
//             //backgroundColor: '#222489',
//             //backgroundColor: '#fcc203',
//             backgroundColor: 'purple',

//             //borderColor: '#00897b',
//             borderColor: '#e0752d',
//             borderWidth: 1,


//             marginTop: 8,
//             padding: 8,

//             alignItems: 'center',
//             borderRadius: 9,
//         },


//         title: {
//             ...base_style.title,
//             fontSize: 12,
//             color: 'white',



//         },
//     }),


//     sixth: StyleSheet.create({
//         ...base_style,
//         container: {
//             // ...base_style.container,
//             //backgroundColor: 'white',
//             //backgroundColor: '#7C1041',
//             //backgroundColor: '#222489',
//             //backgroundColor: '#fcc203',
//             backgroundColor: 'purple',
//             backgroundColor: '#6856c2',

//             //borderColor: '#00897b',
//             //borderColor: 'grey',
//             //borderWidth: 1,


//             //marginTop : 8,    
//             padding: 11,

//             alignItems: 'center',
//             borderRadius: 6,
//         },


//         title: {
//             ...base_style.title,
//             fontSize: 15,
//             //fontWeight : "100",
//             color: 'white',
//             //color : '#6856c2',
//             fontFamily: 'MarkerFelt-Thin'



//         },
//     }),
// };


import { StyleSheet } from "react-native";

const base_style = StyleSheet.create({
    container: {
        //backgroundColor : '#00897b',  
        padding: 8,
        margin: 10,
        alignItems: 'center',
        borderRadius: 5,

    },
    button_container: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    title: {
        marginLeft: 5,
        color: 'white',
        fontWeight: 'bold',
        //fontSize: 17,
    },
})


export default {

    primary: StyleSheet.create({
        ...base_style,
        container: {
            ...base_style.container,
            //backgroundColor: '#00897b',
            //backgroundColor: '#e0752d',
            //backgroundColor: 'blue',
            //backgroundColor: '#4c89d9',
            backgroundColor: '#3369b0',
            //color : "blue"
        },

        title: {
            ...base_style.title,
            color: 'white',
        },
    }),


    secondary: StyleSheet.create({
        ...base_style,
        container: {
            ...base_style.container,
            backgroundColor: 'white',
            borderColor: '#00897b',
            borderColor: '#e0752d',
            borderWidth: 1,
        },


        title: {
            ...base_style.title,
            // color: '#e0752d',
            color: 'black',


        },
    }),

    third: StyleSheet.create({
        ...base_style,
        container: {
            ...base_style.container,
            backgroundColor: '#d2e8ff',
            backgroundColor: '#cce4eb',
            backgroundColor: 'rgba(243,159,26,255)',



            marginTop: 18,
            borderRadius: 10,
            borderTopWidth: 1,
            borderLeftWidth: 1,
            borderBottomWidth: 4, // alt kenar daha kalın
            borderRightWidth: 4,
        },


        title: {
            ...base_style.title,
            fontSize: 15,
            // color: '#e0752d',
            // color: 'white',
            color: 'white',
            // color: 'black',



        },
    }),

    disabledTheme: StyleSheet.create({
        ...base_style,
        container: {
            ...base_style.container,
            //backgroundColor: 'white',
            //backgroundColor: '#7C1041',
            //backgroundColor: '#222489',
            //backgroundColor: '#fcc203',
            backgroundColor: 'grey',
            //borderColor: '#00897b',
            //borderWidth: 1,
            marginTop: 18,
            borderRadius: 10,

        },


        title: {
            ...base_style.title,
            fontSize: 15,
            fontWeight: '400',
            // color: '#e0752d',
            // color: 'white',
            color: 'grey',
            // color: 'black',



        },
    }),

    fourth: StyleSheet.create({
        ...base_style,
        container: {
            // ...base_style.container,
            //backgroundColor: 'white',
            //backgroundColor: '#7C1041',
            //backgroundColor: '#222489',
            //backgroundColor: '#fcc203',
            backgroundColor: '#2d4cb3',
            backgroundColor: '#2d4cb3',
            backgroundColor: 'woodgreen',
            backgroundColor: 'rgba(0, 0, 0, 0.3)', //transparant
            backgroundColor: 'white',

            //borderColor: '#00897b',
            //   borderColor: '#ffa38c',
            borderColor: 'black',
            //  borderColor: '#fde4dd',
            //borderColor: 'white',
            //borderWidth: 1,
            borderRadius: 15,


            marginTop: 13,

            padding: 8,

            alignItems: 'center',

            // shadowOpacity : 1,
            // shadowOffset : 1,
            // shadowOffset: {
            //     width: 5, // sağa doğru
            //     height: 5, // aşağı doğru
            //   },
            //   shadowOpacity: 0.9, // gölgenin opaklığı
            //   //shadowRadius: 10, // gölgenin yayılma oranı

            borderTopWidth: 1,
            borderLeftWidth: 1,
            borderBottomWidth: 4, // alt kenar daha kalın
            borderRightWidth: 4,


        },


        title: {
            ...base_style.title,
            fontSize: 13,
            color: 'black',
            fontWeight: 'bold',
            //fontFamily: 'HoeflerText-Black',
            //fontFamily: 'Bodoni 72 Smallcaps',
            // fontFamily: 'Chalkduster',
            //fontFamily: 'GillSans',
            //fontFamily: 'HoeflerText-Black',
            //fontFamily: 'Menlo-Bold',
            //fontFamily: 'HoeflerText-Black',
            fontFamily: 'Menlo-Bold',
            // fontFamily: 'Marker Felt', //G
            //fontWeight : '500',
            //       fontFamily: 'Copperplate', //G



        },
    }),


    fiveth: StyleSheet.create({
        ...base_style,
        container: {
            // ...base_style.container,
            //backgroundColor: 'white',
            //backgroundColor: '#7C1041',
            //backgroundColor: '#222489',
            //backgroundColor: '#fcc203',
            backgroundColor: 'purple',

            //borderColor: '#00897b',
            borderColor: '#e0752d',
            borderWidth: 1,


            marginTop: 8,
            padding: 8,

            alignItems: 'center',
            borderRadius: 9,
        },


        title: {
            ...base_style.title,
            fontSize: 12,
            color: 'white',



        },
    }),


    sixth: StyleSheet.create({
        ...base_style,
        container: {
            // ...base_style.container,
            //backgroundColor: 'white',
            //backgroundColor: '#7C1041',
            //backgroundColor: '#222489',
            //backgroundColor: '#fcc203',
            backgroundColor: 'purple',
            // backgroundColor: '#6856c2',
            backgroundColor: '#d2e8ff',
            backgroundColor: '#f3971a',
            backgroundColor: 'rgba(243,159,26,255)',

            borderRadius: 15,
            borderTopWidth: 1,
            borderLeftWidth: 1,
            borderBottomWidth: 4, // alt kenar daha kalın
            borderRightWidth: 4,
            // marginHorizontal: 20,



            //borderColor: '#00897b',
            //borderColor: 'grey',
            //borderWidth: 1,


            //marginTop : 8,    
            padding: 11,

            alignItems: 'center',
            borderRadius: 6,
        },


        title: {
            ...base_style.title,
            fontSize: 15,
            //fontWeight : "100",
            color: 'black',
            //fontWeight : '600',
            //color : '#6856c2',
            fontFamily: 'MarkerFelt-Thin',
            fontFamily: 'Futura',
            fontFamily: 'Didot-Bold',
            fontFamily: 'Lao Sangam MN',
            fontFamily: 'KohinoorBangla',
            fontFamily: 'Helvetica',
            // fontFamily: 'Gujarati Sangam MN',


            // fontFamily: 'Euphemia UCAS',




        },
    }),
};



