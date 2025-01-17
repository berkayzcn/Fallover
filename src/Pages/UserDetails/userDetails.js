import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, Animated, Alert } from "react-native";
import Input from "../../Components/Input";
import Button from "../../Components/Button";
import GenderSelection from "../../Components/genderInput";
import BirthDate from '../../Components/Date';
import RelationShip from '../../Components/relationshipStatus';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SetSelectedGender, SetSelectedName, SetSelectedImages, SetSelectedBirth, SetSelectedRelationship, SetSelectedZodiac } from "../../Redux/action";

import Falcilar from "../../Components/FalciSecme/FalcilarCard";
//import { SetName, SetGender, SetRelationship, SetBirthDate } from "../../Redux/action";


const Details = ({ navigation }) => {
    const [selectedSegment, setSelectedSegment] = useState(0); // Seçilen segmenti tutan state
    const [selectedImages, setSelectedImage] = useState({
        segment0: [null, null, null],

    });

    const [randomImages, setRandomImages] = useState([]);

    const {GeneralResponse3} = useSelector(state => state)

    const goldAmoutCheck = () => {


        const goldAmount = GeneralResponse3.goldAmount
        if (goldAmount < 25) {
            Alert.alert("yetersiz")
        }else{
            Alert.alert("yert")
        }

        // if gold < 25 {

        // }
    }


    useEffect(() => {
        if (selectedSegment === 1) {
            setRandomImages(getRandomImages());
            dispatch(SetSelectedImages(randomImages))
            console.log('segment1fotoyuklemebasarili')
        } else {
            setRandomImages([null])
        }

       // goldAmoutCheck()

    }, [selectedSegment]);



    const dispatch = useDispatch();
    const { GeneralResponse } = useSelector(state => state);
    const [isFormVisible, setIsFormVisible] = useState(false); // Formun görünürlüğünü kontrol eden state
    const [selectedUser, setSelectedUser] = useState(null); // Seçilen kullanıcı bilgisi
    const [formData, setFormData] = useState({
        name: '',
        gender: '',
        relationShip: '',
        birthDate: '',
    });

    const placeholderImages = [
        require('./../../Assets/fincanici1.jpg'),
        require('./../../Assets/fincanici2.jpg'),
        require('./../../Assets/fincanici3.jpg'),
        require('./../../Assets/fincanici4.jpg'),
        require('./../../Assets/fincanici5.jpeg'),
        require('./../../Assets/fincanici6.jpeg'),
        require('./../../Assets/fincanici7.jpg'),
        require('./../../Assets/fincanici8.jpg'),
    ];


    const getRandomImages = () => {
        const shuffled = [...placeholderImages].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 3); // İlk 3 görseli al
    };


    // Segment değiştiğinde rastgele görselleri güncelle
    const handleSegmentChange = (index) => {
        setSelectedSegment(index);
        if (index === 1) {
            setRandomImages(getRandomImages()); // "Benim Yerime Kapat" için rastgele görüntüleri seç
            dispatch(SetSelectedImages(randomImages))
        } else {
            // setRandomImages(null)
            setRandomImages([]); // Segment1 görsellerini sıfırla
            setSelectedImage({
                ...selectedImages,
                segment0: [null, null, null], // Segment0 görsellerini sıfırla
            });
        }
    };

    //asynstorage kismi
    //kullanici bilgielrini asyn e kaydeden fonksiyon
    const storeUserInfo = async (user) => {
        try {
            //key: 'selectedUser' → Bu, saklamak istediğimiz veriye ulaşmak için kullanacağımız anahtardır.
            //value: JSON.stringify(user) → user nesnesini JSON formatına çevirir. Çünkü AsyncStorage sadece string tipindeki verileri saklayabilir.
            // await: Bu ifade, AsyncStorage işlemini tamamlamasını bekler. İşlem tamamlanmadan bir sonraki satıra geçmez.
            await AsyncStorage.setItem('selectedUser', JSON.stringify(user))
        } catch (error) {
            console.log("Kullanici bilgileri kaydedilemedi", (error))
        }
    }
    // Mevcut kullanıcı seçildiğinde çağrılan fonksiyon
    const handleSelectExistingUser = () => {
        dispatch(SetSelectedName(GeneralResponse.name));
        dispatch(SetSelectedGender(GeneralResponse.gender));
        dispatch(SetSelectedRelationship(GeneralResponse.relationShip));
        dispatch(SetSelectedBirth(GeneralResponse.birthDate));
        dispatch(SetSelectedZodiac(GeneralResponse.zodiacSign))
        setIsFormVisible(false);
    };

    // Form gönderildiğinde çağrılan fonksiyon
    const handleFormSubmit = () => {
        setSelectedUser(formData);
        dispatch(SetSelectedName(formData.name));
        dispatch(SetSelectedGender(formData.gender));
        dispatch(SetSelectedRelationship(formData.relationShip));
        dispatch(SetSelectedBirth(formData.birthDate));
        setIsFormVisible(false);
        //storeUserInfo(formData); // Yeni eklenen kullanıcı bilgilerini kaydet
    };


    const toggleForm = () => {
        setIsFormVisible(!isFormVisible);
        setSelectedUser(null); // Mevcut kullanıcı seçimlerini sıfırla

    };

    const handleInputChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const isFormValid = () => { //Bu fonksiyon, formun geçerli olup olmadığını kontrol edip, true veya false döndürecek.
        return formData.name.trim() !== '' && formData.relationShip.trim() !== '' && formData.gender.trim() !== '' && formData.birthDate.trim() !== '';
    };

    const isContinueButtonEnabled = () => {
        // const imagesSelected = selectedImages.segment0.some(image => image !== null) || selectedImages.segment1.some(image => image !== null);
        const imagesSelected = selectedImages.segment0.some(image => image !== null) || randomImages.some(image => image !== null);
        const profileSelected = selectedUser !== null || (GeneralResponse.name && GeneralResponse.gender && GeneralResponse.relationShip);

        return imagesSelected && profileSelected;
    };



    const handleNavigation = () => {
        const userInfo = selectedUser || GeneralResponse; // ikincicisi sadece birincini false olma durumunda devreye girer.
        navigation.navigate('Falcilar', { userInfo }); // Seçilen kullanıcının bilgilerini gönder
    };


    const handleNameChange = (text) => {
        // dispatch(setName(text));
    };

    const handleProfessionChange = (text) => {
        // dispatch(setProfession(text));
    };


    const selectImages = () => {
        ImagePicker.openPicker({
            multiple: true,
            maxFiles: 3,
            mediaType: 'photo',
        }).then(images => { // images -> ImagePicker.openPicker fonksiyonu başarılı bir şekilde çalıştığında, kullanıcı tarafından seçilen görselleri içeren bir dizi döner. Bu dizide her görsel bir obje olarak temsil edilir.
            const imagePaths = images.map(image => image.path);
            //             images: Bir dizi.
            // image: Dizideki her bir öğeyi temsil eder.
            // image.path: image objesinin path adlı özelliğini alır ve döndürür.
            //image.path: Her bir görselin dosya yolunu alır.
            //path -> 
            //map() JavaScript'in bir diziyi dönüştürmek için kullanılan bir fonksiyonudur.
            // map -> burada map Her bir image objesinin içindeki path değerini alarak, sadece dosya yollarından oluşan yeni bir dizi oluşturur.
            // imagePaths: Görsellerin dosya yollarını içeren bir dizi oluşturur.
            //Bu işlem, diğer verileri (ör. width, height, mime) atlayarak sadece görsellerin dosya yollarını kullanmamızı sağlar.
            const updatedImages = { ...selectedImages };
            //selectedImages'in kopyasını oluşturur.
            //Orijinal veriyi bozmadan bu kopya üzerinde değişiklik yapılmasına olanak tanır.
            if (selectedSegment === 0) {
                updatedImages.segment0 = imagePaths; // Segment 1 için seçilen görüntüler
            } else {
                updatedImages.segment1 = imagePaths; // Segment 2 için seçilen görüntüler
            }
            setSelectedImage(updatedImages);

            dispatch(SetSelectedImages(imagePaths))
            //dispatch(setImages(imagePaths));
        }).catch(error => {
            console.log('Görsel seçme hatası:', error);
        });
    };

    // useEffect(() => {
    //     fetchCurrentUser
    // })

    return (
        <View style={styles.container}>
            <SegmentedControl
                values={['Fincan Fotografları', 'Benim Yerime Kapat']}
                selectedIndex={selectedSegment}
                onChange={(event) => setSelectedSegment(event.nativeEvent.selectedSegmentIndex)}
                style={styles.segmentedControl}
            />

            <View style={styles.ImagesContainer}>
                {selectedSegment === 0 ?
                    selectedImages.segment0.map((image, index) => (
                        //selectedImage icinde tanimladigimiz segment0 objesine ulasiyor
                        //map : fonksiyonu her görüntü için bir işlem yapar.
                        //image: Dizideki her bir öğeyi temsil eder (örneğin, "image1-url").
                        //index: Dizideki öğenin sırasını temsil eder (örneğin, 0, 1, vb.).
                        <TouchableOpacity key={index} onPress={selectImages}>
                            <Image
                                source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}
                                style={styles.image}
                            />
                        </TouchableOpacity>
                    ))

                    :

                    (
                        // Random görselleri bir kez al
                        // getRandomImages().map((image, index) => (
                        //     <Image key={index} source={image} style={styles.image} />
                        // ))

                        randomImages.map((image, index) => (
                            <Image key={index} source={image} style={styles.image} />
                        ))
                    )
                }
            </View>


            {/* Bu metin sadece Segment 1 seçili olduğunda gösterilecek */}
            {selectedSegment === 0 && (
                <View style={styles.textContainer}>
                    <Text>En iyi sonuç için 2 adet fincanın içini farklı açılardan </Text>
                    <Text>ve 1 adet tabağın fotoğrafını ekle </Text>
                </View>
            )}

            {selectedSegment === 1 && (
                <View style={styles.textContainer}>
                    <Text>Niyetine iciyorum,</Text>
                    <Text>Guven bana !</Text>

                </View>
            )}


            <View style={{ paddingRight: 165, marginTop: 10 }}>

                <Text style={{
                    fontSize: 17,
                    marginVertical: 10
                }}>
                    Kimin Icin Bakiyoruz
                </Text>

                <View style={{ flexDirection: 'row' }}>

                    {/* <TouchableOpacity style={{alignItems:'center'}}> */}
                    <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => {
                        setSelectedUser(null); // Mevcut kullanıcıyı seçerken formdaki bilgiyi temizle
                        setIsFormVisible(false); // Formu kapat
                        handleSelectExistingUser();
                    }}>
                        <Image
                            source={require('../../Assets/profile2.jpg')}
                            style={[
                                styles.userImage,
                                // selectedUser === null && !isFormVisible ? styles.selectedStyle : null
                                selectedUser === null && !isFormVisible ? styles.selectedStyle : null
                            ]}
                        />
                        <Text style={{ fontSize: 15 }}>{GeneralResponse.name}</Text>
                        <View
                            style={{ flexDirection: 'row' }}>
                            <Text style={{ fontSize: 10 }}>{GeneralResponse.gender}, </Text>
                            <Text style={{ fontSize: 10 }}>{GeneralResponse.relationShip}</Text>
                        </View>
                    </TouchableOpacity>


                    <TouchableOpacity
                        style={{ marginLeft: 5, alignItems: 'center' }}
                        onPress={toggleForm}
                    >
                        <Image
                            source={require('./../../Assets/imageIcon2.jpg')}
                            style={[
                                styles.userImage,
                                selectedUser && !isFormVisible ? styles.selectedStyle : null
                            ]}
                        />
                        <Text style={{ fontSize: 15 }}>
                            {selectedUser && !isFormVisible ? selectedUser.name : 'Ekle'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {isFormVisible && (
                <View style={styles.formContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Adınız"
                        value={formData.name}
                        onChangeText={(text) => handleInputChange('name', text)}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Cinsiyet"
                        value={formData.gender}
                        onChangeText={(text) => handleInputChange('gender', text)}
                        // keyboardType="numeric"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Iliski Durumu"
                        value={formData.relationShip}
                        onChangeText={(text) => handleInputChange('relationShip', text)}
                    // keyboardType="email-address"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Dogum Tarihi"
                        value={formData.birthDate}
                        onChangeText={(text) => handleInputChange('birthDate', text)}
                        keyboardType="numeric"
                    />

                    <TouchableOpacity
                        style={[
                            styles.submitButton,
                            { backgroundColor: isFormValid() ? '#4caf50' : '#ccc' }
                        ]}
                        onPress={handleFormSubmit}
                        disabled={!isFormValid()}
                    >

                        <Text style={styles.submitButtonText}>Kaydet</Text>
                    </TouchableOpacity>
                </View>
            )}

            <TouchableOpacity

                style={[
                    styles.submitButton,
                    { backgroundColor: isContinueButtonEnabled() ? 'rgba(243,159,26,255)' : '#ccc' }
                ]}
                onPress={handleNavigation}

                disabled={!isContinueButtonEnabled()} // Kullanıcı seçilmediyse buton devre dışı
            >
                <Text style={styles.continueButtonText}>Devam</Text>
                
            </TouchableOpacity>

            {/* <Falcilar/> */}
        </View>
    );
};

