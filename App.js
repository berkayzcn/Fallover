import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignIn from "./src/Pages/LogIn/SignIn";
import Details from "./src/Pages/UserDetails/userDetails";
//import Falci from "./src/Pages/Falci";
import FalList from "./src/Pages/HomePage";
import { Image, ImageBackground, StyleSheet, View } from "react-native";
import Provider from "./src/reduxMix/provider/provider"
import store from "./src/Redux/store";
import Gallery from "./src/gallery";
import Secilen from './src/selectedDetails'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setEmail } from "./src/reduxMix/SliceReducer";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/AntDesign'
import Icon3 from 'react-native-vector-icons/FontAwesome5'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import EkranButton from "./src/ekranbuton"
import FalDetails from "./src/Pages/FalDetails";
import { Text } from "react-native";
import Falcilar from "./src/Pages/FalciLar/Falcilar";
import userProfile from "./src/Pages/userProfile";
import PapatyaFali from "./src/Pages/PapatyaFali";
//import FalSonucChat from "./src/Pages/FalSonucChat";
import { ScreenStackHeaderBackButtonImage } from "react-native-screens";
import BurcYorumCard from "./src/Components/BurcYorumCard";
import BurcApi from './src/Components/BurcraAPI'
import { blue } from "react-native-reanimated/lib/typescript/Colors";
import ChatScreen from "./src/Pages/ChatScreen";
import UserStepsIndicator from "./src/Pages/UserStepsIndicator";


function LogoTitle() {
  return (
    <View style={styles.imageContainer}>
      <Image
        style={styles.headerBackground}
        source={require('./src/Assets/purpleBackground.jpg')}
      // source={require('./src/Assets/falloverBarlogo5.jpeg')}

      />
    </View>

  );
}

