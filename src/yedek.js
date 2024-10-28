import React, { useState } from "react";
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from "react-native";
import Input from "../../Components/Input";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Button from "../../Components/Button";
import GenderSelection from "../../Components/genderInput";
import BirthDate from '../../Components/Date';
import RelationShip from '../../Components/relationshipStatus';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch, useSelector } from "react-redux";
import { setName, setProfession, setImages } from "../../reduxMix/SliceReducer";

const Details = ({ navigation }) => {
    const [selectedSegment, setSelectedSegment] = useState(0);
    const [selectedImages, setSelectedImages] = useState({
        segment1: [null, null, null, null],
        segment2: [null, null, null, null],
    });
    const dispatch = useDispatch();

    const name = useSelector((state) => state.gender.username);
    const profession = useSelector((state) => state.gender.profession);

    const handleNameChange = (text) => {
        dispatch(setName(text));
    };

    const handleProfessionChange = (text) => {
        dispatch(setProfession(text));
    };

    const selectImages = () => {
        ImagePicker.openPicker({
            multiple: true,
            maxFiles: 4,
            mediaType: 'photo',
        }).then(images => {
            const imagePaths = images.map(image => image.path);
            const updatedImages = { ...selectedImages };
            if (selectedSegment === 0) {
                updatedImages.segment1 = imagePaths;
            } else {
                updatedImages.segment2 = imagePaths;
            }
            setSelectedImages(updatedImages);
            dispatch(setImages(imagePaths));
        }).catch(error => {
            console.log('Image selection error:', error);
        });
    };

    return (
        <View style={styles.container}>
            <SegmentedControl
                values={['Segment 1', 'Segment 2']}
                selectedIndex={selectedSegment}
                onChange={(event) => setSelectedSegment(event.nativeEvent.selectedSegmentIndex)}
                style={styles.segmentedControl}
            />

            <View style={styles.ImagesContainer}>
                {selectedSegment === 0 ? 
                    selectedImages.segment1.map((image, index) => (
                        <TouchableOpacity key={index} onPress={selectImages}>
                            <Image
                                source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}
                                style={styles.image}
                            />
                        </TouchableOpacity>
                    ))
                : 
                    selectedImages.segment2.map((image, index) => (
                        <TouchableOpacity key={index} onPress={selectImages}>
                            <Image
                                source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}
                                style={styles.image}
                            />
                        </TouchableOpacity>
                    ))
                }
            </View>

            <View style={{ justifyContent: 'center', alignItems: 'center', padding: 4 }}>
                <Text>En iyi sonuç için 3 adet fincanın içini farklı açılardan </Text>
                <Text>ve 1 adet tabağın fotoğrafını ekle </Text>
            </View>

            <View style={styles.denemeContainer}>
                <Input placeHolder={"İsim"} value={name} girilenDeger={handleNameChange} placeholderTextColor={"black"} />
                <View style={styles.datestyle}>
                    <BirthDate />
                </View>
                <View style={styles.genderContainer}>
                    <GenderSelection />
                </View>
                <View style={styles.RelationShip}>
                    <RelationShip />
                </View>
                <Input placeHolder={"İş"} value={profession} girilenDeger={handleProfessionChange} placeholderTextColor={"black"} />
            </View>

            <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Secilen')} />
        </View>
    );
};

export default Details;

const styles = StyleSheet.create({
    container: {
        backgroundColor: "white",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    segmentedControl: {
        margin: 10,
        width: '80%',
    },
    ImagesContainer: {
        flexDirection: 'row',
        padding: 5,
        backgroundColor: 'rgba(240,225,255,255)',
    },
    image: {
        width: 80,
        height: 80,
        margin: 5,
        borderWidth: 3,
        borderColor: 'purple',
    },
    denemeContainer: {
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    genderContainer: {
        marginLeft: 11,
    },
    datestyle: {
        marginLeft: 5,
        paddingLeft: 6,
        marginRight: 3,
        paddingBottom: 9,
        borderRadius: 5,
    },
    RelationShip: {
        paddingTop: 8,
        borderRadius: 5,
    },
});
