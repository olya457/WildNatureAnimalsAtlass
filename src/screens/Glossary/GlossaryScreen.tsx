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
import Background from '../../components/Background/Background';
import { GLOSSARY, GLOSSARY_CATEGORIES } from '../../data/glossary';
import { GlossaryTerm } from '../../types';
import { COLORS } from '../../utils/theme';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';
import { useApp } from '../../context/AppContext';

type CatId = (typeof GLOSSARY_CATEGORIES)[number]['id'];

const GlossaryScreen = () => {
  const { top, isSmallScreen } = useSafeSpacing();
  const { isSaved, toggleSaved } = useApp();
  const [cat, setCat] = useState<CatId>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let list = GLOSSARY;
    if (cat !== 'All') {
      list = list.filter(t => t.category === cat);
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        t =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q),
      );
    }
    return list;
  }, [cat, search]);

  const renderItem = ({ item }: { item: GlossaryTerm }) => {
    const saved = isSaved('term', item.id);
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text style={styles.term}>{item.term}</Text>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
        <Text style={styles.definition}>{item.definition}</Text>
        <View style={styles.exampleCard}>
          <Text style={styles.exampleLabel}>
            {'\uD83D\uDCDD '}Example
          </Text>
          <Text style={styles.exampleText}>{item.example}</Text>
        </View>
        <TouchableOpacity
          style={[styles.saveBtn, saved && styles.saveBtnActive]}
          onPress={() => toggleSaved('term', item.id)}
          activeOpacity={0.85}>
          <Text style={[styles.saveText, saved && styles.saveTextActive]}>
            {saved ? 'Saved' : 'Save term'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Background>
      <View style={[styles.container, { paddingTop: top }]}>
        <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>
          Glossary
        </Text>
        <Text style={styles.subtitle}>
          Key biology, ecology and conservation terms explained
        </Text>

        <View style={styles.searchWrapper}>
          <Text style={styles.searchIcon}>{'\uD83D\uDD0D'}</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search terms"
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
            {GLOSSARY_CATEGORIES.map(c => {
              const active = cat === c.id;
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setCat(c.id)}
                  activeOpacity={0.85}>
                  <Text style={styles.chipEmoji} allowFontScaling={false}>
                    {c.emoji}
                  </Text>
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                    numberOfLines={1}
                    allowFontScaling={false}>
                    {c.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={t => t.id}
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
    marginBottom: 14,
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
    marginBottom: 8,
  },
  chipsRow: {
    paddingVertical: 6,
    paddingRight: 16,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 21,
    marginRight: 8,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipEmoji: {
    fontSize: 15,
    marginRight: 7,
    lineHeight: 18,
  },
  chipText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '700',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  chipTextActive: {
    color: '#1A0B2E',
    fontWeight: '800',
  },
  list: {
    paddingBottom: 180,
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  term: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '800',
    flex: 1,
    marginRight: 8,
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(255,215,0,0.15)',
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  definition: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
  },
  exampleCard: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  exampleLabel: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: 0.4,
  },
  exampleText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
    fontStyle: 'italic',
  },
  saveBtn: {
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBtnActive: {
    backgroundColor: COLORS.primary,
  },
  saveText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  saveTextActive: {
    color: '#1A0B2E',
  },
});

export default GlossaryScreen;
