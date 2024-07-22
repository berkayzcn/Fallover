import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';

const GenderSelection = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedGender, setSelectedGender] = useState(null);

  const genders = [
    { key: 'bekar', label: 'Muzmin Bekar' },
    { key: 'seviyeli', label: 'Seviyeli bir ilişkisi var' },
    { key: 'karmasik', label: 'Karmasik' },
    { key: 'emc', label: 'Evli Mutlu Cocuklu' },
    { key: 'dul', label: 'Sen dul' },
    { key: 'mucize', label: 'Mucize Bekliyor' },
  ];

  const selectGender = (gender) => {
    setSelectedGender(gender);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selectionButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.buttonText}>
          {selectedGender ? genders.find(g => g.key === selectedGender).label : 'İlişki Durumu'}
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
                  onPress={() => selectGender(item.key)}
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
    
    backgroundColor: '#fcc203',
    width : 375,
    borderRadius : 40,
    marginLeft : 10,
    
    //paddingTop : 6 //padding icten verir margin distan verir
    marginTop : 6
  },

  selectionButton: {
    padding: 10,
    borderWidth: 3,
    
   // borderColor: 'white', CEMBER RENGI
   
    borderRadius: 7,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 15,
    color : 'black',
    fontWeight : '500',
    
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
    backgroundColor: '#fcc203',
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 18,
  },
});

export default GenderSelection;