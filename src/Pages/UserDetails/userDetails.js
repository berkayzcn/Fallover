

import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import Input from "../../Components/Input";
import Button from "../../Components/Button";
import GenderSelection from "../../Components/genderInput";
import BirthDate from '../../Components/Date';
import RelationShip from '../../Components/relationshipStatus';
import SegmentedControl from '@react-native-segmented-control/segmented-control';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch, useSelector } from "react-redux";
//import { setName, setProfession, setImages } from "../../reduxMix/SliceReducer";

import Falcilar from "../../Components/FalciSecme/FalcilarCard";
import { SetName, SetGender, SetRelationship, SetBirthDate } from "../../Redux/action";


const Details = ({ navigation }) => {
    const [selectedSegment, setSelectedSegment] = useState(0); // Seçilen segmenti tutan state
    const [selectedImages, setSelectedImages] = useState({
        segment1: [null, null, null],
        segment2: [null, null, null],
    });
    const dispatch = useDispatch();
    const { GeneralResponse } = useSelector(state => state);
    

    //const name = useSelector((state) => state.gender.username);
    //console.log('namenamename2', name)
    //const profession = useSelector((state) => state.gender.profession);

    const handleNameChange = (text) => {
       // dispatch(setName(text));
    };

    const handleProfessionChange = (text) => {
       // dispatch(setProfession(text));
    };

    const selectImages = () => {
        ImagePicker.openPicker({
            multiple: true,
            maxFiles: 3,
            mediaType: 'photo',
        }).then(images => {
            const imagePaths = images.map(image => image.path);
            const updatedImages = { ...selectedImages };
            if (selectedSegment === 0) {
                updatedImages.segment1 = imagePaths; // Segment 1 için seçilen görüntüler
            } else {
                updatedImages.segment2 = imagePaths; // Segment 2 için seçilen görüntüler
            }
            setSelectedImages(updatedImages);
            //dispatch(setImages(imagePaths));
        }).catch(error => {
            console.log('Görsel seçme hatası:', error);
        });
    };

    return (
        <View style={styles.container}>
            <SegmentedControl
                values={['Fincan Fotografları', 'Benim Yerime Kapat']}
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

            {/* Bu metin sadece Segment 1 seçili olduğunda gösterilecek */}
            {selectedSegment === 0 && (
                <View style={styles.textContainer}>
                    <Text>En iyi sonuç için 2 adet fincanın içini farklı açılardan </Text>
                    <Text>ve 1 adet tabağın fotoğrafını ekle </Text>
                </View>
            )}

            {selectedSegment === 1 && (
                <View style={styles.textContainer}>
                    <Text>Senin yerine kahve iciyorum,</Text>
                    <Text>Guven bana !</Text>

                </View>
            )}

            <View style={styles.denemeContainer}>
                {/* <Input placeHolder={"İsim"} value={name} girilenDeger={handleNameChange} placeholderTextColor={"grey"} /> */}
                <Input placeHolder={"İsim"} placeholderTextColor={"grey"} />
                <View style={styles.datestyle}>
                    <BirthDate />
                </View>
                <View style={styles.genderContainer}>
                    <GenderSelection />
                </View>
                <View style={styles.RelationShip}>
                    <RelationShip />
                </View>
                {/* <Input placeHolder={"İş"} value={profession} girilenDeger={handleProfessionChange} placeholderTextColor={"grey"} /> */}
                <Input placeHolder={"İş"}  placeholderTextColor={"grey"} />
            </View>

            {/* <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Falcilar')} /> */}
            {/* <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Falcilar')} /> */}
            <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Falcilar')} />
            {/* <Falcilar/> */}
        </View>
    );
};

