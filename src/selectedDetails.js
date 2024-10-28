// src/screens/SelectedGenderScreen.js
import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { useSelector } from 'react-redux'; // Redux store'dan veri almak için
import { setRelationship } from './reduxMix/SliceReducer';
import { startAfter } from 'firebase/database';
import { statusCodes } from '@react-native-google-signin/google-signin';

const SelectedGenderScreen = () => {
  // Redux store'dan seçilen cinsiyeti alıyoruz
  const selectedGender = useSelector(state => state.gender.selectedGender);
  const birthDate = useSelector(state => state.gender.birthDate);
  const relationship = useSelector(state => state.gender.relationship)

  const userName = useSelector(state => state.gender.username)
  const userProfession = useSelector(state => state.gender.profession)

  const images = useSelector(state => state.gender.images)

  const email = useSelector(state => state.gender.email)

  const formattedDate = birthDate ? new Date(birthDate).toLocaleDateString() : null;

  
  const genders = {
    male: 'Erkek',
    female: 'Kadın',
    other: 'Diğer',
  };


  return (
    // <View style={styles.container}>
    //   <Text style={styles.text}>
    //     //Seçilen Cinsiyet: {selectedGender ? genders[selectedGender] : 'Henüz bir seçim yapılmadı.'}
    //     Seçilen Cinsiyet: {selectedGender ? {selectedGender} : 'Henüz bir seçim yapılmadı.'}
    //   </Text>
    //   {/* <Text>
    //     secilen tarih : {birthDate ?  }
    //   </Text> */}

    // </View>

    <View style={styles.container}>
      {/* {selectedGender && <Text style={styles.text}>Cinsiyet: {selectedGender}</Text>} */}
      <Text style={styles.text}>
         Seçilen Cinsiyet: {selectedGender ? selectedGender : 'Henüz bir seçim yapılmadı.'}

      </Text>

      <Text style={styles.text}>
         {/* Seçilen Tarih : {birthDate ? birthDate.toDateString : 'tarih secilmedi'} */}
         Seçilen Tarih : {formattedDate ? formattedDate : 'tarih secilmedi'}

      </Text>

      <Text style={styles.text}>
         Seçilen RelationShip : {relationship ? relationship : 'tarih secilmedi'}
      </Text>

      <Text style={styles.text}>
         Kullanici Isim : {userName ? userName : 'Isim girilmedi'}
      </Text>

      <Text style={styles.text}>
         Meslek : {userProfession ? userProfession : 'Isim girilmedi'}
      </Text>

      <Text style={styles.text}>
         Email Adresi : {email ? email : 'email alinamadi'}
      </Text>

      {/* {birthDate && <Text style={styles.text}>Doğum Tarihi: {birthDate}</Text>} */}
      <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={styles.image}
          />
        )}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
      />
    </View>
    
    
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
    borderRadius: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    resizeMode: 'cover',
  },



});

export default SelectedGenderScreen;
