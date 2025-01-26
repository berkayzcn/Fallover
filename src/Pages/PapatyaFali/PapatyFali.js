import React, {useState} from 'react';
import {
  View,
  Text,
  Button,
  Image,
  Modal,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import Svg, {Circle, Ellipse} from 'react-native-svg';
import {BlurView} from '@react-native-community/blur';
import CustomButtonStyle from '../../Components/Button/customButtonStyle';
import {useNavigation} from '@react-navigation/native';
import Buton from '../../Components/Button';
import Icon2 from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için

const DaisyFortune = () => {
  const [petals, setPetals] = useState(12);
  const [result, setResult] = useState('');
  const [message, setMessage] = useState('');
  const [imageSource, setImageSource] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handlePetalPress = () => {
    if (petals > 0) {
      const newPetals = petals - 1;
      setPetals(newPetals);

      // Rastgele sonuç belirleme
      const randomResult = Math.random() < 0.5 ? 'Seviyor' : 'Sevmiyor';
      setResult(randomResult);

      // Son yaprak seçildiğinde mesaj ve görseli ayarla
      if (newPetals === 0) {
        if (randomResult === 'Seviyor') {
          setMessage('Kalbin doğru yolu bulmuş, aşk size göz kırpıyor!');
          setImageSource(require('./../../Assets/falciPara.jpeg')); // Seviyor için kalp resmi
        } else {
          setMessage(
            'Sevgi bazen geç gelir, ama geldiğinde çok daha değerli olur..',
          );
          setImageSource(require('./../../Assets/falciPara.jpeg')); // Sevmiyor için kırık kalp resmi
        }
        setShowModal(true); // Modalı göster
      }
    }
  };

  const handleReset = () => {
    setPetals(12); // Başlangıç yaprak sayısını sıfırla
    setResult(''); // Sonucu temizle
    setMessage(''); // Mesajı temizle
    setImageSource(null); // Görseli temizle
    setShowModal(false); // Modalı kapat
  };

  const navigation = useNavigation();
  const navigateHome = () => {
    navigation.navigate('Home');
  };
  return (
    // <ImageBackground source={require("./../../Assets/garden.jpg")} style={{flex : 1}}>
    <ImageBackground
      source={require('./../../Assets/papatyaBG2.jpg')}
      style={{flex: 1}}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}>
        {/* <Icon name="times" size={24} color="white" /> */}
        <Icon2 name="times" size={24} color="white" />
      </TouchableOpacity>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          //backgroundColor: '#fde4dd',
          //backgroundColor: '#d2e8ff',
        }}>
        {/* Papatya SVG */}
        <Text style={styles.titleText}>Seviyor mu, Sevmiyor mu? </Text>
        <Svg height="300" width="300" viewBox="0 0 200 200">
          {/* Orta sarı kısım */}
          <Circle cx="100" cy="100" r="20" fill="yellow" />
          {/* Yapraklar */}
          {[...Array(petals)].map((_, index) => {
            const angle = (360 / petals) * index;
            const rotate = `rotate(${angle} 100 100)`;
            return (
              <Ellipse
                key={index}
                cx="100"
                cy="50"
                rx="15"
                ry="30"
                fill="white"
                transform={rotate}
                onPress={handlePetalPress}
              />
            );
          })}
        </Svg>
        <Text
          style={{marginTop: 20, fontSize: 24, fontFamily: 'MarkerFelt-Thin'}}>
          {result}
        </Text>
        {petals === 0 && ( // Yapraklar kalmadığında butonu göster
          <Button title="Tekrar Oyna" onPress={handleReset} />
        )}

        {/* Modal */}
        <Modal visible={showModal} transparent={true} animationType="slide">
          <View style={styles.modalContainer}>
            <BlurView
              style={styles.blurView}
              blurType="light"
              blurAmount={10}
            />
            <View style={styles.modalContent}>
              {imageSource && (
                <Image source={imageSource} style={styles.resultImage} />
              )}
              <Text style={styles.resultMessage}>{message}</Text>
              <View style={{flexDirection: 'row'}}>
                {/* <Button title="Ana Sayfa" onPress={navigateHome} /> */}
                <View style={{marginRight: 44}}>
                  <Buton
                    text={'Anasayfa'}
                    theme="fourth"
                    onPress={navigateHome}
                  />
                </View>

                <Buton
                  text={'Tekrar Oyna'}
                  theme="fourth"
                  onPress={handleReset}
                />
                {/* <Button title="Tekrar Oyna" onPress={handleReset} /> */}
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurView: {
    ...StyleSheet.absoluteFillObject,
  },

  closeButton: {
    position: 'absolute',
    top: 60,
    //marginTop : 60,
    left: 345,
    zIndex: 1,
  },
  modalContent: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 30,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginHorizontal: 5.5,
  },
  resultImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  resultMessage: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    //fontFamily: 'GillSans',
    fontFamily: 'Iowan Old Style',
    fontFamily: 'Bradley Hand', //G
  },

  titleText: {
    fontSize: 22,
    //fontWeight : '450',
    // fontFamily : 'Avenir-Roman',
    // fontFamily : 'Bodoni 72 Oldstyle',
    fontFamily: 'Marker Felt',
    fontFamily: 'MarkerFelt-Thin',
    //fontFamily : 'Sinhala Sangam MN',
    //fontFamily : 'Thonburi',
    //fontFamily : 'Verdana',
    //fontFamily : 'Savoye LET',
    color: 'white',
  },
});

export default DaisyFortune;
