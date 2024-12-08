import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Image } from 'react-native';
import { useSelector } from 'react-redux';


const EditProfile = ({ navigation }) => {
    const [name, setName] = useState('');
    const [gender, setGender] = useState('');
    const [relationship, setRelationship] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [zodiac, setZodiac] = useState('');
    // const [occupation, setOccupation] = useState('');

    const { GeneralResponse } = useSelector(state => state);

    const handleSave = () => {
        // Burada güncellenmiş bilgileri Redux veya başka bir veri kaynağına kaydedebilirsiniz
        console.log({ name, gender, relationship, birthDate, zodiac, occupation });
        navigation.goBack(); // Kaydetmeden sonra geri dön
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Kullanıcı Bilgilerini Güncelle</Text>
            <Image
                source={require('./../../Assets/falciAsk.jpeg')}
                style={{
                    width: 80,
                    height: 80,
                    borderRadius: 45,
                    borderWidth: 2,
                    borderColor: 'grey',
                    marginBottom: 25,
                    marginTop :5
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
            <TextInput
                style={styles.input}
                placeholder={GeneralResponse.gender}
                value={gender}
                onChangeText={setGender}
            />

            <Text style={styles.text}>İlişki Durumu</Text>

            <TextInput
                style={styles.input}
                placeholder={GeneralResponse.relationShip}
                value={relationship}
                onChangeText={setRelationship}
            />

            <Text style={styles.text}>Doğum Tarihi</Text>

            <TextInput
                style={styles.input}
                placeholder={GeneralResponse.birthDate}
                value={birthDate}
                onChangeText={setBirthDate}
            />
            {/* <TextInput
                style={styles.input}
                placeholder="Burç"
                value={zodiac}
                onChangeText={setZodiac}
            /> */}
            {/* <TextInput
                style={styles.input}
                placeholder="Meslek"
                value={occupation}
                onChangeText={setOccupation}
            /> */}
            <Button title="Kaydet" onPress={handleSave} />
        </View>
    );
};

export default EditProfile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        backgroundColor: '#ffefd4',
        backgroundColor: "rgba(254,246,240,255)",
        paddingTop: 80,
        // marginTop : 44

        // top : 5
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
    },

    text: {
        fontSize: 12,
        marginLeft: 5,
        marginBottom: 3,
        marginTop : 17
    }
});
