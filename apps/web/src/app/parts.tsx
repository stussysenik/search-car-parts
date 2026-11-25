import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MODELS, PART_IMAGES, modelByKey } from '@/data/catalog';
import { UI } from '@/constants/ui';
import type { Metadata } from 'expo-router/server';

export function generateMetadata(): Metadata {
  return { title: 'Factory parts — Fitment index', description: 'OEM numbers by car, with fitment status.' };
}

export default function PartsScreen() {
  const { model, region } = useLocalSearchParams<{ model?: string; region?: string }>();
  const router = useRouter();
  const car = modelByKey(model);
  const market = region === 'eu' ? 'EU · EUR · km' : 'US · USD · miles';

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>03 / 04 · PARTS · {market}</Text>
      <Text style={styles.title}>{car.make} {car.model}</Text>
      <Text style={styles.sub}>{car.year} · {car.generation}</Text>

      <Image source={car.photo} style={styles.hero} contentFit="cover" />

      <View style={styles.table}>
        <View style={styles.head}>
          <Text style={styles.headPart}>Part</Text>
          <Text style={styles.headNum}>OEM</Text>
          <Text style={styles.headNum}>Quote</Text>
        </View>
        {car.parts.map((p) => (
          <Pressable
            key={p.oem}
            testID={`part-${p.key}`}
            style={styles.row}
            onPress={() => router.push({
              pathname: '/offers',
              params: { model: car.key, part: p.oem, region: region ?? car.region },
            })}
          >
            <Image source={PART_IMAGES[p.key]} style={styles.thumb} contentFit="cover" />
            <View style={styles.nameCol}>
              <Text style={styles.partName}>{p.name}</Text>
              <Text style={styles.fit}>Fits {p.fit}{p.verified ? ' · catalogue checked' : ' · unverified'}</Text>
            </View>
            <Text style={styles.oem}>{p.oem}</Text>
            <Text style={styles.quote}>On request</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.foot}>
        Real part photography, type-level not model-specific · prices need a seller API ·
        two OEM numbers link to a public catalogue
      </Text>
      <Pressable style={styles.back} testID="back-to-models" onPress={() => router.push('/vehicle')}>
        <Text style={styles.backText}>Change model · {MODELS.length} in catalog</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: UI.paper },
  content: { padding: 24, gap: 12, maxWidth: 800, alignSelf: 'center', width: '100%' },
  kicker: { fontSize: 11, letterSpacing: 1.2, color: UI.muted },
  title: { fontSize: 26, fontWeight: '600', color: UI.ink },
  sub: { fontSize: 12, color: UI.muted },
  hero: { width: '100%', height: 150, borderRadius: 3, backgroundColor: UI.line },
  table: { borderWidth: 1, borderColor: UI.line, backgroundColor: UI.panel },
  head: { flexDirection: 'row', padding: 8, borderBottomWidth: 1, borderBottomColor: UI.line },
  headPart: { flex: 2, fontSize: 10, color: UI.muted },
  headNum: { flex: 1, fontSize: 10, color: UI.muted, textAlign: 'right' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 8, borderBottomWidth: 1, borderBottomColor: UI.line },
  thumb: { width: 44, height: 44, borderRadius: 2, backgroundColor: UI.line },
  nameCol: { flex: 2, gap: 2 },
  partName: { fontSize: 12, color: UI.ink },
  fit: { fontSize: 10, color: UI.muted },
  oem: { flex: 1, fontSize: 10, color: UI.ink, textAlign: 'right', fontFamily: 'monospace' },
  quote: { flex: 1, fontSize: 10, color: UI.warn, textAlign: 'right' },
  foot: { fontSize: 10, color: UI.muted },
  back: { borderWidth: 1, borderColor: UI.line, padding: 12, alignItems: 'center', borderRadius: 3, backgroundColor: UI.panel },
  backText: { fontSize: 12, color: UI.accent },
});
