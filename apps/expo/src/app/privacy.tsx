import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { X } from "lucide-react-native";

export default function PrivacyScreen() {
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
        <Text style={styles.title}>Ochrana súkromia</Text>
        <Text style={styles.lastUpdated}>
          Posledná aktualizácia: 21-12-2025
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Úvod</Text>
          <Text style={styles.bodyText}>
            Nexelon ("My", "Nás", "Náš") si vážime vaše súkromie a záväzok sa
            chrániť vaše osobné údaje. Táto zásada ochrany súkromia ("Zásada")
            vysvetľuje, aké osobné údaje zhromažďujeme, ako ich používame,
            zdieľame a chráníme v súvislosti s používaním mobilnej aplikácie
            Skutočné príbehy ("Aplikácia").
          </Text>
          <Text style={styles.bodyText}>
            Správcom osobných údajov je Nexelon. Kontaktné údaje nájdete v
            sekcii "Kontakt" nižšie.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Aké údaje zhromažďujeme</Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>2.1 Údaje účtu:</Text>
            {"\n"}Ak si vytvoríte účet, zhromažďujeme informácie ako vaše meno,
            emailová adresa, profilová fotografia a iné údaje, ktoré nám
            dobrovoľne poskytnete.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>2.2 Údaje o používaní:</Text>
            {"\n"}Zhromažďujeme informácie o tom, ako používate Aplikáciu,
            vrátane príbehov, ktoré počúvate, vášho pokroku v počúvaní,
            obľúbených príbehov, nastavení prehrávania a interakcií s
            aplikáciou.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>2.3 Údaje zariadenia:</Text>
            {"\n"}Automaticky zhromažďujeme technické údaje o vašom zariadení,
            vrátane typu zariadenia, operačného systému, jedinečného
            identifikátora zariadenia, IP adresy a informácií o prehliadači.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>2.4 Údaje o predplatnom:</Text>
            {"\n"}Ak sa rozhodnete pre predplatné, zhromažďujeme informácie o
            vašom predplatnom prostredníctvom Apple App Store alebo Google Play
            Store, vrátane stavu predplatného, dátumov fakturácie a informácií o
            platbách.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>2.5 Údaje z autentifikácie:</Text>
            {"\n"}Ak sa prihlásite pomocou služby tretích strán (napr. Google,
            Apple), tieto služby nám môžu poskytnúť vaše meno, emailovú adresu a
            profilovú fotografiu.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Ako používame vaše údaje</Text>
          <Text style={styles.bodyText}>Vaše osobné údaje používame na:</Text>
          <Text style={styles.bodyText}>
            • Poskytovanie a prevádzku Aplikácie{"\n"}• Spracovanie a
            spravovanie vašich predplatných{"\n"}• Personalizáciu vašej
            skúsenosti (napr. odporúčania príbehov){"\n"}• Zlepšovanie našich
            služieb a vývoja nových funkcií{"\n"}• Komunikáciu s vami o vašom
            účte a službách{"\n"}• Zaisťovanie bezpečnosti a predchádzanie
            podvodom{"\n"}• Dodržiavanie právnych povinností{"\n"}• Analýzu a
            výskum použitia aplikácie
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Služby tretích strán</Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.1 RevenueCat:</Text>
            {"\n"}Na spravovanie predplatných používame RevenueCat, službu,
            ktorá spracúva platby a predplatné. RevenueCat môže zhromažďovať a
            spracovávať vaše údaje v súlade so svojou zásadou ochrany súkromia.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>
              4.2 Poskytovatelia autentifikácie:
            </Text>
            {"\n"}Ak sa prihlásite pomocou Google, Apple alebo iných služieb
            tretích strán, tieto služby môžu spracovávať vaše údaje podľa
            svojich vlastných zásad ochrany súkromia.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.3 Analytické služby:</Text>
            {"\n"}Používame analytické služby (napr. PostHog) na pochopenie, ako
            používateľia používajú našu Aplikáciu. Tieto služby môžu
            zhromažďovať anonymizované údaje o vašej činnosti v aplikácii.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>4.4 Cloudové služby:</Text>
            {"\n"}Vaše údaje môžu byť uložené a spracované na serveroch
            poskytovateľov cloudových služieb, ktorí majú vhodné bezpečnostné
            opatrenia.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5. Zdieľanie údajov</Text>
          <Text style={styles.bodyText}>
            Vaše osobné údaje nezdieľame s tretími stranami okrem nasledujúcich
            prípadov:
          </Text>
          <Text style={styles.bodyText}>
            • So službami tretích strán popísanými vyššie (RevenueCat,
            analytické služby, poskytovatelia autentifikácie){"\n"}• Ak je to
            vyžadované zákonom alebo súdnym príkazom{"\n"}• Na ochranu našich
            práv, bezpečnosti alebo majetku{"\n"}• V prípade fúzie, akvizície
            alebo predaja našej spoločnosti (s príslušným oznámením
            používateľom)
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>6. Vaše práva (GDPR)</Text>
          <Text style={styles.bodyText}>
            Ako používateľ v Európskej únii máte nasledujúce práva:
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>6.1 Právo na prístup:</Text>
            {"\n"}Máte právo požiadať o kópiu vašich osobných údajov, ktoré o
            vás máme.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>6.2 Právo na opravu:</Text>
            {"\n"}Máte právo požiadať o opravu nesprávnych alebo neúplných
            údajov.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>6.3 Právo na vymazanie:</Text>
            {"\n"}Máte právo požiadať o vymazanie vašich osobných údajov v
            určitých prípadoch.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>
              6.4 Právo na obmedzenie spracovania:
            </Text>
            {"\n"}Máte právo požiadať o obmedzenie spracovania vašich údajov v
            určitých prípadoch.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>6.5 Právo na prenosnosť údajov:</Text>
            {"\n"}Máte právo získať vaše údaje v štruktúrovanom, bežne
            používanom a strojovo čitateľnom formáte.
          </Text>
          <Text style={styles.bodyText}>
            <Text style={styles.boldText}>6.6 Právo na odpor:</Text>
            {"\n"}Máte právo namietať proti spracovaniu vašich osobných údajov v
            určitých prípadoch.
          </Text>
          <Text style={styles.bodyText}>
            Na uplatnenie týchto práv nás kontaktujte na adrese uvedenej v
            sekcii "Kontakt".
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7. Uchovávanie údajov</Text>
          <Text style={styles.bodyText}>
            Vaše osobné údaje uchovávame len tak dlho, ako je potrebné na účely
            uvedené v tejto Zásade, pokiaľ dlhšie uchovávanie nie je vyžadované
            alebo povolené zákonom. Ak zrušíte svoj účet, vaše osobné údaje budú
            vymazané alebo anonymizované v prihľadnom čase, s výnimkou údajov,
            ktoré sme povinní uchovávať na základe právnych predpisov.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>8. Bezpečnosť</Text>
          <Text style={styles.bodyText}>
            Implementujeme vhodné technické a organizačné opatrenia na ochranu
            vašich osobných údajov pred neoprávneným prístupom, stratou,
            zničením alebo zmenou. Tieto opatrenia zahŕňajú šifrovanie,
            pravidelné bezpečnostné auditovanie a obmedzený prístup k údajom.
            Avšak žiadny spôsob prenosu cez internet alebo elektronického
            ukladania nie je 100% bezpečný, a preto nemôžeme zaručiť absolútnu
            bezpečnosť.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            9. Cookies a sledovacie technológie
          </Text>
          <Text style={styles.bodyText}>
            Naša Aplikácia môže používať cookies a podobné technológie na
            zlepšenie vašej skúsenosti, analýzu používania a personalizáciu
            obsahu. Môžete kontrolovať cookies prostredníctvom nastavení vášho
            zariadenia alebo prehliadača, ale to môže ovplyvniť funkčnosť
            niektorých častí Aplikácie.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>10. Súkromie detí</Text>
          <Text style={styles.bodyText}>
            Naša Aplikácia nie je určená pre deti mladšie ako 16 rokov. Vedome
            nezhromažďujeme osobné údaje od detí mladších ako 16 rokov. Ak
            zistíme, že sme zhromažďovali osobné údaje od dieťaťa mladšieho ako
            16 rokov bez súhlasu rodiča, okamžite vymažeme tieto údaje.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>11. Prevod údajov mimo EÚ</Text>
          <Text style={styles.bodyText}>
            Niektoré naše služby tretích strán môžu byť umiestnené mimo
            Európskej únie. V takýchto prípadoch zabezpečíme, aby bol prenos
            vašich osobných údajov chránený vhodnými zárukami, ako sú štandardné
            zmluvné doložky schválené Európskou komisiou.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>12. Zmeny tejto zásady</Text>
          <Text style={styles.bodyText}>
            Túto Zásadu môžeme čas od času aktualizovať. O významných zmenách
            vás budeme informovať zverejnením novej Zásady v Aplikácii alebo
            e-mailom. Odporúčame vám pravidelne kontrolovať túto Zásadu.
            Pokračovaním v používaní Aplikácie po zverejnení zmien súhlasíte s
            aktualizovanou Zásadou.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>13. Kontakt</Text>
          <Text style={styles.bodyText}>
            Ak máte otázky alebo požiadavky týkajúce sa tejto Zásady ochrany
            súkromia alebo vašich osobných údajov, kontaktujte nás na:
            {"\n\n"}
            Email: privacy@cokdekam.app{"\n"}
            Spoločnosť: Nexelon{"\n\n"}
            Máte právo podať sťažnosť na príslušný dozorný orgán (na Slovensku
            je to Úrad na ochranu osobných údajov Slovenskej republiky), ak sa
            domnievate, že spracovanie vašich osobných údajov porušuje platné
            právne predpisy.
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
