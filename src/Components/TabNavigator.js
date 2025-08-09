import { useDispatch, useSelector } from 'react-redux';
import auth from '@react-native-firebase/auth';
import { SetGoldAmount } from '../Redux/action';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from '../Pages/HomePage'
import Details from '../Pages/UserDetails/userDetails';
import { StyleSheet, View, Text, Image } from 'react-native';
import userProfile from '../Pages/Profile';
import Icon3 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon2 from 'react-native-vector-icons/AntDesign';
import database from '@react-native-firebase/database';

export const TabNavigator = () => {

    const { GeneralResponse3 } = useSelector(state => state);
    const [fals, setFalList] = useState([]);


    const Tab = createBottomTabNavigator();
    const Stack = createNativeStackNavigator();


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
                console.log('Kullanıcının Altın Bakiyesei:', goldBalance);
                //return goldBalance; // Altın bakiyeesini döndür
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

    const fetchFalList = async () => {
        try {
            const userId = auth().currentUser?.uid;
            const response = await axios.get(
                `https:dmapp.roocket.ai/api/flv-fals?userid:${userId}&sort=id`,
                //`https:dmapp.roocket.ai/api/flv-fals?userid=${userId}&sort=id:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`,
            ); // Fal listesini çeken endpoint

           setFalList(response.data.data); // Gelen veriyi state'e kaydet

            if (fals != null) {
                console.log("Fal Cekme Islemi Basarili", fals)
                //dispatch(SetFalTitle(fals.title))
            };

            //console.log(JSON.stringify(response.data, null, 2))
        } catch (error) {
            console.log('Fal listesi çekme hatası:', error);
        }
    };

    useEffect(() => {
        fetchUserGoldBalance();
        fetchFalList();
    }, []);




    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarStyle: {
                    borderColor: 'grey',
                    borderTopWidth: 2,
                    shadowOpacity: 27,
                    shadowRadius: 7,
                    shadowColor: '#ebedf0',

                    backgroundColor: 'rgba(254,246,240,255)',
                },

                tabBarShowLabel: false, //sayfa isimlerini gizledik sadece ikonlar gorunecek

                tabBarIcon: ({ focused, size, color }) => {
                    let iconSource;
                    let iconSize = focused ? 55 : 50;
                    // let iconColor = focused ? 'purple' : 'black';
                    let iconColor = focused ? 'purple' : 'black';

                    if (route.name === 'Details') {

                        iconSource = require('./../../src/Assets/fincan3.png');
                        return (
                            <Image
                                source={iconSource}
                                style={{ width: iconSize, height: iconSize }}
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
                name="Home"
                component={HomePage}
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
                                    <Text style={{ color: 'black' }}>
                                        {GeneralResponse3.goldAmount}
                                    </Text>
                                    <Icon3
                                        name="coins"
                                        size={17}
                                        style={{ paddingLeft: 3 }}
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
                                    <Text style={{ color: 'black' }}>
                                        {GeneralResponse3.goldAmount}
                                    </Text>
                                    <Icon3
                                        name="coins"
                                        size={17}
                                        style={{ paddingLeft: 3 }}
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
                   // headerTintColor: '#6856c2',
                    headerTintColor: 'white',
                    // headerStyle: { backgroundColor: 'white' }, //navigationbar kismi icin
                    headerStyle: { backgroundColor: 'rgba(254,246,240,255)' }, //navigationbar kismi icin

                    headerRight: () => (
                        <View style={styles.tabright}>
                            <>
                                <View style={styles.tabTextContainer}>
                                    <Text style={{ color: 'black' }}>
                                        {GeneralResponse3.goldAmount}
                                    </Text>
                                    <Icon3
                                        name="coins"
                                        size={17}
                                        style={{ paddingLeft: 3 }}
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