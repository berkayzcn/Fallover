
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import Icon2 from 'react-native-vector-icons/FontAwesome5'; // "X" ikonu için
import { useDispatch, useSelector } from 'react-redux';


const ChatScreen = ({ route, navigation }) => {

    //navigation ile mesaj alma durumu ;
    // const { comment } = route.params || {};
    // const [messages, setMessages] = useState([{ id: '1', text: comment }]);

    const { GeneralResponse2 } = useSelector(state => state)

    useEffect(() => {
        console.log(GeneralResponse2)
      }, [])

    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');

    const sendMessage = () => {
        if (newMessage.trim()) {
            setMessages([...messages, { id: `${Date.now()}`, text: newMessage }]);
            setNewMessage('');
        }
    };

    const renderMessage = ({ item }) => (
        <View style={styles.messageBubble}>
            <Text style={styles.messageText}>{item.text}</Text>
        </View>
    );

    return (
        <View style={styles.container}>

            {/* X Butonu */}
            <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                <Icon name="times" size={24} color="#5a4632" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.goldenButton} onPress={() => navigation.goBack()}>
                {/* <Icon name="star" size={30} color="#5a4632" /> */}
                <Text style={{ color: 'black', fontSize : 14}}>255</Text>
                <Icon2 name="coins" size={19} style={{ paddingLeft: 3 }} color="gold" />
            </TouchableOpacity>

            {/* <View style={styles.tabTextContainer}>
                <Text style={{ color: 'black', fontSize : 50 }}>255</Text>
                <Icon2 name="coins" size={47} style={{ paddingLeft: 3 }} color="gold" />
            </View> */}

            <View style={styles.falciContainer}>
                <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} />
                <Text
                    // numberOfLines={2}
                    style={{
                        textAlign: 'center',
                        // flexWrap : 'wrap',
                        maxWidth: 250, //tasmayi onlemek icin
                        paddingLeft: 9
                    }}
                >Falim ile ilgili merak ettigigin herseyi cevaplamaya hazirim</Text>
            </View>


            <FlatList
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messagesContainer}
            />


            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Yeni mesaj yaz..."
                    placeholderTextColor="#a9a9a9"
                    value={newMessage}
                    onChangeText={setNewMessage}
                    multiline
                />
                <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                    <Text style={styles.sendButtonText}>Gönder</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

const styles = StyleSheet.create({

    tabTextContainer: {
        justifyContent: 'center',
        marginRight: 14,
        flexDirection: 'row',
        //borderWidth : 1,
        //borderColor : 'gold',
        backgroundColor: '#f0efeb',
        borderRadius: 7,
        padding: 7,
       


    },
    container: {
        flex: 1,
        backgroundColor: '#f4f0e8',
        // marginHorizontal : 15
        marginTop: 27,
        paddingBottom: 22
    },
    messagesContainer: {
        padding: 10,
        paddingTop: 50
    }, // X butonu için boşluk bırakıldı
    messageBubble: {
        //        backgroundColor: '#fdf6e3',
        //backgroundColor: '#d2e8ff',
        backgroundColor: '#ffefd4',
       // backgroundColor: 'yellow',
        borderRadius: 15,
        padding: 12,
        marginVertical: 8,
        marginHorizontal: 5,
        maxWidth: '75%',
        // alignSelf: 'flex-start',
        alignSelf: 'flex-end',
        borderWidth: 1,
        // borderColor: '#d8caa8',
        // borderColor: '#d8caa8',
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,
    },
    messageText: {
        fontSize: 16,
        fontFamily: 'CustomFont-Regular',
        color: '#5a4632',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        borderTopWidth: 1,
        borderColor: '#d8caa8',
        backgroundColor: '#fdf6e3',
        //backgroundColor: 'blue',
        // marginHorizontal: 7,
        width: 400,
        paddingHorizontal: 15

    },
    input: {
        flex: 1,
        padding: 10,
        backgroundColor: '#ffffff',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#d8caa8',
        color: '#5a4632',
        fontFamily: 'CustomFont-Regular',
    },
    sendButton: {
        marginLeft: 10,
        backgroundColor: '#b8860b',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 20,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,
        backgroundColor: 'rgba(243,159,26,255)',
    },

    sendButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontFamily: 'CustomFont-Bold',
    },
    closeButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        left: 20,

        zIndex: 1,
    },

    goldenButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        zIndex: 1,
        flexDirection : 'row',
        backgroundColor: '#f0efeb',
        borderRadius: 7,
        padding: 7,


    },


    falciContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginLeft : 24,
        marginHorizontal: 13,
        marginTop: 74,
        //backgroundColor : 'blue',
    },

    tabTextContainer: {
        justifyContent: 'center',
        marginRight: 14,
        flexDirection: 'row',
        //borderWidth : 1,
        //borderColor : 'gold',
        backgroundColor: '#f0efeb',
        borderRadius: 7,
        padding: 7,
      },

    image: {
        width: 90,
        height: 90,
        borderRadius: 60,
        // marginTop : 5,
        //    marginLeft : 24,
        //     marginTop : 44
    },
});

export default ChatScreen;
