import React, { useEffect, useState, useContext, useLayoutEffect } from 'react';
import {
    View,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    Text,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';
import PokemonCard from '../components/PokemonCard';
import { FavoritesContext } from '../contexts/FavoritesContext';

const staticData = [

    {
        name: 'treecko',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/252.png',
        },
        types: [{ type: { name: 'grass' } }],
    },
    {
        name: 'grovyle',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/253.png',
        },
        types: [{ type: { name: 'grass' } }],
    },
    {
        name: 'sceptile',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/254.png',
        },
        types: [{ type: { name: 'grass' } }],
    },

    {
        name: 'torchic',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/255.png',
        },
        types: [{ type: { name: 'fire' } }],
    },
    {
        name: 'combusken',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/256.png',
        },
        types: [{ type: { name: 'fire' } }, { type: { name: 'fighting' } }],
    },
    {
        name: 'blaziken',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/257.png',
        },
        types: [{ type: { name: 'fire' } }, { type: { name: 'fighting' } }],
    },

    {
        name: 'mudkip',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/258.png',
        },
        types: [{ type: { name: 'water' } }],
    },
    {
        name: 'marshtomp',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/259.png',
        },
        types: [{ type: { name: 'water' } }, { type: { name: 'ground' } }],
    },
    {
        name: 'swampert',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/260.png',
        },
        types: [{ type: { name: 'water' } }, { type: { name: 'ground' } }],
    },

    {
        name: 'ralts',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/280.png',
        },
        types: [{ type: { name: 'psychic' } }, { type: { name: 'fairy' } }],
    },
    {
        name: 'gardevoir',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/282.png',
        },
        types: [{ type: { name: 'psychic' } }, { type: { name: 'fairy' } }],
    },
    {
        name: 'slaking',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/289.png',
        },
        types: [{ type: { name: 'normal' } }],
    },
    {
        name: 'shedinja',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/292.png',
        },
        types: [{ type: { name: 'bug' } }, { type: { name: 'ghost' } }],
    },
    {
        name: 'mawile',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/303.png',
        },
        types: [{ type: { name: 'steel' } }, { type: { name: 'fairy' } }],
    },
    {
        name: 'aggron',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/306.png',
        },
        types: [{ type: { name: 'steel' } }, { type: { name: 'rock' } }],
    },
    {
        name: 'medicham',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/308.png',
        },
        types: [{ type: { name: 'fighting' } }, { type: { name: 'psychic' } }],
    },
    {
        name: 'manectric',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/310.png',
        },
        types: [{ type: { name: 'electric' } }],
    },
    {
        name: 'altaria',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/334.png',
        },
        types: [{ type: { name: 'dragon' } }, { type: { name: 'flying' } }],
    },
    {
        name: 'seviper',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/336.png',
        },
        types: [{ type: { name: 'poison' } }],
    },
    {
        name: 'zangoose',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/335.png',
        },
        types: [{ type: { name: 'normal' } }],
    },
    {
        name: 'claydol',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/344.png',
        },
        types: [{ type: { name: 'ground' } }, { type: { name: 'psychic' } }],
    },
    {
        name: 'milotic',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/350.png',
        },
        types: [{ type: { name: 'water' } }],
    },
    {
        name: 'castform',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/351.png',
        },
        types: [{ type: { name: 'normal' } }],
    },
    {
        name: 'banette',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/354.png',
        },
        types: [{ type: { name: 'ghost' } }],
    },
    {
        name: 'tropius',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/357.png',
        },
        types: [{ type: { name: 'grass' } }, { type: { name: 'flying' } }],
    },
    {
        name: 'absol',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/359.png',
        },
        types: [{ type: { name: 'dark' } }],
    },
    {
        name: 'glalie',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/362.png',
        },
        types: [{ type: { name: 'ice' } }],
    },
    {
        name: 'salamence',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/373.png',
        },
        types: [{ type: { name: 'dragon' } }, { type: { name: 'flying' } }],
    },
    {
        name: 'metagross',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/376.png',
        },
        types: [{ type: { name: 'steel' } }, { type: { name: 'psychic' } }],
    },
    {
        name: 'latias',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/380.png',
        },
        types: [{ type: { name: 'dragon' } }, { type: { name: 'psychic' } }],
    },
    {
        name: 'latios',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/381.png',
        },
        types: [{ type: { name: 'dragon' } }, { type: { name: 'psychic' } }],
    },
    {
        name: 'kyogre',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/382.png',
        },
        types: [{ type: { name: 'water' } }],
    },
    {
        name: 'groudon',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/383.png',
        },
        types: [{ type: { name: 'ground' } }],
    },
    {
        name: 'rayquaza',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/384.png',
        },
        types: [{ type: { name: 'dragon' } }, { type: { name: 'flying' } }],
    },
    {
        name: 'jirachi',
        sprites: {
            front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/385.png',
        },
        types: [{ type: { name: 'steel' } }, { type: { name: 'psychic' } }],
    },
];

const allTypes = [
    'all', 'grass', 'fire', 'water', 'electric', 'normal', 'psychic', 'dark', 'fairy',
    'bug', 'ghost', 'steel', 'dragon', 'flying', 'rock', 'ground', 'fighting', 'poison', 'ice'
];

