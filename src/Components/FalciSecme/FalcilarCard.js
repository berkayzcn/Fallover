import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, Animated, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // AsyncStorage import
import Button from '../Button';
import { useNavigation } from '@react-navigation/native';
import { SetSelectedFalci, SetSelectedTopic } from '../../Redux/action';
import { useDispatch, useSelector } from 'react-redux';


const { width } = Dimensions.get('window');
//dimension get bir nesne doner ornegin{ width: 360, height: 640, scale: 2, fontScale: 1 }
//biz bunun icerisinden width i almak icin const {width} olarak tanimlariz degiskeni

const CARD_WIDTH = 250;
const CARD_HEIGHT = 340;
const SPACING = 20;
const FULL_CARD_WIDTH = CARD_WIDTH + SPACING * 2;

const Falcilar = () => {

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { GeneralResponse2 } = useSelector(state => state)

  useEffect(() => {
    console.log(GeneralResponse2)
  }, [])


  const falcilar = [
    { id: '1', name: 'GURU EROS', topic : 'Așk', image: require('./../../Assets/AskFalci.png'), description: 'Aşkın sırlarını keşfet, kalbinin yolunu aydınlat!' },
    { id: '2', name: 'GURU NAPOLYON', topic : 'Para', image: require('./../../Assets/ParaFalci.png'), description: 'Finansal yıldızların mı kayıyor? Kahve falında bütçeni dengeleyelim!' },
    { id: '3', name: 'GURU ALADDIN', topic : 'Dilek', image: require('./../../Assets/DilekFalci.png'), description: 'Dileğini kalbinin en derin köşesinden tut, kahve fincanının telvesi hayallerinin yolunu çizecek!' },
  ];

  const scrollX = useRef(new Animated.Value(0)).current;
//   Animated.Value bir animasyon değeridir ve başlangıç değerini belirtir.
// Burada 0 değeri, yatay eksende kaydırma hareketinin başlangıçta 0 (başlangıç noktası) olduğunu ifade eder.

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFalci, setSelectedFalci] = useState(null); // Seçilen falcıyı yerel state'te tutuyoruz


  const saveFalcAndTopicToRedux = async (falciName, falKonusu) => {
    try {
      await dispatch(SetSelectedFalci(falciName));
      await dispatch(SetSelectedTopic(falKonusu))
      setSelectedFalci(falciName);
      console.log(`Falcı "${falciName}" ve "${falKonusu}" Redux'a kaydedildi.`);
      
    } catch (error) {
      console.error('Falcı kaydedilemedi:', error);
    }

  };


  const renderItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * FULL_CARD_WIDTH,
      index * FULL_CARD_WIDTH,
      (index + 1) * FULL_CARD_WIDTH,
    ];

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.8, 1, 0.8],
      extrapolate: 'clamp',
    });

    const isSelected = item.name === selectedFalci; // AsyncStorage yerine yerel state kontrolü

    return (
      <TouchableOpacity onPress={() => saveFalcAndTopicToRedux(item.name, item.topic)}>
        <Animated.View style={[
          styles.card,
          { transform: [{ scale }] },
          isSelected && styles.selectedCard
        ]}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
        </Animated.View>
      </TouchableOpacity>


    );
  };

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / FULL_CARD_WIDTH);
    setActiveIndex(index);
    
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={falcilar}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: (width - CARD_WIDTH) / 2 }}
        snapToInterval={FULL_CARD_WIDTH}
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true, listener: handleScroll }
        )}
        scrollEventThrottle={16}
        renderItem={renderItem}
      />

      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText}>
          {falcilar[activeIndex].description}
        </Text>
      </View>

      <TouchableOpacity

        style={[
          styles.submitButton,
          { backgroundColor: selectedFalci ? 'rgba(243,159,26,255)' : '#ccc' }
        ]}
        onPress={() => navigation.navigate("FalDetails")}

        disabled={!selectedFalci} // Kullanıcı seçilmediyse buton devre dışı
      >
        <Text style={styles.continueButtonText}>Devam</Text>
      </TouchableOpacity>


    </View>
  );
};

const styles = StyleSheet.create({

  continueButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    width: '80%',
},
continueButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
},

  submitButton: {
    bottom : 125,
    backgroundColor: '#4caf50',
    padding: 10,
    marginTop : 15,
    alignItems: 'center',

    borderRadius: 10,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, //alt kenar daha kalın
    borderRightWidth: 4,
},
submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize : 15
},

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fef6eb'
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCard: {
    backgroundColor: '#6856c2',
    borderWidth: 2,
    borderColor: '#6856c2',
    shadowOpacity: 2.5,
    shadowColor: '#6856c2',
  },
  image: {
    width: 249,
    height: 295,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 13,
  },
  descriptionContainer: {
    position: 'absolute',
    bottom: 200,
    width: '80%',
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  descriptionText: {
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default Falcilar;







  // const saveFalciToAsyncStorage = async (falciName) => {
  //   try {
  //     await AsyncStorage.setItem('selectedFalci', falciName);
  //     //async islemleri asenkron calisir.biz bu asenkron calismayi yonetebilmek icin await islemi ile bu asenkron isleminin bitmesini bekletiyoruz]
  //     //Asenkron işlemler sırasında hata oluşma ihtimali her zaman vardır. 
  //     setSelectedFalci(falciName);
  //     console.log(`Falcı "${falciName}" AsyncStorage'a kaydedildi.`);
  //   } catch (error) {
  //     console.error('Falcı kaydedilemedi:', error);
  //   }
  // };


  // const saveFalciToRedux = async (falciName) => {