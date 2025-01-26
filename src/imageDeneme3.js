import React, {useState} from 'react';
import {View, Image, TouchableOpacity, StyleSheet} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

const App = () => {
  const [selectedImages, setSelectedImages] = useState([null, null, null]);

  const selectImages = () => {
    ImagePicker.openPicker({
      multiple: true,
      maxFiles: 3,
      mediaType: 'photo',
    })
      .then(images => {
        const imagePaths = images.map(image => image.path);
        setSelectedImages(imagePaths);
      })
      .catch(error => {
        console.log('Image selection error:', error);
      });
  };

  return (
    <View style={styles.container}>
      {selectedImages.map((image, index) => (
        <TouchableOpacity key={index} onPress={selectImages}>
          <Image
            source={image ? {uri: image} : require('./Assets/googleIcon.png')}
            style={styles.image}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
  },
});

export default App;

//Tiklanamaz olan

// import React, { useState } from 'react';
// import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
// import ImagePicker from 'react-native-image-crop-picker';

// const App = () => {
//   const [selectedImages, setSelectedImages] = useState([null, null, null]);
//   const [imagesSelected, setImagesSelected] = useState(false);

//   const selectImages = () => {
//     ImagePicker.openPicker({
//       multiple: true,
//       maxFiles: 3,
//       mediaType: 'photo',
//     }).then(images => {
//       const imagePaths = images.map(image => image.path);
//       setSelectedImages(imagePaths);
//       setImagesSelected(true);
//     }).catch(error => {
//       console.log('Image selection error:', error);
//     });
//   };

//   return (
//     <View style={styles.container}>
//       {selectedImages.map((image, index) => (
//         imagesSelected ? (
//           <View key={index}>
//             <Image
//               source={image ? { uri: image } : require('./placeholder-image.png')}
//               style={styles.image}
//             />
//           </View>
//         ) : (
//           <TouchableOpacity key={index} onPress={selectImages}>
//             <Image
//               source={image ? { uri: image } : require('./placeholder-image.png')}
//               style={styles.image}
//             />
//           </TouchableOpacity>
//         )
//       ))}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     flexDirection: 'row',
//   },
//   image: {
//     width: 100,
//     height: 100,
//     margin: 5,
//   },
// });

// export default App;
