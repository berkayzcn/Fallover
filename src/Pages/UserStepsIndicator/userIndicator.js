import React, { useState } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Dimensions, DevSettings } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Modal from 'react-native-modal'
import DatePicker from 'react-native-date-picker';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { useDispatch } from 'react-redux';
//import { setName1, setBirthDate1, setRelationship1, setGender1 } from '../../reduxMix/SliceReducer';

import { SetName, SetBirthDate, SetRelationship, SetGender, SetZodiacSign } from '../../Redux/action';
import { useNavigation } from '@react-navigation/native';

const StepOne = ({ onNext }) => {
    const [name, setName] = useState('');

    return (

        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={{ alignItems: 'center' }}>
                <Text
                    style={{
                        fontSize: 21,
                        fontWeight: 'bold',
                    }}>
                    İsminizi giriniz
                </Text>

                <Text style={{ marginVertical: 24, fontSize: 17 }}>Uygulama içinde bu ismi kullanacağız</Text>
            </View>
            <TextInput
                style={styles.input}
                value={name}
                //onChangeText={setName}
                onChangeText={(text) => setName(text)}
                placeholder="Adınız"
                // Klavyenin otomatik olarak açılmasını sağlar
                autoFocus={true}
            />

            <View style={{ marginTop: 11 }}>

                <TouchableOpacity
                    onPress={() => onNext({ name })}
                    disabled={!name.trim()}

                    style={[
                        {
                            alignItems: 'center',
                            backgroundColor: 'rgba(243,159,26,255)',
                            marginTop: 18,
                            borderRadius: 10,
                            borderTopWidth: 1,
                            borderLeftWidth: 1,
                            borderBottomWidth: 4, // alt kenar daha kalın
                            borderRightWidth: 4,
                            padding: 8
                        },
                        !name.trim() && {
                            backgroundColor: 'rgba(200,200,200,255)', // Disabled durumunda farklı renk
                            opacity: 0.6, // Opaklık azaltıldı
                            borderBottomWidth: 2, // Alt kenar daha ince
                            borderRightWidth: 2, // Sağ kenar daha ince
                        }
                    ]}
                >

                    <Text style={{
                        fontSize: 20,
                        color: !name.trim() ? '#A5A5A5' : '#000', // Disabled ise yazı rengi gri olur
                    }}>
                        İleri
                    </Text>

                    {/* <Text style={{
                    fontSize : 20
                }}>
                    
                    İleri
                    </Text> */}
                </TouchableOpacity>
            </View>

        </KeyboardAvoidingView>
    );
};



