import React, { useState } from 'react';
import { View, Text, TextInput, Alert, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { supabase } from '../supabaseClient';

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password: senha,
        });
        setLoading(false);

        if (error) {
            let mensagem = 'Erro desconhecido. Tente novamente.';
            if (error.status === 400) {
                mensagem = 'Email ou senha inválidos.';
            } else if (error.status === 429) {
                mensagem = 'Muitas tentativas. Tente mais tarde.';
            } else if (error.message) {
                mensagem = error.message;
            }
            Alert.alert('Erro no login', mensagem);
        } else {
            navigation.navigate('Inicio');
        }
    };

    return (
        <ImageBackground
            source={require('../assets/FundoLogin1.jpg')}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.container}>
                <Text style={styles.title}>Bem-vindo à PokeAgenda</Text>

                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#fff"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <TextInput
                    placeholder="Senha"
                    placeholderTextColor="#fff"
                    style={styles.input}
                    secureTextEntry
                    value={senha}
                    onChangeText={setSenha}
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                    <Text style={styles.buttonText}>{loading ? 'Entrando...' : 'Entrar'}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                    <Text style={styles.registerText}>Não tem conta? Registre-se</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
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
