// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const MyPage = () => {
//   const navigation = useNavigation();

//   const handleButtonPress = () => {
//     // Örneğin 'Profile' sayfasına gitmek için
//     //navigation.navigate('Profile');
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <Text style={styles.textContent}>Burada sayfanızın içeriği olacak...</Text>
//         <Text style={styles.textContent}>Ekran kaydırılabilir...</Text>
//         <Text style={styles.textContent}>Daha fazla içerik...</Text>
//       </ScrollView>

//       {/* Sabit Buton */}
//       <TouchableOpacity style={styles.fixedButton} onPress={handleButtonPress}>
//         <Text style={styles.buttonText}>Profile'a Git</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollContent: {
//     padding: 20,
//   },
//   textContent: {
//     marginVertical: 15,
//     fontSize: 16,
//   },
//   fixedButton: {
//     position: 'absolute',
//     bottom: 80, // Butonun ekrandaki alt konumu
//     right: 20, // Butonun ekrandaki sağ konumu
//     backgroundColor: '#ff6347',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 25,
//     elevation: 17, // Butona gölge efekti ekler
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default MyPage;

// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const MyPage = () => {
//   const navigation = useNavigation();

//   const handleButtonPress = () => {
//     // Örneğin 'Profile' sayfasına gitmek için
//     navigation.navigate('Profile');
//   };

//   return (
//     <View style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <Text style={styles.textContent}>Burada sayfanızın içeriği olacak...</Text>
//         <Text style={styles.textContent}>Ekran kaydırılabilir...</Text>
//         <Text style={styles.textContent}>Daha fazla içerik...</Text>
//       </ScrollView>

//       {/* Sabit Yuvarlak Buton */}
//       <TouchableOpacity style={styles.fixedButton} onPress={handleButtonPress}>
//         <Image
//           source={require('./Assets/coffeeCup.png')} // Buraya istediğiniz resmin URL'sini ekleyin
//           style={styles.buttonImage}
//         />
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   scrollContent: {
//     padding: 20,
//   },
//   textContent: {
//     marginVertical: 15,
//     fontSize: 16,
//   },
//   fixedButton: {
//     position: 'absolute',
//     bottom: 60, // Butonun ekrandaki alt konumu
//     right: 30, // Butonun ekrandaki sağ konumu
//     // backgroundColor: '#ff6347',
//     //backgroundColor: 'blue',
//     borderWidth : 4,
//     borderColor : 'orange',
//     width: 60, // Butonun genişliği
//     height: 60, // Butonun yüksekliği
//     borderRadius: 30, // Yarı çap, genişliğin yarısı yapılarak tam yuvarlak olur
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 5, // Butona gölge efekti ekler
//   },
//   buttonImage: {
//     width: 50, // Resmin genişliği
//     height: 50, // Resmin yüksekliği
//     borderRadius: 25, // Resmi yuvarlak yapmak için yarıçap
//   },
// });

// export default MyPage;

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

const MyPage = () => {
  const navigation = useNavigation();

  const handleButtonPress = () => {
    // Örneğin 'Profile' sayfasına gitmek için
    navigation.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.textContent}>
          Burada sayfanızın içeriği olacak...
        </Text>
        <Text style={styles.textContent}>Ekran kaydırılabilir...</Text>
        <Text style={styles.textContent}>Daha fazla içerik...</Text>
      </ScrollView>

      {/* Sabit Yuvarlak Buton ve Altındaki Metin */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.fixedButton}
          onPress={handleButtonPress}>
          <Image
            source={{uri: 'https://example.com/your-image-url.png'}} // Buraya istediğiniz resmin URL'sini ekleyin
            style={styles.buttonImage}
          />
        </TouchableOpacity>
        {/* Butonun Altındaki Metin */}
        <Text style={styles.belowText}>Profile'a Git</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  textContent: {
    marginVertical: 15,
    fontSize: 16,
  },
  buttonWrapper: {
    position: 'absolute',
    bottom: 20, // Ekranın alt kısmına konumlandırır
    right: 20, // Ekranın sağ kısmına konumlandırır
    alignItems: 'center', // Buton ve metni merkezler
  },
  fixedButton: {
    backgroundColor: '#ff6347',
    width: 80, // Butonun genişliği
    height: 80, // Butonun yüksekliği
    borderRadius: 40, // Yarı çap, genişliğin yarısı yapılarak tam yuvarlak olur
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // Butona gölge efekti ekler
  },
  buttonImage: {
    width: 70, // Resmin genişliği
    height: 70, // Resmin yüksekliği
    borderRadius: 35, // Resmi yuvarlak yapmak için yarıçap
  },
  belowText: {
    marginTop: 5, // Butonun altındaki boşluk
    color: '#000', // Metin rengi
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default MyPage;
