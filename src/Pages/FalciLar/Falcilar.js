import FalCard from "../../Components/FalciSecme";
import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { useEffect } from "react";


const Falcilar = () => {


    return (
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>


            <FalCard />

        </SafeAreaView>
       
    )
}
export default Falcilar;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }

})




// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Image } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const ProfilePage = () => {
//     const [userInfo, setUserInfo] = useState(null);

//     // AsyncStorage'den veriyi çekme fonksiyonu
//     const fetchUserInfo = async () => {
//         try {
//             const storedUserInfo = await AsyncStorage.getItem('selectedUser');
//             if (storedUserInfo) {
//                 setUserInfo(JSON.parse(storedUserInfo)); // JSON formatındaki veriyi state'e kaydet
//             }
//         } catch (error) {
//             console.error('Kullanıcı bilgileri alınamadı:', error);
//         }
//     };

//     // Sayfa yüklendiğinde veriyi çek
//     useEffect(() => {
//         fetchUserInfo();
//     }, []);

//     return (
//         <View style={styles.container}>
//             {userInfo ? (
//                 <View style={styles.profileContainer}>
//                     <Image
//                         source={require('./../../Assets/profile2.jpg')}
//                         style={styles.userImage}
//                     />
//                     <Text style={styles.nameText}>{userInfo.name}</Text>
//                     <Text style={styles.infoText}>Cinsiyet: {userInfo.gender}</Text>
//                     <Text style={styles.infoText}>İlişki Durumu: {userInfo.relationShip}</Text>
//                 </View>
//             ) : (
//                 <Text style={styles.infoText}>Kullanıcı bilgileri yükleniyor...</Text>
//             )}
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: '#fff',
//     },
//     profileContainer: {
//         alignItems: 'center',
//     },
//     userImage: {
//         width: 100,
//         height: 100,
//         borderRadius: 50,
//         marginBottom: 20,
//     },
//     nameText: {
//         fontSize: 24,
//         fontWeight: 'bold',
//     },
//     infoText: {
//         fontSize: 16,
//         marginTop: 5,
//     },
// });

// export default ProfilePage;



//Navigation ile aldik
// import { View, Text, StyleSheet } from "react-native";
// const Falcilar = ({ route }) => {
//     const { userInfo } = route.params;
//     console.log('Gönderilen Bilgiler:', userInfo);

//     return (
//         <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
//             {/* generalresponse dan secilen verileri goruntulemek icin redux da kaydedildgi isimde cagir */}
//             <Text>{userInfo.name}</Text>
//             <Text>{userInfo.gender}</Text>
//             <Text>{userInfo. relationShip}</Text>
//         </View>
//     );
// };
// export default Falcilar;
