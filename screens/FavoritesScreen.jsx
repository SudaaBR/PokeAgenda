import React, { useContext } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PokemonCard from '../components/PokemonCard';
import { FavoritesContext } from '../contexts/FavoritesContext';
import { useNavigation } from '@react-navigation/native';

export default function FavoritesScreen() {
    const { favorites } = useContext(FavoritesContext);
    const navigation = useNavigation();

    if (favorites.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyText}>Nenhum Pokémon favoritado ainda.</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={favorites}
            keyExtractor={(item) => item.name}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <TouchableOpacity onPress={() => navigation.navigate('Detalhes', { pokemon: item })}>
                    <PokemonCard pokemon={item} />
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { fontSize: 18, color: '#666' },
    list: { padding: 16 },
});