const App = () => {

  const Tab = createBottomTabNavigator();

  const Stack = createNativeStackNavigator()

  const [isLoggedIn, setIsLoggedIn] = useState(null);



  useEffect(() => {
    const checkLoginStatus = async () => {
      const loggedIn = await AsyncStorage.getItem('userLoggedIn');
      setIsLoggedIn(loggedIn === 'true');
    };

    checkLoginStatus();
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
    )
  }


  const handleLogout = async () => {
    try {
      await auth().signOut();
      // Çıkış işlemi başarılı, burada yönlendirme yapabilirsiniz.
    } catch (error) {
      console.error("Çıkış yaparken hata oluştu:", error);
    }
  };
  //
  function Home() {
    return (


      <Tab.Navigator

        screenOptions={({ route }) => ({
          tabBarStyle: {
         
            borderColor: 'grey',
            borderTopWidth: 2,
            shadowOpacity: 27,
            shadowRadius: 7,
            shadowColor: "#ebedf0",
        
            backgroundColor: "rgba(254,246,240,255)",


          },

          tabBarShowLabel: false, //sayfa isimlerini gizledik sadece ikonlar gorunecek

          tabBarIcon: ({ focused, size, color }) => {
            let iconSource;
            let iconSize = focused ? 55 : 50;
            // let iconColor = focused ? 'purple' : 'black';
            let iconColor = focused ? 'purple' : 'black';

            if (route.name === 'Details') {
              iconSource = require('./src/Assets/fincan3.png');
              return <Image source={iconSource} style={{ width: iconSize, height: iconSize }} />;
            }
            // else if (route.name === 'Falci') {
            //   iconSource = focused
            //   return <Icon name="account" color={iconColor} size={30} />;
            // } else if (route.name === 'Fallar') {
            //   return <Icon name="home" color={iconColor} size={30} />;
            // }
            else if (route.name === 'Fallar') {
              // Başka bir sayfa için
              iconName = focused ? 'home' : 'home-outline';
              return <Icon name={iconName} color={color} size={size} />;
            }
            else if (route.name === 'UserProfile') {
              // Başka bir sayfa için
              iconName = focused ? 'account' : 'account-outline';
              return <Icon name={iconName} color={color} size={size} />;
            }



            // Icon olarak resim döndürün
            // return <Image source={iconSource} style={{ width: 46, height: 37.6 }} />;
            // return <Image source={iconSource} style={{ width: iconSize, height: iconSize }} />;
          },

          // tabBarActiveTintColor: 'white',    // Aktif sekme rengi
          // tabBarActiveTintColor: '#6856c2',  // Aktif olan sekme rengi
          // tabBarActiveTintColor: '#6856c2',  // Aktif olan sekme rengi
          tabBarActiveTintColor: "#2f2851",  // Aktif olan sekme rengi
          //tabBarInactiveTintColor: '#6856c2',   // Pasif olan sekme rengi
          tabBarInactiveTintColor: 'grey',   // Pasif olan sekme rengi




        })}

      >

        <Tab.Screen name="Fallar" component={FalList} options={{
          headerTintColor: 'white',
          headerStyle: {
            //backgroundColor: "#2d4cb3",
            backgroundColor: "rgba(254,246,240,255)",


          },

          // headerShown: false, //bunu yaptigimizda yukardaki bar kayboluyor



          //headerTitleAllowFontScaling : true,
          // headerTransparent : true, arkaplan transpran olur yani viewla ayni rengi alir

          // tabBarIcon: ({ color, size }) => (
          //   // <Icon name="home" color={"#6856c2"} size={30} />
          //   <Icon name="home" color={"#6856c2"} size={30} />
          // ),

          headerRight: () => (
            <View style={styles.tabright}>
              <>
                <View style={styles.tabTextContainer}>
                  <Text style={{ color: 'black' }}>255</Text>
                  <Icon3 name="coins" size={17} style={{ paddingLeft: 3 }} color="gold" />
                </View>
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="#6856c2" onPress={() => auth().signOut()} /> */}
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="grey" onPress={() => auth().signOut()} /> */}
              </>
            </View>
          ),

          // headerLeft: () => (
          //   // <Icon name="menu" size={30} color="#6856c2" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />
          //   // <Icon name="logout" size={30} color="grey" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />
          //   <Icon name="logout" size={30} color="grey" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />
          // )
        }} />

        <Tab.Screen name="Details" component={Details} style={styles.headerStyle} options={(props) => ({
          title: 'Fal Kapat',
          headerTintColor: 'white',
          headerStyle: {
            backgroundColor: 'white',
            backgroundColor: "rgba(254,246,240,255)",

          }, //navigationbar kismi icin



          headerRight: () => (
            <View style={styles.tabright}>
              <>
                <View style={styles.tabTextContainer}>
                  <Text style={{ color: 'black' }}>255</Text>
                  <Icon3 name="coins" size={17} style={{ paddingLeft: 3 }} color="gold" />
                </View>
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="#6856c2" onPress={() => auth().signOut()} /> */}
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="grey" onPress={() => auth().signOut()} /> */}
              </>
            </View>
          ),

          headerLeft: () => (
            // <Icon name="menu" size={30} color="#6856c2" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />
            <Icon name="menu" size={30} color="#grey" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />

          )


        })} />


        <Tab.Screen name="UserProfile" component={userProfile} options={(props) => ({
          title: 'Profil',
          headerTintColor: '#6856c2',
          headerTintColor: 'white',
          // headerStyle: { backgroundColor: 'white' }, //navigationbar kismi icin
          headerStyle: { backgroundColor: "rgba(254,246,240,255)", }, //navigationbar kismi icin

          headerRight: () => (
            <View style={styles.tabright}>
              <>
                <View style={styles.tabTextContainer}>
                  <Text style={{ color: 'black' }}>255</Text>
                  <Icon3 name="coins" size={17} style={{ paddingLeft: 3 }} color="gold" />

                </View>
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="#6856c2" onPress={() => auth().signOut()} /> */}
                {/* <Icon2 name="notification" size={30} style={{ paddingRight: 13 }} color="grey" onPress={() => auth().signOut()} /> */}
              </>
            </View>
          ),

          // headerLeft: () => (
          //   // <Icon name="menu" size={30} color="#6856c2" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />
          //   <Icon name="menu" size={30} color="#grey" style={{ paddingLeft: 13 }} onPress={() => auth().signOut()} />

          // )

          // headerRight: () => (
          //   // <Icon name="logout" size={30} color="white" onPress={() => auth().signOut()} />
          //   <Icon2 name="notification" size={30} style={{paddingRight : 12}} color="#6856c2" onPress={() => auth().signOut()} />

          //   //<Icon name="logout" size={30} color="#e0752d" onPress={() => navigation.openDrawer} />
          // ),
          // //Tab yapisi icinde zaten navigation var

        })} />



        {/* <Tab.Screen name="Falci" component={Falci} options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account" color={'#6856c2'} size={30} />
          ),
        }}
        /> */}


        {/* <Tab.Screen name="Secilen" component={Secilen} options={{
          // tabBarIcon: ({ color, size }) => (
          //   <Icon2 name="setting" color={color} size={30} />
          // ),
        }} />  */}


      </Tab.Navigator>


    );
  }



  return (
    <Provider store={store}>

      <NavigationContainer >
        <Stack.Navigator screenOptions={{
          headerShown: false
        }}>

          {/* <Stack.Screen name="EkranButon" component={EkranButton}/> */}
          <Stack.Screen name="AuthStack" component={AuthStack} options={{ headerShown: false }} />
          {/* <Stack.Screen name="Details" component={Details} options={{ headerTitle: (props) => <LogoTitle {...props} /> }} /> */}

          <Stack.Screen
            name="Home"
            component={Home}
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
              }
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
            options={{
              headerShown: true,
              headerTransparent: true,
              headerTitleStyle: {
                fontSize: 20,
                color: '#d2e8ff',

                //fontFamily : 'MarkerFelt-Thin',

              }


              // headerTintColor : 'white',
            }
            }
          />

          <Stack.Screen
            name="BurcYorum"
            component={BurcYorumCard}
            options={{ headerShown: 'true' }}
          />

          <Stack.Screen
            name='BurcApi'
            component={BurcApi}
          />

          <Stack.Screen
            name="ChatScreen"
            component={ChatScreen}
            options={{ headerShown: 'true' }}
          />

          <Stack.Screen
            name="userIndicator"
            component={UserStepsIndicator}
       
            //options={{ headerShown: 'false' }}

          />

          <Stack.Screen
          name="Secilen"
          component={Secilen}
          />


        </Stack.Navigator>

      </NavigationContainer>
    </Provider>
  )
}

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
    flexDirection: 'row'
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

  tabText: {

  }
  // safeViewStyle :{
  //   flex: 1,
  //   // backgroundColor: '#f0f8ff', 
  //   backgroundColor: 'blue', 
  // }
})




{/* <Stack.Screen name="Gallery" component={Gallery}/> */ }

{/* <Stack.Screen name="Details" component={Details} options={{headerBackground : () => (
          <ImageBackground
          source={require('./src/Assets/falloverLogo5.jpeg')}
          style={styles.headerBackground}
          />
          ),
          headerTitle : '',
        }}/> */}
{/* <Stack.Screen name="Details" component={Details} 
            options={{
              headerBackground: () => (
                <ImageBackground
                source={require('./src/Assets/falloverLogo7.jpeg')}
                style={StyleSheet.absoluteFill}
                />
                ),
                headerTitle: '', // Başlık boş bırakıldı
              }}
            /> */}