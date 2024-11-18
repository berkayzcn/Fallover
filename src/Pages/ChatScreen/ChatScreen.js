import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, FlatList, Text } from "react-native";

const ChatScreen = () => {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = () => {
        if (message.trim()) {
            setMessages([...messages, { id: Date.now().toString(), text: message }]);
            setMessage("");
        }
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Text style={styles.message}>{item.text}</Text>
                )}
            />
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={message}
                    onChangeText={setMessage}
                    placeholder="Mesajınızı yazın..."
                />
                <Button title="Gönder" onPress={sendMessage} />
            </View>
        </View>
    );
};

export default ChatScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: 'white',
    },
    message: {
        padding: 10,
        backgroundColor: "#e6f7ff",
        borderRadius: 5,
        marginVertical: 5,
        alignSelf: 'flex-start',
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
    },
    input: {
        flex: 1,
        padding: 10,
        borderColor: "#ddd",
        borderWidth: 1,
        borderRadius: 20,
        marginRight: 8,
    },
});
