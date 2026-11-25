import { Image } from 'expo-image';
import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { MODELS } from '@/data/catalog';
import { UI } from '@/constants/ui';

export default function PitchScreen() {
  const router = useRouter();
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>FITMENT INDEX · 01 / 04</Text>
      <Text style={styles.title}>One car. Every factory part. Every seller.</Text>
      <Text style={styles.lede}>
        Enter the exact configuration. Get the factory part list, then the cheapest landed
        offers near you. US and EU rules switch with one tap.
      </Text>

      <Image source={MODELS[0].photo} style={styles.hero} contentFit="cover" />
      <Text style={styles.caption}>2019 Toyota Corolla · CC BY-SA 4.0 · credits in assets/cars/CREDITS.md</Text>

      <View style={styles.rows}>
        <View style={styles.row}><Text style={styles.num}>01</Text><Text style={styles.rowText}>NHTSA vPIC decodes the actual car</Text></View>
        <View style={styles.row}><Text style={styles.num}>02</Text><Text style={styles.rowText}>One OEM number travels across sellers and regions</Text></View>
        <View style={styles.row}><Text style={styles.num}>03</Text><Text style={styles.rowText}>Three free searches, then alpha access or credits</Text></View>
      </View>

      <Pressable style={styles.button} onPress={() => router.push('/vehicle')} testID="start">
        <Text style={styles.buttonText}>Start with a car</Text>
      </Pressable>

      <Link href="/about" asChild>
        <Pressable style={styles.about} testID="open-about">
          <Text style={styles.aboutText}>Sources, privacy and credits →</Text>
        </Pressable>
      </Link>
      <Text style={styles.foot}>
        Seller prices need API credentials — this build shows no invented prices
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: UI.paper },
  content: { padding: 24, gap: 16, maxWidth: 800, alignSelf: 'center', width: '100%' },
  kicker: { fontSize: 11, letterSpacing: 1.4, color: UI.muted },
  title: { fontSize: 30, lineHeight: 34, fontWeight: '600', color: UI.ink },
  lede: { fontSize: 15, lineHeight: 22, color: UI.muted },
  hero: { width: '100%', height: 220, borderRadius: 3, backgroundColor: UI.line },
  caption: { fontSize: 10, color: UI.muted },
  rows: { gap: 1, backgroundColor: UI.line, borderWidth: 1, borderColor: UI.line },
  row: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: UI.panel },
  num: { fontFamily: 'monospace', fontSize: 11, color: UI.accent, width: 20 },
  rowText: { flex: 1, fontSize: 13, color: UI.ink },
  button: { backgroundColor: UI.accent, paddingVertical: 14, alignItems: 'center', borderRadius: 3 },
  buttonText: { color: UI.panel, fontSize: 14, fontWeight: '600' },
  about: { alignSelf: 'flex-start', paddingVertical: 4 },
  aboutText: { fontSize: 11, color: UI.accent },
  foot: { fontSize: 10, color: UI.warn },
});
