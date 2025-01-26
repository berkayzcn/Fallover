import React, {useState} from 'react';
import {Alert, Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

const ImageDeneme = () => {
  //const [images, setImages] = useState('');
  const [images, setImages] = useState([]);

  const handleCameraPicker = () => {
    ImagePicker.openCamera({
      // width: 300,
      // height: 400,
      compressImageMaxWidth: 300,
      compressImageMaxHeight: 300,
      cropping: true,
      compressImageQuality: 0.7,
    }).then(image => {
      console.log(image);
      setImages(image.path);
      this.bs.current.snapTo(1);
    });
  };

  const handleImagePicker = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,

      multiple: true,
      mediaType: 'photo',
      maxFiles: 3,
    }).then(image => {
      console.log(image);
      //setImages(image.path)
      setImages(image);
      //setImages(handleImagePicker)
      this.bs.current.snapTo(1);
    });
  };

  const _openalert = () => {
    Alert.alert(
      'Picker',
      'Choose one',

      [
        {
          text: 'Galeriyi ac',
          onPress: handleImagePicker,
        },

        {
          text: 'Kamerayi ac',
          onPress: () => {
            handleCameraPicker;
          },
        },
      ],
    );
  };

  const ImgComp = () => {
    if (images) {
      return <Image source={{uri: images[0].path}} style={styles.Image} />;
    } else {
      return (
        <Image
          source={require('./Assets/googleIcon.png')}
          style={styles.Image}
        />
      );
    }
  };

  return (
    <View style={styles.imagContainer}>
      <TouchableOpacity onPress={_openalert}>
        <ImgComp />
        {/* <Image source={{ uri: images }} style={styles.Image} /> */}
        {/* <Image source={require('./Assets/googleIcon.png')} style={styles.Image}/> */}
      </TouchableOpacity>
    </View>
  );
};
export default ImageDeneme;

const styles = StyleSheet.create({
  Image: {
    width: 90,
    height: 90,
    borderRadius: 40,
  },

  imagContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
