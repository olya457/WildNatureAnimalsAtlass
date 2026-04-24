import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Background from '../../components/Background/Background';
import NoteEditor from '../../components/NoteEditor/NoteEditor';
import { ANIMALS } from '../../data/animals';
import { BIOMES } from '../../data/biomes';
import { GLOSSARY } from '../../data/glossary';
import { FACTS } from '../../data/facts';
import { getAnimalImage } from '../../assets/images';
import { COLORS } from '../../utils/theme';
import {
  Animal,
  AnimalFact,
  Biome,
  GlossaryTerm,
  RootStackParamList,
  StudyNote,
} from '../../types';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';
import { useApp } from '../../context/AppContext';

type Tab = 'notes' | 'bookmarks';
type BookmarksSection = 'animal' | 'biome' | 'term' | 'fact';

const BOOKMARK_TABS: { id: BookmarksSection; title: string; emoji: string }[] = [
  { id: 'animal', title: 'Animals', emoji: '\uD83D\uDC3E' },
  { id: 'biome', title: 'Biomes', emoji: '\uD83C\uDF0D' },
  { id: 'term', title: 'Terms', emoji: '\uD83D\uDCDA' },
  { id: 'fact', title: 'Facts', emoji: '\uD83D\uDCA1' },
];

const formatDate = (ts: number) => {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const MyLibraryScreen = () => {
  const { top, isSmallScreen } = useSafeSpacing();
  const {
    saved,
    savedTotal,
    toggleSaved,
    quizzesCompleted,
    bestScore,
    notes,
  } = useApp();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [tab, setTab] = useState<Tab>('notes');
  const [section, setSection] = useState<BookmarksSection>('animal');
  const [search, setSearch] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<StudyNote | null>(null);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return notes;
    }
    return notes.filter(
      n =>
        n.text.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        (n.contextLabel || '').toLowerCase().includes(q),
    );
  }, [notes, search]);

  const bookmarks = useMemo(() => {
    if (section === 'animal') {
      return ANIMALS.filter(a => saved.animal.includes(a.id));
    }
    if (section === 'biome') {
      return BIOMES.filter(b => saved.biome.includes(b.id));
    }
    if (section === 'term') {
      return GLOSSARY.filter(t => saved.term.includes(t.id));
    }
    return FACTS.filter(f => saved.fact.includes(f.id));
  }, [saved, section]);

  const goLearn = () => {
    navigation.dispatch(
      CommonActions.navigate({ name: 'MainTabs', params: { screen: 'Learn' } }),
    );
  };

  const openNew = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (note: StudyNote) => {
    setEditing(note);
    setEditorOpen(true);
  };

  const renderAnimal = (a: Animal) => (
    <View key={a.id} style={styles.card}>
      <View style={styles.animalImgBox}>
        <Image source={getAnimalImage(a.imageKey)} style={styles.animalImg} />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {a.name}
        </Text>
        <Text style={styles.cardSub} numberOfLines={1}>
          {a.scientificName}
        </Text>
        <Text style={styles.cardStatus}>{a.conservationStatus}</Text>
      </View>
      <TouchableOpacity onPress={() => toggleSaved('animal', a.id)} hitSlop={10}>
        <Text style={styles.savedIcon}>{'\u2665'}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderBiome = (b: Biome) => (
    <View key={b.id} style={styles.card}>
      <View style={styles.emojiBox}>
        <Text style={styles.emojiBig}>{b.emoji}</Text>
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={styles.cardTitle}>{b.name}</Text>
        <Text style={styles.cardSub} numberOfLines={2}>
          {b.shortDescription}
        </Text>
      </View>
      <TouchableOpacity onPress={() => toggleSaved('biome', b.id)} hitSlop={10}>
        <Text style={styles.savedIcon}>{'\u2665'}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderTerm = (t: GlossaryTerm) => (
    <View key={t.id} style={styles.blockCard}>
      <View style={styles.termRow}>
        <Text style={styles.term}>{t.term}</Text>
        <TouchableOpacity onPress={() => toggleSaved('term', t.id)} hitSlop={10}>
          <Text style={styles.savedIcon}>{'\u2665'}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.termDefinition}>{t.definition}</Text>
    </View>
  );

  const renderFact = (f: AnimalFact) => (
    <View key={f.id} style={styles.blockCard}>
      <View style={styles.termRow}>
        <Text style={styles.factTopic}>{f.topic}</Text>
        <TouchableOpacity onPress={() => toggleSaved('fact', f.id)} hitSlop={10}>
          <Text style={styles.savedIcon}>{'\u2665'}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.factText}>{f.text}</Text>
    </View>
  );

  const renderNote = (n: StudyNote) => (
    <TouchableOpacity
      key={n.id}
      activeOpacity={0.88}
      onPress={() => openEdit(n)}
      style={styles.noteCard}>
      {n.title ? (
        <Text style={styles.noteTitle} numberOfLines={1}>
          {n.title}
        </Text>
      ) : null}
      <Text style={styles.noteText} numberOfLines={4}>
        {n.text}
      </Text>
      <View style={styles.noteFooter}>
        {n.contextLabel ? (
          <View style={styles.contextPill}>
            <Text style={styles.contextPillText} numberOfLines={1}>
              {'\uD83D\uDCCE '}{n.contextLabel}
            </Text>
          </View>
        ) : (
          <View style={styles.contextPillFree}>
            <Text style={styles.contextPillTextFree}>{'\uD83D\uDCDD Free'}</Text>
          </View>
        )}
        <Text style={styles.noteDate}>{formatDate(n.updatedAt)}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderBookmark = (item: any) => {
    if (section === 'animal') {
      return renderAnimal(item as Animal);
    }
    if (section === 'biome') {
      return renderBiome(item as Biome);
    }
    if (section === 'term') {
      return renderTerm(item as GlossaryTerm);
    }
    return renderFact(item as AnimalFact);
  };

  const renderHeader = () => (
    <View>
      <Text style={[styles.title, isSmallScreen && styles.titleSmall]}>
        My Library
      </Text>
      <Text style={styles.subtitle}>
        Your personal study notes and saved content
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{notes.length}</Text>
          <Text style={styles.statLabel}>Notes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{savedTotal}</Text>
          <Text style={styles.statLabel}>Saved</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{quizzesCompleted}</Text>
          <Text style={styles.statLabel}>Quizzes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statVal}>{bestScore}%</Text>
          <Text style={styles.statLabel}>Best</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tabBtn, tab === 'notes' && styles.tabBtnActive]}
          onPress={() => setTab('notes')}
          activeOpacity={0.85}>
          <Text style={[styles.tabText, tab === 'notes' && styles.tabTextActive]}>
            {'\uD83D\uDCDD '}Notes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, tab === 'bookmarks' && styles.tabBtnActive]}
          onPress={() => setTab('bookmarks')}
          activeOpacity={0.85}>
          <Text style={[styles.tabText, tab === 'bookmarks' && styles.tabTextActive]}>
            {'\u2665 '}Bookmarks
          </Text>
        </TouchableOpacity>
      </View>

      {tab === 'notes' ? (
        <View>
          <View style={styles.searchWrapper}>
            <Text style={styles.searchIcon}>{'\uD83D\uDD0D'}</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notes"
              placeholderTextColor={COLORS.textMuted}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <TouchableOpacity
            style={styles.newNoteBtn}
            onPress={openNew}
            activeOpacity={0.88}>
            <Text style={styles.newNoteBtnText}>{'+ New Note'}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {BOOKMARK_TABS.map(t => {
            const active = t.id === section;
            return (
              <TouchableOpacity
                key={t.id}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setSection(t.id)}
                activeOpacity={0.85}>
                <Text style={styles.chipEmoji} allowFontScaling={false}>
                  {t.emoji}
                </Text>
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                  allowFontScaling={false}>
                  {t.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}
    </View>
  );

  const renderEmptyNotes = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyEmoji}>{'\uD83D\uDCDD'}</Text>
      <Text style={styles.emptyTitle}>No notes yet</Text>
      <Text style={styles.emptyText}>
        Add your first study note. You can also create notes directly from any
        animal or biome screen.
      </Text>
      <TouchableOpacity
        onPress={openNew}
        style={styles.exploreBtn}
        activeOpacity={0.88}>
        <Text style={styles.exploreText}>Create a note</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyBookmarks = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyEmoji}>{'\u2661'}</Text>
      <Text style={styles.emptyTitle}>Nothing saved yet</Text>
      <Text style={styles.emptyText}>
        Tap the heart icon on any animal, biome, term or fact to keep it here.
      </Text>
      <TouchableOpacity
        onPress={goLearn}
        style={styles.exploreBtn}
        activeOpacity={0.88}>
        <Text style={styles.exploreText}>Start exploring</Text>
      </TouchableOpacity>
    </View>
  );

  const data: any[] = tab === 'notes' ? filteredNotes : bookmarks;

  return (
    <Background>
      <FlatList
        data={data}
        keyExtractor={(_, i) => String(i)}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={tab === 'notes' ? renderEmptyNotes : renderEmptyBookmarks}
        renderItem={({ item }) =>
          tab === 'notes' ? renderNote(item as StudyNote) : renderBookmark(item)
        }
        contentContainerStyle={[styles.list, { paddingTop: top }]}
        showsVerticalScrollIndicator={false}
      />

      <NoteEditor
        visible={editorOpen}
        onClose={() => setEditorOpen(false)}
        contextType="free"
        contextId={null}
        contextLabel={null}
        editing={editing}
      />
    </Background>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 180,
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
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    padding: 10,
    borderRadius: 12,
    marginRight: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  statVal: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    padding: 4,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#1A0B2E',
    fontWeight: '800',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 10,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
  },
  newNoteBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  newNoteBtnText: {
    color: '#1A0B2E',
    fontSize: 14,
    fontWeight: '800',
  },
  chipsRow: {
    paddingVertical: 6,
    paddingBottom: 14,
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
  empty: {
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 30,
  },
  emptyEmoji: {
    fontSize: 54,
    color: COLORS.primary,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptyText: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  exploreBtn: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 24,
  },
  exploreText: {
    color: '#1A0B2E',
    fontSize: 13,
    fontWeight: '800',
  },
  noteCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  noteTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  noteText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  noteFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  contextPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(255,215,0,0.14)',
    maxWidth: '70%',
  },
  contextPillText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  contextPillFree: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(157,78,221,0.18)',
  },
  contextPillTextFree: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  noteDate: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  animalImgBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(60,30,90,0.6)',
  },
  animalImg: {
    width: '100%',
    height: '100%',
  },
  emojiBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: 'rgba(255,215,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiBig: {
    fontSize: 30,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  cardSub: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 2,
  },
  cardStatus: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },
  blockCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  termRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  term: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
  },
  termDefinition: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  factTopic: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  factText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  savedIcon: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '700',
  },
});

export default MyLibraryScreen;
