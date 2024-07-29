import React, { useState } from "react";
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from "react-native";
import Input from "../../Components/Input";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import Button from "../../Components/Button";
import GenderSelection from "../../Components/genderInput";
import BirthDate from '../../Components/Date'
import RelationShip from '../../Components/relationshipStatus'
import SectionDeneme from '../../Denemeler/sectiondeneme'
import Burclar from '../../Components/Burclar'
import Falcilar from '../../Components/FalcilarDenemesi'
import ImagePicker from 'react-native-image-crop-picker'

import { useDispatch, useSelector } from "react-redux";
import { setImages } from "../../Redux/imagesSlice";

const Details = ({navigation}) => {

    const dispatch = useDispatch();
   // const [selectedImage, setSelectedImage] = useState(null);
  const [selectedImages, setSelectedImages] = useState([null, null, null]);


    const selectImages = () => {
        ImagePicker.openPicker({
            multiple: true,
            maxFiles: 3,
            mediaType: 'photo',
        }).then(images => {
            const imagePaths = images.map(image => image.path);
            setSelectedImages(imagePaths);
            dispatch(setImages(imagePaths))
        }).catch(error => {
            console.log('Image selection error:', error);
        });
    };


    return (
        <View style={styles.container}>

   

            <View style={styles.ImagesContainer}>
                {selectedImages.map((image, index) => (
                    <TouchableOpacity key={index} onPress={selectImages}>
                        <Image
                             source={image ? { uri: image } : require('./../../Assets/addImageIcon.png')}
                            
                            style={styles.image}
                        />
                    </TouchableOpacity>
                ))}

            </View>


            <View style={styles.denemeContainer}>
                <Input placeHolder={"Isim"} placeholderTextColor={"rgba(255, 255, 255, 0.5)"} />



                <View style={styles.datestyle}>
                    <BirthDate />
                </View>

                <View style={styles.genderContainer}>
                    <GenderSelection />
                </View>


                <View style={styles.RelationShip}>
                    <RelationShip />
                </View>

                {/* <View style={styles.burclar}>
                    <Burclar />
                </View> */}

                <Input placeHolder={"Is"} placeholderTextColor={"rgba(255, 255, 255, 0.5)"} />

                {/* <Falcilar /> */}

            </View>

            {/* <Button text={"Falcı Seç"} theme="third" /> */}
            <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Gallery')}/>

        </View>
    )
}
export default Details;

const styles = StyleSheet.create({

    denemeContainer: {
        //justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    genderContainer: {
        //backgroundColor: '#f5f5f5',
        marginLeft: 11,
        //paddingTop : 9,
        //borderRadius : 5,
        
    },
    container: {
        //backgroundColor: "#fcc203",
        // backgroundColor: "#1c1a1a",
        //backgroundColor: "#FDC317",
        // backgroundColor: "black",
        backgroundColor: "#242222",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    ImagesContainer: {
        flexDirection: 'row',
    },

    opacity: {
        flexDirection: 'row',

    },

    Image: {
        width: 90,
        height: 90,
        borderRadius: 40,
    },

    image: {
        width: 100,
        height: 100,
        margin: 5,
      },

    iconStyle: {
        color: 'red',
    },

    datestyle: {
        marginLeft: 5,
        paddingLeft: 6,
        marginRight: 3,
        paddingBottom: 9,
        borderRadius : 5
        //marginBottom : 9
    },

    RelationShip: {
        paddingTop: 8,
        borderRadius : 5,
    },

    burclar: {
        paddingTop: 8,
        paddingBottom: 6,
        //backgroundColor : 'black'
    }


})




    // const ImgComp = () => {
    //     if (selectedImage)
    //         return <Image source={{ uri: selectedImage }} style={styles.Image} />

    //     else
    //         //return <Image style={styles.Image} source={require('../../Assets/cr2.png')} />
    //         //return <Icon name={"image"} size={65} color="#4F8EF7"/>
    //         return <Icon name={"image"} size={65} color="white" />


    // }



             {/* <View style={styles.ImagesContainer}>
                <TouchableOpacity style={styles.opacity}>
                    <ImgComp />
                    <ImgComp />
                    <ImgComp />
                </TouchableOpacity>
            </View> */}