const StepTwo = ({ onNext }) => {
    const [gender, setGender] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);

    // Modal'ı açma
    const handleOpenModal = () => {
        setIsModalVisible(true);
    };

    //  Modal'ı kapama
    const handleCloseModal = () => {
        setIsModalVisible(false);
    };

    // Cinsiyet seçimi
    const handleSelectGender = (selectedGender) => {
        setGender(selectedGender);
        handleCloseModal(); // Seçim yapıldığında modal'ı kapat
    };

    return (
        <View style={styles.container}>

            <View style={{ alignItems: 'center' }}>
                <Text
                    style={{
                        fontSize: 21,
                        fontWeight: 'bold',
                    }}>
                    Cinsiyetinizi Seçiniz
                </Text>

                <Text style={{
                    marginVertical: 24,
                    fontSize: 17,
                    textAlign: 'center' //text alt satira gecse bile ortalanir 
                }}>
                    Fal ve Burc yorumlamamiz icin buna ihtiyacimiz var
                </Text>
            </View>
            {/* <Text>Cinsiyetinizi seçiniz:</Text> */}

            {/* Seçilen cinsiyeti göster */}
            {/* <Text style={styles.selectedGender}>{gender ? `Seçilen: ${gender}` : 'Henüz seçilmedi'}</Text> */}

            {/* Cinsiyet seçme butonunun metnini güncelle */}
            <Button
                // title={gender ? `Seçilen: ${gender}` : "Cinsiyet Seç"}
                title={gender ? `${gender}` : "Cinsiyet Seç"}
                onPress={handleOpenModal}
            />

            {/* Modal */}
            <Modal isVisible={isModalVisible} onBackdropPress={handleCloseModal} style={styles.modal}>
                <View style={styles.modalContent}>
                    <TouchableOpacity onPress={() => handleSelectGender('Erkek')} style={styles.optionButton}>
                        <Text>Erkek</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectGender('Kadın')} style={styles.optionButton}>
                        <Text>Kadın</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectGender('Diğer')} style={styles.optionButton}>
                        <Text>Diğer</Text>
                    </TouchableOpacity>
                </View>
            </Modal>

            {/* "İleri" butonu sadece cinsiyet seçildiğinde aktif olur */}
            {/* <Button title="İleri" onPress={() => onNext({ gender })} disabled={!gender} /> */}

            <View style={{ marginTop: 11 }}>

                <TouchableOpacity
                    onPress={() => onNext({ gender })}
                    disabled={!gender.trim()}

                    style={[
                        {
                            alignItems: 'center',
                            backgroundColor: 'rgba(243,159,26,255)',
                            marginTop: 18,
                            borderRadius: 10,
                            borderTopWidth: 1,
                            borderLeftWidth: 1,
                            borderBottomWidth: 4, // alt kenar daha kalın
                            borderRightWidth: 4,
                            padding: 8
                        },
                        !gender.trim() && {
                            backgroundColor: 'rgba(200,200,200,255)', // Disabled durumunda farklı renk
                            opacity: 0.6, // Opaklık azaltıldı
                            borderBottomWidth: 2, // Alt kenar daha ince
                            borderRightWidth: 2, // Sağ kenar daha ince
                        }
                    ]}
                >

                    <Text style={{
                        fontSize: 20,
                        color: !gender.trim() ? '#A5A5A5' : '#000', // Disabled ise yazı rengi gri olur
                    }}>
                        İleri
                    </Text>

                    {/* <Text style={{
                    fontSize : 20
                }}>
                    
                    İleri
                    </Text> */}
                </TouchableOpacity>
            </View>
        </View>
    );
};



