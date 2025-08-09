import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from './src/Pages/LogIn/SignIn';
import Details from './src/Pages/UserDetails/userDetails';
import HomePage from './src/Pages/HomePage';
import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import Gallery from './src/zCöp/gallery';
import Secilen from './src/selectedDetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setEmail } from './src/reduxMix/SliceReducer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/AntDesign';
import Icon3 from 'react-native-vector-icons/FontAwesome5';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import EkranButton from './src/ekranbuton';
import FalDetails from './src/Pages/FalSonuc';
import { Text, Platform } from 'react-native';
import Falcilar from './src/Pages/FalciLar/Falcilar';
import userProfile from './src/Pages/Profile';
import PapatyaFali from './src/Pages/PapatyaFali';
import { ScreenStackHeaderBackButtonImage } from 'react-native-screens';
import BurcYorumCard from './src/Pages/BurcYorumCard';
import BurcApi from './src/Components/BurcraAPI';
import { blue } from 'react-native-reanimated/lib/typescript/Colors';
import ChatScreen from './src/Pages/ChatScreen';
import UserStepsIndicator from './src/Pages/UserStepsIndicator';
import AltinDeneme from './src/Pages/AltinScreen/Altin';
import GoldUyelik from './src/Pages/GoldUyelik/goldUyelik';
import EditProfile from './src/Pages/ProfileEdit';
import DigerBurclar from './src/Pages/DigerBurclar';
import SecilenBurc from './src/Pages/SecilenBurc';
import { useSelector } from 'react-redux';
import { SetFalTitle, SetGoldAmount, SetMemberShip } from './src/Redux/action';
import { useDispatch } from 'react-redux';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import axios from 'axios';

//Yeni Redux yapisi
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import reducers from './src/Redux';

import Purchases, { LOG_LEVEL } from 'react-native-purchases';
import { current } from '@reduxjs/toolkit';
import { NotificationListener, setSubscribeToTopic } from './src/utils/firebaseHelper';
import { TabNavigator } from './src/Components/TabNavigator';

function LogoTitle() {
  return (
    <View style={styles.imageContainer}>

      <Image
        style={styles.headerBackground}
        source={require('./src/Assets/purpleBackground.jpg')}
      />

    </View>
  );
}

