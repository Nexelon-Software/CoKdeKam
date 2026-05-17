export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-8 shadow-sm">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Zásady používania
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="mb-6 text-gray-600">
              Tieto zásady používania sa vzťahujú na aplikáciu{" "}
              <strong>Skutočné príbehy</strong>a služby poskytované
              prostredníctvom tejto aplikácie. Používaním našej aplikácie
              súhlasíte s týmito zásadami.
            </p>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                1. Definície
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  <strong>"Aplikácia"</strong> - mobilná aplikácia Skutočné
                  príbehy
                </li>
                <li>
                  <strong>"Obsah"</strong> - všetky príbehy, texty, audio
                  nahrávky a iné materiály dostupné v aplikácii
                </li>
                <li>
                  <strong>"Používateľ"</strong> - osoba, ktorá používa aplikáciu
                </li>
                <li>
                  <strong>"Bezplatný obsah"</strong> - príbehy dostupné bez
                  poplatku
                </li>
                <li>
                  <strong>"Prémiový obsah"</strong> - príbehy dostupné len po
                  zaplatení
                </li>
                <li>
                  <strong>"Účet"</strong> - používateľský účet vytvorený v
                  aplikácii
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                2. Prijatie zásad
              </h2>
              <p className="mb-4 text-gray-700">
                Používaním našej aplikácie potvrdzujete, že ste si prečítali,
                pochopili a súhlasíte s týmito zásadami používania. Ak
                nesúhlasíte s akoukoľvek časťou týchto zásad, nepoužívajte našu
                aplikáciu.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                3. Registrácia a účet
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Na používanie aplikácie môže byť potrebná registrácia</li>
                <li>
                  Zodpovedáte za zachovanie dôvernosti svojich prihlasovacích
                  údajov
                </li>
                <li>
                  Zodpovedáte za všetky aktivity, ktoré sa uskutočnia pod vaším
                  účtom
                </li>
                <li>
                  Musíte poskytnúť presné a aktuálne informácie počas
                  registrácie
                </li>
                <li>
                  Máme právo pozastaviť alebo zrušiť váš účet z dôvodov
                  porušenia týchto zásad
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                4. Obsah a licencie
              </h2>
              <h3 className="mb-3 text-xl font-medium text-gray-800">
                4.1 Bezplatný obsah
              </h3>
              <p className="mb-4 text-gray-700">
                Niektoré príbehy sú dostupné bezplatne. Tento obsah môžete čítať
                alebo počúvať na osobné použitie bez dodatočných poplatkov.
              </p>

              <h3 className="mb-3 text-xl font-medium text-gray-800">
                4.2 Prémiový obsah
              </h3>
              <p className="mb-4 text-gray-700">
                Prémiový obsah je dostupný len po zaplatení príslušného
                poplatku. Po zakúpení získavate licenciu na používanie tohto
                obsahu v súlade s týmito zásadami.
              </p>

              <h3 className="mb-3 text-xl font-medium text-gray-800">
                4.3 Obmedzenia používania
              </h3>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Obsah je určený len na osobné použitie</li>
                <li>
                  Zakazuje sa kopírovanie, distribúcia alebo zdieľanie obsahu s
                  tretími stranami
                </li>
                <li>
                  Zakazuje sa reverse engineering alebo pokusy o extrakciu
                  obsahu
                </li>
                <li>
                  Obsah je chránený autorskými právami a inými duševnými
                  vlastníctvami
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                5. Platby a refundácie
              </h2>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>
                  Platby sa účtujú prostredníctvom App Store alebo Google Play
                </li>
                <li>
                  Ceny sú uvedené v aplikácii a môžu sa meniť bez
                  predchádzajúceho upozornenia
                </li>
                <li>
                  Refundácie sa riešia podľa pravidiel App Store alebo Google
                  Play
                </li>
                <li>Máme právo odmietnuť alebo zrušiť akúkoľvek transakciu</li>
                <li>Všetky platby sú konečné po dokončení nákupu</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                6. Ochrana súkromia
              </h2>
              <p className="mb-4 text-gray-700">
                Ochrana vašich osobných údajov je pre nás dôležitá. Podrobnosti
                o tom, ako zhromažďujeme, používame a chráníme vaše informácie,
                nájdete v našich
                <a
                  href="/privacy"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Zásadách ochrany súkromia
                </a>
                .
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                7. Zákazné správanie
              </h2>
              <p className="mb-4 text-gray-700">
                Pri používaní aplikácie sa zaväzujete:
              </p>
              <ul className="list-disc space-y-2 pl-6 text-gray-700">
                <li>Nepoužívať aplikáciu na nezákonné účely</li>
                <li>Nepokúšať sa o narušenie bezpečnosti aplikácie</li>
                <li>
                  Nepoužívať automatizované nástroje na prístup k aplikácii
                </li>
                <li>Rešpektovať práva ostatných používateľov</li>
                <li>Neposkytovať falošné alebo zavádzajúce informácie</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                8. Disponibilita služby
              </h2>
              <p className="mb-4 text-gray-700">
                Snažíme sa zabezpečiť dostupnosť aplikácie 24/7, ale nemôžeme
                zaručiť nepretržité fungovanie. Aplikácia môže byť dočasne
                nedostupná z dôvodov údržby, aktualizácií alebo technických
                problémov.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                9. Zmeny zásad
              </h2>
              <p className="mb-4 text-gray-700">
                Môžeme kedykoľvek upraviť tieto zásady používania. O významných
                zmenách vás budeme informovať prostredníctvom aplikácie alebo
                e-mailu. Pokračovaním v používaní aplikácie po zmene zásad
                súhlasíte s novými podmienkami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                10. Ukončenie
              </h2>
              <p className="mb-4 text-gray-700">
                Môžeme kedykoľvek ukončiť alebo pozastaviť váš prístup k
                aplikácii bez predchádzajúceho upozornenia z dôvodov porušenia
                týchto zásad alebo z iných dôvodov podľa nášho uváženia.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                11. Odmietnutie zodpovednosti
              </h2>
              <p className="mb-4 text-gray-700">
                Aplikácia a jej obsah sú poskytované "tak, ako sú" bez
                akýchkoľvek záruk. Nezodpovedáme za škody vzniknuté používaním
                aplikácie, vrátane priamych, nepriamych, náhodných alebo
                následných škôd.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                12. Kontaktné informácie
              </h2>
              <p className="mb-4 text-gray-700">
                Ak máte otázky týkajúce sa týchto zásad používania, kontaktujte
                nás na:
              </p>
              <div className="rounded-lg bg-gray-100 p-4">
                <p className="text-gray-700">
                  <strong>E-mail:</strong> support@skutocnepribehy.sk
                  <br />
                  <strong>Webová stránka:</strong> www.skutocnepribehy.sk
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
