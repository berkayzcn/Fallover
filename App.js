import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignIn from "./src/Pages/LogIn/SignIn";
import Details from "./src/Pages/UserDetails/userDetails";
import Falci from "./src/Pages/Falci";
import { Image, ImageBackground, StyleSheet, View } from "react-native";
import { Provider } from "react-redux";
import store from "./src/Redux/store";
import Gallery from "./src/gallery";
//import SignIn from "./src/Pages/LogIn/SignIn";

function LogoTitle() {
  return (
    <View style={styles.imageContainer}>
      <Image
        //style={{ width: 210, height: 40}}
        //style={{ width: '100%', height: 40}}
        style={styles.headerBackground}
        //source={require('./src/Assets/falloverLogo6.jpeg')}
        source={require('./src/Assets/falloverBarlogo5.jpeg')}

      />
    </View>

  );
}

const App = () => {

  const Stack = createNativeStackNavigator()

  return (
    <Provider store={store}>

      <NavigationContainer>
        <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: '#fcc203' },
          headerTitleStyle: { color: '#242222', },

        }}>

          <Stack.Screen name="Signin" component={SignIn} options={{ headerShown: false }} />
          <Stack.Screen name="Details" component={Details} options={{ headerTitle: (props) => <LogoTitle {...props} /> }} />
          <Stack.Screen name="Falci" component={Falci} options={{ headerTitle: (props) => <LogoTitle {...props} /> }} />
          <Stack.Screen name="Gallery" component={Gallery}  />
          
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

        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}

export default App;

const styles = StyleSheet.create({
  headerBackground: {
    flex: 1,
    //height: 40,
    height: 40,
    width: '90%',
  },

  imageContainer: {
    flex: 0.8,

  }
})