const App = () => {
  const [fals, setFalList] = useState([]);

  const store = createStore(reducers);

  const Tab = createBottomTabNavigator();

  const Stack = createNativeStackNavigator();

  const [isLoggedIn, setIsLoggedIn] = useState(null);

  const manageNotification = (remoteMessage) => {
    console.log('remoteMessage', remoteMessage)
    if (remoteMessage.data.notifyType == "fal") {
    }
  }

  //Configure Revenuecat
  //Proje acilir acilmaz cagirmis olmak icin burada confiugre ediyoruz.Bu sekilde projenin her yerinde kullanabiliriz

  const checkAndResetFalHakki = async (userId) => {
    try {
      const snapshot = await database().ref(`/users/${userId}`).once("value");
      const userData = snapshot.val();

      if (userData?.goldMembership) {
        const lastResetDate = userData.lastFalResetDate;
        const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD formatında al

        if (lastResetDate !== today) {
          // Yeni gün başladıysa fal hakkını sıfırla
          await database().ref(`/users/${userId}`).update({
            dailyFalHakki: 5,
            lastFalResetDate: today,
          });
        }
      }
    } catch (error) {
      console.error("Günlük fal hakkı kontrol hatası:", error);
    }
  };

  const setPurchaseConfigs = async () => {

    const dispatch = useDispatch();

    const revenueCatApiKey = 'appl_oFJPbHrGFfqrUdMyJCZfpsVtnmq';
    Purchases.setLogLevel(LOG_LEVEL.VERBOSE); //her adımda ne yaptığına dair bilgileri konsola yazdırır
    Purchases.configure({
      apiKey: revenueCatApiKey,
      usesStoreKit2IfAvailable: true,
    }); // usesStoreKit2IfAvailable true yapma sebebim: bunu eklemeyince satışlarda sorun oluyor hata veriyor felan.

    if (Platform.OS === 'ios') {
    } else if (Platform.OS === 'android') {
      Purchases.configure({
        apiKey: revenueCatApiKey,
        usesStoreKit2IfAvailable: true,
      });
    }

    const userId = auth().currentUser?.uid;

    try {
      const customerInfo = await Purchases.getCustomerInfo();
      // Gold üyelik kontrolü
      const isGoldMember = customerInfo.activeSubscriptions.includes("gold_Uye");
      const goldEndDate = customerInfo.allExpirationDates["gold_Uye"] || null;
      // Eğer süre dolmuşsa gold üyeliği iptal et
      const now = new Date();
      if (goldEndDate && new Date(goldEndDate) < now) {
        isGoldMember = false;
      }
      // Firebase Realtime Database'e kaydet
      await database().ref(`/users/${userId}`).update({
        goldMembership: isGoldMember,
        goldExpirationDate: goldEndDate,
      });

      dispatch(SetMemberShip(isGoldMember))

      if (isGoldMember) {
        await checkAndResetFalHakki(userId);
      }

    } catch (error) {
      console.error("RevenueCat abonelik kontrol hatası:", error);
    }

    console.log('goldpaketbilgisi', isGoldMember);
    console.log('customerIiiiinfo', customerInfo);
  };


  useEffect(() => {
    const checkLoginStatus = async () => {
      const loggedIn = await AsyncStorage.getItem('userLoggedIn');
      setIsLoggedIn(loggedIn === 'true');
    };

    NotificationListener((remoteMessage) => {
      manageNotification(remoteMessage)
    })

    checkLoginStatus();
    setPurchaseConfigs();
    //fetchFalList();
    setSubscribeToTopic(auth().currentUser.uid)

  }, []);


  if (isLoggedIn === null) {
    // Veriyi kontrol ederken bir yükleme durumu gösterebilirsiniz
    return null;
  }

  const AuthStack = () => {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SignIn" component={SignIn} />
      </Stack.Navigator>
    );
  };

  const handleLogout = async () => {
    try {
      await auth().signOut();
      // Çıkış işlemi başarılı, burada yönlendirme yapabilirsiniz.
    } catch (error) {
      console.error('Çıkış yaparken hata oluştu:', error);
    }
  };
  //


  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}>
          <Stack.Screen
            name="AuthStack"
            component={AuthStack}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="TabNavigator"
            component={TabNavigator}
            options={{ headerShow: false }}
          />

          <Stack.Screen
            name="FalDetails"
            component={FalDetails}
            options={{
              headerShown: true,
              headerTitleStyle: {
                fontSize: 20,
                color: 'white',
              },
            }}
          />

          <Stack.Screen
            name="Falcilar"
            component={Falcilar}
          //options={{ headerShown: false }}

          // options={{ headerShown: false }}
          // scoptions={
          //   {
          //     tabBarStyle: {
          //       backgroundColor: 'blue'
          //     }
          //   }
          // }
          />

          <Stack.Screen
            name="PapatyaFali"
            component={PapatyaFali}

          />

          <Stack.Screen
            name="BurcYorum"
            component={BurcYorumCard}
          />

          <Stack.Screen name="BurcApi" component={BurcApi} />

          <Stack.Screen
            name="ChatScreen"
            component={ChatScreen}
          />

          <Stack.Screen
            name="userIndicator"
            component={UserStepsIndicator}

          />

          <Stack.Screen name="Secilen" component={Secilen} />

          <Stack.Screen name="AltinDeneme" component={AltinDeneme} />

          <Stack.Screen name="GoldUyelik" component={GoldUyelik} />

          <Stack.Screen name="EditProfile" component={EditProfile} />

          <Stack.Screen name="DigerBurclar" component={DigerBurclar} />

          <Stack.Screen name="SecilenBurc" component={SecilenBurc} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: 'purple',
  },

  headerBackground: {
    flex: 1,
    //height: 40,
    height: 40,
    width: '90%',
  },

  imageContainer: {
    flex: 0.8,
    //backgroundColor : 'red'
  },

  // headerStyle: {
  //   //fontFamily: 'MarkerFelt-Thin',
  // },

  tabright: {
    flexDirection: 'row',
  },

  tabTextContainer: {
    justifyContent: 'center',
    marginRight: 14,
    flexDirection: 'row',
    //borderWidth : 1,
    //borderColor : 'gold',
    backgroundColor: '#f0efeb',
    borderRadius: 7,
    padding: 7,
  },

  tabText: {},
  // safeViewStyle :{
  //   flex: 1,
  //   // backgroundColor: '#f0f8ff',
  //   backgroundColor: 'blue',
  // }
});

  // const fetchFalList = async () => {
  //   try {
  //     const userId = auth().currentUser?.uid;

  //     const response = await axios.get(
  //       `https:dmapp.roocket.ai/api/flv-fals?userid:${userId}&sort=id`,
  //       //`https:dmapp.roocket.ai/api/flv-fals?userid=${userId}&sort=id:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`,
  //     ); // Fal listesini çeken endpoint

  //     setFalList(response.data.data); // Gelen veriyi state'e kaydet

  //     if (fals != null) {
  //       console.log("Fal Cekme Islemi Basarili", fals)
  //       //dispatch(SetFalTitle(fals.title))
  //     };

  //     //console.log(JSON.stringify(response.data, null, 2))
  //   } catch (error) {
  //     console.log('Fal listesi çekme hatası:', error);
  //   }
  // };