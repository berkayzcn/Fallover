import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
} from 'react-native';

import WelcomeCard from '../Profile';
import GoldCard from '../../Components/GoldCard';
import GoldTitle from '../../Components/GoldenTitleCard/goldenTitle';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import {useState, useEffect} from 'react';
import Purchases from 'react-native-purchases';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';
import {useDispatch} from 'react-redux';
import {SetGoldAmount} from '../../Redux/action';

const GoldOffersScreen = () => {

  const [packages, setPackages] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const list = [
      'kf_elit_24_99',
      'kf_elit_79_99',
      'kf_elit_39_99',
      'kf_elit_kampanya',
      //'gold_Uye'
    ];
    
    const fetchPackages = async () => {
      try {
        const offerings = await Purchases.getProducts(list); // Ürünleri çekiyoruz
        console.log('Paket Verileri:', offerings);
        setPackages(offerings); // Gelen veriyi direkt state'e atıyoruz
      } catch (error) {
        console.error('Paketler alınırken hata:', error);
      }
    };

    fetchPackages();
  }, []);

  const navigation = useNavigation();

  const updateGoldBalance = async goldAmount => {
    try {
      const userId = auth().currentUser.uid; // Kullanıcı kimliği
      const userRef = database().ref(`/users/${userId}/goldBalance`);
      //  const userRef = database().ref(`/users/${user.uid}/goldBalance`);

      // Mevcut bakiyeyi al ve yeni değeri hesapla
      userRef.once('value').then(snapshot => {
        const currentBalance = snapshot.val() || 0; // Mevcut bakiye (yoksa 0)
        const newBalance = currentBalance + goldAmount;

        // Yeni bakiyeyi Firebase'e yaz
        userRef.set(newBalance);
        console.log('Altın bakiyesi güncellendi:', newBalance);
      });
    } catch (error) {
      console.error('Altın bakiyesi güncellenirken hata:', error);
    }
  };

  const renderCard = ({item}) => (
    <View style={styles.card}>
      {/* <Image source={item.image} style={styles.cardImage} /> */}
      <Image
        source={require('./../../Assets/golden.png')}
        style={styles.cardImage}
      />

      {/* <Text style={styles.cardText}>{item.amount}</Text> */}
      <Text style={styles.cardText}>{item.title}</Text>
      <Text style={styles.ekstraText}>{item.priceString}</Text>
      {/* <Text style={styles.ekstraText}>{item.ekstra}</Text> */}
      <TouchableOpacity
        style={styles.buyButton}
        onPress={() => handlePurchase(item)} // Satın alma işlemi
      >
        <Text style={styles.buyButtonText}>Satın Al</Text>
      </TouchableOpacity>
    </View>
  );

  const handlePurchase = async product => {
    try {
      const purchaseResult = await Purchases.purchaseProduct(
        product.identifier,
      );
      console.log('Satın alma başarılı:', purchaseResult);

      const currentUserId = auth().currentUser?.uid;

      if (currentUserId) {
        const goldToAdd = getGoldAmount(product.identifier); // Altın miktarını belirleme

        // Firebase'de mevcut altın bakiyesini çekiyoruz
        const userRef = database().ref(`users/${currentUserId}`);
        userRef.once('value', snapshot => {
          const currentBalance = snapshot.val()?.goldBalance || 0;
          const updatedBalance = currentBalance + goldToAdd;
          //dispatch(SetGoldAmount(updatedBalance))

          // Yeni bakiyeyi Firebase'e kaydediyoruz
          userRef
            .update({goldBalance: updatedBalance})
            .then(() => {
              console.log('Altın bakiyesi güncellendi:', updatedBalance);
              dispatch(SetGoldAmount(updatedBalance));
            })
            .catch(error => console.error('Altın güncellenirken hata:', error));
        });
      }
    } catch (error) {
      console.error('Satın alma hatası:', error);
    }
  };

  const getGoldAmount = identifier => {
    switch (identifier) {
      case 'kf_elit_24_99':
        return 100; // Örneğin 100 altın
      case 'kf_elit_39_99':
        return 250;
      case 'kf_elit_79_99':
        return 500;
      case 'kf_elit_kampanya':
        return 1000;
      default:
        return 0;
    }
  };

  const navigationToGoldUyelik = () => {
    navigation.navigate('GoldUyelik');
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}>
        <Icon name="times" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Altın Paketleri</Text>

      <View style={{marginTop: 15}}>
        <GoldTitle />
      </View>

      <View style={{marginBottom: 18, marginTop: 14, alignItems: 'center'}}>
        <GoldCard onpress={navigationToGoldUyelik} />
      </View>

      <FlatList
        // data={goldOffers}
        data={packages}
        renderItem={renderCard}
        keyExtractor={item => item.identifier} //opsiyonel
        numColumns={2} // 2 sütunlu düzen
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    // marginTop: 50,
    backgroundColor: 'rgba(254,246,240,255)',
  },

  closeButton: {
    position: 'absolute',
    top: 60,
    //marginTop : 60,
    left: 345,
    zIndex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    // marginBottom: 20,
    marginTop: 55,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    //padding: 15,
    marginBottom: 10,
    marginHorizontal: 10, // Aralarındaki boşluğu artırmak için
    height: 230,
    width: 170, // Kartın yüksekliğini belirledik
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderColor: 'grey',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, // alt kenar daha kalın
    borderRightWidth: 4,
    shadowOpacity: 1,
    shadowOffset: 1,
    shadowOffset: {
      width: 2, // sağa doğru
      height: 2, //aşağı doğru
    },
    shadowOpacity: 0.3, //
    shadowColor: '',
  },

  cardImage: {
    width: 100, // Resmin genişliği
    height: 100, // Resmin yüksekliği
    borderRadius: 10, // Resmin kenarlarını yuvarlatmak için
    marginBottom: 10, // Resim ve metin arasındaki boşluk
  },
  cardText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  ekstraText: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buyButton: {
    backgroundColor: 'gold',
    backgroundColor: 'rgba(243,159,26,255)',
    paddingVertical: 8,
    paddingHorizontal: 35,
    borderRadius: 7,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 3, // alt kenar daha kalın
    borderRightWidth: 3,
  },

  buyButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

});

export default GoldOffersScreen;
