import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MODELS } from '@/data/catalog';
import { UI } from '@/constants/ui';
import type { Metadata } from 'expo-router/server';

export function generateMetadata(): Metadata {
  return { title: 'Choose a car — Fitment index', description: 'Five exact cars, US and EU rules.' };
}

type Region = 'us' | 'eu';
const RULES: Record<Region, string> = {
  us: 'NHTSA vPIC · eBay Browse · USD · miles · tax at checkout',
  eu: 'Type approval · eBay EU · EUR · km · VAT and GPSR',
};

export default function VehicleScreen() {
  const router = useRouter();
  const [region, setRegion] = useState<Region>('us');
  const open = (key: string) => router.push({ pathname: '/parts', params: { model: key, region } });

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>02 / 04 · VEHICLE</Text>
      <Text style={styles.title}>One config, not a name</Text>
      <Text style={styles.rules}>{RULES[region]}</Text>

      <View style={styles.toggle}>
        {(['us', 'eu'] as Region[]).map((r) => (
          <Pressable
            key={r}
            testID={`region-${r}`}
            onPress={() => setRegion(r)}
            style={[styles.chip, region === r && styles.chipOn]}
          >
            <Text style={[styles.chipText, region === r && styles.chipTextOn]}>{r.toUpperCase()}</Text>
          </Pressable>
        ))}
        <Text style={styles.toggleNote}>JP later</Text>
      </View>

      <View style={styles.grid}>
        {MODELS.filter((m) => region === 'us' ? m.region === 'us' || m.key === 'golf' : m.region === 'eu' || m.key === 'civic')
          .map((m) => (
            <Pressable key={m.key} testID={`model-${m.key}`} style={styles.card} onPress={() => open(m.key)}>
              <Image source={m.photo} style={styles.photo} contentFit="cover" />
              <Text style={styles.name}>{m.make} {m.model}</Text>
              <Text style={styles.meta}>{m.generation}</Text>
              <Text style={styles.strength}>{m.strength}</Text>
            </Pressable>
          ))}
      </View>
      <Text style={styles.foot}>Real CC photos · fleet notes from the owner brief · part numbers sourced where a catalogue confirms fitment</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: UI.paper },
  content: { padding: 24, gap: 12, maxWidth: 800, alignSelf: 'center', width: '100%' },
  kicker: { fontSize: 11, letterSpacing: 1.4, color: UI.muted },
  title: { fontSize: 26, fontWeight: '600', color: UI.ink },
  rules: { fontSize: 12, color: UI.muted },
  toggle: { flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 4 },
  chip: { borderWidth: 1, borderColor: UI.line, borderRadius: 3, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: UI.panel },
  chipOn: { borderColor: UI.accent, backgroundColor: UI.accentBg },
  chipText: { fontSize: 11, color: UI.muted },
  chipTextOn: { color: UI.accent, fontWeight: '600' },
  toggleNote: { fontSize: 10, color: UI.muted, marginLeft: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 8 },
  card: { width: '47%', minWidth: 150, backgroundColor: UI.panel, borderWidth: 1, borderColor: UI.line, borderRadius: 3, padding: 8, gap: 3 },
  photo: { width: '100%', height: 92, borderRadius: 2, backgroundColor: UI.line },
  name: { fontSize: 13, fontWeight: '600', color: UI.ink, marginTop: 4 },
  meta: { fontSize: 11, color: UI.muted },
  strength: { fontSize: 10, color: UI.accent },
  foot: { fontSize: 10, color: UI.muted, marginTop: 8 },
});