const StepThree = ({ onNext, onBack }) => {
    const [date, setDate] = useState(new Date());
    const [isDateSelected, setIsDateSelected] = useState(false);
    const [zodiacSign, setZodiacSign] = useState('');

    const { width: deviceWidth } = Dimensions.get('window');

    // Tarih seçildiğinde butonu aktif yapma
    const handleConfirmDate = (selectedDate) => {
        setDate(selectedDate);
        setIsDateSelected(true);

        setZodiacSign(calculateZodiacSign(selectedDate));

    };

    const calculateZodiacSign = (date) => {
        const day = date.getDate();
        const month = date.getMonth() + 1; // Ay 0 tabanlı olduğundan 1 ekliyoruz

        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Koç';
        if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Boğa';
        if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'İkizler';
        if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Yengeç';
        if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Aslan';
        if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Başak';
        if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Terazi';
        if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Akrep';
        if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Yay';
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Oğlak';
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Kova';
        if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Balık';
    };

    return (

        <View style={styles.dateContainer}>

            {/* Geri Butonu */}
            {/* <TouchableOpacity style={styles.backButton} onPress={onBack}>
                <Text style={styles.backButtonText}>← Geri</Text>
            </TouchableOpacity> */}

            <Text
                style={{
                    fontSize: 21,
                    fontWeight: 'bold',
                    // top : 0
                    marginTop: 20,

                    textAlign: 'center'
                }}>
                Doğum Tarihinizi Seçiniz
            </Text>

            {/* Seçilen tarihi göster */}
            <Text style={styles.selectedDate}>
                {isDateSelected ? date.toLocaleDateString() : 'Henüz seçilmedi'}
            </Text>

            {/* DatePicker bileşeni */}


            {isDateSelected && (
                <Text style={styles.zodiacText}>
                    {zodiacSign} Burcu
                </Text>
            )}

            <DatePicker
                date={date}
                onDateChange={handleConfirmDate}
                mode="date"
                locale="tr"
                maximumDate={new Date()} // Gelecek tarihleri engelle
                style={[styles.datePicker, { width: deviceWidth }]} //bottomda tarih bolumunun kullanildigi ekrana gore sabitlenmesi icin
            />

            {/* "İleri" butonu sadece tarih seçildiğinde aktif olur */}

            {/* Geri butonu2 */}
            {/* <Button title="Geri" onPress={onBack} /> */}


            {/* <Button title="İleri" onPress={() => onNext({ birthdate: date })} disabled={!isDateSelected} /> */}

            <View style={{ marginTop: 11 }}>

                <TouchableOpacity

                    // onPress={() => onNext({ date })}
                    onPress={() => onNext({ date, zodiacSign })}
                    disabled={!isDateSelected}

                    style={[
                        {
                            alignItems: 'center',
                            backgroundColor: 'rgba(243,159,26,255)',
                            marginTop: 18,
                            borderRadius: 10,
                            borderTopWidth: 1,
                            borderLeftWidth: 1,
                            borderBottomWidth: 4, // alt kenar daha kalın
                            borderRightWidth: 4,
                            padding: 8
                        },
                        !isDateSelected && {
                            backgroundColor: 'rgba(200,200,200,255)', // Disabled durumunda farklı renk
                            opacity: 0.6, // Opaklık azaltıldı
                            borderBottomWidth: 2, // Alt kenar daha ince
                            borderRightWidth: 2, // Sağ kenar daha ince
                        }
                    ]}
                >


                    <Text style={{
                        fontSize: 20,
                        color: !date ? '#A5A5A5' : '#000', // Disabled ise yazı rengi gri olur
                    }}>
                        İleri
                    </Text>


                </TouchableOpacity>
            </View>
        </View>
    );
};

const StepFour = ({ onNext }) => {
    const [relationshipStatus, setRelationshipStatus] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);

    // Modal'ı açma
    const handleOpenModal = () => {
        setIsModalVisible(true);
    };

    // Modal'ı kapama
    const handleCloseModal = () => {
        setIsModalVisible(false);
    };

    // İlişki durumu seçimi
    const handleSelectStatus = (status) => {
        setRelationshipStatus(status);
        handleCloseModal(); // Seçim yapıldığında modal'ı kapat
    };

    return (
        <View style={styles.container}>

            <View style={{ alignItems: 'center' }}>
                <Text
                    style={{
                        fontSize: 21,
                        fontWeight: 'bold',
                    }}>
                    İliski Durumunuzu Seciniz
                </Text>

                <Text style={{
                    marginVertical: 24,
                    fontSize: 17,
                    textAlign: 'center' //text alt satira gecse bile ortalanir 
                }}>
                    Aşk ve İş Hayatına ışık tutabilmem için öğrenmem gerekiyor
                </Text>
            </View>

            <Button
                title={relationshipStatus ? `${relationshipStatus}` : "İlişki Durumu Seç"}
                onPress={handleOpenModal}
            />

            {/* Modal */}
            <Modal isVisible={isModalVisible} onBackdropPress={handleCloseModal} style={styles.modal}>
                <View style={styles.modalContent}>
                    <TouchableOpacity onPress={() => handleSelectStatus('Bekar')} style={styles.optionButton}>
                        <Text>Bekar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectStatus('Evli')} style={styles.optionButton}>
                        <Text>Evli</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleSelectStatus('Seviyeli bir ilişkisi var')} style={styles.optionButton}>
                        <Text>Seviyeli bir ilişkisi var</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => handleSelectStatus('Mucize Bekliyor')} style={styles.optionButton}>
                        <Text>Mucize bekliyor</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => handleSelectStatus('Karmaşık')} style={styles.optionButton}>
                        <Text>Karmașık</Text>
                    </TouchableOpacity>
                </View>
            </Modal>

            <View style={{ marginTop: 11 }}>

                <TouchableOpacity
                    onPress={() => onNext({ relationShip: relationshipStatus })}

                    disabled={!relationshipStatus.trim()}

                    style={[
                        {
                            alignItems: 'center',
                            backgroundColor: 'rgba(243,159,26,255)',
                            marginTop: 18,
                            borderRadius: 10,
                            borderTopWidth: 1,
                            borderLeftWidth: 1,
                            borderBottomWidth: 4, // alt kenar daha kalın
                            borderRightWidth: 4,
                            padding: 8
                        },
                        !relationshipStatus.trim() && {
                            backgroundColor: 'rgba(200,200,200,255)', // Disabled durumunda farklı renk
                            opacity: 0.6, // Opaklık azaltıldı
                            borderBottomWidth: 2, // Alt kenar daha ince
                            borderRightWidth: 2, // Sağ kenar daha ince
                        }
                    ]}
                >

                    <Text style={{
                        fontSize: 20,
                        color: !relationshipStatus.trim() ? '#A5A5A5' : '#000', // Disabled ise yazı rengi gri olur
                    }}>
                        İleri
                    </Text>

                    {/* <Text style={{
                    fontSize : 20
                }}>
                    
                    İleri
                    </Text> */}
                </TouchableOpacity>
            </View>

        </View>
    );
};




