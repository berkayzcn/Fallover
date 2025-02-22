import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SignIn from './src/Pages/LogIn/SignIn';
import Details from './src/Pages/UserDetails/userDetails';
import FalList from './src/Pages/HomePage';
import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import Gallery from './src/gallery';
import Secilen from './src/selectedDetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setEmail} from './src/reduxMix/SliceReducer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/AntDesign';
import Icon3 from 'react-native-vector-icons/FontAwesome5';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaView} from 'react-native-safe-area-context';
import EkranButton from './src/ekranbuton';
import FalDetails from './src/Pages/FalSonuc';
import {Text, Platform} from 'react-native';
import Falcilar from './src/Pages/FalciLar/Falcilar';
import userProfile from './src/Pages/Profile';
import PapatyaFali from './src/Pages/PapatyaFali';
import {ScreenStackHeaderBackButtonImage} from 'react-native-screens';
import BurcYorumCard from './src/Pages/BurcYorumCard';
import BurcApi from './src/Components/BurcraAPI';
import {blue} from 'react-native-reanimated/lib/typescript/Colors';
import ChatScreen from './src/Pages/ChatScreen';
import UserStepsIndicator from './src/Pages/UserStepsIndicator';
import AltinDeneme from './src/Pages/AltinScreen/Altin';
import GoldUyelik from './src/Pages/GoldUyelik/goldUyelik';
import EditProfile from './src/Pages/ProfileEdit';
import DigerBurclar from './src/Pages/DigerBurclar';
import SecilenBurc from './src/Pages/SecilenBurc';
import {useSelector} from 'react-redux';
import {SetGoldAmount} from './src/Redux/action';
import {useDispatch} from 'react-redux';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

//Yeni Redux yapisi
import {Provider} from 'react-redux';
import {createStore} from 'redux';
import reducers from './src/Redux';

