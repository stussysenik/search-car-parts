import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MODELS, PART_IMAGES, modelByKey } from '@/data/catalog';
import { UI } from '@/constants/ui';

export default function OffersScreen() {
  const { model, part, region } = useLocalSearchParams<{
    model?: string; part?: string; region?: string;
  }>();
  const router = useRouter();
  const car = modelByKey(model);
  const found = car.parts.find((p) => p.oem === part) ?? car.parts[0];
  const market = region === 'eu' ? 'EU · EUR · km · VAT included' : 'US · USD · miles · tax at checkout';

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>04 / 04 · OFFERS · {market}</Text>
      <Text style={styles.title}>{found.name}</Text>
      <Text style={styles.oem}>{found.oem}</Text>

      <Image source={PART_IMAGES[found.key]} style={styles.photo} contentFit="cover" />

      <View style={styles.empty} testID="offers-empty">
        <Text style={styles.emptyTitle}>No live offers yet</Text>
        <Text style={styles.emptyBody}>
          eBay Browse needs client credentials. None are configured, so this build shows no
          prices rather than inventing them.
        </Text>
        <View style={styles.source}>
          <Text style={styles.sourceMark}>e</Text>
          <Text style={styles.sourceName}>eBay Browse · unavailable</Text>
          <Text style={styles.sourceReason}>credentials missing</Text>
        </View>
        <View style={styles.source}>
          <Text style={styles.sourceMark}>O</Text>
          <Text style={styles.sourceName}>OpenStreetMap · ready</Text>
          <Text style={styles.sourceReason}>distance after seller list</Text>
        </View>
      </View>

      <Pressable style={styles.back} testID="back-to-parts" onPress={() => router.back()}>
        <Text style={styles.backText}>Back to part list</Text>
      </Pressable>
      <Text style={styles.foot}>
        Cache keeps decoded vehicles and licensed photos across searches · {MODELS.length} models seeded
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: UI.paper },
  content: { padding: 24, gap: 12, maxWidth: 800, alignSelf: 'center', width: '100%' },
  kicker: { fontSize: 11, letterSpacing: 1.2, color: UI.muted },
  title: { fontSize: 24, fontWeight: '600', color: UI.ink },
  oem: { fontSize: 12, color: UI.accent, fontFamily: 'monospace' },
  photo: { width: '100%', height: 180, borderRadius: 3, backgroundColor: UI.line },
  empty: { backgroundColor: UI.panel, borderWidth: 1, borderColor: UI.line, padding: 16, gap: 10 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: UI.ink },
  emptyBody: { fontSize: 13, lineHeight: 19, color: UI.muted },
  source: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 10 },
  sourceMark: { width: 22, height: 22, borderRadius: 2, backgroundColor: UI.accentBg, color: UI.accent, textAlign: 'center', fontSize: 12 },
  sourceName: { flex: 1, fontSize: 12, color: UI.ink },
  sourceReason: { fontSize: 10, color: UI.warn },
  back: { borderWidth: 1, borderColor: UI.line, padding: 12, alignItems: 'center', borderRadius: 3, backgroundColor: UI.panel },
  backText: { fontSize: 12, color: UI.accent },
  foot: { fontSize: 10, color: UI.muted },
});