const ProgressBar = ({ currentStep, onBack }) => {
    return (
        <View style={styles.progressBar}>
            {/* Geri Gitme Butonu */}
            <TouchableOpacity
                style={styles.backButton}
                onPress={onBack}
                disabled={currentStep === 0} // İlk adımda geri gitme devre dışı
            >
                <Text style={[styles.backButtonText, currentStep === 0 && { color: 'gray' }]}>
                    ← Geri
                </Text>
            </TouchableOpacity>

            {/* Adım Çubukları */}
            {[0, 1, 2, 3].map((index) => (
                <React.Fragment key={index}>
                    <View
                        style={[
                            styles.step,
                            // { backgroundColor: index <= currentStep ? 'blue' : 'gray' }
                            { backgroundColor: index <= currentStep ? 'rgba(243,159,26,255)' : 'gray' }
                        ]}
                    >
                        <Text style={styles.stepText}>{index + 1}</Text>
                    </View>
                    {index < 3 && (
                        <View
                            style={[
                                styles.line,
                                { backgroundColor: index < currentStep ? 'rgba(243,159,26,255)' : 'gray' }
                            ]}
                        />
                    )}
                </React.Fragment>
            ))}
        </View>
    );
};


const MultiStepForm = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({});

    const dispatch = useDispatch();

    const navigation = useNavigation();

    const getCurrentUser = () => {
        const user = auth().currentUser;

        if (user) {

            console.log('Email:', user.email);
            console.log('UID:', user.uid); // Kullanıcı kimlik bilgisi
            console.log('Display Name:', user.displayName); // Ad-Soyad
            console.log('Photo URL:', user.photoURL); // Kullanıcının fotoğrafı

        } else {
            console.log('Kullanıcı giriş yapmamış.');
        }
    };



    const handleNext = (data) => {
        console.log('data', data)
        setFormData({ ...formData, ...data });
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        } else {
            // saveDataToFirebase(); // Tüm bilgiler toplanınca kaydet
            console.log('formData', formData)
            saveUserData({ ...formData, ...data });
            navigation.navigate("Home")

        }
    };





    // const handleBack = () => {
    //     setCurrentStep((prev) => prev - 1);
    // };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep((prev) => prev - 1);
        }
    };



    const saveUserData = (data) => {
        const user = auth().currentUser;
        if (user) {
            const userData = {
                userName: user.displayName,
                email: user.email,

                name: data.name,
                birthdate: data.date ? data.date.toLocaleDateString() : '',
                gender: data.gender,

                relationShip: data.relationShip ? data.relationShip : "Veri yok",

                zodiacSign  : data.zodiacSign, 
            };

            database()
                .ref(`/users/${user.uid}`)
                .set(userData)
                .then(() => {

                    console.log('Kullanıcı verisi Firebase\'e kaydedildi!');
                    console.log(userData)

                    dispatch(SetName(userData.name));
                    dispatch(SetBirthDate(userData.birthdate));
                    dispatch(SetGender(userData.gender));
                    dispatch(SetRelationship(userData.relationShip));
                    dispatch(SetZodiacSign(userData.zodiacSign))
                })
                .catch((error) => {
                    console.error('Hata:', error);
                });
        } else {
            console.log('Kullanıcı oturum açmamış.');
        }
    };



    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "rgba(254,246,240,255)" }}>

            <View style={styles.container}>
                <ProgressBar currentStep={currentStep} onBack={handleBack} />
                {currentStep === 0 && <StepOne onNext={handleNext} />}
                {currentStep === 1 && <StepTwo onNext={handleNext} />}
                {currentStep === 2 && <StepThree onNext={handleNext} />}
                {currentStep === 3 && <StepFour onNext={handleNext} />}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        flex: 1,

        // marginTop : 60,
        //margin: 40,
        backgroundColor: "rgba(254,246,240,255)",

    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        padding: 10,
        marginVertical: 10,
    },
    button: {
        backgroundColor: '#DDDDDD',
        padding: 10,
        marginVertical: 5,
        alignItems: 'center',

    },
    progressBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingTop: 60,
        //backgroundColor : 'orange'
    },
    step: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepText: {
        color: 'white',
    },


    line: {
        width: 70,
        height: 4,
        backgroundColor: 'gray',
        marginHorizontal: 5,
    },


    selectedGender: {
        marginVertical: 10,
        fontSize: 16,
        color: 'gray',
    },
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        alignItems: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    optionButton: {
        padding: 10,
        marginVertical: 5,
        backgroundColor: '#DDDDDD',
        width: '100%',
        alignItems: 'center',
        borderRadius: 15
    },

    zodiacText: {
        fontSize: 16,
        marginTop: 8,
        textAlign: 'center',

        //fontWeight: 'bold',
        //color: 'darkorange',
    },


    dateContainer: {
        flex: 1,
        // justifyContent: 'center',
        padding: 20,
        // alignItems: 'center',
        //  backgroundColor : 'red',
        //paddingRight : 16
    },
    selectedDate: {
        fontSize: 17,
        color: 'gray',
        textAlign: 'center',
        marginVertical: 10,
        marginTop: 20
    },
    datePicker: {
        position: 'absolute',
        bottom: 0,
        flex: 1,

        // paddingRight : 15,
        // marginRight : 14
        //backgroundColor : 'purple'
        // paddingRight : 15,
        // marginRight : 22
        //width: '100%',
        //backgroundColor: 'white',
    },

    backButton: {
        // position: 'absolute',
        // top: 0, // Ekranın üstünden uzaklık (duruma göre ayarlayabilirsiniz)
        //left: 20, // Ekranın solundan uzaklık
        backgroundColor: '#f0f0f0',
        //padding: 10,
        borderRadius: 20,
        elevation: 5, // Android'de gölge efekti
    },
    backButtonText: {
        fontSize: 16,
        color: '#333',
    },

    backButton: {
        position: 'absolute',
        left: 0,
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 5,
        elevation: 3,
        marginRight: 10, // Progress bar'dan ayrışması için
        top: 0,
    },
    backButtonText: {
        fontSize: 16,
        color: 'rgba(243,159,26,255)',
    },
    // modal: {
    //     justifyContent: 'flex-end',
    //     margin: 0,
    // },

    // modalContent: {
    //     backgroundColor: 'white',
    //     padding: 20,
    //     alignItems: 'center',
    //     borderTopLeftRadius: 20,
    //     borderTopRightRadius: 20,
    // },
});

export default MultiStepForm;
//export default StepThree;







