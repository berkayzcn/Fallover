// import React, { useState, useRef } from 'react';
// import { View, Text, TouchableOpacity, FlatList, StyleSheet, Animated } from 'react-native';

// const RelationshipStatusDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedStatus, setSelectedStatus] = useState(null);
//   const animation = useRef(new Animated.Value(0)).current;

//   const toggleDropdown = () => {
//     setIsOpen(!isOpen);
//     Animated.timing(animation, {
//       toValue: isOpen ? 0 : 1,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const statuses = [
//     'Bekar',
//     'İlişkisi var',
//     'Nişanlı',
//     'Evli',
//     'Boşanmış',
//     'Dul'
//   ];

//   const renderItem = ({ item }) => (
//     <TouchableOpacity style={styles.item} onPress={() => selectStatus(item)}>
//       <Text style={styles.itemText}>{item}</Text>
//     </TouchableOpacity>
//   );

//   const selectStatus = (status) => {
//     setSelectedStatus(status);
//     setIsOpen(false);
//     Animated.timing(animation, {
//       toValue: 0,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const dropdownHeight = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, statuses.length * 40], // Here 40 is the height of each item
//   });

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity style={styles.button} onPress={toggleDropdown}>
//         <Text style={styles.buttonText}>{selectedStatus || 'İlişki Durumu Seçin'}</Text>
//       </TouchableOpacity>
//       <Animated.View style={[styles.dropdown, { height: dropdownHeight }]}>
//         {isOpen && (
//           <FlatList
//             data={statuses}
//             renderItem={renderItem}
//             keyExtractor={(item) => item}
//           />
//         )}
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     flex : 1,
//     justifyContent : 'center'
//   },
//   button: {
//     backgroundColor: '#007BFF',
//     padding: 15,
//     borderRadius: 5,
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//   },
//   dropdown: {
//     overflow: 'hidden',
//     marginTop: 10,
//     borderWidth: 1,
//     borderColor: '#007BFF',
//     borderRadius: 5,
//   },
//   item: {
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#007BFF',
//   },
//   itemText: {
//     fontSize: 16,
//   },
// });

// export default RelationshipStatusDropdown;

import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';

const {width} = Dimensions.get('window');

const RelationshipStatusDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    Animated.timing(animation, {
      toValue: isOpen ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const statuses = [
    'Bekar',
    'İlişkisi var',
    'Nişanlı',
    'Evli',
    'Boşanmış',
    'Dul',
  ];

  const renderItem = ({item}) => (
    <TouchableOpacity style={styles.item} onPress={() => selectStatus(item)}>
      <Text style={styles.itemText}>{item}</Text>
    </TouchableOpacity>
  );

  const selectStatus = status => {
    setSelectedStatus(status);
    setIsOpen(false);
    Animated.timing(animation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const dropdownHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, statuses.length * 40], // Here 40 is the height of each item
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={toggleDropdown}>
        <Text style={styles.buttonText}>
          {selectedStatus || 'İlişki Durumu Seçin'}
        </Text>
      </TouchableOpacity>
      {isOpen && (
        <Animated.View style={[styles.dropdown, {height: dropdownHeight}]}>
          <FlatList
            data={statuses}
            renderItem={renderItem}
            keyExtractor={item => item}
          />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  dropdown: {
    position: 'absolute',
    top: 70, // Distance from top to place dropdown below button
    width: width - 40, // Adjust according to your layout
    left: 20, // Align dropdown with button
    borderWidth: 1,
    borderColor: '#007BFF',
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#fff',
    zIndex: 1, // Ensure dropdown is above other elements
  },
  item: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#007BFF',
  },
  itemText: {
    fontSize: 16,
  },
});

export default RelationshipStatusDropdown;
