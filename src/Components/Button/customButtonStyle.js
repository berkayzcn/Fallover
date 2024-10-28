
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
            //backgroundColor: 'white',
            //backgroundColor: '#7C1041',
            //backgroundColor: '#222489',
            //backgroundColor: '#fcc203',
            backgroundColor: '#6856c2',
            //borderColor: '#00897b',
            //borderWidth: 1,
            marginTop: 18,
            borderRadius: 10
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
            borderRadius: 10
        },


        title: {
            ...base_style.title,
            fontSize: 15,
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
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            //backgroundColor: 'transparant',

            //borderColor: '#00897b',
            //   borderColor: '#ffa38c',
              borderColor: 'white',
            //  borderColor: '#fde4dd',
            //borderColor: 'white',
            borderWidth: 1,
            borderRadius: 15,


            marginTop: 13,

            padding: 8,

            alignItems: 'center',
        },


        title: {
            ...base_style.title,
            fontSize: 12,
            color: 'white',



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
            backgroundColor: '#6856c2',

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
            color: 'white',
            //color : '#6856c2',
            fontFamily: 'MarkerFelt-Thin'



        },
    }),
};

