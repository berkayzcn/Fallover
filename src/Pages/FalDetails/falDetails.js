
import React, { useEffect, useState } from "react";
import { Text, View, Image, StyleSheet, TouchableOpacity, TextInput, ScrollView, TouchableWithoutFeedback, Keyboard } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import { useNavigation } from "@react-navigation/native"; // Navigation için gerekli
import AsyncStorage from "@react-native-async-storage/async-storage";
import Button from "../../Components/Button";

const FaldDetails = () => {
    const navigation = useNavigation(); // Navigation nesnesini tanımlayın
    const [selectedRating, setSelectedRating] = useState(null);
    const [comment, setComment] = useState('');

    const getStarColor = (index) => (index <= selectedRating ? "#FFD700" : "#e0e0e0");


    const [selectedFalci, setSelectedFalci] = useState(null)
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        const getFalciFromStorage = async () => {
            try {
                const falci = await AsyncStorage.getItem('selectedFalci');
                const user = await AsyncStorage.getItem('selectedUser');
                if (falci) {
                    setSelectedFalci(falci)
                }
                if (user) {
                    // setSelectedUser(JSON.parse(user))
                   setSelectedUser(user)
                }; // JSON.parse ile objeyi çöz
            } catch (error) {
                console.log('Falci bilgisi alinamadi : ', error)
            }
        }
        getFalciFromStorage();
    }, [])



    const navigationToScreen = () => {
        if (comment) {
            console.log(`Değerlendirme Gönderildi: ${selectedRating}, Yorum: ${comment}`);
            // Navigation işlemi - örneğin, "SonucSayfasi" adlı sayfaya yönlendirme
            navigation.navigate("ChatScreen", { comment: comment });
        }
    };

    //hem rating hem comment dolu olursa
    // const isSendButtonEnabled = selectedRating && comment.trim().length > 0;

    const isSendButtonEnabled = comment.trim().length > 0;
    //yorum satiri doluysa length > 0 dan butukse yani aktif olsun buton

    return (
        <ScrollView>

            {/* <View style={{ flex: 1, backgroundColor: 'white' }}> */}
            <View style={{ flex: 1, backgroundColor: '#fef6eb' }}>

                <View style={styles.container}>
                    <View style={styles.header}>
                        <Image source={require("./../../Assets/AskFalci.png")} style={styles.image} />
                        <Text>{selectedUser}</Text>
                    </View>

                    <View style={styles.body}>
                        <Text style={styles.description}>
                            1914 translation by H. Rackham
                            "But I must explain to you how all this mistaken ide
                            a of denouncing pleasure and praising pain was born and I
                            will give you a complete account of the system, and expound
                            the actual teachings of the great explorer of the truth,
                            the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?

                        </Text>

                        <View style={styles.titlesContainer}>
                        {selectedFalci && selectedUser ? (
                            <>
                                <Text style={styles.title}>Seçilen Falcı:</Text>
                                <Text style={styles.name}>{selectedFalci}</Text>
                                {/* İlgili görsel için isim veya başka bir şekilde eşleştirme yapılabilir */}
                                <Image
                                    source={
                                        selectedFalci === 'GURU EROS'
                                            ? require('./../../Assets/AskFalci.png')
                                            : selectedFalci === 'GURU NAPOLYON'
                                                ? require('./../../Assets/ParaFalci.png')
                                                : require('./../../Assets/DilekFalci.png')
                                    }
                                    style={styles.falciImage}
                                />
                            </>
                        ) : (
                            <Text style={styles.loading}>Falcı bilgisi yükleniyor...</Text>
                        )}
                            {/* <Text>Falci Adi</Text>
                            <Text>01/02/2002</Text> */}
                        </View>

                 

                        <View style={{ backgroundColor: '#f9f6f0', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 12 }}>
                            <Text style={styles.ratingTitle}>Falcı'nın yorumunu beğendin mi ?</Text>

                            <View style={styles.ratingOptions}>
                                {["Berbat", "Kötü", "Hallici", "İyi", "Müthiş"].map((rating, index) => (
                                    <View key={index} style={styles.ratingItem}>
                                        <TouchableOpacity onPress={() => setSelectedRating(index + 1)}>
                                            <Icon name="star" size={30} color={getStarColor(index + 1)} />
                                        </TouchableOpacity>
                                        <Text style={styles.ratingText}>{rating}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>


                    </View>

                    <View style={styles.soruSection}>

                        {/* <Text style={styles.ratingTitle}>Falcı'ya sor, hemen cevaplasın !</Text> */}
                        {/* <Text style={styles.ratingTitle}>Soru Sor</Text> */}
                        {/* <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}> */}

                        <Text style={styles.ratingTitle}>Fal Yorumun ile ilgili soruların mı var ? Falcı'ya sor, hemen cevaplasın !</Text>


                        <TextInput
                            style={styles.commentInput}
                            placeholder="Sormak istediklerini buraya yazabilirsin"
                            value={comment}
                            onChangeText={setComment}
                            multiline
                        />


                        <TouchableOpacity
                            style={[styles.sendButton, { backgroundColor: isSendButtonEnabled ? "#4CAF50" : "#d3d3d3" }]}
                            disabled={!isSendButtonEnabled}
                            onPress={navigationToScreen}
                        >
                            <Text style={styles.sendButtonText}>Soru Sor</Text>
                        </TouchableOpacity>
                        {/* </TouchableWithoutFeedback> */}
                    </View>
                </View>
            </View>
        </ScrollView>

    );
}

export default FaldDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginHorizontal: 22,
        marginTop: 12,
        marginBottom: 22,
        borderRadius: 12,
        backgroundColor: 'white',
        backgroundColor: '#fef6eb',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
    },
    header: {
        //flexDirection: 'row',
        borderTopRightRadius: 12,
        borderTopLeftRadius: 12,
        padding: 5,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f1e2c3',


    },
    image: {
        width: 110,
        height: 110,
        borderRadius: 60,
        // marginTop : 5,
        margin: 12
    },

    falciImage : {
        width : 50,
        height : 50,
        borderRadius: 60,
    },  
    titlesContainer: {
        paddingTop: 6,
        paddingRight: 12,
        alignItems: 'flex-end',
        backgroundColor: '#f1e2c3',
        // marginBottom : 
        paddingBottom: 17
    },
    body: {
        padding: 18,
        // backgroundColor: '#fde4dd',
        backgroundColor: '#e6c07f',
        backgroundColor: '#f1e2c3',
        //height: 565,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20
    },
    description: {
        marginTop: 8,
        fontSize: 17,
        //minWidth : 00,
        minHeight: 150,
        //backgroundColor: 'blue'
    },
    soruSection: {
        backgroundColor: '#ececec',
        backgroundColor: '#f1e2c3',

        paddingVertical: 10,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderColor: '#ddd',
        marginTop: 20,
        // borderBottomLeftRadius: 12,
        // borderBottomRightRadius: 12,
        borderRadius: 12
    },
    ratingTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    ratingOptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    ratingItem: {
        alignItems: 'center',
    },
    ratingText: {
        fontSize: 16,
        marginTop: 5,
    },
    commentInput: {
        height: 80,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginTop: 15,
        backgroundColor: 'white',
        textAlignVertical: 'top',
    },
    sendButton: {
        marginTop: 15,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
    },
    sendButtonText: {
        fontSize: 16,
        color: 'white',
        fontWeight: 'bold',
    },


});


