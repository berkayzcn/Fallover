import React from 'react';
import {View, Image, StyleSheet} from 'react-native';
import {useSelector} from 'react-redux';

const Gallery = () => {
  const selectedImages = useSelector(state => state.images);

  return (
    <View style={styles.container}>
      {selectedImages.map(
        (image, index) =>
          image && (
            <Image key={index} source={{uri: image}} style={styles.image} />
          ), //image true yani varsa calisir
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
    margin: 5,
  },
});

export default Gallery;
