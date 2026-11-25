import { Image } from 'expo-image';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MODELS, PART_IMAGES, modelByKey } from '@/data/catalog';
import { buyLinks } from '@/data/buy-links';
import { UI } from '@/constants/ui';
import type { Metadata } from 'expo-router/server';

export function generateMetadata(): Metadata {
  return { title: 'Find this part — Fitment index', description: 'Open the exact OEM number at a marketplace.' };
}

export default function OffersScreen() {
  const { model, part, region } = useLocalSearchParams<{
    model?: string; part?: string; region?: string;
  }>();
  const router = useRouter();
  const car = modelByKey(model);
  const market = region === 'eu' ? 'EU · EUR · km · VAT at seller' : 'US · USD · miles · tax at checkout';
  const found = car.parts.find((p) => p.oem === part) ?? car.parts[0];
  const links = buyLinks(found.oem, region === 'eu' ? 'eu' : 'us');

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>04 / 04 · OFFERS · {market}</Text>
      <Text style={styles.title}>{found.name}</Text>
      <Text style={styles.oem}>{found.oem} · {found.verified ? 'catalogue checked' : 'unverified'}</Text>

      <Image source={PART_IMAGES[found.key]} style={styles.photo} contentFit="cover" />

      <View style={styles.panel} testID="offers-links">
        <Text style={styles.panelTitle}>Find this exact number</Text>
        <Text style={styles.panelBody}>
          No seller API is connected, so this build shows no prices. Each link opens the OEM
          number at a marketplace. Price, stock and delivery are read there, not invented here.
        </Text>
        {links.map((link, i) => (
          <Link key={link.label} href={link.url} asChild>
            <Pressable style={styles.link} testID={`buy-${i}`}>
              <Text style={styles.linkLabel}>{link.label} →</Text>
              <Text style={styles.linkNote}>{link.note}</Text>
            </Pressable>
          </Link>
        ))}
        {found.source ? (
          <Link href={found.source} asChild>
            <Pressable style={styles.link} testID="buy-catalogue">
              <Text style={styles.linkLabel}>OEM catalogue →</Text>
              <Text style={styles.linkNote}>fitment confirmed at source</Text>
            </Pressable>
          </Link>
        ) : null}
      </View>

      <Pressable style={styles.back} testID="back-to-parts" onPress={() => router.back()}>
        <Text style={styles.backText}>Back to part list</Text>
      </Pressable>
      <Text style={styles.foot}>
        Local cache keeps photos and decoded vehicles across searches · {MODELS.length} models seeded
        · verify fitment before buying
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
  panel: { backgroundColor: UI.panel, borderWidth: 1, borderColor: UI.line, padding: 16, gap: 10 },
  panelTitle: { fontSize: 16, fontWeight: '600', color: UI.ink },
  panelBody: { fontSize: 13, lineHeight: 19, color: UI.muted },
  link: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderTopWidth: 1, borderTopColor: UI.line, paddingVertical: 12, gap: 8 },
  linkLabel: { fontSize: 13, color: UI.accent, fontWeight: '600' },
  linkNote: { fontSize: 10, color: UI.muted },
  back: { borderWidth: 1, borderColor: UI.line, padding: 12, alignItems: 'center', borderRadius: 3, backgroundColor: UI.panel },
  backText: { fontSize: 12, color: UI.accent },
  foot: { fontSize: 10, color: UI.muted },
});
