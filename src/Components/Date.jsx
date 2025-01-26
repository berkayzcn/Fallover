import React, {useState} from 'react';
import {View, Text, Button, Platform, StyleSheet} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Buton from './Button';
import {useDispatch} from 'react-redux';
import {SetBirthDate} from '../Redux/action';
//import { setBirthDate } from '../reduxMix/SliceReducer' // Redux'dan action'ı import et


const getZodiacSign = date => {
  const day = date.getDate();
  const month = date.getMonth() + 1;

  if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) {
    return 'Kova';
  }
  if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) {
    return 'Balık';
  }
  if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) {
    return 'Koç';
  }
  if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) {
    return 'Boğa';
  }
  if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) {
    return 'İkizler';
  }
  if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) {
    return 'Yengeç';
  }
  if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) {
    return 'Aslan';
  }
  if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) {
    return 'Başak';
  }
  if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) {
    return 'Terazi';
  }
  if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) {
    return 'Akrep';
  }
  if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) {
    return 'Yay';
  }
  if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) {
    return 'Oğlak';
  }
};

const DatePickerExample = () => {
  const [date, setDate] = useState(new Date(2000, 0, 1));
  const [show, setShow] = useState(true);
  const [zodiacSign, setZodiacSign] = useState('');

  const dispatch = useDispatch();

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);

    const sign = getZodiacSign(currentDate);
    setZodiacSign(sign);

    // Redux state'ine tarihi kaydet
    dispatch(SetBirthDate(currentDate));
  };

  return (
    <View style={styles.bigContainer}>
      <View style={styles.containerStyle}>
        {/* <Text>Doğum Tarihinizi Seçin:</Text> */}
        <View style={{}}>
          <Buton
            onPress={() => setShow(true)}
            text={'Doğum Tarihi'}
            theme="sixth"
          />
        </View>

        <View
          style={{
            backgroundColor: '#b5b0ae60',
            alignItems: 'center',
            justifyContent: 'center',
            borderTopRightRadius: 7,
            borderBottomRightRadius: 7,
            //padding : 4
          }}>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="date"
              display="default"
              onChange={onChange}
              minimumDate={new Date(1900, 0, 1)}
              maximumDate={new Date(2100, 11, 31)}
              style={styles.date}
            />
          )}
        </View>

        {/* <Text>Seçilen Tarih: {date.toDateString()}</Text> */}
      </View>

      <View style={styles.burcContainer}>
        {/* {zodiacSign ? <Text>Burcunuz: {zodiacSign}</Text> : null} */}
        {zodiacSign ? (
          <Text style={styles.burcText}>Burcunuz : {zodiacSign}</Text>
        ) : null}
      </View>
    </View>
  );
};

export default DatePickerExample;

const styles = StyleSheet.create({
  bigContainer: {
    flexDirection: 'column',
  },
  containerStyle: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    // borderColor: '#6856c2'
    borderColor: 'white',
    //color : 'white',
    // backgroundColor: '#fcc203',
    // backgroundColor: 'purple',
    //backgroundColor: "#6856c2",
  },

  burcContainer: {
    flexDirection: 'row',
    borderRadius: 5,
    // borderWidth: 0,
    // borderRadius: 15,
    // borderTopWidth: 1,
    // borderLeftWidth: 1,
    //  borderBottomWidth: 4, // alt kenar daha kalın
    //  borderRightWidth: 4,
    marginTop: 10,
    //backgroundColor: '#fcc203',

    backgroundColor: '(rgba(243,179,26,255))',
    paddingLeft: 6,
  },

  burcText: {
    // fontWeight: '100',
    fontSize: 18,
    fontFamily: 'MarkerFelt-Thin',
    padding: 7,
    //color: '#6856c2'
  },

  buttonContiner: {},

  date: {
    //color : 'white',
    // backgroundColor: 'grey',
    // backgroundColor: '#85817f10',
    //backgroundColor: '#85817f10',
    backgroundColor: '#b5b0ae10',
    fontWeight: '100',

    // flex : 1,

    // fontWeight : 'bold'

    //fontWeight : 'bold'
  },
});