export default Details;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        //margin
       // marginHorizontal : 22,
        backgroundColor: "white",
        backgroundColor: "#fef6eb",
        backgroundColor: "rgba(254,246,240,255)",
        
    },
    segmentedControl: {
        margin: 10,
       // paddingHorizontal : 50,
        width: '80%',
    },
    ImagesContainer: {
        // backgroundColor: 'rgba(240,225,255,255)',
        // backgroundColor: "#6856c280",
       
        flexDirection: 'row',
        paddingVertical: 5,
        paddingHorizontal : 39,
        backgroundColor: '#d2e8ff',
        backgroundColor: '#d2e8ff',
        backgroundColor: '#ffefd4',
        borderTopLeftRadius : 19, 
        borderTopRightRadius : 19, 


    },
    image: {
        width: 80,
        height: 80,
        margin: 5,
        borderWidth: 3,
        borderColor: 'grey',
    },
    textContainer: {
        //marginTop: 10, // Görüntülerin hemen altında olması için biraz boşluk bırakıyor
        // backgroundColor : 
        justifyContent: 'center',
        alignItems: 'center',
        padding: 7,
        backgroundColor: 'rgba(240,225,255,255)',
        backgroundColor: 'rgba(200,232,255,255)',
        backgroundColor: 'rgba(210, 232, 255, 0.5)',
        backgroundColor: '#fff7df',
        backgroundColor: 'rgba(255, 247, 223, 0.9)',
        backgroundColor: 'rgba(255, 239, 212, 0.4)',
        borderBottomLeftRadius : 19, 
        borderBottomRightRadius : 19, 
        //width: 370,
    },
    denemeContainer: {
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginHorizontal : 13,
        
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
        //marginRight : 4
    },

    // textBackground : {
    //     backgroundColor: 'rgba(240,225,255,255)',

    // }
});




// import React, { useState } from "react";
// import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, TextInput } from "react-native";
// import Input from "../../Components/Input";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons"
// import Button from "../../Components/Button";
// import GenderSelection from "../../Components/genderInput";
// import BirthDate from '../../Components/Date'
// import RelationShip from '../../Components/relationshipStatus'
// import SectionDeneme from '../../Denemeler/sectiondeneme'
// import Falcilar from '../../Components/FalcilarDenemesi'
// import ImagePicker from 'react-native-image-crop-picker'



// import { useDispatch, useSelector } from "react-redux";
// //import { setImages } from "../../Redux/imagesSlice";
// import { setName, setProfession, setImages } from "../../reduxMix/SliceReducer";
// import { createEntityAdapter } from "@reduxjs/toolkit";

// const Details = ({ navigation }) => {


//     // const [selectedImage, setSelectedImage] = useState(null);
//     const [selectedImages, setSelectedImages] = useState([null, null, null, null]);
//     const dispatch = useDispatch();

//     const name = useSelector((state) => state.gender.username);
//     const profession = useSelector((state) => state.gender.profession);

//     const handleNameChange = (text) => {
//         dispatch(setName(text));
//     };

//     const handleProfessionChange = (text) => {
//         dispatch(setProfession(text));
//     };

//     // const selectImages = () => {
//     //     ImagePicker.openPicker({
//     //         multiple: true,
//     //         maxFiles: 3,
//     //         mediaType: 'photo',
//     //     }).then(images => {
//     //         const imagePaths = images.map(image => image.path);
//     //         setSelectedImages(imagePaths);
//     //         dispatch(setImages(imagePaths))
//     //     }).catch(error => {
//     //         console.log('Image selection error:', error);
//     //     });
//     // };

//     const selectImages = () => {
//         ImagePicker.openPicker({
//             multiple: true,
//             maxFiles: 4,
//             mediaType: 'photo',
//         }).then(images => {
//             const imagePaths = images.map(image => image.path);
//             setSelectedImages(imagePaths);
//             dispatch(setImages(imagePaths))
//         }).catch(error => {
//             console.log('Image selection error:', error);
//         });
//     };



//     return (
//         <View style={styles.container}>


//             <View style={{ backgroundColor: '(rgba(240,225,255,255))', justifyContent: 'center', alignItems: 'center' }}>

//                 <View style={styles.ImagesContainer}>
//                     {selectedImages.map((image, index) => (
//                         <TouchableOpacity key={index} onPress={selectImages}>
//                             <Image
//                                 //source={image ? { uri: image } : require('./../../Assets/addImageIcon.png')}
//                                 source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}

//                                 style={styles.image}
//                             />

//                         </TouchableOpacity>
//                     ))}

//                 </View>
//                 <View style={{ justifyContent: 'center', alignItems:'center', padding:4 }}>
//                     <Text>En iyi sonuc icin 3 adet fincanin icini farkli acilardan </Text>
//                     <Text>ve 1 adet tabagin fotografini ekle </Text>
//                 </View>
//             </View>


