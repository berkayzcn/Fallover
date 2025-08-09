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

  const { GeneralResponse4 } = useSelector(state => state);

  const [fals, setFalList] = useState([]);
  const [error, setError] = useState(null)


  const navigationToProfileEdit = () => {
    navigation.navigate('EditProfile');
  };

  /*  const test = [{ "attributes": { "birthDate": "2009-02-21", "createdAt": "2025-02-21T15:48:21.497Z", "fal": "örnek fal: Fincandaki detayları incelediğimde, hayatında aşkın her zaman özel bir yeri olduğunu fark ediyorum. Geçmişte, kalbini yaralayan bazı deneyimler yaşamış olabilirsin, ancak bu tecrübeler seni daha güçlü bir hale getirdi. Şu anda, fincanda gördüğüm kalp simgesi, çevrende sana ilgi duyan bir kişinin varlığını işaret ediyor. Bu kişi, sana huzur ve mutluluk getirebilir. Geleceğe baktığımda ise, bir kuş figürü görüyorum; bu, aşk yaşamında yeni ve heyecan verici bir dönemin yaklaştığının işareti olabilir. Geçmişten dersler çıkararak, şu anki fırsatları değerlendirmen ve gelecekteki mutluluğunu inşa etmeye başlaman gerektiğini hatırlatıyor. İçindeki sevgi enerjisi, etrafındaki kişilere de ilham veriyor ve bu, seni daha çok sevdiklerini hissettiriyor.", "falci": "GURU EROS", "gender": "Erkek", "isDone": true, "name": "Berk", "relationship": null, "title": "örnek title", "updatedAt": "2025-02-21T15:50:00.088Z", "userid": "3PEgVknrIGf2eS0vHw5JxlaJlgp2" }, "id": 27 }] */
  //FalCekme
  useEffect(() => {
    const fetchFalList = async () => {

      const userId = auth().currentUser?.uid;

      try {
        //datanin ne kadari cekilcek ve sayfayi asagiya cektikce yuklenicek
        const page = 1
        const pageSize = 5
        const response = await axios.get(
          // `https:dmapp.roocket.ai/api/flv-fals?userid:${userId}&sort=id:desc`,
          `https:dmapp.roocket.ai/api/flv-fals?userid=${userId}&sort=id:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`,
        ); // Fal listesini çeken endpoint
        setFalList(response.data.data); // Gelen veriyi state'e kaydet
        console.log("GELEN VERI:", response)
        //  console.log("fal cekme basarili")
        //console.log(JSON.stringify(response.data, null, 2))
      } catch (error) {
        console.log('Fal listesi çekme hatası:', error);
      }
    };

    fetchFalList();
  }, []);

  console.log('fals', fals)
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
              <Text >{GeneralResponse4.goldMembership ? "Aktif" : "Pasif"}</Text>
              <Text >{GeneralResponse4.dailyFalHakki}</Text>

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



      <View style={{ marginHorizontal: 22, height: 500, paddingTop: 25, }}>
        <Text style={{ fontWeight: '450', fontSize: 25, left: 5 }}>Fallarım</Text>

        <FlatList
          data={fals}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={({ item }) => (
            <TouchableOpacity>
              <View style={styles.card}>
                <Text style={styles.title}>{item.attributes.title || "Başlık Yok"}</Text>
                <Text style={styles.falciText}>{item.attributes.falci || "Falcı Bilgisi Yok"}</Text>
                {/* <Text>{item.attributes.fal.slice(0, 100) + "..." || "Fal Bilgisi Yok"}</Text> */}
                <Text numberOfLines={2} style={styles.falText} >{item.attributes.fal || "Fal Bilgisi Yok"}</Text>
                <Text style={styles.date}>
                  Tarih: {item.attributes.createdAt ? new Date(item.attributes.createdAt).toLocaleDateString() : "Tarih Yok"}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>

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
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 6,
    backgroundColor: '#d2e8ff',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderRadius: 14
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  
  date: {
    marginTop: 12,
    fontStyle: 'italic',
    color: '#555',
    left: 200
  },

  falciText: {
    fontSize: 13,
    fontWeight: '500',
    marginVertical: 5
  },

  falText: {
    fontSize: 16
  }

});


{/* <View style={{ justifyContent: 'flex-end', alignItems: 'center', marginTop: 25 }}>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}>Uygulama ile ilgili sormak istediklerini bize mesaj</Text>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}> gönderebilirsin</Text>
                <View style={{ bottom: 8 }}>
                    <Button text={'Mesaj Gõnder'} theme="third" />
                </View>
            </View> */}