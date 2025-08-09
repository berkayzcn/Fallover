import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ImageBackground,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // İkon için
import Icon2 from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import {useNavigation} from '@react-navigation/native';
import Purchases from 'react-native-purchases';


const SubscriptionScreen = () => {

  const benefits = [
    'Günlük 5 adet fal bakma bileti',
    'Günlük astroloji yorumunu ücretsiz olarak oku',
    'Falların her zaman hızlı yorumlansın, beklemek zorunda kalma',
    'Premium müşteri desteği',
    'Reklamlar ortadan kalksın, fal yorumlarına hızlıca eriş',
    // 'Haftalık özel astroloji yorumları',
    // 'Sürpriz ödüller ve avantajlar',
    // 'Reklamsız kullanım deneyimi',
  ];

  const navigation = useNavigation();

  const [packages, setPackages] = useState([]);

  useEffect(()=> {
    
    const goldUye = ['gold_Uye'];

    const fetchPackages = async () => {
      try {
        const offerings = await Purchases.getProducts(goldUye); // Ürünleri çekiyoruz
        console.log('Paket Verileri:', offerings);
        setPackages(offerings); // Gelen veriyi direkt state'e atıyoruz
      } catch (error) {
        console.error('Paketler alınırken hata:', error);
      }
    };

    fetchPackages();

  }, [])


  const handlePurchase = async () => {
    try {
      if (packages.length > 0) {
        const purchaseMade = await Purchases.purchaseProduct(packages[0].identifier);
        console.log('Satın alma başarılı:', purchaseMade);
  
        // Satın alma işlemi başarılıysa kullanıcıya bilgilendirme yapabilirsin
        alert('Abonelik başarıyla başlatıldı!');
      } else {
        alert('Satın alınabilir bir paket bulunamadı.');
      }
    } catch (error) {
      if (!error.userCancelled) {
        console.error('Satın alma işlemi başarısız:', error);
        alert('Satın alma sırasında bir hata oluştu.');
      }
    }
  };
  

  

  return (
    <ImageBackground
      // source={require('../../Assets/falloverGoldBG.jpeg')}
      // source={require('../../Assets/goldbg44.jpeg')}
      source={require('../../Assets/goldbg45.png')}
      style={{
        flex: 1,
      }}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}>
          <Icon2 name="times" size={24} color="white" />
        </TouchableOpacity>

        {/* <ScrollView contentContainerStyle={styles.contentContainer}> */}
        <Text style={styles.title}>Fallover keyfini sinirsizca yasa </Text>

        {benefits.map((benefit, index) => (
          <View key={index} style={styles.itemContainer}>
            {/* <Icon name="check-circle" size={20} color="#4CAF50" style={styles.icon} /> */}
            <Icon
              name="check-circle"
              size={26}
              color="gold"
              style={styles.icon}
            />
            <Text style={styles.item}>{benefit}</Text>
          </View>
        ))}
        {/* </ScrollView> */}

        <View
          style={{
            alignItems: 'center',
            // marginTop : 12,
            // paddingTop : 14
            top: 19,
            // justifyContent : 'space-between'
          }}>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 24,
              color: 'white',

              // marginBottom: 5,
            }}>
            Ayda sadece 299 TL
          </Text>

          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 20,
              color: 'white',
              top: 6,
            }}>
            Taahhüttsüz, istediğin zaman iptal et!
          </Text>

          <TouchableOpacity
            style={styles.button}
            // onPress={() => alert('Abonelik Başlatıldı!')}>
            onPress={handlePurchase}>
            <Text style={styles.buttonText}>Aboneliği Başlat</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text
              style={{
                fontWeight: 'bold',
                fontSize: 12,
                // color: 'white',
                top: 6,
              }}>
              Kulllanim Kosullari ve Gizlilik Sozlesmesi
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: "rgba(254,246,240,255)",
    backgroundColor: 'rgba(0, 0, 0, 0.4)', //transparant
  },

  closeButton: {
    position: 'absolute',
    top: 60,
    //marginTop : 60,
    left: 345,
    zIndex: 1,
  },
  contentContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: 'white',
    color: 'rgba(223,190,134,255)',
    marginTop: 3,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginHorizontal: 18,
    paddingLeft: 13,
    //padding :4
  },
  icon: {
    marginRight: 10,
    top: 10,
  },
  item: {
    fontSize: 16,
    flex: 1,
    marginHorizontal: 5,
    marginVertical: 15,
    color: 'white',
    color: 'rgba(243,194,134,255)',
    fontWeight: 'bold',
    top: 10,
  },
  button: {
    backgroundColor: '#FFD700',
    // padding: 15,
    paddingHorizontal: 75,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(243,159,26,255)',
    top: 15,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default SubscriptionScreen;
