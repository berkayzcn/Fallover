import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const Falci = ({ falci, isSelected, onSelect }) => {
    return (
        <TouchableOpacity onPress={() => onSelect(falci.name)}>
            <View style={[styles.container, isSelected && styles.selected]}>
                <Image source={falci.image} style={styles.image} />
                <View>
                    <Text style={styles.title}>{falci.name}</Text>
                    <Text style={styles.text}>{falci.text}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({

    container: {
        alignItems: 'center',
        backgroundColor: '#fcc203',
        margin: 10,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        flexDirection: 'row'
    },

    selected: {
        backgroundColor: '#ddd',
    },

    image: {
        width: 100,
        height: 100,
    },

    title: {
        marginTop: 10,
        //fontFamily: "Zapfino",
        //fontFamily : 'Snell Roundhand',
        //fontFamily : 'Party LET',
        //fontFamily : 'Party LET',
        //fontFamily : 'MarkerFelt-Thin',
        //fontFamily : 'AvenirNext-Medium',
        // fontFamily : 'Didot',
        //fontFamily : 'Futura',
        //fontFamily : 'Georgia',
        //fontFamily : 'Zapfino',
        //fontFamily : 'Snell Roundhand',
       fontFamily : 'Party LET' ,

        fontStyle: 'normal',
        fontSize : 27,
        marginLeft: 17,
        //fontWeight : 20
        
    },

    text : {
        marginTop: 10,
        // fontFamily: "Party LET",
        //fontFamily : 'MarkerFelt-Thin',
        //fontFamily : 'AvenirNext-Medium',
        //fontSize : 15,
       // fontStyle: 'ITA',
        fontWeight: 40,
        
        marginLeft: 17,
    },


    textContainer: {
        flexDirection: 'column'
    },



});

export default Falci;
