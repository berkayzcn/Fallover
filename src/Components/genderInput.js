import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
//import {selectGender} from './../reduxMix/acitons/genderActions'

import { setGender } from '../reduxMix/SliceReducer';

const GenderSelection = () => {

  const [modalVisible, setModalVisible] = useState(false);
  //const selectedGender = useSelector((state) => state.gender.selectedGender);
  const dispatch = useDispatch();

  
  const genders = [
    { key: 'male', label: 'Erkek' },
    { key: 'female', label: 'Kadın' },
    { key: 'other', label: 'Diğer' }
  ];

  // const selectGender = (gender) => {
 
  //   setModalVisible(false);
  //   dispatch(setGender(gender));
  // };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selectionButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.buttonText}>
          {/* {selectedGender ? genders.find(g => g.key === selectedGender).label : 'Cinsiyet Seçimi'} */}
        </Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Cinsiyet Seçimi</Text>
            <FlatList
              data={genders}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.genderOption}
                  //onPress={() => selectGender(item.key)}
                >
                  <Text style={styles.genderText}>{item.label}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.key}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    //padding: 1,
    //backgroundColor: '#fff',
    //backgroundColor: 'black',
    //backgroundColor: '#fcc203',
   // backgroundColor: 'rgba(137,84,241,255)',
    //borderRadius : 20,

  },
  selectionButton: {
    padding: 10,
    borderRadius: 15,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, // alt kenar daha kalın
    borderRightWidth: 4,
    alignItems: 'center',
   // backgroundColor: '#d2e8ff',
    backgroundColor: 'rgba(210, 232, 255, 0.5)',
    backgroundColor: 'rgba(243,151,26,255)',
    backgroundColor: 'rgba(243,159,26,255)',
    width : 330,
  




    
  },
  buttonText: {
    fontSize: 17,
    // color : 'white',
    // color : 'purple',
    // color : '#6856c2',
    fontWeight : 'bold',
    fontFamily : 'MarkerFelt-Thin'
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    marginBottom: 20,
  },
  genderOption: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  genderText: {
    fontSize: 18,
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    //backgroundColor: '#007BFF',
    backgroundColor: '#6856c2',
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontFamily : 'MarkerFelt-Thin',
    fontSize: 18,
  },
});

export default GenderSelection;