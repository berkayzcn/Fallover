// import React from "react";
// import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import Button from "../Button";
// import { useNavigation } from "@react-navigation/native";
// import LinearGradient from "react-native-linear-gradient";



// const WelcomeCard = ({ usernName }) => {

//     const navigation = useNavigation();

//     return (

//         // <View>

//                     <View style={styles.container}>

//                         <View style={styles.falciContainer}>

//                             <View>

//                                 <View style={{ flexDirection: 'column' }}>


//                                     <Text style={styles.text}>Bugun burcun sana {usernName}</Text>
//                                     <Text style={styles.text}>ne söylüyor ?</Text>

//                                 </View>

//                                 <View style={{ marginVertical: 10 }}>
//                                     <Button text={'Buraya tıkla'} theme="fourth" onPress={() => navigation.navigate("FalDetails")} />
//                                 </View>

//                             </View>

//                             <View style={{
//                                 //alignContent: 'center', 
//                                 //alignItems:'center', 
//                                 justifyContent: 'center',
//                                 marginLeft: 40
//                             }}>
//                                 <Image source={require('../../Assets/horoscope.png')} style={styles.image} />
//                             </View>
                            
//                         </View>


//                     </View>
       
//         // </View>
//     )
// }

// export default WelcomeCard;

// const styles = StyleSheet.create({
//     linearGradient: {
//         //  flex: 1,
//         // paddingLeft: 15,
//         // paddingRight: 15,
//         // borderRadius: 5
//         padding : 10,
//         borderRadius : 15,
//         marginHorizontal : 8,
//         marginBottom : 4
        
//         // paddingVertical : 4

        
//       },

//     container: {
//         borderRadius: 15,
//         borderColor: 'blue',
//         //borderWidth: 2,
//         marginLeft: 6,
//         marginRight: 6,
//         padding: 13,
//         //backgroundColor : '#FFC1C1',
        
//         backgroundColor : '#fde4dd',
//         backgroundColor : 'blue',
//         width :180,
//         height : 275,
//         alignItems : 'center',
//         justifyContent : 'center'
        
//       //  backgroundColor: "#6856c2",
//     //    backgroundColor: "blue",
//   //      backgroundColor: "#5232a8", //guzel
//         // backgroundColor: "",
//         // position : 'absolute',
//         // top : 0
//         //flex : 1


//         //alignContent : 'flex-end',
//     },

//     falciContainer: {
//        // flexDirection: 'row',
//     },

//     image: {
//         width: 105,
//         height: 125,
//         borderRadius: 45,
//         marginLeft: 30,
//         //padd
//         // alignSelf: 'flex-end',
//         //flexDirection: 'row'
//         // alignContent : 'center',
//         //alignSelf : 'center',
//         //justifyContent : 'center'

//     },

//     falciIsimContainer: {
//         paddingTop: 12,
//         paddingLeft: 8,
//     },


//     text: {
//         //fontFamily: 'Party LET',
//         fontFamily: 'MarkerFelt-Thin',
//         //fontFamily : 'Futura',
//         fontSize: 20,
//         color: 'white',
//         fontWeight: '100',
//         marginVertical: 5,

//     },


//     welcomeText: {
//         color: 'white',
//         fontSize: 14,
//         marginBottom: 3
//     },


//     butoncontainer: {
//         width: 58,
//         height: 34,
//         backgroundColor: 'purple'
//     },


//     butonText: {
//         color: 'white'
//     }



// })



import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

const horoscopes = [
  { id: '1', name: 'Koç', image: require('../../Assets/koc.png') },
  { id: '2', name: 'Boğa', image: require('../../Assets/boga.png') },
  { id: '3', name: 'İkizler', image: require('../../Assets/ikizler.png') },
  { id: '4', name: 'Yengeç', image: require('../../Assets/yengec.png') },
  { id: '5', name: 'Aslan', image: require('../../Assets/aslan.png') },
  { id: '6', name: 'Başak', image: require('../../Assets/basak.png') },
  { id: '7', name: 'Terazi', image: require('../../Assets/terazi.png') },
  { id: '8', name: 'Akrep', image: require('../../Assets/akrep.png') },
  { id: '9', name: 'Yay', image: require('../../Assets/yay.png') },
  { id: '10', name: 'Oğlak', image: require('../../Assets/oglak.png') },
  { id: '11', name: 'Kova', image: require('../../Assets/kova.png') },
  { id: '12', name: 'Balık', image: require('../../Assets/balik.png') },
  // Diğer burçları buraya ekleyebilirsin
];

const { width } = Dimensions.get('window');
//const CARD_WIDTH = (width / 2) - 24; // Ekran genişliğine göre kart genişliğini ayarlıyoruz
const CARD_WIDTH = (width / 3) - 16; // Ekran genişliğine göre kart genişliğini ayarlıyoruz
//const CARD_WIDTH = (width / 3)  // Ekran genişliğine göre kart genişliğini ayarlıyoruz

const HoroscopeSelection = ({ navigation }) => {
  const [selectedHoroscope, setSelectedHoroscope] = useState(null);

  const renderHoroscope = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        setSelectedHoroscope(item);
       // navigation.navigate('DailyHoroscope', { horoscope: item });
        //navigation.navigate('BurcApi', { horoscope: item });
      }}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={horoscopes}
        renderItem={renderHoroscope}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={styles.row} // Satır stilini ayarlamak için
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 16,
    padding: 8,
    backgroundColor: '#fff',
     
  },
  row: {
   justifyContent: 'space-between', // Kartlar arasında boşluk bırakmak için
  },
  card: {
    width: CARD_WIDTH,
    // height: 120, // Kartın yüksekliği
    height: 167, // Kartın yüksekliği
    backgroundColor: '#f9f9f9',
    //backgroundColor: '#fde4dd',
   // backgroundColor: '#cce4eb',
   // backgroundColor: ' rgb(9,63,121, 64)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 16, // Kartlar arasında dikey boşluk
     shadowOpacity : 1,
     shadowColor : 'grey',


      borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,

        //golge ile kalin kenar
        shadowOpacity: 1,
        shadowOffset: 1,
        shadowOffset: {
            width: 3, // sağa doğru
            height: 3,  //aşağı doğru
        },
        shadowOpacity: 0.6
  },
  image: {
    width: 70,
    height: 74,
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HoroscopeSelection;


// const { width } = Dimensions.get('window');
// const CARD_WIDTH = width / 3; // Ekran genişliğini tam üçe bölerek kart genişliğini ayarlıyoruz

// const HoroscopeSelection = ({ navigation }) => {
//   const renderHoroscope = ({ item }) => (
//     <TouchableOpacity
//       style={styles.card}
//       onPress={() => navigation.navigate('WeeklyHoroscope', { horoscope: item })}
//     >
//       <Image source={item.image} style={styles.image} />
//       <Text style={styles.name}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={horoscopes}
//         renderItem={renderHoroscope}
//         keyExtractor={(item) => item.id}
//         numColumns={3}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   card: {
//     width: CARD_WIDTH,
//     // height: 120,
//     height: 185,
//     backgroundColor: '#f9f9f9',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 10,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   image: {
//     width: 40,
//     height: 40,
//     marginBottom: 6,
//   },
//   name: {
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// });

// export default HoroscopeSelection;
