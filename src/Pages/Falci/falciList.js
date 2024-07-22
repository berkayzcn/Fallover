import React, { useState } from 'react';
import { View, StyleSheet, Text, Button, TouchableOpacity } from 'react-native';
import Falci from './falcilar';
//import Button from '../../Components/Button';

const falcilar = [
    { name: 'Guru Napolyon - Para Falı', text: "Cok mal haramsiz, cok soz yalansiz", image: require('../../Assets/falciPara.jpeg') },
    { name: 'Guru Eros - Aşk Falı', text: "Fincandan kalbinizi okur                   ", image: require('../../Assets/falciAsk.jpeg') },
    { name: 'Guru Aladdin - Dilek Falı', text: "Dile benden ne dilersen !                ", image: require('../../Assets/falciDilek.jpeg') },
];

const App = () => {
    const [selectedFalci, setSelectedFalci] = useState(null);
    const [selected, setSelected] = useState(false);
  
  
    const handleSelectFalci = (name) => {
        setSelectedFalci(name);
    };

    const handleSelection = () => {
      //setSelected(true);
      setSelected(!setSelected);
      //setIsSelected(!isSelected);
    };

    const ikisiBir = () => {
        handleSelectFalci();
        //handleSelection();
    }


    return (
        <View style={styles.container}>
            <Text style = {styles.titleText}>Göndermek istediğin falcıyı seç ve gönder</Text>
            {falcilar.map((falci, index) => (
                <Falci
                    key={index}
                    falci={falci}
                    isSelected={selectedFalci === falci.name}
                    onSelect={handleSelectFalci }
                />
            ))}
            <TouchableOpacity style={styles.butonStyle} disabled={selected}>
                <Text style={styles.butonText}>Falin Fallansin</Text>
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#242222",
        paddingTop: 30,
        //justifyContent: 'center',
        alignItems: 'center',
    },

    titleText: {
        color: 'rgba(255, 255, 255, 0.5)',
        marginBottom : 10,
        //backgroundColor : 'red',
        fontWeight : '200',
        fontFamily : 'MarkerFelt-Thin',
        fontSize : 20
    },

    butonStyle: {
        backgroundColor: '#fcc203',
        borderRadius: 5,
        fontSize: 15,
        borderRadius: 10,
        width: 130,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop : 10
    },

    butonText: {
        color: 'black',
        // fontWeight : ,
        fontSize : 16,
        //fontFamily : 'cochin',
        //fontFamily : 'AvenirNext-Medium'
        // fontFamily : 'Didot',
        //fontFamily : 'Futura'
        //fontFamily : 'Georgia'
        //fontFamily : 'Zapfino',
        // fontFamily : 'Snell Roundhand'
       // fontFamily : 'Party LET' 
       fontFamily : 'MarkerFelt-Thin',
       // fontFamily : 'MarkerFelt-Wide',
        
        //fontFamily : 'Marker Felt',

      
    }
});

export default App;