//asynstorage dan image ile falciyi cekme
// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Image } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const FalciDetails = () => {
//   const [selectedFalci, setSelectedFalci] = useState(null);

//   useEffect(() => {
//     const getFalciFromStorage = async () => {
//       try {
//         const falci = await AsyncStorage.getItem('selectedFalci');
//         if (falci) {
//           setSelectedFalci(falci);
//         }
//       } catch (error) {
//         console.error('Falcı bilgisi alınamadı:', error);
//       }
//     };

//     getFalciFromStorage();
//   }, []);

//   return (
//     <View style={styles.container}>
//       {selectedFalci ? (
//         <>
//           <Text style={styles.title}>Seçilen Falcı:</Text>
//           <Text style={styles.name}>{selectedFalci}</Text>
//           {/* İlgili görsel için isim veya başka bir şekilde eşleştirme yapılabilir */}
//           <Image
//             source={
//               selectedFalci === 'GURU EROS'
//                 ? require('./../../Assets/AskFalci.png')
//                 : selectedFalci === 'GURU NAPOLYON'
//                 ? require('./../../Assets/ParaFalci.png')
//                 : require('./../../Assets/DilekFalci.png')
//             }
//             style={styles.image}
//           />
//         </>
//       ) : (
//         <Text style={styles.loading}>Falcı bilgisi yükleniyor...</Text>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#fef6eb',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   name: {
//     fontSize: 20,
//     fontWeight: '400',
//     marginBottom: 15,
//     textAlign: 'center',
//   },
//   image: {
//     width: 250,
//     height: 300,
//     resizeMode: 'contain',
//     marginTop: 20,
//   },
//   loading: {
//     fontSize: 18,
//     color: '#999',
//   },
// });

// export default FalciDetails;
