import React, {useState} from 'react';
import {Button, View, Image, StyleSheet, ScrollView, Alert} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

const App = () => {
  const [images, setImages] = useState([]);

  const selectImages = () => {
    ImagePicker.openPicker({
      multiple: true,
      maxFiles: 3,
      mediaType: 'photo',
    })
      .then(selectedImages => {
        setImages(selectedImages);
      })
      .catch(error => {
        console.log('Image selection error:', error);
      });
  };

  const _openalert = () => {
    Alert.alert(
      'Picker',
      'Choose one',

      [
        {
          text: 'Galeriyi ac',
          onPress: selectImages,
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
    if (images)
      {return <Image source={{ uri: images[0].path }} style={styles.Image} />}

    else
      {return <Image source={require('./Assets/googleIcon.png')} style={styles.Image} />}
      );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* <Button title="Select Images" onPress={_openalert} /> */}
      <Button title="Select Images" onPress={_openalert} />


      <View style={styles.imageContainer}>
        {images.length > 0 && (
          <View style={styles.imageWrapper}>
            <Image source={{uri: images[0].path}} style={styles.image} />
          </View>
        )}
        {images.length > 1 && (
          <View style={styles.imageWrapper}>
            <Image source={{uri: images[1].path}} style={styles.image} />
          </View>
        )}
        {images.length > 2 && (
          <View style={styles.imageWrapper}>
            <Image source={{uri: images[2].path}} style={styles.image} />
          </View>
        )}
      </View>
    </ScrollView>
  );
};

/*

    return (
    <ScrollView contentContainerStyle={styles.container}>
      <Button title="Select Images" onPress={selectImages} />
      <View style={styles.imageContainer}>
        {images.length > 0 && (
          <View style={styles.imageWrapper}>
            <Image source={{ uri: images[0].path }} style={styles.image} />
          </View>
        )}
        {images.length > 1 && (
          <View style={styles.imageWrapper}>
            <Image source={{ uri: images[1].path }} style={styles.image} />
          </View>
        )}
        {images.length > 2 && (
          <View style={styles.imageWrapper}>
            <Image source={{ uri: images[2].path }} style={styles.image} />
          </View>
        )}
      </View>
    </ScrollView>
  );

  */

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  imageContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  imageWrapper: {
    margin: 10,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },

  Image: {
    width: 90,
    height: 90,
    borderRadius: 40,
  },
});

export default App;