//             <View style={styles.denemeContainer}>
//                 <Input placeHolder={"Isim"} value={name} girilenDeger={handleNameChange} placeholderTextColor={"black)"} />



//                 <View style={styles.datestyle}>
//                     <BirthDate />
//                 </View>

//                 <View style={styles.genderContainer}>
//                     <GenderSelection />
//                 </View>


//                 <View style={styles.RelationShip}>
//                     <RelationShip />
//                 </View>

//                 {/* <View style={styles.burclar}>
//                     <Burclar />
//                 </View> */}

//                 {/* <Input placeHolder={"Is"} value={profession} girilenDeger={handleProfessionChange} placeholderTextColor={"rgba(255, 255, 255, 0.5)"} /> */}
//                 <Input placeHolder={"Is"} value={profession} girilenDeger={handleProfessionChange} placeholderTextColor={"black)"} />


//                 {/* <Falcilar /> */}

//             </View>

//             {/* <Button text={"Falcı Seç"} theme="third" /> */}
//             {/* <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Gallery')}/> */}
//             <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Secilen')} />

//         </View>
//     )
// }
// export default Details;

// const styles = StyleSheet.create({

//     denemeContainer: {
//         //justifyContent: 'flex-start',
//         // alignItems: 'flex-start',
//         alignItems: 'flex-start',
//         //backgroundColor : 'white'
//         justifyContent : 'center',

//     },
//     genderContainer: {
//         //backgroundColor: '#f5f5f5',
//         marginLeft: 11,
//         //paddingTop : 9,
//         //borderRadius : 5,

//     },
//     container: {

//         backgroundColor: "white",
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },

//     ImagesContainer: {
//         flexDirection: 'row',
//         padding: 5,
//         // backgroundColor : '#f2eaff'
//         backgroundColor: '(rgba(240,225,255,255))',
//         //rgba(240,235,255,255)

//     },


//     opacity: {
//         flexDirection: 'row',

//     },

//     Image: {
//         width: 90,
//         height: 90,
//         borderRadius: 40,
//         // borderWidth : 20,
//         // borderColor : 'red'
//         //borderRadius : 2,
//         //borderColor : 'red'
//     },

//     image: {
//         width: 80,
//         height: 80,
//         margin: 5,
//         borderWidth: 3,
//         borderColor: 'purple'
//     },

//     iconStyle: {
//         color: 'red',
//     },

//     datestyle: {
//         marginLeft: 5,
//         paddingLeft: 6,
//         marginRight: 3,
//         paddingBottom: 9,
//         borderRadius: 5
//         //marginBottom : 9
//     },

//     RelationShip: {
//         paddingTop: 8,
//         borderRadius: 5,
//     },

//     burclar: {
//         paddingTop: 8,
//         paddingBottom: 6,
//         //backgroundColor : 'black'
//     }


// })




// // const ImgComp = () => {
// //     if (selectedImage)
// //         return <Image source={{ uri: selectedImage }} style={styles.Image} />

// //     else
// //         //return <Image style={styles.Image} source={require('../../Assets/cr2.png')} />
// //         //return <Icon name={"image"} size={65} color="#4F8EF7"/>
// //         return <Icon name={"image"} size={65} color="white" />


// // }



// {/* <View style={styles.ImagesContainer}>
//                 <TouchableOpacity style={styles.opacity}>
//                     <ImgComp />
//                     <ImgComp />
//                     <ImgComp />
//                 </TouchableOpacity>
//             </View> */}


// import React, { useState } from "react";
// import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
// import Input from "../../Components/Input";
// import Button from "../../Components/Button";
// import GenderSelection from "../../Components/genderInput";
// import BirthDate from '../../Components/Date';
// import RelationShip from '../../Components/relationshipStatus';
// import SegmentedControl from '@react-native-segmented-control/segmented-control';
// import ImagePicker from 'react-native-image-crop-picker';
// import { useDispatch, useSelector } from "react-redux";
// import { setName, setProfession, setImages } from "../../reduxMix/SliceReducer";

// const Details = ({ navigation }) => {
//     const [selectedSegment, setSelectedSegment] = useState(0); // Seçilen segmenti tutan state
//     const [selectedImages, setSelectedImages] = useState({
//         segment1: [null, null, null, null],
//         segment2: [null, null, null, null],
//     });
//     const dispatch = useDispatch();

