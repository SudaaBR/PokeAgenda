import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
  SafeAreaView,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function DetalhesScreen({ route }) {
  const { pokemon } = route.params || {};
  const types = pokemon?.types || [];
  const abilities = pokemon?.abilities || [];
  const stats = pokemon?.stats || [];
  const weight = pokemon?.weight;
  const height = pokemon?.height;

  if (!pokemon) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={{ color: '#fff' }}>Dados do Pokémon não disponíveis.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.card, { borderColor: getTypeColor(types[0]?.type.name) }]}>
          <View style={[styles.topBar, { backgroundColor: getTypeColor(types[0]?.type.name) }]} />

          <Image
            source={{ uri: pokemon.sprites?.front_default }}
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.name}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </Text>

          {/* Tipos */}
          <View style={styles.typesContainer}>
            {types.map((t, index) => (
              <View
                key={index}
                style={[styles.typeBadge, { backgroundColor: getTypeColor(t.type.name) }]}
              >
                <Text style={styles.typeText}>{t.type.name.toUpperCase()}</Text>
              </View>
            ))}
          </View>

          <View style={styles.separator} />

          {/* Altura e peso */}
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Altura</Text>
              <Text style={styles.infoValue}>{height ? `${height / 10} m` : 'N/A'}</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Peso</Text>
              <Text style={styles.infoValue}>{weight ? `${weight / 10} kg` : 'N/A'}</Text>
            </View>
          </View>

          <View style={styles.separator} />

          {/* Habilidades */}
          <Text style={styles.sectionTitle}>Habilidades</Text>
          <View style={styles.abilitiesContainer}>
            {abilities.length > 0 ? (
              abilities.map((a, index) => (
                <View
                  key={index}
                  style={[styles.abilityBadge, { backgroundColor: getTypeColor(types[0]?.type.name) }]}
                >
                  <Text style={styles.abilityText}>{a.ability.name}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.noDataText}>Nenhuma habilidade disponível.</Text>
            )}
          </View>

          <View style={styles.separator} />

          {/* Stats */}
          <Text style={styles.sectionTitle}>Stats</Text>
          <View style={styles.statsContainer}>
            {stats.length > 0 ? (
              stats.map((s, index) => (
                <View key={index} style={styles.statRow}>
                  <Text style={styles.statName}>{s.stat.name.toUpperCase()}</Text>
                  <View style={styles.statBarBackground}>
                    <View
                      style={[
                        styles.statBarFill,
                        {
                          width: `${(s.base_stat / 150) * 100}%`,
                          backgroundColor: getTypeColor(types[0]?.type.name),
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.statValue}>{s.base_stat}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.noDataText}>Sem stats disponíveis.</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
  };
  return colors[type] || colors.default;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#222831' },
  container: {
    padding: 16,
    alignItems: 'center',
    minHeight: '100%',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222831',
  },
  card: {
    backgroundColor: '#393E46',
    borderRadius: 20,
    padding: 20,
    width: width * 0.9,
    alignItems: 'center',
    borderWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.6,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 8,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 16,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#EEEEEE',
    textTransform: 'capitalize',
  },
  typesContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  typeBadge: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginHorizontal: 6,
  },
  typeText: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: 16,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#222831',
    marginVertical: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  infoBox: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EEEEEE',
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 16,
    color: '#EEEEEE',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#EEEEEE',
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'flex-start',
  },
  abilityBadge: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    marginBottom: 12,
  },
  abilityText: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    fontSize: 14,
  },
  noDataText: {
    color: '#ccc',
    fontStyle: 'italic',
  },
  statsContainer: {
    width: '100%',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statName: {
    color: '#EEEEEE',
    fontWeight: 'bold',
    width: 80,
  },
  statBarBackground: {
    flex: 1,
    height: 14,
    backgroundColor: '#222831',
    borderRadius: 12,
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: 12,
  },
  statValue: {
    width: 40,
    color: '#EEEEEE',
    fontWeight: 'bold',
    textAlign: 'right',
  },
});