export default Details;

const styles = StyleSheet.create({

    continueButton: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        width: '80%',
    },
    continueButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    container: {
        flex: 1,
        //justifyContent: 'center',
        alignItems: 'center',
        //margin
        // marginHorizontal : 22,
        backgroundColor: "white",
        backgroundColor: "#fef6eb",
        backgroundColor: "rgba(254,246,240,255)",


    },
    segmentedControl: {
        margin: 10,
        marginTop: 20,
        // paddingHorizontal : 50,
        width: '80%',
    },
    ImagesContainer: {
        // backgroundColor: 'rgba(240,225,255,255)',
        // backgroundColor: "#6856c280",

        flexDirection: 'row',
        paddingVertical: 5,
        paddingHorizontal: 39,
        backgroundColor: '#d2e8ff',
        backgroundColor: '#d2e8ff',
        backgroundColor: '#ffefd4',
        borderTopLeftRadius: 19,
        borderTopRightRadius: 19,



    },
    image: {
        width: 80,
        height: 80,
        margin: 5,
        borderWidth: 3,
        borderColor: 'grey',
        marginHorizontal: 8,
        marginVertical: 16
    },

    userImage: {
        width: 70,
        height: 70,
        borderRadius: 45,
        borderWidth: 3,
        borderColor: 'grey'
    },

    textContainer: {
        //marginTop: 10, // Görüntülerin hemen altında olması için biraz boşluk bırakıyor
        // backgroundColor : 
        justifyContent: 'center',
        alignItems: 'center',
        padding: 7,
        backgroundColor: 'rgba(240,225,255,255)',
        backgroundColor: 'rgba(200,232,255,255)',
        backgroundColor: 'rgba(210, 232, 255, 0.5)',
        backgroundColor: '#fff7df',
        backgroundColor: 'rgba(255, 247, 223, 0.9)',
        backgroundColor: 'rgba(255, 239, 212, 0.4)',
        borderBottomLeftRadius: 19,
        borderBottomRightRadius: 19,
        //marginVertical : 13,
        paddingVertical: 23,
        width: 368,
    },
    denemeContainer: {
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginHorizontal: 13,

    },
    genderContainer: {
        marginLeft: 11,
    },
    datestyle: {
        marginLeft: 5,
        paddingLeft: 6,
        marginRight: 3,
        paddingBottom: 9,
        borderRadius: 5,
    },
    RelationShip: {
        paddingTop: 8,
        borderRadius: 5,
        //marginRight : 4
    },

    formContainer: {
        // marginTop: 4,
        // margin: 4,
        bottom : 17,
        backgroundColor: '#f0f0f0',
        padding: 15,
        borderRadius: 10,
        width: 300
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 10,
    },
    submitButton: {
        backgroundColor: '#4caf50',
        padding: 10,
        marginTop: 15,
        alignItems: 'center',

        borderRadius: 10,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, //alt kenar daha kalın
        borderRightWidth: 4,
    },
    submitButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15
    },

    selectedStyle: {
        borderWidth: 4,
        borderColor: 'orange',
        shadowColor: 'orange',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
        // elevation: 5, // Android gölgesi
    }

});




