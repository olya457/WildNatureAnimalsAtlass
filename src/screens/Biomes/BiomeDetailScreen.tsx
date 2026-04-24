import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Background from '../../components/Background/Background';
import NotesInline from '../../components/NotesInline/NotesInline';
import { getBiomeById } from '../../data/biomes';
import { getAnimalsByBiome } from '../../data/animals';
import { getAnimalImage } from '../../assets/images';
import { BiomesStackParamList } from '../../types';
import { COLORS } from '../../utils/theme';
import { useSafeSpacing } from '../../hooks/useSafeSpacing';
import { useApp } from '../../context/AppContext';

type RouteType = RouteProp<BiomesStackParamList, 'BiomeDetail'>;
type NavType = NativeStackNavigationProp<BiomesStackParamList>;

const BiomeDetailScreen = () => {
  const route = useRoute<RouteType>();
  const navigation = useNavigation<NavType>();
  const { top } = useSafeSpacing();
  const { isSaved, toggleSaved } = useApp();
  const biome = getBiomeById(route.params.biomeId);

  if (!biome) {
    return null;
  }

  const animals = getAnimalsByBiome(biome.id);
  const saved = isSaved('biome', biome.id);

  return (
    <Background>
      <View style={[styles.header, { paddingTop: top }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconBtn}
          activeOpacity={0.8}>
          <Text style={styles.backArrow}>{'\u2039'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => toggleSaved('biome', biome.id)}
          style={styles.iconBtn}
          activeOpacity={0.8}>
          <Text style={styles.saveIcon}>{saved ? '\u2665' : '\u2661'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroEmoji}>{biome.emoji}</Text>
        </View>

        <Text style={styles.name}>{biome.name}</Text>
        <Text style={styles.short}>{biome.shortDescription}</Text>

        <Text style={styles.paragraph}>{biome.description}</Text>

        <Section title="Climate">
          <Text style={styles.infoValue}>{biome.climate}</Text>
        </Section>

        <Section title="Where it\u2019s found">
          <Text style={styles.infoValue}>{biome.location}</Text>
        </Section>

        <Section title="Key features">
          {biome.keyFeatures.map((f, i) => (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.bulletDot}>{'\u2022'}</Text>
              <Text style={styles.bulletText}>{f}</Text>
            </View>
          ))}
        </Section>

        <Section title="Conservation threats">
          {biome.conservationThreats.map((t, i) => (
            <View key={i} style={styles.bulletRow}>
              <Text style={styles.bulletWarn}>{'\u26A0'}</Text>
              <Text style={styles.bulletText}>{t}</Text>
            </View>
          ))}
        </Section>

        <Section title={`Species in this biome (${animals.length})`}>
          <View style={styles.animalsRow}>
            {animals.map(a => (
              <TouchableOpacity
                key={a.id}
                onPress={() =>
                  navigation.navigate('BiomeAnimalDetail', { animalId: a.id })
                }
                style={styles.animalCard}
                activeOpacity={0.88}>
                <View style={styles.animalImgBox}>
                  <Image
                    source={getAnimalImage(a.imageKey)}
                    style={styles.animalImg}
                    resizeMode="cover"
                  />
                </View>
                <Text style={styles.animalName} numberOfLines={1}>
                  {a.name}
                </Text>
                <Text style={styles.animalSci} numberOfLines={1}>
                  {a.scientificName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Section>

        <NotesInline
          contextType="biome"
          contextId={biome.id}
          contextLabel={biome.name}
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

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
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
  backArrow: {
    color: '#fff',
    fontSize: 26,
    lineHeight: 28,
    marginTop: -2,
  },
  saveIcon: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 140,
  },
  heroBadge: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: 'rgba(255,215,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,215,0,0.3)',
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  heroEmoji: {
    fontSize: 54,
  },
  name: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: '800',
  },
  short: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: 4,
    marginBottom: 16,
    lineHeight: 20,
  },
  paragraph: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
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
  infoValue: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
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
  animalsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  animalCard: {
    width: '48%',
    marginRight: '2%',
    marginBottom: 14,
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.15)',
  },
  animalImgBox: {
    width: '100%',
    height: 110,
    backgroundColor: 'rgba(60,30,90,0.6)',
  },
  animalImg: {
    width: '100%',
    height: '100%',
  },
  animalName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  animalSci: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontStyle: 'italic',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});

export default BiomeDetailScreen;
