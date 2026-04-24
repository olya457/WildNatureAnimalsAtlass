import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Background from '../../components/Background/Background';
import AnimalCard from '../../components/AnimalCard/AnimalCard';
import { ANIMALS } from '../../data/animals';
import { COLORS } from '../../utils/theme';
import { AnimalCategory, LearnStackParamList } from '../../types';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';

type NavProp = NativeStackNavigationProp<LearnStackParamList, 'LearnList'>;

const CATEGORIES: Array<'All' | AnimalCategory> = ['All', 'Mammals', 'Birds', 'Reptiles'];

const LearnScreen = () => {
  const navigation = useNavigation<NavProp>();
  const { top, isSmallScreen } = useSafeSpacing();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | AnimalCategory>('All');

  const filtered = useMemo(() => {
    return ANIMALS.filter(a => {
      const matchCategory = category === 'All' || a.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        q === '' ||
        a.name.toLowerCase().includes(q) ||
        a.scientificName.toLowerCase().includes(q) ||
        a.region.toLowerCase().includes(q) ||
        a.habitat.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [search, category]);

  const openAnimal = (id: string) => {
    navigation.navigate('AnimalDetail', { animalId: id });
  };

  const stats = useMemo(() => {
    const mammals = ANIMALS.filter(a => a.category === 'Mammals').length;
    const birds = ANIMALS.filter(a => a.category === 'Birds').length;
    const reptiles = ANIMALS.filter(a => a.category === 'Reptiles').length;
    return { mammals, birds, reptiles };
  }, []);

  return (
    <Background>
      <View style={[styles.container, { paddingTop: top }]}>
        <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>
          Learn Wildlife
        </Text>
        <Text style={styles.subtitle}>
          Discover species, biology, and conservation facts
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>{'\uD83D\uDC3E'}</Text>
            <Text style={styles.statValue}>{stats.mammals}</Text>
            <Text style={styles.statLabel}>Mammals</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>{'\uD83E\uDD85'}</Text>
            <Text style={styles.statValue}>{stats.birds}</Text>
            <Text style={styles.statLabel}>Birds</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>{'\uD83E\uDD8E'}</Text>
            <Text style={styles.statValue}>{stats.reptiles}</Text>
            <Text style={styles.statLabel}>Reptiles</Text>
          </View>
        </View>

        <View style={styles.searchWrapper}>
          <Text style={styles.searchIcon}>{'\uD83D\uDD0D'}</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, region or habitat"
            placeholderTextColor={COLORS.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.chipsWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.chip,
                  category === cat && styles.chipActive,
                ]}
                onPress={() => setCategory(cat)}
                activeOpacity={0.8}>
                <Text
                  style={[styles.chipText, category === cat && styles.chipTextActive]}
                  numberOfLines={1}
                  allowFontScaling={false}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {filtered.length === 0 ? (
          <View style={styles.emptyWrapper}>
            <Text style={styles.emptyText}>No animals match your search</Text>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.cardWrapper}>
                <AnimalCard animal={item} onPress={() => openAnimal(item.id)} />
              </View>
            )}
          />
        )}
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
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    padding: 10,
    borderRadius: 14,
    alignItems: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  statEmoji: {
    fontSize: 20,
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
  },
  chipsWrapper: {
    marginBottom: 6,
  },
  chipsRow: {
    paddingVertical: 6,
    paddingRight: 16,
    alignItems: 'center',
  },
  chip: {
    height: 42,
    minWidth: 88,
    paddingHorizontal: 20,
    borderRadius: 21,
    marginRight: 8,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  chipTextActive: {
    color: '#1A0B2E',
    fontWeight: '800',
  },
  list: {
    paddingBottom: 180,
    paddingTop: 8,
  },
  row: {
    justifyContent: 'space-between',
    gap: 10,
  },
  cardWrapper: {
    flex: 1,
    maxWidth: '49%',
  },
  emptyWrapper: {
    alignItems: 'center',
    marginTop: 30,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});

export default LearnScreen;
