import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

export default function RegisterScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    const handleRegister = () => {
        if (email.trim() === '' || senha.trim() === '') {
            alert('Por favor, preencha todos os campos');
            return;
        }

        alert('Conta criada com sucesso!');
        navigation.navigate('Login');
    };

    return (
        <ImageBackground
            source={require('../assets/fundoRegistro.jpg')}
            style={styles.background}
            resizeMode="cover"
        >
            <KeyboardAvoidingView
                style={styles.keyboardAvoid}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <View style={styles.container}>
                    <Text style={styles.title}>Criar Conta</Text>

                    <TextInput
                        placeholder="Email"
                        placeholderTextColor="#fff"
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                    />

                    <TextInput
                        placeholder="Senha"
                        placeholderTextColor="#fff"
                        style={styles.input}
                        secureTextEntry
                        value={senha}
                        onChangeText={setSenha}
                    />

                    <TouchableOpacity style={styles.button} onPress={handleRegister}>
                        <Text style={styles.buttonText}>Registrar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.registerText}>Já tem conta? Faça login</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    keyboardAvoid: {
        flex: 1,
        justifyContent: 'center',
    },
    container: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        padding: 20,
        margin: 20,
        borderRadius: 12,
    },
    title: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#fff',
        marginBottom: 20,
        color: '#fff',
        padding: 8,
    },
    button: {
        backgroundColor: '#EF5350',
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
    },
    registerText: {
        color: '#fff',
        textAlign: 'center',
        textDecorationLine: 'underline',
    },
});
