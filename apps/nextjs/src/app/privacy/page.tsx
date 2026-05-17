export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Zásady ochrany osobných údajov
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="mb-6 text-gray-600">
              Tieto zásady ochrany osobných údajov popisujú, ako aplikácia{" "}
              <strong>Skutočné príbehy</strong>
              zhromažďuje, používa a chráni vaše osobné informácie. Vaše
              súkromie je pre nás dôležité a sme sa zaviazali chrániť vaše
              osobné údaje v súlade s platnými právnymi predpismi.
            </p>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                1. Správca osobných údajov
              </h2>
              <div className="rounded-lg bg-gray-100 p-4">
                <p className="text-gray-700">
                  <strong>Spoločnosť:</strong> Skutočné príbehy s.r.o.
                  <br />
                  <strong>Adresa:</strong> [Vaša adresa]
                  <br />
                  <strong>E-mail:</strong> privacy@skutocnepribehy.sk
                  <br />
                  <strong>Telefón:</strong> [Váš telefón]
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                2. Aké údaje zhromažďujeme
              </h2>

              <h3 className="mb-3 text-xl font-medium text-gray-800">
                2.1 Údaje poskytnuté priamo od vás
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Registračné údaje:</strong> e-mailová adresa, meno (ak
                  poskytnuté)
                </li>
                <li>
                  <strong>Profilové informácie:</strong> preferencie čítania,
                  nastavenia aplikácie
                </li>
                <li>
                  <strong>Komunikácia:</strong> správy odoslané prostredníctvom
                  podpory
                </li>
                <li>
                  <strong>Platobné informácie:</strong> údaje o nákupoch
                  (spracovávané App Store/Google Play)
                </li>
              </ul>

              <h3 className="mb-3 text-xl font-medium text-gray-800">
                2.2 Údaje zhromažďované automaticky
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Používanie aplikácie:</strong> ktoré príbehy
                  čítate/počúvate, čas strávený v aplikácii
                </li>
                <li>
                  <strong>Technické údaje:</strong> verzia aplikácie, typ
                  zariadenia, operačný systém
                </li>
                <li>
                  <strong>Analytické údaje:</strong> chyby aplikácie, výkonnosť
                  aplikácie
                </li>
                <li>
                  <strong>Identifikátory zariadenia:</strong> anonymizované
                  identifikátory pre analytické účely
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                3. Ako používame vaše údaje
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Poskytovanie služieb:</strong> umožnenie používania
                  aplikácie a jej funkcií
                </li>
                <li>
                  <strong>Personalizácia:</strong> prispôsobenie obsahu podľa
                  vašich preferencií
                </li>
                <li>
                  <strong>Komunikácia:</strong> odpovede na vaše otázky a
                  poskytovanie podpory
                </li>
                <li>
                  <strong>Platby:</strong> spracovanie nákupov prémiového obsahu
                </li>
                <li>
                  <strong>Analytika:</strong> zlepšovanie aplikácie na základe
                  používania
                </li>
                <li>
                  <strong>Bezpečnosť:</strong> ochrana proti podvodom a
                  zneužívaniu
                </li>
                <li>
                  <strong>Právne povinnosti:</strong> dodržiavanie platných
                  právnych predpisov
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                4. Právny základ spracovania
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Súhlas:</strong> pre marketingové komunikácie a
                  niektoré analytické údaje
                </li>
                <li>
                  <strong>Vykonanie zmluvy:</strong> pre poskytovanie služieb
                  aplikácie
                </li>
                <li>
                  <strong>Oprávnený záujem:</strong> pre zlepšovanie aplikácie a
                  analytiku
                </li>
                <li>
                  <strong>Právna povinnosť:</strong> pre dodržiavanie právnych
                  predpisov
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                5. Zdieľanie údajov s tretími stranami
              </h2>
              <p className="mb-4 text-gray-700">
                Vaše osobné údaje nezdieľame s tretími stranami, okrem týchto
                prípadov:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Platobní poskytovatelia:</strong> App Store a Google
                  Play pre spracovanie platieb
                </li>
                <li>
                  <strong>Analytické služby:</strong> anonymizované údaje pre
                  zlepšovanie aplikácie
                </li>
                <li>
                  <strong>Právne povinnosti:</strong> ak to vyžaduje zákon alebo
                  súdny príkaz
                </li>
                <li>
                  <strong>Ochrana práv:</strong> na ochranu našich práv alebo
                  bezpečnosti používateľov
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                6. Uchovávanie údajov
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Účtové údaje:</strong> do zrušenia účtu alebo 3 roky
                  nečinnosti
                </li>
                <li>
                  <strong>Platobné údaje:</strong> podľa požiadaviek App
                  Store/Google Play
                </li>
                <li>
                  <strong>Analytické údaje:</strong> maximálne 2 roky v
                  anonymizovanej forme
                </li>
                <li>
                  <strong>Komunikačné údaje:</strong> 1 rok od poslednej
                  komunikácie
                </li>
                <li>
                  <strong>Právne povinnosti:</strong> podľa požiadaviek platných
                  právnych predpisov
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                7. Vaše práva
              </h2>
              <p className="mb-4 text-gray-700">Podľa GDPR máte tieto práva:</p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Právo na prístup:</strong> požiadať o kópiu vašich
                  údajov
                </li>
                <li>
                  <strong>Právo na opravu:</strong> opraviť nepresné údaje
                </li>
                <li>
                  <strong>Právo na vymazanie:</strong> požiadať o vymazanie
                  vašich údajov
                </li>
                <li>
                  <strong>Právo na obmedzenie:</strong> obmedziť spracovanie
                  vašich údajov
                </li>
                <li>
                  <strong>Právo na prenosnosť:</strong> získať údaje v
                  štruktúrovanom formáte
                </li>
                <li>
                  <strong>Právo namietať:</strong> namietať proti spracovaniu
                  údajov
                </li>
                <li>
                  <strong>Právo na odvolanie súhlasu:</strong> kedykoľvek
                  odvolať súhlas
                </li>
              </ul>
              <p className="mt-4 text-gray-700">
                Na uplatnenie týchto práv nás kontaktujte na:{" "}
                <strong>privacy@skutocnepribehy.sk</strong>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                8. Zabezpečenie údajov
              </h2>
              <p className="mb-4 text-gray-700">
                Implementujeme vhodné technické a organizačné opatrenia na
                ochranu vašich údajov:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>Šifrovanie:</strong> údaje sú šifrované počas prenosu
                  a uloženia
                </li>
                <li>
                  <strong>Prístupové kontroly:</strong> obmedzený prístup len
                  oprávneným osobám
                </li>
                <li>
                  <strong>Pravidelné audity:</strong> pravidelné kontroly
                  bezpečnostných opatrení
                </li>
                <li>
                  <strong>Zálohovanie:</strong> pravidelné zálohovanie údajov
                </li>
                <li>
                  <strong>Školenia:</strong> školenia zamestnancov o ochrane
                  údajov
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                9. Cookies a sledovacie technológie
              </h2>
              <p className="mb-4 text-gray-700">
                Naša aplikácia môže používať cookies a podobné technológie na:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Zapamätanie si vašich preferencií</li>
                <li>Analytiku používania aplikácie</li>
                <li>Zabezpečenie funkčnosti aplikácie</li>
                <li>Personalizáciu obsahu</li>
              </ul>
              <p className="mt-4 text-gray-700">
                Môžete spravovať cookies v nastaveniach vášho zariadenia alebo
                prehliadača.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                10. Prevod údajov do tretích krajín
              </h2>
              <p className="mb-4 text-gray-700">
                Niektoré naše služby môžu vyžadovať prenos údajov do krajín mimo
                EÚ. V takýchto prípadoch zabezpečujeme primeranú úroveň ochrany
                prostredníctvom:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Rozhodnutia Komisie o primeranosti</li>
                <li>Štandardné zmluvné doložky</li>
                <li>Certifikácie podľa Privacy Shield</li>
                <li>Iné zákonné mechanizmy ochrany</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                11. Zmeny v zásadách ochrany súkromia
              </h2>
              <p className="mb-4 text-gray-700">
                Môžeme kedykoľvek aktualizovať tieto zásady ochrany súkromia. O
                významných zmenách vás budeme informovať prostredníctvom:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Oznámenia v aplikácii</li>
                <li>E-mailového upozornenia</li>
                <li>Aktualizácie na našej webovej stránke</li>
              </ul>
              <p className="mt-4 text-gray-700">
                Pokračovaním v používaní aplikácie po zmene zásad súhlasíte s
                novými podmienkami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                12. Kontaktné informácie
              </h2>
              <p className="mb-4 text-gray-700">
                Ak máte otázky týkajúce sa týchto zásad ochrany súkromia alebo
                chcete uplatniť svoje práva, kontaktujte nás:
              </p>
              <div className="rounded-lg bg-gray-100 p-4">
                <p className="text-gray-700">
                  <strong>E-mail:</strong> privacy@skutocnepribehy.sk
                  <br />
                  <strong>Podpora:</strong> support@skutocnepribehy.sk
                  <br />
                  <strong>Webová stránka:</strong> www.skutocnepribehy.sk
                  <br />
                  <strong>Adresa:</strong> [Vaša adresa]
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                13. Dozorný úrad
              </h2>
              <p className="mb-4 text-gray-700">
                Ak nie ste spokojní s tým, ako spracovávame vaše osobné údaje,
                máte právo podať sťažnosť na dozorný úrad:
              </p>
              <div className="rounded-lg bg-gray-100 p-4">
                <p className="text-gray-700">
                  <strong>Úrad na ochranu osobných údajov SR</strong>
                  <br />
                  Hraničná 12, 820 07 Bratislava
                  <br />
                  E-mail: statny.dozor@pdp.gov.sk
                  <br />
                  Web: www.dataprotection.gov.sk
                </p>
              </div>
            </section>

            <div className="mt-8 border-t pt-6">
              <p className="text-sm text-gray-500">
                Posledná aktualizácia: {new Date().toLocaleDateString("sk-SK")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