import Purchases, {LOG_LEVEL} from 'react-native-purchases';
import {current} from '@reduxjs/toolkit';
import { NotificationListener, setSubscribeToTopic } from './src/utils/firebaseHelper';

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
  const manageNotification = (remoteMessage) => {
    console.log('remoteMessage', remoteMessage)
  }

  useEffect(() => {
    // setSubscribeToTopic("dev")
    setSubscribeToTopic(auth().currentUser.email)
    NotificationListener((remoteMessage) => {
      manageNotification(remoteMessage)
    })
  }, [])

  //yeniRedux
  const store = createStore(reducers);

  const Tab = createBottomTabNavigator();

  const Stack = createNativeStackNavigator();

  const [isLoggedIn, setIsLoggedIn] = useState(null);

  //Configure Revenuecat
  //Proje acilir acilmaz cagirmis olmak icin burada confiugre ediyoruz.Bu sekilde projenin her yerinde kullanabiliriz
  const setPurchaseConfigs = async () => {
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

    const customerInfo = await Purchases.getCustomerInfo();
    console.log('customerInfo', customerInfo);
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const loggedIn = await AsyncStorage.getItem('userLoggedIn');
      setIsLoggedIn(loggedIn === 'true');
    };

    checkLoginStatus();
    setPurchaseConfigs();

    //fetchAndSetGold();
  }, []);

  if (isLoggedIn === null) {
    // Veriyi kontrol ederken bir yükleme durumu gösterebilirsiniz
    return null;
  }

  const AuthStack = () => {
    return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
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
  function Home() {
    const {GeneralResponse3} = useSelector(state => state);

    const dispatch = useDispatch();

    const fetchUserGoldBalance = async () => {
      try {
        // Kullanıcının UID'sini al
        const currentUser = auth().currentUser;
        if (!currentUser) {
          console.log('Kullanıcı giriş yapmamış.');
          return;
        }
        const userId = currentUser.uid;

        // Firebase Realtime Database'den "goldBalance" değerini çek
        const goldBalanceSnapshot = await database()
          .ref(`/users/${userId}/goldBalance`) // Sadece "goldBalance" düğümüne erişiyoruz
          .once('value');

        // Çekilen veriyi işleme
        if (goldBalanceSnapshot.exists()) {
          const goldBalance = goldBalanceSnapshot.val();

          console.log('Kullanıcının Altın Bakiyesi:', goldBalance);
          //return goldBalance; // Altın bakiyesini döndür
          dispatch(SetGoldAmount(goldBalance));
        } else {
          console.log('Altın bakiyesi bulunamadı.');
          // return null;
        }
      } catch (error) {
        console.error('Altın bakiyesi alınırken hata oluştu:', error);
        // return null;
      }
    };

    useEffect(() => {
      // fetchUserGoldBalance(dispatch)
      fetchUserGoldBalance();

      // }, [dispatch]);
    }, []);

    return (
      <Tab.Navigator
        screenOptions={({route}) => ({
          tabBarStyle: {
            borderColor: 'grey',
            borderTopWidth: 2,
            shadowOpacity: 27,
            shadowRadius: 7,
            shadowColor: '#ebedf0',

            backgroundColor: 'rgba(254,246,240,255)',
          },

          tabBarShowLabel: false, //sayfa isimlerini gizledik sadece ikonlar gorunecek

          tabBarIcon: ({focused, size, color}) => {
            let iconSource;
            let iconSize = focused ? 55 : 50;
            // let iconColor = focused ? 'purple' : 'black';
            let iconColor = focused ? 'purple' : 'black';

            if (route.name === 'Details') {
              iconSource = require('./src/Assets/fincan3.png');
              return (
                <Image
                  source={iconSource}
                  style={{width: iconSize, height: iconSize}}
                />
              );
            } else if (route.name === 'Fallar') {
              // Başka bir sayfa için
              iconName = focused ? 'home' : 'home-outline';
              return <Icon name={iconName} color={color} size={size} />;
            } else if (route.name === 'UserProfile') {
              // Başka bir sayfa için
              iconName = focused ? 'account' : 'account-outline';
              return <Icon name={iconName} color={color} size={size} />;
            }

            // Icon olarak resim döndürün
            // return <Image source={iconSource} style={{ width: 46, height: 37.6 }} />;
            // return <Image source={iconSource} style={{ width: iconSize, height: iconSize }} />;
          },

          tabBarActiveTintColor: '#2f2851', // Aktif olan sekme rengi
          tabBarInactiveTintColor: 'grey', // Pasif olan sekme rengi
        })}>
        <Tab.Screen
          name="Fallar"
          component={FalList}
          options={{
            headerTintColor: 'white',
            headerStyle: {
              //backgroundColor: "#2d4cb3",
              backgroundColor: 'rgba(254,246,240,255)',
            },

            headerRight: () => (
              <View style={styles.tabright}>
                <>
                  <View style={styles.tabTextContainer}>
                    {/* <Text style={{ color: 'black' }}>255</Text> */}
                    <Text style={{color: 'black'}}>
                      {GeneralResponse3.goldAmount}
                    </Text>
                    <Icon3
                      name="coins"
                      size={17}
                      style={{paddingLeft: 3}}
                      color="gold"
                    />
                  </View>
                </>
              </View>
            ),
          }}
        />

        <Tab.Screen
          name="Details"
          component={Details}
          style={styles.headerStyle}
          options={props => ({
            title: 'Fal Kapat',
            headerTintColor: 'white',
            headerStyle: {
              backgroundColor: 'white',
              backgroundColor: 'rgba(254,246,240,255)',
            }, //navigationbar kismi icin

            headerRight: () => (
              <View style={styles.tabright}>
                <>
                  <View style={styles.tabTextContainer}>
                    <Text style={{color: 'black'}}>
                      {GeneralResponse3.goldAmount}
                    </Text>
                    <Icon3
                      name="coins"
                      size={17}
                      style={{paddingLeft: 3}}
                      color="gold"
                    />
                  </View>
                </>
              </View>
            ),
          })}
        />

        <Tab.Screen
          name="UserProfile"
          component={userProfile}
          options={props => ({
            title: 'Profil',
            headerTintColor: '#6856c2',
            headerTintColor: 'white',
            // headerStyle: { backgroundColor: 'white' }, //navigationbar kismi icin
            headerStyle: {backgroundColor: 'rgba(254,246,240,255)'}, //navigationbar kismi icin

            headerRight: () => (
              <View style={styles.tabright}>
                <>
                  <View style={styles.tabTextContainer}>
                    <Text style={{color: 'black'}}>
                      {GeneralResponse3.goldAmount}
                    </Text>
                    <Icon3
                      name="coins"
                      size={17}
                      style={{paddingLeft: 3}}
                      color="gold"
                    />
                  </View>
                </>
              </View>
            ),
          })}
        />
      </Tab.Navigator>
    );
  }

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
            options={{headerShown: false}}
          />

          <Stack.Screen
            name="Home"
            component={Home}
            options={{headerShow: false}}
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
            // options={{
            //   headerShown: true,
            //   headerTransparent: true,
            //   headerTitleStyle: {
            //     fontSize: 20,
            //     color: '#d2e8ff',

            //     //fontFamily : 'MarkerFelt-Thin',

            //   }

            //   // headerTintColor : 'white',
            // }
            // }
          />

          <Stack.Screen
            name="BurcYorum"
            component={BurcYorumCard}
            // options={{ headerShown: 'true' }}
          />

          <Stack.Screen name="BurcApi" component={BurcApi} />

          <Stack.Screen
            name="ChatScreen"
            component={ChatScreen}
            // options={{ headerShown: 'false' }}
          />

          <Stack.Screen
            name="userIndicator"
            component={UserStepsIndicator}

            //options={{ headerShown: 'false' }}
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

  headerStyle: {
    //fontFamily: 'MarkerFelt-Thin',
  },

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

{
  /* <Stack.Screen name="Gallery" component={Gallery}/> */
}

{
  /* <Stack.Screen name="Details" component={Details} options={{headerBackground : () => (
          <ImageBackground
          source={require('./src/Assets/falloverLogo5.jpeg')}
          style={styles.headerBackground}
          />
          ),
          headerTitle : '',
        }}/> */
}
{
  /* <Stack.Screen name="Details" component={Details}
            options={{
              headerBackground: () => (
                <ImageBackground
                source={require('./src/Assets/falloverLogo7.jpeg')}
                style={StyleSheet.absoluteFill}
                />
                ),
                headerTitle: '', // Başlık boş bırakıldı
              }}
            /> */
}
