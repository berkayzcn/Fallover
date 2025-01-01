import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import Icon2 from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native';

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

  const { GeneralResponse } = useSelector(state => state);

  const renderHoroscope = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        setSelectedHoroscope(item);
         navigation.navigate('SecilenBurc', { horoscope: item });
        //navigation.navigate('BurcApi', { horoscope: item });
      }}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#C33764', '#1D2671']}
      style={{ flex: 1 }}
    >
      <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
        {/* <Icon name="times" size={24} color="white" /> */}
        <Icon2 name="chevron-back" size={24} color = "white" />
      </TouchableOpacity>

      <View style={styles.container}>
        <FlatList
          data={horoscopes}
          renderItem={renderHoroscope}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={styles.row} // Satır stilini ayarlamak için
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 16,
    padding: 8,
    //backgroundColor: '#fff',
    paddingTop: 90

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
    shadowOpacity: 1,
    shadowColor: 'grey',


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

  closeButton: {
    position: 'absolute',
    top: 55,
    //marginTop : 60,
    left: 15,
    zIndex: 1,
  },
});

export default HoroscopeSelection;


