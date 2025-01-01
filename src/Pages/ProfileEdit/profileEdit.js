


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, FlatList, TextInput } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';
import { SetName, SetBirthDate, SetRelationship, SetGender, SetZodiacSign } from '../../Redux/action';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import Buton from './../../Components/Button/customButton';
import Icon2 from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için


const EditProfile = ({ navigation }) => {
    const [name, setName] = useState('');
    const [gender, setGender] = useState('');
    const [relationship, setRelationship] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [date, setDate] = useState(new Date());
    const [isGenderModalVisible, setGenderModalVisible] = useState(false);
    const [isRelationshipModalVisible, setRelationshipModalVisible] = useState(false);
    const [isDatePickerVisible, setDatePickerVisible] = useState(false);
    const [zodiacSign, setZodiacSign] = useState('');

    const dispatch = useDispatch();
    const { GeneralResponse } = useSelector(state => state);

    const calculateZodiacSign = (date) => {
        const month = date.getMonth() + 1; // Aylar 0 tabanlı olduğu için 1 ekliyoruz.
        const day = date.getDate();
    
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
    
        return 'Bilinmiyor';
    };
    

    const updateUserData = () => {
        const user = auth().currentUser;

        if (user) {
            const userRef = database().ref(`/users/${user.uid}`);

            userRef
                .update({
                    name: name,
                    gender: gender,
                    relationShip: relationship,
                    birthdate: birthDate,
                    zodiacSign : zodiacSign
                })
                .then(() => {
                    console.log('Kullanıcı verisi başarıyla kaydedildi');

                    dispatch(SetName(name));
                    dispatch(SetBirthDate(birthDate));
                    dispatch(SetGender(gender));
                    dispatch(SetRelationship(relationship));
                    dispatch(SetZodiacSign(zodiacSign))
                    navigation.goBack();
                })
                .catch(error => {
                    console.error('Güncelleme hatası:', error);
                });
        }
    };

    const genderOptions = ['Kadın', 'Erkek', 'Diğer'];
    const relationshipOptions = ['Bekar', 'Evli', 'İlişkide', 'Boşanmış'];

    return (
        <View style={styles.container}>

<TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                <Icon2 name="times" size={24} color="#5a4632" />
            </TouchableOpacity>

            <Text style={styles.title}>Profili Güncelle</Text>
            <Image
                source={require('./../../Assets/falciAsk.jpeg')}
                style={{
                    width: 80,
                    height: 80,
                    borderRadius: 45,
                    borderWidth: 2,
                    borderColor: 'grey',
                    marginBottom: 25,
                    marginTop: 10,
                }}
            />

            <Text style={styles.text}>Ad</Text>
            <TextInput
                style={styles.input}
                placeholder={GeneralResponse.name}
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.text}>Cinsiyet</Text>
            <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setGenderModalVisible(true)}
            >
                <Text style={styles.dropdownText}>{gender || GeneralResponse.gender || 'Cinsiyet seçin'}</Text>
                <Icon name="chevron-down" size={20} color="#333" style={styles.icon} />
            </TouchableOpacity>

            <Text style={styles.text}>İlişki Durumu</Text>
            <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setRelationshipModalVisible(true)}
            >
                <Text style={styles.dropdownText}>{relationship || GeneralResponse.relationShip || 'Durum seçin'}</Text>
                <Icon name="chevron-down" size={20} color="#333" style={styles.icon} />
            </TouchableOpacity>

            <Text style={styles.text}>Doğum Tarihi</Text>
            <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setDatePickerVisible(true)}
            >
                <Text style={styles.dropdownText}>
                    {/* {birthDate || 'Tarih seçin'} */}
                    {GeneralResponse.birthDate || birthDate}
                </Text>
                <Icon name="calendar-outline" size={20} color="#333" style={styles.icon} />
            </TouchableOpacity>

            {zodiacSign ? (
                <Text style={styles.zodiacText}>Burcunuz: {zodiacSign}</Text>
            ) : null}

            <View style={{ top: 44 }}>

                <Buton text={'Güncelle'} theme="third" onPress={updateUserData} />
            </View>

            {/* Cinsiyet Modal */}
            <Modal
                isVisible={isGenderModalVisible}
                onBackdropPress={() => setGenderModalVisible(false)}
                style={styles.modal}
            >
                <View style={styles.modalContent}>
                    <FlatList
                        data={genderOptions}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => {
                                    setGender(item);
                                    setGenderModalVisible(false);
                                }}
                                style={styles.modalItem}
                            >
                                <Text style={styles.modalItemText}>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </Modal>

            {/* İlişki Durumu Modal */}
            <Modal
                isVisible={isRelationshipModalVisible}
                onBackdropPress={() => setRelationshipModalVisible(false)}
                style={styles.modal}
            >
                <View style={styles.modalContent}>
                    <FlatList
                        data={relationshipOptions}
                        keyExtractor={(_, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                onPress={() => {
                                    setRelationship(item);
                                    setRelationshipModalVisible(false);
                                }}
                                style={styles.modalItem}
                            >
                                <Text style={styles.modalItemText}>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </Modal>

            {/* Doğum Tarihi DatePicker */}
            <DatePicker
                modal
                open={isDatePickerVisible}
                date={date}
                mode="date"
                onConfirm={(selectedDate) => {
                    setDate(selectedDate);
                    setBirthDate(selectedDate.toISOString().split('T')[0]); // YYYY-MM-DD formatında sakla
                    setDatePickerVisible(false);
                    setZodiacSign(calculateZodiacSign(selectedDate)); // Burcu hesapla

                }}
                onCancel={() => {
                    setDatePickerVisible(false);
                }}
            />
        </View>
    );
};

export default EditProfile;

const styles = StyleSheet.create({


    container: {
        flex: 1,
        padding: 20,
        backgroundColor: 'rgba(254,246,240,255)',
        paddingTop: 80,
    },

    closeButton: {
        position: 'absolute',
        top: 50,
        // alignItems : 'flex-end',
        // justifyContent : 'flex-end',
        //right: 20,
        left: 345,

        zIndex: 1,
    },
    
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        // borderWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
    },
    text: {
        fontSize: 12,
        marginLeft: 5,
        marginBottom: 3,
        marginTop: 17,
    },
    dropdownContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        //borderWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        marginBottom: 15,
        padding: 10,
    },
    dropdownText: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    icon: {
        marginLeft: 10,
    },
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    modalContent: {
        backgroundColor: '#fff',
        padding: 20,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalItemText: {
        fontSize: 16,
    },
});
