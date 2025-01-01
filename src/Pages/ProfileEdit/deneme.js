import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, FlatList, TextInput } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';
import { SetName, SetBirthDate, SetRelationship, SetGender } from '../../Redux/action';
import Modal from 'react-native-modal';
import DatePicker from 'react-native-date-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import Buton from './../../Components/Button/customButton';

// Burç hesaplama fonksiyonu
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
                    zodiacSign: zodiacSign, // Burç verisini kaydediyoruz
                })
                .then(() => {
                    console.log('Kullanıcı verisi başarıyla kaydedildi');

                    dispatch(SetName(name));
                    dispatch(SetBirthDate(birthDate));
                    dispatch(SetGender(gender));
                    dispatch(SetRelationship(relationship));

                    navigation.goBack();
                })
                .catch(error => {
                    console.error('Güncelleme hatası:', error);
                });
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profili Güncelle</Text>
            <Image
                source={require('./../../Assets/falciAsk.jpeg')}
                style={styles.image}
            />

            <Text style={styles.text}>Ad</Text>
            <TextInput
                style={styles.input}
                placeholder={GeneralResponse.name}
                value={name}
                onChangeText={setName}
            />

            {/* Diğer alanlar */}

            <Text style={styles.text}>Doğum Tarihi</Text>
            <TouchableOpacity
                style={styles.dropdownContainer}
                onPress={() => setDatePickerVisible(true)}
            >
                <Text style={styles.dropdownText}>
                    {GeneralResponse.birthDate || birthDate}
                </Text>
                <Icon name="calendar-outline" size={20} color="#333" style={styles.icon} />
            </TouchableOpacity>

            {zodiacSign ? (
                <Text style={styles.zodiacText}>Burcunuz: {zodiacSign}</Text>
            ) : null}

            <DatePicker
                modal
                open={isDatePickerVisible}
                date={date}
                mode="date"
                onConfirm={(selectedDate) => {
                    setDate(selectedDate);
                    setBirthDate(selectedDate.toISOString().split('T')[0]); // YYYY-MM-DD formatında sakla
                    setZodiacSign(calculateZodiacSign(selectedDate)); // Burcu hesapla
                    setDatePickerVisible(false);
                }}
                onCancel={() => {
                    setDatePickerVisible(false);
                }}
            />

            <Buton text={'Güncelle'} theme="third" onPress={updateUserData} />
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
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    text: {
        fontSize: 12,
        marginLeft: 5,
        marginBottom: 3,
        marginTop: 17,
    },
    zodiacText: {
        fontSize: 16,
        marginTop: 10,
        fontWeight: 'bold',
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: 'grey',
        marginBottom: 25,
        marginTop: 10,
    },
});
