import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Background from '../../components/Background/Background';
import { BIOMES } from '../../data/biomes';
import { ANIMALS } from '../../data/animals';
import { Biome, BiomesStackParamList } from '../../types';
import { COLORS } from '../../utils/theme';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';

type NavType = NativeStackNavigationProp<BiomesStackParamList, 'BiomesList'>;

const BiomesScreen = () => {
  const navigation = useNavigation<NavType>();
  const { top, isSmallScreen } = useSafeSpacing();

  const countForBiome = (id: Biome['id']) =>
    ANIMALS.filter(a => a.biome === id).length;

  const renderItem = ({ item }: { item: Biome }) => {
    const count = countForBiome(item.id);
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('BiomeDetail', { biomeId: item.id })}>
        <View style={styles.emojiBox}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.short} numberOfLines={2}>
            {item.shortDescription}
          </Text>
          <Text style={styles.count}>{count} species</Text>
        </View>
        <Text style={styles.chevron}>{'\u203A'}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Background>
      <View style={[styles.container, { paddingTop: top }]}>
        <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>
          World Biomes
        </Text>
        <Text style={styles.subtitle}>
          Explore the major ecosystems that shape life on Earth
        </Text>

        <FlatList
          data={BIOMES}
          keyExtractor={b => b.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 10,
  },
  titleSmall: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  list: {
    paddingBottom: 180,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  emojiBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,215,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  emoji: {
    fontSize: 28,
  },
  name: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
  },
  short: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 3,
    lineHeight: 17,
  },
  count: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
  },
  chevron: {
    color: COLORS.textMuted,
    fontSize: 22,
    marginLeft: 6,
  },
});

export default BiomesScreen;
