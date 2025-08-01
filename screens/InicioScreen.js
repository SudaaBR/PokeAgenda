import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Pressable,
    Animated,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function InicioScreen({ navigation }) {
    const [scaleValue] = useState(new Animated.Value(1));

    const titleOpacity = useRef(new Animated.Value(0)).current;
    const titleTranslate = useRef(new Animated.Value(-30)).current;

    const buttonOpacity = useRef(new Animated.Value(0)).current;
    const buttonScale = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.parallel([
                Animated.timing(titleOpacity, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true,
                }),
                Animated.timing(titleTranslate, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true,
                }),
            ]),
            Animated.parallel([
                Animated.timing(buttonOpacity, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.spring(buttonScale, {
                    toValue: 1,
                    friction: 4,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, []);

    const handlePressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start(() => {
            navigation.replace('Home');
        });
    };

    return (
        <ImageBackground
            source={require('../assets/TeladefundoPokeagenda.jpg')}
            style={styles.background}
            resizeMode="cover"
        >
            {/* Camada escura sobre o fundo */}
            <View style={styles.darkLayer} />

            {/* Título */}
            <Animated.Text
                style={[
                    styles.title,
                    {
                        opacity: titleOpacity,
                        transform: [{ translateY: titleTranslate }],
                    },
                ]}
            >
                Bem-vindo à PokeAgenda!
            </Animated.Text>

            <Animated.View
                style={{
                    opacity: buttonOpacity,
                    transform: [{ scale: scaleValue }, { scale: buttonScale }],
                }}
            >
                <Pressable
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    style={styles.startButton}
                >
                    <MaterialCommunityIcons
                        name="pokeball"
                        size={24}
                        color="#D32F2F"
                        style={styles.icon}
                    />

                </Pressable>
            </Animated.View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    darkLayer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        color: '#ffffffff',
        marginBottom: 40,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.9)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 28,
        paddingVertical: 14,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#EF5350',
    },
    icon: {
        marginRight: 4,
    },
});