//     const name = useSelector((state) => state.gender.username);
//     const profession = useSelector((state) => state.gender.profession);

//     const handleNameChange = (text) => {
//         dispatch(setName(text));
//     };

//     const handleProfessionChange = (text) => {
//         dispatch(setProfession(text));
//     };

//     const selectImages = () => {
//         ImagePicker.openPicker({
//             multiple: true,
//             maxFiles: 4,
//             mediaType: 'photo',
//         }).then(images => {
//             const imagePaths = images.map(image => image.path);
//             const updatedImages = { ...selectedImages };
//             if (selectedSegment === 0) {
//                 updatedImages.segment1 = imagePaths; // Segment 1 için seçilen görüntüler
//             } else {
//                 updatedImages.segment2 = imagePaths; // Segment 2 için seçilen görüntüler
//             }
//             setSelectedImages(updatedImages);
//             dispatch(setImages(imagePaths));
//         }).catch(error => {
//             console.log('Görsel seçme hatası:', error);
//         });
//     };

//     return (
//         <View style={styles.container}>
//             <SegmentedControl
//                 values={['Segment 1', 'Segment 2']}
//                 selectedIndex={selectedSegment}
//                 onChange={(event) => setSelectedSegment(event.nativeEvent.selectedSegmentIndex)}
//                 style={styles.segmentedControl}
//             />

//             <View style={styles.ImagesContainer}>

//                 {selectedSegment === 0 ? 
//                     selectedImages.segment1.map((image, index) => (
//                         <TouchableOpacity key={index} onPress={selectImages}>
//             <Text>asdfadsf</Text>

//                             <Image
//                                 source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}
//                                 style={styles.image}
//                             />
//                         </TouchableOpacity>
//                     ))
//                     : 
//                     selectedImages.segment2.map((image, index) => (
//                         <TouchableOpacity key={index} onPress={selectImages}>
//                             <Image
//                                 source={image ? { uri: image } : require('./../../Assets/imageIcon2.jpg')}
//                                 style={styles.image}
//                             />
//                         </TouchableOpacity>
//                     ))
//                 }
//             </View>

//             <View style={{ justifyContent: 'center', alignItems: 'center', padding: 4 }}>
//                 <Text>En iyi sonuç için 3 adet fincanın içini farklı açılardan </Text>
//                 <Text>ve 1 adet tabağın fotoğrafını ekle </Text>
//             </View>

//             <View style={styles.denemeContainer}>
//                 <Input placeHolder={"İsim"} value={name} girilenDeger={handleNameChange} placeholderTextColor={"black"} />
//                 <View style={styles.datestyle}>
//                     <BirthDate />
//                 </View>
//                 <View style={styles.genderContainer}>
//                     <GenderSelection />
//                 </View>
//                 <View style={styles.RelationShip}>
//                     <RelationShip />
//                 </View>
//                 <Input placeHolder={"İş"} value={profession} girilenDeger={handleProfessionChange} placeholderTextColor={"black"} />
//             </View>

//             <Button text={"Falcı Seç"} theme="third" onPress={() => navigation.navigate('Secilen')} />
//         </View>
//     );
// };

// export default Details;

// const styles = StyleSheet.create({
//     container: {
//         backgroundColor: "white",
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     segmentedControl: {
//         margin: 10,
//         width: '80%',
//     },
//     ImagesContainer: {
//         flexDirection: 'row',
//         padding: 5,
//         backgroundColor: 'rgba(240,225,255,255)',
//     },
//     image: {
//         width: 80,
//         height: 80,
//         margin: 5,
//         borderWidth: 3,
//         borderColor: 'purple',
//     },
//     denemeContainer: {
//         alignItems: 'flex-start',
//         justifyContent: 'center',
//     },
//     genderContainer: {
//         marginLeft: 11,
//     },
//     datestyle: {
//         marginLeft: 5,
//         paddingLeft: 6,
//         marginRight: 3,
//         paddingBottom: 9,
//         borderRadius: 5,
//     },
//     RelationShip: {
//         paddingTop: 8,
//         borderRadius: 5,
//     },
// });
