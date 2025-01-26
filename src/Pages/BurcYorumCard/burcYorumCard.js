import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

const horoscopes = [
  {id: '1', name: 'Koç', image: require('../../Assets/koc.png')},
  {id: '2', name: 'Boğa', image: require('../../Assets/boga.png')},
  {id: '3', name: 'İkizler', image: require('../../Assets/ikizler.png')},
  {id: '4', name: 'Yengeç', image: require('../../Assets/yengec.png')},
  {id: '5', name: 'Aslan', image: require('../../Assets/aslan.png')},
  {id: '6', name: 'Başak', image: require('../../Assets/basak.png')},
  {id: '7', name: 'Terazi', image: require('../../Assets/terazi.png')},
  {id: '8', name: 'Akrep', image: require('../../Assets/akrep.png')},
  {id: '9', name: 'Yay', image: require('../../Assets/yay.png')},
  {id: '10', name: 'Oğlak', image: require('../../Assets/oglak.png')},
  {id: '11', name: 'Kova', image: require('../../Assets/kova.png')},
  {id: '12', name: 'Balık', image: require('../../Assets/balik.png')},
  // Diğer burçları buraya ekleyebilirsin
];

const {width} = Dimensions.get('window');
//const CARD_WIDTH = (width / 2) - 24; // Ekran genişliğine göre kart genişliğini ayarlıyoruz
const CARD_WIDTH = width / 1 - 13; // Ekran genişliğine göre kart genişliğini ayarlıyoruz
//const CARD_WIDTH = (width / 3)  // Ekran genişliğine göre kart genişliğini ayarlıyoruz

//const navigation = useNavigation();

const HoroscopeSelection = ({navigation}) => {
  const [selectedHoroscope, setSelectedHoroscope] = useState(null);

  const {GeneralResponse} = useSelector(state => state);
  const userHoroscope = GeneralResponse.zodiacSign;

  // Kullanıcının burcunu filtrele
  const filteredHoroscope = horoscopes.filter(
    horoscope => horoscope.name === userHoroscope,
  );

  const renderHoroscope = ({item}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        setSelectedHoroscope(item);
        // navigation.navigate('DailyHoroscope', { horoscope: item });
        //navigation.navigate('BurcApi', { horoscope: item });
      }}>
      <Text style={styles.name}>Selam {item.name}</Text>
      <Image source={item.image} style={styles.image} />
    </TouchableOpacity>
  );

  const navigationTo = useNavigation();

  const navigationToDigerBurclar = () => {
    navigationTo.navigate('DigerBurclar');
  };

  return (
    <LinearGradient
      colors={['#0f0c29', '#302b63', '#24243e']}
      style={{flex: 1}}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}>
          <Icon name="times" size={24} color="white" />
        </TouchableOpacity>

        <FlatList
          // data={horoscopes}
          data={filteredHoroscope}
          renderItem={renderHoroscope}
          keyExtractor={item => item.id}
          numColumns={3}
          columnWrapperStyle={styles.row} // Satır stilini ayarlamak için
        />

        <Text style={{color: 'white', textAlign: 'center', bottom: 5}}>
          {GeneralResponse.birthDate}
        </Text>

        <View
          style={{
            marginTop: 20,
            marginHorizontal: 20,
          }}>
          <Text
            style={{
              color: 'white',
              fontWeight: 'bold',
              fontSize: 23,
            }}>
            Bugün
          </Text>

          <Text
            style={{
              color: 'white',
              fontSize: 17,
              paddingTop: 9,
            }}>
            Motto : İyi bakarsan iyi görürsün
          </Text>

          <Text
            style={{
              color: 'white',
              paddingTop: 15,
              fontSize: 18,
            }}>
            Bugün hayata yetişmek isteyeceksin... Aynı anda her şeyi isteyecek,
            yerinde durmak ya da kısıtlanmak istemeyeceksin. Kır zincilerini,
            önünde hiçbir engel yok! Dilediğin gibi yaşa ve hayattan keyif al!
            Ne dersin, belki de bu akşam düşündüğünden uzun olur! Dostlar,
            arkadaşlar, eğlence, hoş sohbetler ve fiziksel anlamda da enerjini
            atacağın aktiviteler. İşte tam olarak buna ihtiyacın var. Kendini
            özgür hissetmeye, dilediğince yaşamaya ve bugün hiçbir şey
            düşünmeye... Stresten uzaklaştıkça hafifleyecek, hafifledikçe
            keyifleneceksin.
          </Text>
        </View>

        <TouchableOpacity onPress={navigationToDigerBurclar}>
          <LinearGradient style={styles.button} colors={['#C33764', '#1D2671']}>
            <Text style={styles.buttonText}>Diğer Burçlara Göz At </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    paddingTop: 80,
  },

  closeButton: {
    position: 'absolute',
    top: 60,
    //marginTop : 60,
    left: 345,
    zIndex: 1,
  },

  row: {
    justifyContent: 'space-between', // Kartlar arasında boşluk bırakmak için
  },

  card: {
    width: CARD_WIDTH,
    // height: 120, // Kartın yüksekliği
    // height: 167, // Kartın yüksekliği
    //backgroundColor: '#f9f9f9',
    //backgroundColor: '#fde4dd',
    // backgroundColor: '#cce4eb',
    // backgroundColor: ' rgb(9,63,121, 64)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 9,
    padding: 12,

    // borderWidth: 1,
    // borderColor: '#ddd',
    // borderRadius: 8,
    // shadowColor: 'grey',

    // borderTopWidth: 1,
    // borderLeftWidth: 1,
    // borderBottomWidth: 4, // alt kenar daha kalın
    // borderRightWidth: 4,

    // //golge ile kalin kenar
    // shadowOpacity: 1,
    // shadowOffset: 1,
    // shadowOffset: {
    //   width: 3, // sağa doğru
    //   height: 3,  //aşağı doğru
    // },
    // shadowOpacity: 0.6
  },
  image: {
    width: 90,
    height: 94,
    marginBottom: 8,
    margintTop: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },

  button: {
    paddingHorizontal: 75,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
    borderRadius: 10,
    top: 15,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});

export default HoroscopeSelection;
