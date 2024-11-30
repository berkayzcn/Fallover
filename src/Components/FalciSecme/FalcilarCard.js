// import React, { useRef, useState } from 'react';
// import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, Animated, Dimensions } from 'react-native';
// import { useDispatch, useSelector } from 'react-redux';  // Redux için import
// // import { setFalci } from './store/userSlice';  // Aksiyonumuzu import
// import { setFalci } from '../../reduxMix/SliceReducer';
// import Button from '../Button';
// import { useNavigation } from '@react-navigation/native';

// const { width } = Dimensions.get('window');
// const CARD_WIDTH = 250;
// const CARD_HEIGHT = 340;
// const SPACING = 20;
// const FULL_CARD_WIDTH = CARD_WIDTH + SPACING * 2;

// const Falcilar = () => {

//   const navigation = useNavigation();

//   const falcilar = [
//     { id: '1', name: 'GURU EROS', image: require('./../../Assets/AskFalci.png'), description: 'Aşkın sırlarını keşfet, kalbinin yolunu aydınlat!' },
//     { id: '2', name: 'GURU NAPOLYON', image: require('./../../Assets/ParaFalci.png'), description: 'Finansal yıldızların mı kayıyor? Kahve falında bütçeni dengeleyelim!' },
//     { id: '3', name: 'GURU ALADDIN', image: require('./../../Assets/DilekFalci.png'), description: 'Dileğini kalbinin en derin köşesinden tut, kahve fincanının telvesi hayallerinin yolunu çizecek!' },
//   ];

//   const dispatch = useDispatch();  // Redux dispatch fonksiyonunu alıyoruz
//   const selectedFalci = useSelector(state => state.gender.falci);  // Redux'tan seçilen falcıyı alıyoruz
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const [activeIndex, setActiveIndex] = useState(0);

//   const renderItem = ({ item, index }) => {
//     const inputRange = [
//       (index - 1) * FULL_CARD_WIDTH,
//       index * FULL_CARD_WIDTH,
//       (index + 1) * FULL_CARD_WIDTH,
//     ];

//     const scale = scrollX.interpolate({
//       inputRange,
//       outputRange: [0.8, 1, 0.8],
//       extrapolate: 'clamp',
//     });

//     // Eğer falcı seçildiyse ve o falcı seçili olan kartsa, vurgulama stilini ekleyelim
//     const isSelected = item.name === selectedFalci;

//     return (
//       <TouchableOpacity onPress={() => {
//         dispatch(setFalci(item.name));  // Falcı seçimini Redux'a kaydediyoruz
//         //alert(`Seçilen Falcı: ${item.name}`);
//       }}>
//         <Animated.View style={[
//           styles.card,
//           { transform: [{ scale }] },
//           isSelected && styles.selectedCard  // Eğer kart seçiliyse farklı stil uygula
//         ]}>
//           <Image source={item.image} style={styles.image} />
//           <Text style={styles.name}>{item.name}</Text>
//         </Animated.View>
//       </TouchableOpacity>
//     );
//   };

//   const handleScroll = (event) => {
//     const index = Math.round(event.nativeEvent.contentOffset.x / FULL_CARD_WIDTH);
//     setActiveIndex(index);
//   };

//   return (
//     <View style={styles.container}>
//       <Animated.FlatList
//         data={falcilar}
//         keyExtractor={(item) => item.id}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={{ paddingHorizontal: (width - CARD_WIDTH) / 2 }}
//         snapToInterval={FULL_CARD_WIDTH}
//         decelerationRate="fast"
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//           { useNativeDriver: true, listener: handleScroll }
//         )}
//         scrollEventThrottle={16}
//         renderItem={renderItem}
//       />

//       <View style={styles.descriptionContainer}>
//         <Text style={styles.descriptionText}>
//           {falcilar[activeIndex].description}
//         </Text>
//       </View>

//       <View style={{ bottom: 125 }}>
//         {/* <Button text={"DEVAM ET"} theme='third' loading={!selectedFalci} disabledTheme='disabledTheme' onPress={() => navigation.navigate("FalDetails")} /> */}
//         <Button text={"DEVAM ET"} theme='third'  disabledTheme='disabledTheme' onPress={() => navigation.navigate("FalDetails")} />
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor : '#fef6eb'
//   },
//   card: {
//     width: CARD_WIDTH,
//     height: CARD_HEIGHT,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 6,
//     elevation: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   selectedCard: {
//     //backgroundColor: '#ffcc00',  // Seçili kart için farklı bir arka plan rengi
//     backgroundColor: '#6856c2',  // Seçili kart için farklı bir arka plan rengi
//     borderWidth: 2,
//     // borderColor: '#ff9900',  // Vurgulamak için bir kenarlık rengi
//     borderColor: '#6856c2',  // Vurgulamak için bir kenarlık rengi
//     shadowOpacity: 2.5,  // Gölgeyi artırmak için
//     shadowColor: '#6856c2',
//   },
//   image: {
//     width: 249,
//     height: 295,
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//     marginBottom: 15,
//   },
//   name: {
//     fontSize: 20,
//     fontWeight: '400',
//     marginBottom: 13,
//   },
//   descriptionContainer: {
//     position: 'absolute',
//     bottom: 200,
//     width: '80%',
//     paddingHorizontal: 10,
//     alignItems: 'center',
//   },
//   descriptionText: {
//     fontSize: 17,
//     fontWeight: '500',
//     textAlign: 'center',
//   },
// });

// export default Falcilar;


import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, Animated, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // AsyncStorage import
import Button from '../Button';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = 250;
const CARD_HEIGHT = 340;
const SPACING = 20;
const FULL_CARD_WIDTH = CARD_WIDTH + SPACING * 2;

const Falcilar = () => {

  const navigation = useNavigation();

  const falcilar = [
    { id: '1', name: 'GURU EROS', image: require('./../../Assets/AskFalci.png'), description: 'Aşkın sırlarını keşfet, kalbinin yolunu aydınlat!' },
    { id: '2', name: 'GURU NAPOLYON', image: require('./../../Assets/ParaFalci.png'), description: 'Finansal yıldızların mı kayıyor? Kahve falında bütçeni dengeleyelim!' },
    { id: '3', name: 'GURU ALADDIN', image: require('./../../Assets/DilekFalci.png'), description: 'Dileğini kalbinin en derin köşesinden tut, kahve fincanının telvesi hayallerinin yolunu çizecek!' },
  ];

  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedFalci, setSelectedFalci] = useState(null); // Seçilen falcıyı yerel state'te tutuyoruz

  const saveFalciToAsyncStorage = async (falciName) => {
    try {
      await AsyncStorage.setItem('selectedFalci', falciName);
      setSelectedFalci(falciName);
      console.log(`Falcı "${falciName}" AsyncStorage'a kaydedildi.`);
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
      <TouchableOpacity onPress={() => saveFalciToAsyncStorage(item.name)}>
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

      <View style={{ bottom: 125 }}>
        <Button 
          text={"DEVAM ET"} 
          theme='third'  
          disabledTheme='disabledTheme' 
          onPress={() => navigation.navigate("FalDetails")} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor : '#fef6eb'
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
