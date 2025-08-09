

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
