import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { FavoritesContext } from '../contexts/FavoritesContext';
import { AntDesign } from '@expo/vector-icons';

export default function PokemonCard({ pokemon }) {
    if (!pokemon) return null;

    const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
    const favorite = isFavorite(pokemon);

    const displayName = pokemon.name
        ? pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)
        : '???';

    const types = pokemon.types || [];

    return (
        <View style={styles.card}>
            <Image
                source={{ uri: pokemon.sprites?.front_default || 'https://via.placeholder.com/70' }}
                style={styles.image}
            />
            <View style={styles.info}>
                <Text style={styles.name}>{displayName}</Text>
                <View style={styles.typesContainer}>
                    {types.map((t) => (
                        <View
                            key={t.type.name}
                            style={[styles.typeBadge, { backgroundColor: getTypeColor(t.type.name) }]}
                        >
                            <Text style={styles.typeText}>{t.type.name}</Text>
                        </View>
                    ))}
                </View>
            </View>

            <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(pokemon)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
                <AntDesign
                    name={favorite ? 'heart' : 'hearto'}
                    size={24}
                    color={favorite ? '#EF5350' : '#aaa'}
                />
            </TouchableOpacity>
        </View>
    );
}

function getTypeColor(type) {
    const colors = {
        grass: '#78C850',
        fire: '#F08030',
        water: '#6890F0',
        electric: '#F8D030',
        poison: '#A040A0',
        normal: '#A8A878',
        bug: '#A8B820',
        flying: '#A890F0',
        fighting: '#C03028',
        psychic: '#F85888',
        rock: '#B8A038',
        ghost: '#705898',
        ice: '#98D8D8',
        dragon: '#7038F8',
        dark: '#705848',
        steel: '#B8B8D0',
        fairy: '#EE99AC',
        default: '#A0A0A0',
        ground: '#983804ff',
    };
    return colors[type] || colors.default;
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
        elevation: 2,
    },
    image: {
        width: 70,
        height: 70,
    },
    info: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    typesContainer: {
        flexDirection: 'row',
        marginTop: 4,
    },
    typeBadge: {
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 6,
    },
    typeText: {
        color: '#fff',
        fontWeight: 'bold',
        textTransform: 'capitalize',
        fontSize: 12,
    },
    favoriteButton: {
        padding: 4,
    },
});
