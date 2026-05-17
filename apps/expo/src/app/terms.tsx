import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { X } from "lucide-react-native";

export default function TermsScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <X size={24} color="#2d3436" />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Podmienky používania</Text>
        <Text style={styles.lastUpdated}>
          Posledná aktualizácia: 21-12-2025
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            1. Úvod a akceptácia podmienok
          </Text>
          <Text style={styles.bodyText}>
            Vitajte v aplikácii Skutočné príbehy. Tieto podmienky používania
            ("Podmienky") upravujú váš prístup k a používanie mobilnej aplikácie
            Skutočné príbehy ("Aplikácia"), ktorú prevádzkuje Nexelon ("My",
            "Nás", "Náš"). Používaním našej Aplikácie súhlasíte s týmito
            Podmienkami. Ak nesúhlasíte s týmito Podmienkami, nepožívajte našu
            Aplikáciu.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Popis služby</Text>
          <Text style={styles.bodyText}>
            Skutočné príbehy je mobilná aplikácia, ktorá poskytuje prístup k
            písaným príbehom doplneným o audio nahrávky generované umelou
            inteligenciou ("Obsah"). Aplikácia ponúka bezplatný aj prémiový
            obsah dostupný cez predplatné. Niektoré príbehy sú dostupné zdarma,
            zatiaľ čo prístup k prémiovému obsahu vyžaduje aktivné predplatné.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            3. Bezplatný vs. Prémiový obsah
          </Text>
          <Text style={styles.bodyText}>
            Bezplatná verzia Aplikácie umožňuje obmedzený prístup k vybraným
            príbehom. Prémiový obsah je dostupný len používateľom s aktívnym
            predplatným. My si vyhradzujeme právo meniť, odstraňovať alebo
            obmedziť bezplatný obsah kedykoľvek bez predchádzajúceho oznámenia.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Predplatné</Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.1 Objednávka predplatného:</Text>
            {"\n"}Predplatné môžete objednať cez Apple App Store alebo Google
            Play Store. Ceny a podmienky predplatného sú zobrazené v Aplikácii a
            môžu sa líšiť podľa vašej krajiny a platformy.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.2 Automatické obnovenie:</Text>
            {"\n"}Predplatné sa automaticky obnovuje na konci každého
            fakturačného obdobia (zvyčajne mesačne), pokiaľ ho nezrušíte aspoň
            24 hodín pred koncom aktuálneho obdobia. Poplatok za obnovenie sa
            účtuje na váš účet spoločne s App Store alebo Google Play Store.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.3 Zrušenie predplatného:</Text>
            {"\n"}Zrušiť predplatné môžete kedykoľvek prostredníctvom nastavení
            v App Store alebo Google Play Store. Zrušenie nadobudne účinnosť na
            konci aktuálneho fakturačného obdobia a stratíte prístup k
            prémiovému obsahu okamžite po skončení platnosti predplatného.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.4 Vrátenie peňazí:</Text>
            {"\n"}Vrátenie peňazí sa riadi politikou App Store a Google Play
            Store. Požiadavky na vrátenie peňazí musíte podávať priamo cez tieto
            platformy.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Používateľský účet</Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>5.1 Registrácia:</Text>
            {"\n"}Niektoré funkcie Aplikácie môžu vyžadovať vytvorenie účtu.
            Musíte poskytnúť presné a aktuálne informácie a zodpovedať za
            bezpečnosť svojho účtu.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>5.2 Zodpovednosť za účet:</Text>
            {"\n"}Zodpovedáte za všetku činnosť pod vaším účtom. Okamžite nás
            informujte o akomkoľvek neoprávnenom použití vášho účtu.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. Duševné vlastníctvo</Text>
          <Text style={styles.bodyText}>
            Všetok Obsah v Aplikácii, vrátane textov príbehov, audio nahrávok,
            dizajnu, loga a iných materiálov, je chránený autorskými právami a
            inými zákonmi o duševnom vlastníctve. Obsah je vlastnený Nami alebo
            našimi licenčnými poskytovateľmi. Môžete používať Obsah len na
            osobnú, nekomerčnú zábavu. Je zakázané kopírovať, reprodukovať,
            distribuovať, upravovať alebo vytvárať odvodené diela z Obsahu bez
            nášho písomného súhlasu.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. Obmedzenia používania</Text>
          <Text style={styles.bodyText}>Súhlasíte, že nebudete:</Text>
          <Text style={styles.bodyText}>
            • Používať Aplikáciu na nezákonné účely{"\n"}• Pokúšať sa získať
            neoprávnený prístup k Aplikácii alebo jej systémom{"\n"}• Porušovať
            autorské práva alebo iné práva duševného vlastníctva{"\n"}• Používať
            automatizované nástroje na získavanie Obsahu{"\n"}• Obchádzať
            technické opatrenia na ochranu Obsahu{"\n"}• Rušiť alebo narúšať
            prevádzku Aplikácie{"\n"}• Preposielať alebo zdieľať svoje
            prihlasovacie údaje
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>8. Zmeny služby a ukončenie</Text>
          <Text style={styles.bodyText}>
            My si vyhradzujeme právo upravovať, pozastaviť alebo ukončiť
            Aplikáciu alebo akúkoľvek jej časť kedykoľvek bez predchádzajúceho
            oznámenia. Môžeme tiež ukončiť alebo pozastaviť váš prístup k
            Aplikácii okamžite, bez predchádzajúceho oznámenia, ak porušíte
            tieto Podmienky.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            9. Zrieknutie sa zodpovednosti
          </Text>
          <Text style={styles.bodyText}>
            Aplikácia a Obsah sa poskytujú "tak, ako sú" bez akýchkoľvek záruk,
            vyjadrených alebo predpokladaných. Nepreberáme zodpovednosť za
            akékoľvek chyby, prerušenia alebo nepresnosti v Obsahu alebo
            Aplikácii. Nepreberáme zodpovednosť za škody vyplývajúce z
            používania alebo neschopnosti použiť Aplikáciu.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>10. Obmedzenie zodpovednosti</Text>
          <Text style={styles.bodyText}>
            V maximálnej miere povolenej príslušným právom nenesieme
            zodpovednosť za akékoľvek nepriame, náhodné, následné alebo trestné
            škody vyplývajúce z vášho používania alebo neschopnosti používať
            Aplikáciu, vrátane straty údajov, príjmov alebo zisku.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>11. Zmeny podmienok</Text>
          <Text style={styles.bodyText}>
            Môžeme tieto Podmienky kedykoľvek zmeniť. O zmennách vás budeme
            informovať zverejnením aktualizovaných Podmienok v Aplikácii.
            Pokračovaním v používaní Aplikácie po zverejnení zmien súhlasíte s
            aktualizovanými Podmienkami.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            12. Právne predpisy a jurisdikcia
          </Text>
          <Text style={styles.bodyText}>
            Tieto Podmienky sa riadia právnymi predpismi Slovenskej republiky.
            Akékoľvek spory vyplývajúce z týchto Podmienok alebo súvisiace s
            Aplikáciou budú riešené príslušnými súdmi Slovenskej republiky.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>13. Kontakt</Text>
          <Text style={styles.bodyText}>
            Ak máte otázky týkajúce sa týchto Podmienok, kontaktujte nás na:
            {"\n\n"}
            Email: info@nexelon.sk{"\n"}
            Spoločnosť: Nexelon
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5e6e8",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    alignItems: "flex-end",
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#faf5f6",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2d3436",
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 14,
    color: "#636e72",
    marginBottom: 32,
    fontStyle: "italic",
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2d3436",
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 15,
    color: "#2d3436",
    lineHeight: 24,
    marginBottom: 12,
  },
  boldText: {
    fontWeight: "600",
  },
});
