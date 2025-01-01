import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from 'react-native';
import DatePicker from '@react-native-community/datetimepicker';

const StepThree = ({ onNext, onBack }) => {
    const [date, setDate] = useState(new Date());
    const [isDateSelected, setIsDateSelected] = useState(false);
    const [zodiacSign, setZodiacSign] = useState('');

    const { width: deviceWidth } = Dimensions.get('window');

    // Tarih seçildiğinde butonu aktif yapma ve burç hesaplama
    const handleConfirmDate = (selectedDate) => {
        setDate(selectedDate);
        setIsDateSelected(true);
        setZodiacSign(calculateZodiacSign(selectedDate));
    };

    // Burç hesaplama fonksiyonu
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
            <Text style={styles.title}>Doğum Tarihinizi Seçiniz</Text>

            {/* Seçilen tarihi göster */}
            <Text style={styles.selectedDate}>
                {isDateSelected ? date.toLocaleDateString() : 'Henüz seçilmedi'}
            </Text>

            {/* Burç gösterimi */}
            {isDateSelected && (
                <Text style={styles.zodiacText}>
                    Burcunuz: {zodiacSign}
                </Text>
            )}

            {/* DatePicker bileşeni */}
            <DatePicker
                date={date}
                onDateChange={handleConfirmDate}
                mode="date"
                locale="tr"
                maximumDate={new Date()} // Gelecek tarihleri engelle
                style={[styles.datePicker, { width: deviceWidth }]}
            />

            {/* İleri butonu */}
            <TouchableOpacity
                onPress={() => onNext({ date, zodiacSign })}
                disabled={!isDateSelected}
                style={[
                    styles.nextButton,
                    !isDateSelected && styles.disabledButton,
                ]}
            >
                <Text style={styles.nextButtonText}>
                    İleri
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    dateContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    title: {
        fontSize: 21,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
    },
    selectedDate: {
        fontSize: 18,
        marginTop: 10,
        color: 'gray',
    },
    zodiacText: {
        fontSize: 18,
        marginTop: 10,
        fontWeight: 'bold',
        color: 'darkorange',
    },
    datePicker: {
        marginTop: 20,
    },
    nextButton: {
        alignItems: 'center',
        backgroundColor: 'rgba(243,159,26,255)',
        marginTop: 18,
        borderRadius: 10,
        padding: 8,
    },
    disabledButton: {
        backgroundColor: 'rgba(200,200,200,255)',
        opacity: 0.6,
    },
    nextButtonText: {
        fontSize: 20,
        color: '#fff',
    },
});

export default StepThree;