const generations = ['all', 1, 2, 3];

export default function HomeScreen() {
    const [pokemons, setPokemons] = useState([]);
    const [filteredPokemons, setFilteredPokemons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedType, setSelectedType] = useState('all');
    const [selectedGeneration, setSelectedGeneration] = useState('all');
    const [searchText, setSearchText] = useState('');
    const navigation = useNavigation();
    const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

    useEffect(() => {
        setPokemons(staticData);
        setFilteredPokemons(staticData);
        setLoading(false);
    }, []);

    useLayoutEffect(() => {
        navigation.setOptions({
            headerStyle: { backgroundColor: '#EF5350' },
            headerTintColor: '#fff',
            headerRightContainerStyle: { paddingRight: 30 },
            headerRight: () => (
                <TouchableOpacity
                    onPress={() => navigation.navigate('Favoritos')}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={{ padding: 5 }}
                >
                    <AntDesign name="star" size={28} color="#fff" />
                </TouchableOpacity>
            ),
        });
    }, [navigation]);

    function filterPokemons(type, text, generation) {
        let filtered = pokemons;

        if (type !== 'all') {
            filtered = filtered.filter(pokemon =>
                pokemon.types.some(t => t.type.name === type)
            );
        }

        if (generation !== 'all') {
            filtered = filtered.filter(pokemon =>
                pokemon.generation === generation
            );
        }

        if (text.trim() !== '') {
            filtered = filtered.filter(pokemon =>
                pokemon.name.toLowerCase().includes(text.toLowerCase())
            );
        }

        setFilteredPokemons(filtered);
    }

    function onChangeType(type) {
        setSelectedType(type);
        filterPokemons(type, searchText, selectedGeneration);
    }

    function onChangeGeneration(gen) {
        setSelectedGeneration(gen);
        filterPokemons(selectedType, searchText, gen);
    }

    function onChangeSearch(text) {
        setSearchText(text);
        filterPokemons(selectedType, text, selectedGeneration);
    }

    if (loading) {
        return <ActivityIndicator size="large" style={styles.loader} color="#EF5350" />;
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
            <Text style={styles.title}>PokeAgenda</Text>

            <View style={styles.searchContainer}>
                <AntDesign name="search1" size={18} color="#aaa" style={{ marginLeft: 8 }} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Pesquisar Pokémon"
                    value={searchText}
                    onChangeText={onChangeSearch}
                    clearButtonMode="while-editing"
                />
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterContainer}
                contentContainerStyle={{ alignItems: 'center' }}
                bounces={false}
            >
                {generations.map(gen => (
                    <TouchableOpacity
                        key={gen}
                        style={[
                            styles.filterButtonSmall,
                            selectedGeneration === gen && styles.filterButtonSelectedSmall
                        ]}
                        onPress={() => onChangeGeneration(gen)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.filterTextSmall,
                                selectedGeneration === gen && styles.filterTextSelectedSmall
                            ]}
                        >
                            {gen === 'all' ? 'ALL' : `GEN ${gen}`}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterContainer}
                contentContainerStyle={{ alignItems: 'center' }}
                bounces={false}
            >
                {allTypes.map(type => (
                    <TouchableOpacity
                        key={type}
                        style={[
                            styles.filterButton,
                            selectedType === type && styles.filterButtonSelected
                        ]}
                        onPress={() => onChangeType(type)}
                        activeOpacity={0.7}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                selectedType === type && styles.filterTextSelected
                            ]}
                            numberOfLines={1}
                        >
                            {type.toUpperCase()}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <FlatList
                data={filteredPokemons}
                keyExtractor={item => item.name}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Detalhes', { pokemon: item })}
                        onLongPress={() => toggleFavorite(item)}
                    >
                        <PokemonCard pokemon={item} />
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    loader: { flex: 1, justifyContent: 'center' },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#EF5350',
        textAlign: 'center',
        marginVertical: 12,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eee',
        marginHorizontal: 16,
        borderRadius: 20,
        marginBottom: 8,
        height: 36,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        paddingHorizontal: 8,
        color: '#333',
    },
    list: {
        padding: 16,
        paddingBottom: 80,
    },
    filterContainer: {
        maxHeight: 48,
        minHeight: 48,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#fff',
        elevation: 3,
        flexGrow: 0,
    },
    filterButtonSmall: {
        marginRight: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
        backgroundColor: '#f0f0f0',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        height: 26,
        minWidth: 50,
    },
    filterButtonSelectedSmall: {
        backgroundColor: '#E57373',
    },
    filterTextSmall: {
        color: '#666',
        fontWeight: '600',
        fontSize: 11,
    },
    filterTextSelectedSmall: {
        color: '#fff',
    },
    filterButton: {
        marginRight: 10,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#e0e0e0',
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        height: 30,
        minWidth: 60,
    },
    filterButtonSelected: {
        backgroundColor: '#EF5350',
    },
    filterText: {
        color: '#333',
        fontWeight: 'bold',
        fontSize: 12,
    },
    filterTextSelected: {
        color: '#fff',
    },
});
