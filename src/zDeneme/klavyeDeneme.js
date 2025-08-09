

import React, {useState} from 'react';
import {View, Text, Button, TouchableOpacity, StyleSheet} from 'react-native';
import Modal from 'react-native-modal';

const StepFour = ({onNext}) => {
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
  const handleSelectStatus = status => {
    setRelationshipStatus(status);
    handleCloseModal(); // Seçim yapıldığında modal'ı kapat
  };

  return (
    <View style={styles.container}>
      <Text>İlişki Durumunuzu Seçiniz:</Text>

      {/* Seçilen ilişki durumunu göster */}
      {/* <Text style={styles.selectedStatus}>
        {relationshipStatus ? `Seçilen: ${relationshipStatus}` : 'Henüz seçilmedi'}
      </Text> */}

      {/* İlişki durumu seçme butonu */}
      <Button
        title={
          relationshipStatus
            ? `Seçilen: ${relationshipStatus}`
            : 'İlişki Durumu Seç'
        }
        onPress={handleOpenModal}
      />

      {/* Modal */}
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={handleCloseModal}
        style={styles.modal}>
        <View style={styles.modalContent}>
          <TouchableOpacity
            onPress={() => handleSelectStatus('Bekar')}
            style={styles.optionButton}>
            <Text>Bekar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleSelectStatus('Evli')}
            style={styles.optionButton}>
            <Text>Evli</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleSelectStatus('Seviyeli bir ilişkisi var')}
            style={styles.optionButton}>
            <Text>Seviyeli bir ilişkisi var</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleSelectStatus('Mucize Bekliyor')}
            style={styles.optionButton}>
            <Text>Mucize bekliyor</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleSelectStatus('Karmaşık')}
            style={styles.optionButton}>
            <Text>Karmașık</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* "İleri" butonu sadece ilişki durumu seçildiğinde aktif olur */}
      <Button
        title="İleri"
        onPress={() => onNext({relationshipStatus})}
        disabled={!relationshipStatus}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  selectedStatus: {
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
  },
});

export default StepFour;
