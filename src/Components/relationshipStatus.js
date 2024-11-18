import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import {setRelationship} from './../reduxMix/SliceReducer'

const RelationShipSelection = () => {

  const [modalVisible, setModalVisible] = useState(false);
  //const [selectedRelationship, setselectedRelationship] = useState(null);
  const selectedRelationship = useSelector((state) => state.gender.relationship)
  const dispatch = useDispatch();

  const genders = [
    { key: 'bekar', label: 'Muzmin Bekar' },
    { key: 'seviyeli', label: 'Seviyeli bir ilişkisi var' },
    { key: 'karmasik', label: 'Karmasik' },
    { key: 'emc', label: 'Evli Mutlu Cocuklu' },
    { key: 'dul', label: 'Sen dul' },
    { key: 'mucize', label: 'Mucize Bekliyor' },
  ];

  const selectRelationship = (gender) => {
    setModalVisible(false);
    dispatch(setRelationship(gender));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selectionButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.buttonText}>
          {selectedRelationship ? genders.find(g => g.key === selectedRelationship).label : 'İlişki Durumu'}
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
            <Text style={styles.modalTitle}>İlişki Durumu</Text>
            <FlatList
              data={genders}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.genderOption}
                  onPress={() => selectRelationship(item.key)}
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
  
    width : 330,
    borderRadius : 40,
    marginLeft : 12,

    //paddingTop : 6 //padding icten verir margin distan verir
    marginTop : 6,

  },

  selectionButton: {
    padding: 10,
    borderWidth: 3,
    
   // borderColor: 'white', CEMBER RENGI
   
    borderRadius: 7,
    alignItems: 'center',
    // borderColor: 'purple',
   // borderColor: '#6856c2',

    borderRadius: 15,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, // alt kenar daha kalın
    borderRightWidth: 4,
    backgroundColor: 'rgba(243,159,26,255)',
    



  },
  buttonText: {
    fontSize: 17,
    fontWeight : 'bold',
    fontFamily : 'MarkerFelt-Thin'
    
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', //secim ekrani acilinca arka plani seffaf yaparak acilan pencereyi daha belirgin yapar 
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
   // color : "#6856c2"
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
    backgroundColor: '#6856c2',
    backgroundColor: '#d2e8ff',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 4, // alt kenar daha kalın
    borderRightWidth: 4,

    borderRadius: 5,
  },
  closeButtonText: {
    //color: 'white',
    fontSize: 18,
  },
});

export default RelationShipSelection;