import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface TechItem {
  emoji: string;
  name: string;
  description: string;
  color: string;
  url: string;
}

const techStack: TechItem[] = [
  {
    emoji: '⚛️',
    name: 'React Native',
    description: 'Framework UI mobile cross-platform',
    color: '#61dafb',
    url: 'https://reactnative.dev',
  },
  {
    emoji: '🚀',
    name: 'Expo',
    description: 'Plateforme de développement simplifiée',
    color: '#000020',
    url: 'https://expo.dev',
  },
  {
    emoji: '🗂️',
    name: 'Expo Router',
    description: 'Navigation basée sur les fichiers',
    color: '#6366f1',
    url: 'https://expo.github.io/router',
  },
  {
    emoji: '💨',
    name: 'Reanimated',
    description: 'Animations fluides et performantes',
    color: '#f59e0b',
    url: 'https://docs.swmansion.com/react-native-reanimated/',
  },
  {
    emoji: '🩵',
    name: 'TypeScript',
    description: 'JavaScript typé pour plus de robustesse',
    color: '#3178c6',
    url: 'https://www.typescriptlang.org',
  },
];

interface Feature {
  emoji: string;
  title: string;
  desc: string;
}

const features: Feature[] = [
  { emoji: '🎨', title: 'Thème Sombre/Clair', desc: 'Adapté automatiquement au système' },
  { emoji: '🔔', title: 'Priorités', desc: 'Faible, Moyen ou Élevé par tâche' },
  { emoji: '📊', title: 'Progression', desc: 'Barre de progression en temps réel' },
  { emoji: '🔍', title: 'Filtres', desc: 'Voir toutes, en cours ou terminées' },
  { emoji: '✨', title: 'Animations', desc: 'Micro-animations sur chaque interaction' },
  { emoji: '🗑️', title: 'Suppression', desc: 'Avec confirmation pour éviter les erreurs' },
];

function TechCard({ item, isDark }: { item: TechItem; isDark: boolean }) {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={() => Linking.openURL(item.url)}
      style={[
        styles.techCard,
        isDark ? styles.cardDark : styles.cardLight,
        pressed && styles.cardPressed,
        { borderLeftColor: item.color, borderLeftWidth: 4 },
      ]}>
      <Text style={styles.techEmoji}>{item.emoji}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.techName, isDark ? styles.textDark : styles.textLight]}>
          {item.name}
        </Text>
        <Text style={isDark ? styles.textMutedDark : styles.textMutedLight}>
          {item.description}
        </Text>
      </View>
      <Text style={{ color: item.color, fontSize: 18 }}>→</Text>
    </TouchableOpacity>
  );
}

function FeatureCard({ item, isDark }: { item: Feature; isDark: boolean }) {
  return (
    <View
      style={[
        styles.featureCard,
        isDark ? styles.cardDark : styles.cardLight,
      ]}>
      <Text style={styles.featureEmoji}>{item.emoji}</Text>
      <Text style={[styles.featureTitle, isDark ? styles.textDark : styles.textLight]}>
        {item.title}
      </Text>
      <Text style={[styles.featureDesc, isDark ? styles.textMutedDark : styles.textMutedLight]}>
        {item.desc}
      </Text>
    </View>
  );
}

export default function ExploreScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <SafeAreaView style={[styles.safe, isDark ? styles.bgDark : styles.bgLight]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>

        {/* Hero Section */}
        <View style={[styles.hero, isDark ? styles.heroDark : styles.heroLight]}>
          <Text style={styles.heroEmoji}>📱</Text>
          <Text style={styles.heroTitle}>MonApp Expo</Text>
          <Text style={styles.heroSub}>
            Une application Todo moderne et élégante construite avec React Native & Expo
          </Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>v1.0.0</Text>
          </View>
        </View>

        {/* Features Grid */}
        <Text style={[styles.sectionTitle, isDark ? styles.textDark : styles.textLight]}>
          ✨ Fonctionnalités
        </Text>
        <View style={styles.featureGrid}>
          {features.map(f => (
            <FeatureCard key={f.title} item={f} isDark={isDark} />
          ))}
        </View>

        {/* Tech Stack */}
        <Text style={[styles.sectionTitle, isDark ? styles.textDark : styles.textLight]}>
          🛠️ Technologies utilisées
        </Text>
        <View style={styles.techList}>
          {techStack.map(t => (
            <TechCard key={t.name} item={t} isDark={isDark} />
          ))}
        </View>

        {/* Info Card */}
        <View style={[styles.infoCard, isDark ? styles.cardDark : styles.cardLight]}>
          <Text style={styles.infoEmoji}>💡</Text>
          <Text style={[styles.infoTitle, isDark ? styles.textDark : styles.textLight]}>
            Apprendre React Native
          </Text>
          <Text style={[styles.infoText, isDark ? styles.textMutedDark : styles.textMutedLight]}>
            Cette application a été créée dans le cadre du cours SDDI4 - S2. Elle illustre les
            concepts fondamentaux de React Native : composants, état, animations, navigation,
            thèmes sombre/clair et gestion des données.
          </Text>
          <TouchableOpacity
            style={styles.docsButton}
            onPress={() => Linking.openURL('https://docs.expo.dev')}
            activeOpacity={0.85}>
            <Text style={styles.docsButtonText}>📚 Documentation Expo</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={[styles.footer, isDark ? styles.textMutedDark : styles.textMutedLight]}>
          Fait avec ❤️ • SDDI4 React Native
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  bgDark: { backgroundColor: '#0f172a' },
  bgLight: { backgroundColor: '#f8fafc' },

  textDark: { color: '#f1f5f9' },
  textLight: { color: '#1e293b' },
  textMutedDark: { color: '#64748b', fontSize: 14, lineHeight: 20 },
  textMutedLight: { color: '#94a3b8', fontSize: 14, lineHeight: 20 },

  scroll: { paddingBottom: 40 },

  hero: {
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  heroDark: { backgroundColor: '#161f30' },
  heroLight: { backgroundColor: '#eef2ff' },
  heroEmoji: { fontSize: 64, marginBottom: 12 },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#6366f1',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
    marginBottom: 16,
  },
  versionBadge: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  versionText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 4,
  },

  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 10,
    marginBottom: 24,
  },
  featureCard: {
    width: '46%',
    marginHorizontal: '2%',
    borderRadius: 16,
    padding: 16,
    alignItems: 'flex-start',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  featureEmoji: { fontSize: 28, marginBottom: 2 },
  featureTitle: { fontSize: 14, fontWeight: '700' },
  featureDesc: { fontSize: 12, lineHeight: 17 },

  techList: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 24,
  },
  techCard: {
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  cardDark: { backgroundColor: '#1e293b' },
  cardLight: { backgroundColor: '#ffffff' },
  cardPressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  techEmoji: { fontSize: 28 },
  techName: { fontSize: 15, fontWeight: '700', marginBottom: 2 },

  infoCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 20,
  },
  infoEmoji: { fontSize: 32 },
  infoTitle: { fontSize: 18, fontWeight: '700' },
  infoText: { lineHeight: 22 },
  docsButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  docsButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  footer: {
    textAlign: 'center',
    fontSize: 13,
    paddingHorizontal: 20,
  },
});
