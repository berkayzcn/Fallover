// import React, { useState } from 'react';
// import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
// import Modal from 'react-native-modal';

// const StepTwo = ({ onNext }) => {
//   const [gender, setGender] = useState('');
//   const [isModalVisible, setIsModalVisible] = useState(false);

//   // Modal'ı açma
//   const handleOpenModal = () => {
//     setIsModalVisible(true);
//   };

//   // Modal'ı kapama
//   const handleCloseModal = () => {
//     setIsModalVisible(false);
//   };

//   // Cinsiyet seçimi
//   const handleSelectGender = (selectedGender) => {
//     setGender(selectedGender);
//     handleCloseModal(); // Seçim yapıldığında modal'ı kapat
//   };

//   return (
//     <View style={styles.container}>
//       <Text>Cinsiyetinizi seçiniz:</Text>

//       {/* Seçilen cinsiyeti göster */}
//       {/* <Text style={styles.selectedGender}>{gender ? `Seçilen: ${gender}` : 'Henüz seçilmedi'}</Text> */}

//       {/* Cinsiyet seçme butonunun metnini güncelle */}
//       <Button
//         title={gender ? `Seçilen: ${gender}` : "Cinsiyet Seç"}
//         onPress={handleOpenModal}
//       />

//       {/* Modal */}
//       <Modal isVisible={isModalVisible} onBackdropPress={handleCloseModal} style={styles.modal}>
//         <View style={styles.modalContent}>
//           <TouchableOpacity onPress={() => handleSelectGender('Erkek')} style={styles.optionButton}>
//             <Text>Erkek</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => handleSelectGender('Kadın')} style={styles.optionButton}>
//             <Text>Kadın</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => handleSelectGender('Diğer')} style={styles.optionButton}>
//             <Text>Diğer</Text>
//           </TouchableOpacity>
//         </View>
//       </Modal>

//       {/* "İleri" butonu sadece cinsiyet seçildiğinde aktif olur */}
//       <Button title="İleri" onPress={() => onNext({ gender })} disabled={!gender} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   selectedGender: {
//     marginVertical: 10,
//     fontSize: 16,
//     color: 'gray',
//   },
//   modal: {
//     justifyContent: 'flex-end',
//     margin: 0,
//   },
//   modalContent: {
//     backgroundColor: 'white',
//     padding: 20,
//     alignItems: 'center',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   optionButton: {
//     padding: 10,
//     marginVertical: 5,
//     backgroundColor: '#DDDDDD',
//     width: '100%',
//     alignItems: 'center',
//   },
// });

// export default StepTwo;

// import React, { useState } from 'react';
// import { View, Text, Button, StyleSheet, Dimensions } from 'react-native';
// import DatePicker from 'react-native-date-picker';

// const StepThree = ({ onNext }) => {
//   const [date, setDate] = useState(new Date());
//   const [isDateSelected, setIsDateSelected] = useState(false);

//   const { width: deviceWidth } = Dimensions.get('window');

//   // Tarih seçildiğinde butonu aktif yapma
//   const handleConfirmDate = (selectedDate) => {
//     setDate(selectedDate);
//     setIsDateSelected(true);
//   };

//   return (
//     <View style={styles.container}>
//       <Text>Doğum Tarihinizi Seçiniz:</Text>

//       {/* Seçilen tarihi göster */}
//       <Text style={styles.selectedDate}>
//         {isDateSelected ? date.toLocaleDateString() : 'Henüz seçilmedi'}
//       </Text>

//       {/* DatePicker bileşeni */}
//       <DatePicker
//         date={date}
//         onDateChange={handleConfirmDate}
//         mode="date"
//         locale="tr"
//         maximumDate={new Date()} // Gelecek tarihleri engelle
//         style={[styles.datePicker, { width: deviceWidth }]} //bottomda tarih bolumunun kullanildigi ekrana gore sabitlenmesi icin
//       />

//       {/* "İleri" butonu sadece tarih seçildiğinde aktif olur */}
//       <Button title="İleri" onPress={() => onNext({ birthdate: date })} disabled={!isDateSelected} />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   selectedDate: {
//     fontSize: 16,
//     color: 'gray',
//     textAlign: 'center',
//     marginVertical: 10,
//   },
//   datePicker: {
//     position: 'absolute',
//     bottom: 0,
//     //width: '100%',
//     backgroundColor: 'white',
//   },
// });

// export default StepThree;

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
