import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CREDITS } from '@/data/credits';
import { UI } from '@/constants/ui';
import type { Metadata } from 'expo-router/server';

export function generateMetadata(): Metadata {
  return { title: 'Sources and credits — Fitment index', description: 'Data sources, privacy, terms and photo credits.' };
}

const SOURCES = [
  { name: 'NHTSA vPIC', use: 'vehicle identity, free and keyless', url: 'https://vpic.nhtsa.dot.gov/' },
  { name: 'Wikimedia Commons', use: 'open-licensed car and part photos', url: 'https://commons.wikimedia.org/' },
  { name: 'eBay Browse', use: 'live prices, not connected', url: 'https://developer.ebay.com/api-docs/buy/browse/overview.html' },
  { name: 'OpenStreetMap', use: 'seller distance, after a price list exists', url: 'https://www.openstreetmap.org/' },
] as const;

export default function AboutScreen() {
  const router = useRouter();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>TRANSPARENCY</Text>
      <Text style={styles.title}>About this build</Text>
      <Text style={styles.lede}>
        A free catalog of factory part numbers for five cars. No account, no card, no price quotes.
      </Text>

      <Section title="What works">
        <Row text="US and EU switch sources, units and tax notes" />
        <Row text="One OEM number travels across sellers and regions" />
        <Row text="Photos and decoded vehicles are read from a local cache on repeat searches" />
      </Section>

      <Section title="What does not">
        <Row text="No live prices until a seller API is connected" />
        <Row text="Most fitment numbers are unverified seeds, marked on each part row" />
        <Row text="No nearby seller ranking without prices to rank" />
      </Section>

      <Section title="Sources">
        {SOURCES.map((s) => (
          <Link key={s.name} href={s.url} asChild>
            <Pressable style={styles.source}>
              <Text style={styles.linkLabel}>{s.name} →</Text>
              <Text style={styles.sourceUse}>{s.use}</Text>
            </Pressable>
          </Link>
        ))}
      </Section>

      <Section title="Privacy">
        <Row text="No accounts, analytics, cookies or tracking" />
        <Row text="The car and part you open stay in the URL and a local cache on this device" />
        <Row text="Marketplace links open at the seller and leave this site" />
      </Section>

      <Section title="Terms">
        <Row text="Informational only — verify fitment in the OEM catalogue before buying" />
        <Row text="Prices, stock, duties and returns are set by sellers" />
        <Row text="No warranty and no affiliate commission in this build" />
      </Section>

      <Section title={`Photo credits · ${CREDITS.length}`}>
        {CREDITS.map((c) => (
          <Link key={`${c.kind}-${c.file}`} href={c.source} asChild>
            <Pressable style={styles.source}>
              <Text style={styles.creditFile}>{c.kind === 'car' ? 'car' : 'part'} · {c.file}</Text>
              <Text style={styles.creditMeta}>{c.license} · {c.author} →</Text>
            </Pressable>
          </Link>
        ))}
      </Section>

      <Pressable style={styles.back} testID="back-from-about" onPress={() => router.back()}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ text }: { text: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.bullet}>—</Text>
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: UI.paper },
  content: { padding: 24, gap: 16, maxWidth: 800, alignSelf: 'center', width: '100%' },
  kicker: { fontSize: 11, letterSpacing: 1.4, color: UI.muted },
  title: { fontSize: 28, fontWeight: '600', color: UI.ink },
  lede: { fontSize: 14, lineHeight: 21, color: UI.muted },
  section: { backgroundColor: UI.panel, borderWidth: 1, borderColor: UI.line, padding: 14, gap: 8 },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: UI.accent },
  row: { flexDirection: 'row', gap: 8 },
  bullet: { fontSize: 12, color: UI.muted },
  rowText: { flex: 1, fontSize: 12, lineHeight: 18, color: UI.ink },
  source: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    gap: 8, borderTopWidth: 1, borderTopColor: UI.line, paddingTop: 8 },
  linkLabel: { fontSize: 12, color: UI.accent, fontWeight: '600' },
  sourceUse: { fontSize: 10, color: UI.muted, textAlign: 'right' },
  creditFile: { fontSize: 11, color: UI.ink },
  creditMeta: { fontSize: 10, color: UI.muted, textAlign: 'right' },
  back: { borderWidth: 1, borderColor: UI.line, padding: 12, alignItems: 'center', borderRadius: 3, backgroundColor: UI.panel },
  backText: { fontSize: 12, color: UI.accent },
});
