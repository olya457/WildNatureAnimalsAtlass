import React from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Background from '../../components/Background/Background';
import NotesInline from '../../components/NotesInline/NotesInline';
import { getAnimalById } from '../../data/animals';
import { getBiomeById } from '../../data/biomes';
import { getAnimalImage } from '../../assets/images';
import { COLORS } from '../../utils/theme';
import { LearnStackParamList } from '../../types';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';
import { useApp } from '../../context/AppContext';

type RouteType = RouteProp<LearnStackParamList, 'AnimalDetail'>;
type NavType = NativeStackNavigationProp<LearnStackParamList>;

const statusColor = (status: string) => {
  if (status === 'Least Concern') {
    return COLORS.success;
  }
  if (status === 'Near Threatened' || status === 'Vulnerable') {
    return COLORS.primary;
  }
  return COLORS.error;
};

const AnimalDetailScreen = () => {
  const route = useRoute<RouteType>();
  const navigation = useNavigation<NavType>();
  const { top } = useSafeSpacing();
  const { isSaved, toggleSaved } = useApp();
  const animal = getAnimalById(route.params.animalId);

  if (!animal) {
    return null;
  }

  const saved = isSaved('animal', animal.id);
  const biome = getBiomeById(animal.biome);

  const share = async () => {
    try {
      await Share.share({
        message: `${animal.name} (${animal.scientificName}) \u2014 ${animal.description}`,
      });
    } catch {}
  };

  return (
    <Background>
      <View style={[styles.header, { paddingTop: top }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconBtn}
          activeOpacity={0.8}>
          <Text style={styles.iconText}>{'\u2039'}</Text>
        </TouchableOpacity>
        <View style={styles.rightBtns}>
          <TouchableOpacity onPress={share} style={styles.iconBtn} activeOpacity={0.8}>
            <Text style={styles.iconSmall}>{'\u2197'}</Text>
          </TouchableOpacity>
          <View style={{ width: 10 }} />
          <TouchableOpacity
            onPress={() => toggleSaved('animal', animal.id)}
            style={styles.iconBtn}
            activeOpacity={0.8}>
            <Text style={styles.iconSmall}>{saved ? '\u2665' : '\u2661'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroImageBox}>
          <Image
            source={getAnimalImage(animal.imageKey)}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.name}>{animal.name}</Text>
        <Text style={styles.scientific}>{animal.scientificName}</Text>

        <View style={styles.badgesRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{animal.category}</Text>
          </View>
          {biome ? (
            <View style={styles.badge}>
              <Text style={styles.badgeEmoji}>{biome.emoji}</Text>
              <Text style={styles.badgeText}>{biome.name}</Text>
            </View>
          ) : null}
          <View
            style={[
              styles.statusBadge,
              { borderColor: statusColor(animal.conservationStatus) },
            ]}>
            <Text
              style={[
                styles.statusText,
                { color: statusColor(animal.conservationStatus) },
              ]}>
              {animal.conservationStatus}
            </Text>
          </View>
        </View>

        <Text style={styles.description}>{animal.description}</Text>

        <Section title="Quick Facts">
          <FactRow label="Diet" value={animal.diet} />
          <FactRow label="Lifespan" value={animal.lifespan} />
          <FactRow label="Size" value={animal.size} />
          <FactRow label="Weight" value={animal.weight} />
          <FactRow label="Region" value={animal.region} />
        </Section>

        <Section title="Taxonomy">
          <FactRow label="Kingdom" value={animal.taxonomy.kingdom} />
          <FactRow label="Phylum" value={animal.taxonomy.phylum} />
          <FactRow label="Class" value={animal.taxonomy.class} />
          <FactRow label="Order" value={animal.taxonomy.order} />
          <FactRow label="Family" value={animal.taxonomy.family} />
        </Section>

        <Section title="Adaptations">
          {animal.adaptations.map((a, i) => (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.bulletDot}>{'\u2022'}</Text>
              <Text style={styles.bulletText}>{a}</Text>
            </View>
          ))}
        </Section>

        <Section title="Behavior">
          <Text style={styles.paragraph}>{animal.behavior}</Text>
        </Section>

        <Section title="Threats">
          {animal.threats.map((t, i) => (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.bulletWarn}>{'\u26A0'}</Text>
              <Text style={styles.bulletText}>{t}</Text>
            </View>
          ))}
        </Section>

        <Section title="Did You Know">
          {animal.interestingFacts.map((f, i) => (
            <View key={i} style={styles.factCard}>
              <Text style={styles.factEmoji}>{'\uD83D\uDCA1'}</Text>
              <Text style={styles.bulletText}>{f}</Text>
            </View>
          ))}
        </Section>

        <NotesInline
          contextType="animal"
          contextId={animal.id}
          contextLabel={animal.name}
        />
      </ScrollView>
    </Background>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const FactRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.factRow}>
    <Text style={styles.factLabel}>{label}</Text>
    <Text style={styles.factValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  rightBtns: {
    flexDirection: 'row',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: '#fff',
    fontSize: 26,
    lineHeight: 28,
    marginTop: -2,
  },
  iconSmall: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 140,
  },
  heroImageBox: {
    width: '100%',
    height: 240,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: COLORS.cardBg,
    marginBottom: 14,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: '800',
  },
  scientific: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  badgeEmoji: {
    fontSize: 12,
    marginRight: 4,
  },
  badgeText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 14,
    borderWidth: 1.5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
  },
  description: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 14,
  },
  section: {
    marginTop: 22,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: 0.4,
  },
  factRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  factLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  factValue: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  bulletDot: {
    color: COLORS.primary,
    fontSize: 16,
    marginRight: 10,
    marginTop: -2,
  },
  bulletWarn: {
    color: COLORS.error,
    fontSize: 14,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
  paragraph: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
  },
  factCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.cardBg,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
    marginBottom: 10,
  },
  factEmoji: {
    fontSize: 16,
    marginRight: 10,
  },
});

export default AnimalDetailScreen;
