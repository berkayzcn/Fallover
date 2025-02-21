import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../Components/Button';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Entypo';
import axios from 'axios';
import auth from '@react-native-firebase/auth';

const WelcomeCard = ({ usernName }) => {

  const navigation = useNavigation();
  const { GeneralResponse } = useSelector(state => state);
  const [fals, setFalList] = useState([]);
  const [error, setError] = useState(null)


  const navigationToProfileEdit = () => {
    navigation.navigate('EditProfile');
  };

  // useEffect(() => {
  //   const fetchFalList = async () => {

  //     const userId = auth().currentUser?.uid;
  //     try {
  //       const response = await axios.get(
  //         'https://dmapp.roocket.ai/api/industries?filters[isPublished][$eq]=true&sort=id:desc',
  //         // `https://dmapp.roocket.ai/${userId}`,
  //       ); // Fal listesini çeken endpoint
  //       setFalList(response.data); // Gelen veriyi state'e kaydet
  //     } catch (error) {
  //       console.log('Fal listesi çekme hatası:', error);
  //     }
  //   };

  //   fetchFalList();
  // }, []);

  // useEffect(() => {
  //   const fetchFals = async () => {
  //     try {
  //       const userId = auth().currentUser?.uid;

  //       const response = await axios.get(
  //         `https://dmapp.roocket.ai/api/fal-list?userid=${userId}`,
  //         {
  //           headers: {

  //           }
  //         }


  //       )
  //     }
  //   }
  // })

  return (
    //Safearea yi temizleyince uyguladigimiz view da kaldiramadigimiz o bosluklar gitti
    // <SafeAreaView styl={styles.safeArea}>
    // <TouchableOpacity onPress={() => navigation.navigate("FalDetails")}>

    <View style={{ backgroundColor: 'rgba(254,246,240,255)', flex: 1 }}>



      <Text
        style={{
          fontSize: 30,
          marginLeft: 23,
          marginVertical: 12,
          fontWeight: 'bold',
        }}>
        Profilim
      </Text>

      <View style={styles.container}>
        <View style={styles.userContainer}>
          <View
            style={{
              //alignContent: 'center',
              //alignItems:'center',
              justifyContent: 'center',
              //marginLeft: 15,
              alignItems: 'center',
              flexDirection: 'row',
              paddingLeft: 3,
            }}>
            <TouchableOpacity>
              <Image
                source={require('../../Assets/falciDilek.jpeg')}
                style={styles.image}
              />
            </TouchableOpacity>

            <View
              style={{
                paddingLeft: 14,
              }}>
              <Text style={styles.userName}>{GeneralResponse.name},</Text>
              <Text style={styles.userBirthDate}>
                {GeneralResponse.birthDate}
              </Text>
              <Text style={styles.userRS}>{GeneralResponse.relationShip}</Text>
            </View>

            <TouchableOpacity
              style={{
                left: 82,
              }}
              onPress={navigationToProfileEdit}>
              <Icon name="edit" size={26} color="black" style={styles.icon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>



      <View style={{ marginHorizontal: 22, height: 350, paddingTop: 25 }}>
        <Text style={{ fontWeight: '450', fontSize: 25 }}>Fallarım</Text>

        <FlatList
          data={fals} // Gelen veriler burada kullanılır
          keyExtractor={(item) => item.id.toString()} // Her falın `id`'sini kullanıyoruz
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.title}</Text>
              <Text>{item.falci}</Text>
              <Text>{item.fal}</Text>
              <Text style={styles.date}>Tarih: {new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
          )}
        />

        <Text>
          asdfasdfdsa sakjdnfklasdjf akljsdnfka.sdnf jkansflkaj.ns dflkja.nsd
          flkajdsnfljkasdnf lka.sdjn flkajsdnflka.jnd sflkaj dsflkf
        </Text>

        <Text>asdfasdfdsaf</Text>
      </View>

      {/* <View style={{ justifyContent: 'flex-end', alignItems: 'center', marginTop: 25 }}>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}>Uygulama ile ilgili sormak istediklerini bize mesaj</Text>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}> gönderebilirsin</Text>
                <View style={{ bottom: 8 }}>
                    <Button text={'Mesaj Gõnder'} theme="third" />
                </View>
            </View> */}
    </View>
    // </TouchableOpacity>

    // </SafeAreaView>
  );
};

export default WelcomeCard;

const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, // alt kenar daha kalın
    borderRightWidth: 4,
    marginHorizontal: 20,

    padding: 13,
    justifyContent: 'center',
    //alignItems: 'flex-start',
    //backgroundColor: "#6856c2",
    // backgroundColor: "blue",
    backgroundColor: '#5232a8', //guzel
    backgroundColor: '#2d4cb3',
    backgroundColor: '#d2e8ff',
    backgroundColor: '#ffefd4',
  },

  userContainer: {
    flexDirection: 'row',
    //alignItems : 'flex-start'
  },

  image: {
    width: 85,
    height: 85,
    borderRadius: 45,
    // alignSelf: 'flex-end',
    //flexDirection: 'row'
    // alignContent : 'center',
    //alignSelf : 'center',
    //justifyContent : 'center'
  },

  falciIsimContainer: {
    paddingTop: 12,
    paddingLeft: 8,
  },

  icon: {
    // marginRight: 10,
    //top: 10
  },

  userName: {
    fontFamily: 'Menlo-Bold',
    fontSize: 20,
    // maxWidth : 25
    // color: 'white',
  },

  userBirthDate: {
    fontFamily: 'Menlo',
    fontSize: 15,
    // color: 'white'
  },

  userRS: {
    fontFamily: 'Menlo',
    fontSize: 15,
    // color: 'white'
  },

  welcomeText: {
    color: 'white',
    fontSize: 14,
    marginBottom: 3,
  },

  butoncontainer: {
    width: 58,
    height: 34,
    backgroundColor: 'purple',
  },

  butonText: {
    color: 'white',
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color : 'black',
    
  },
  date: {
    marginTop: 8,
    fontStyle: 'italic',
    color: '#555',
  },

});
