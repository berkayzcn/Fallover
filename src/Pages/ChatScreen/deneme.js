import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const ChatScreen = () => {
    const [messages, setMessages] = useState([]); // Başlangıçta boş bir mesaj listesi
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
    container: { flex: 1, backgroundColor: '#f4f0e8' },
    messagesContainer: { padding: 10 },
    messageBubble: {
        backgroundColor: '#fdf6e3',
        borderRadius: 15,
        padding: 12,
        marginVertical: 8,
        maxWidth: '75%',
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: '#d8caa8',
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
    },
    sendButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontFamily: 'CustomFont-Bold',
    },
});

export default ChatScreen;
