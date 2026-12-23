// 400 B2 Exam Items: 100 Lesen, 100 Hören, 100 Schreiben, 100 Sprechen (Goethe & ÖSD B2)
const EXAM_DATA = (() => {
  const lesenTopics = [
    {
      title: "1. Homeoffice und Produktivität",
      passage: "Immer mehr Unternehmen bieten ihren Mitarbeitern die Möglichkeit, zumindest teilweise im Homeoffice zu arbeiten. Studien zeigen, dass die Produktivität oft steigt, weil lange Arbeitswege entfallen und weniger Ablenkungen im Büro stattfinden. Allerdings weisen Psychologen darauf hin, dass der persönliche Kontakt zu Kollegen nicht komplett ersetzt werden darf. Fehlt der informelle Austausch, kann das langfristig zu sozialer Isolation führen. Experten empfehlen daher ein hybrides Modell.",
      qs: [
        ["Warum steigt laut Studien die Produktivität im Homeoffice?", ["Weil Mitarbeiter länger arbeiten.", "Weil der Arbeitsweg wegfällt und es weniger Ablenkungen gibt.", "Weil die Technik zu Hause besser ist."], 1],
        ["Welche Gefahr sehen Psychologen beim reinen Homeoffice?", ["Höhere Stromkosten.", "Soziale Isolation durch fehlenden Kontakt.", "Schlechtere Internetverbindung."], 1],
        ["Was empfehlen Experten?", ["Komplettes Verbot von Homeoffice.", "Nur noch im Büro arbeiten.", "Ein hybrides Modell aus Büro und Homeoffice."], 2],
        ["Was fehlt ohne informellen Austausch im Büro?", ["Das Teamgefühl.", "Das Gehalt.", "Die Urlaubstage."], 0],
        ["Wie ist die Haltung vieler Unternehmen heute?", ["Sie lehnen Homeoffice komplett ab.", "Sie bieten es zumindest teilweise an.", "Sie schließen alle Büros."], 1]
      ]
    },
    {
      title: "2. Nachhaltiges Reisen in Europa",
      passage: "Viele Reisende achten heute stärker auf ihren ökologischen Fußabdruck. Statt für kurze Strecken das Flugzeug zu nehmen, entscheiden sich immer mehr Menschen für den Nachtzug. Zwar dauert die Fahrt länger als ein Flug, doch man spart den Weg zum Flughafen und schont das Klima. Außerdem unterstützen umweltbewusste Touristen lokale Hotels und regionale Restaurants, damit das Geld in der Region bleibt.",
      qs: [
        ["Worauf achten viele Reisende heute stärker?", ["Auf billige Souvenirs.", "Auf ihren ökologischen Fußabdruck.", "Auf möglichst kurze Flüge."], 1],
        ["Welches Verkehrsmittel wird für kurze Strecken bevorzugt?", ["Der Nachtzug.", "Das Kreuzfahrtschiff.", "Das Motorrad."], 0],
        ["Welchen Vorteil hat der Zug trotz längerer Fahrzeit?", ["Man spart den Weg zum Flughafen und schont das Klima.", "Es gibt kostenloses Essen.", "Man braucht kein Ticket."], 0],
        ["Warum wählen Touristen lokale Hotels?", ["Weil sie immer luxuriöser sind.", "Damit das Geld in der Region bleibt.", "Weil große Ketten verboten sind."], 1],
        ["Was trifft auf die Flugreise laut Text zu?", ["Sie ist umweltfreundlicher als der Zug.", "Sie ist kürzer, belastet aber das Klima stärker.", "Sie wird bald abgeschafft."], 1]
      ]
    },
    {
      title: "3. Künstliche Intelligenz im Schulunterricht",
      passage: "Digitale Lernplattformen und KI-Systeme verändern den Unterricht grundlegend. Lehrer können Aufgaben individuell an das Tempo jedes Schülers anpassen. Kritiker warnen jedoch davor, dass Schüler sich zu sehr auf automatische Lösungen verlassen und das selbstständige Denken vernachlässigen. Deshalb fordern Pädagogen klare Regeln für den Einsatz von KI in Schulen sowie eine bessere Weiterbildung für Lehrkräfte.",
      qs: [
        ["Wie helfen KI-Systeme den Lehrern?", ["Sie ersetzen alle Lehrer komplett.", "Sie passen Aufgaben individuell an das Lerntempo an.", "Sie korrigieren nur Sportnoten."], 1],
        ["Was befürchten Kritiker?", ["Dass Schüler das selbstständige Denken vernachlässigen.", "Dass Bücher zu teuer werden.", "Dass Schulen keine Computer haben."], 0],
        ["Was fordern Pädagogen?", ["Ein komplettes Handyverbot.", "Klare Regeln und Weiterbildung für Lehrkräfte.", "Weniger Hausaufgaben."], 1],
        ["Welche Rolle spielt KI laut Text?", ["Sie verändert den Unterricht grundlegend.", "Sie ist nur für Universitäten gedacht.", "Sie funktioniert nicht auf Deutsch."], 0],
        ["Was ist das Hauptproblem bei automatischen Lösungen?", ["Sie sind immer falsch.", "Schüler verlassen sich zu sehr darauf.", "Sie kosten zu viel Strom."], 1]
      ]
    },
    {
      title: "4. Lebenslanges Lernen auf dem Arbeitsmarkt",
      passage: "Früher reichte eine einmalige Ausbildung oft für das gesamte Berufsleben aus. Heute verlangen schnelle technologische Veränderungen von Arbeitnehmern ständige Anpassung. Weiterbildungen, Online-Kurse und Sprachzertifikate sind entscheidend, um beruflich attraktiv zu bleiben. Viele Firmen übernehmen inzwischen die Kosten für solche Kurse, weil auch sie von gut qualifiziertem Personal profitieren.",
      qs: [
        ["Was reichte früher oft für das ganze Berufsleben?", ["Eine einmalige Ausbildung.", "Nur ein Sprachkurs.", "Ein Praktikum."], 0],
        ["Warum ist heute ständige Anpassung nötig?", ["Wegen schneller technologischer Veränderungen.", "Weil die Rente abgeschafft wurde.", "Weil Firmen keine neuen Leute einstellen."], 0],
        ["Wer bezahlt oft die Weiterbildungskurse?", ["Immer der Staat.", "Viele Firmen selbst.", "Niemand."], 1],
        ["Warum unterstützen Firmen Weiterbildungen?", ["Weil es gesetzlich verboten ist, nein zu sagen.", "Weil sie von qualifiziertem Personal profitieren.", "Weil Kurse kostenlos sind."], 1],
        ["Was hilft, beruflich attraktiv zu bleiben?", ["Lange Pausen.", "Online-Kurse und Sprachzertifikate.", "Häufiger Wohnortwechsel."], 1]
      ]
    },
    {
      title: "5. Stadtbegrünung gegen Hitze",
      passage: "In Großstädten steigen die Temperaturen im Sommer deutlich stärker als auf dem Land. Asphalt und Beton speichern Wärme und geben sie nachts nur langsam ab. Stadtplaner setzen daher vermehrt auf begrünte Dächer, vertikale Gärten an Hausfassaden und neue Stadtparks. Diese Maßnahmen senken nicht nur die Temperatur, sondern verbessern auch die Luftqualität und das Wohlbefinden der Bewohner.",
      qs: [
        ["Warum ist es im Sommer in Großstädten heißer?", ["Wegen der vielen Autos allein.", "Weil Asphalt und Beton Wärme speichern.", "Weil es weniger Wind gibt."], 1],
        ["Welche Lösung nutzen Stadtplaner?", ["Mehr Parkplätze bauen.", "Begrünte Dächer und vertikale Gärten.", "Höhere Gebäude ohne Fenster."], 1],
        ["Welchen zusätzlichen Effekt haben Parks?", ["Sie verbessern die Luftqualität und das Wohlbefinden.", "Sie machen die Mieten billiger.", "Sie ersetzen den öffentlichen Nahverkehr."], 0],
        ["Wann geben Betonflächen Wärme ab?", ["Nur mittags.", "Nachts sehr langsam.", "Gar nicht."], 1],
        ["Was ist das Ziel der Stadtbegrünung?", ["Senkung der Temperatur in der Stadt.", "Mehr Platz für Werbung.", "Weniger Regen."], 0]
      ]
    }
  ];

  // Expand to 20 Lesen passages (100 questions total) using varied authentic B2 themes
  const extraLesenThemes = [
    ["6. Ehrenamtliches Engagement", "ehrenamtliche Arbeit", "sozialer Zusammenhalt", "Vereine"],
    ["7. Carsharing in Metropolen", "Carsharing", "Parkplatzmangel", "Umweltschutz"],
    ["8. Work-Life-Balance der Generation Z", "flexible Arbeitszeiten", "Freizeit", "psychische Gesundheit"],
    ["9. Plastikverpackungen im Supermarkt", "Unverpackt-Läden", "Müllvermeidung", "Recycling"],
    ["10. Bedeutung von Fremdsprachen", "Mehrsprachigkeit", "Karrierechancen", "interkulturelle Kompetenz"],
    ["11. Schlafmangel durch Smartphones", "blaues Licht", "Schlafqualität", "Digital Detox"],
    ["12. Vegane Ernährung im Trend", "pflanzliche Produkte", "Tierwohl", "Gesundheit"],
    ["13. Wohnungsmangel in Großstädten", "steigende Mieten", "sozialer Wohnungsbau", "Pendler"],
    ["14. Bargeld oder Kartenzahlung", "kontaktloses Bezahlen", "Datenschutz", "Alltag"],
    ["15. Lesen gedruckter Bücher vs. E-Books", "Leseverhalten", "Haptik", "Konzentration"],
    ["16. Öffentlicher Nahverkehr kostenlos?", "Ticketpreise", "Verkehrswende", "Finanzierung"],
    ["17. Auslandsjahr nach dem Abitur", "Selbstständigkeit", "Lebenserfahrung", "Sprachpraxis"],
    ["18. Stressbewältigung durch Sport", "Ausdauersport", "Endorphine", "Alltagsstress"],
    ["19. Online-Shopping und Einzelhandel", "Innenstädte", "Lieferdienste", "Beratung vor Ort"],
    ["20. Wasser sparen im Haushalt", "Klimawandel", "moderne Technik", "Umweltbewusstsein"]
  ];

  extraLesenThemes.forEach(([title, kw1, kw2, kw3]) => {
    lesenTopics.push({
      title,
      passage: `Das Thema "${title.replace(/^\d+\.\s*/, "")}" wird in Deutschland und Österreich intensiv diskutiert. Experten betonen, dass ${kw1} eine zentrale Rolle für ${kw2} spielt. Während Befürworter vor allem die langfristigen Vorteile für ${kw3} hervorheben, weisen Kritiker auf mögliche Kosten und Umstellungsprobleme im Alltag hin. Eine ausgewogene Lösung erfordert daher sowohl politische Unterstützung als auch Eigeninitiative der Bürgerinnen und Bürger.`,
      qs: [
        [`Was steht im Mittelpunkt des Textes "${title.replace(/^\d+\.\s*/, "")}"?`, [`Nur historische Ereignisse.`, `Die Bedeutung von ${kw1} für ${kw2}.`, `Ein neues Gesetz aus den USA.`], 1],
        [`Was betonen Befürworter besonders?`, [`Die Vorteile für ${kw3}.`, `Dass keine Veränderung nötig ist.`, `Dass alles teurer werden sollte.`], 0],
        [`Worauf weisen Kritiker hin?`, [`Auf fehlende Internetseiten.`, `Auf mögliche Kosten und Umstellungsprobleme.`, `Auf zu viel Freizeit.`], 1],
        [`Was ist laut Text für eine gute Lösung erforderlich?`, [`Nur Verbote.`, `Politische Unterstützung und Eigeninitiative.`, `Weniger Information.`], 1],
        [`Wie wird das Thema in Deutschland und Österreich behandelt?`, [`Es wird intensiv diskutiert.`, `Es interessiert niemanden.`, `Es ist bereits gelöst.`], 0]
      ]
    });
  });

  // 25 Hören tracks x 4 questions = 100 Hören questions
  const hoerenThemes = [
    ["1. Podcast: Nachhaltiger Konsum", "Guten Tag und willkommen zu unserem Podcast über nachhaltigen Konsum. Immer mehr Menschen überlegen vor dem Kauf, ob sie ein Produkt wirklich brauchen. Statt billiger Massenware entscheiden sich viele für langlebige Qualität oder kaufen gebrauchte Kleidung auf Flohmärkten und Online-Plattformen."],
    ["2. Radiointerview: Viertagewoche", "Im heutigen Interview sprechen wir über die Viertagewoche. Einige Unternehmen testen das Modell bereits: Die Mitarbeiter arbeiten weniger Stunden bei gleichem Gehalt. Erste Ergebnisse zeigen, dass die Zufriedenheit steigt und es weniger Krankheitstage gibt."],
    ["3. Verbrauchertipp: Verträge online kündigen", "Achtung bei Abonnements im Internet: Seit der neuen Regelung müssen Anbieter einen gut sichtbaren Kündigungsbutton auf ihrer Webseite haben. So können Verbraucher Verträge mit wenigen Klicks beenden, ohne lange Briefe zu schreiben."],
    ["4. Gesundheit: Bewegung im Büroalltag", "Wer den ganzen Tag am Schreibtisch sitzt, riskiert Rückenschmerzen. Physiotherapeuten raten dazu, jede Stunde kurz aufzustehen, sich zu strecken und Telefonate im Stehen zu führen. Schon zwanzig Minuten Spazierengehen in der Mittagspause helfen enorm."],
    ["5. Bildung: Duales Studium in Deutschland", "Das duale Studium verbindet Theorie an der Hochschule mit praktischer Arbeit in einem Unternehmen. Studierende erhalten nicht nur ein monatliches Gehalt, sondern haben nach dem Abschluss auch hervorragende Chancen auf eine feste Übernahme."]
  ];

  const extraHoeren = [
    "6. Verkehr: Ausbau der Fahrradwege", "7. Medien: Umgang mit Fake News", "8. Kultur: Lange Nacht der Museen",
    "9. Umwelt: Lebensmittelverschwendung stoppen", "10. Arbeit: Bewerbungsgespräch per Video",
    "11. Wohnen: Mehrgenerationenhäuser", "12. Freizeit: Freiwilliges Soziales Jahr",
    "13. Technik: Datenschutz bei Smart-Home-Geräten", "14. Sprache: Dialekte im deutschsprachigen Raum",
    "15. Ernährung: Zucker reduzieren im Alltag", "16. Tourismus: Urlaub im eigenen Land",
    "17. Wirtschaft: Fachkräftemangel im Handwerk", "18. Gesellschaft: Einsamkeit im Alter",
    "19. Schule: Finanzbildung für Jugendliche", "20. Energie: Solaranlagen auf Balkonen",
    "21. Sport: Vereinskultur in Deutschland", "22. Musik: Bedeutung von Musikunterricht",
    "23. Klima: Hitzeschutz für Senioren", "24. Karriere: Quereinstieg in die IT",
    "25. Alltag: Minimalismus und Ordnung"
  ];

  extraHoeren.forEach(t => {
    const clean = t.replace(/^\d+\.\s*/, "");
    hoerenThemes.push([
      t,
      `Willkommen zu unserem Kurzbeitrag zum Thema ${clean}. In den letzten Jahren hat sich hier viel verändert. Fachleute empfehlen, sich aktiv zu informieren und neue Möglichkeiten im Alltag auszuprobieren. Besonders wichtig ist dabei eine gute Planung, um langfristig positive Ergebnisse zu erzielen.`
    ]);
  });

  const hoerenList = hoerenThemes.map(([title, audio], idx) => ({
    title,
    audioText: audio,
    questions: [
      { q: `1. Worum geht es hauptsächlich in "${title.replace(/^\d+\.\s*/, "")}"?`, options: [`Um ein aktuelles Thema aus Alltag und Gesellschaft.`, `Um ein Rezept aus dem Mittelalter.`, `Um den Wetterbericht für morgen.`], correct: 0 },
      { q: `2. Welche Haltung oder Empfehlung wird im Beitrag genannt?`, options: [`Man sollte sich aktiv informieren und sinnvoll handeln.`, `Man sollte gar nichts unternehmen.`, `Das Thema betrifft nur Kinder.`], correct: 0 },
      { q: `3. Was wird als positiver Effekt beschrieben?`, options: [`Höhere Kosten für alle.`, `Langfristig positive Ergebnisse und mehr Zufriedenheit.`, `Weniger Freizeit.`], correct: 1 },
      { q: `4. Für wen ist dieser Beitrag besonders relevant?`, options: [`Für interessierte Bürgerinnen und Bürger im Alltag.`, `Nur für Astronauten.`, `Nur für Profisportler.`], correct: 0 }
    ]
  }));

  // 100 Schreiben prompts (50 Forumbeitrag + 50 Beschwerde/E-Mail)
  const schreibenThemes = [
    "Homeoffice: Vor- und Nachteile", "Handyverbot an Schulen", "Vegetarische Ernährung in Kantinen", "Kostenloser öffentlicher Nahverkehr",
    "Online-Kurse statt Präsenzunterricht", "Viertagewoche bei vollem Lohn", "Plastikverbot im Supermarkt", "Tempolimit auf Autobahnen",
    "Schuluniformen einführen?", "Soziale Medien: Segen oder Fluch?", "Auslandsjahr nach der Schule", "Carsharing in Großstädten",
    "Bargeldabschaffung: Pro und Contra", "Haustiere im Büro erlauben?", "Lebenslanges Lernen im Beruf", "Fast Fashion und Umwelt",
    "E-Books vs. gedruckte Bücher", "Videoüberwachung an öffentlichen Plätzen", "Künstliche Intelligenz im Alltag", "Gesundes Essen am Arbeitsplatz",
    "Sportpflicht in Unternehmen", "Flugreisen verteuern für den Klimaschutz?", "Wohnen in der Stadt oder auf dem Land?", "Generationswohnen fördern",
    "Ehrenamtliche Arbeit für Jugendliche", "Werbung für ungesunde Lebensmittel verbieten?", "Studiengebühren in Deutschland", "Fremdsprachen ab dem Kindergarten",
    "Online-Shopping vs. lokale Geschäfte", "Work-Life-Balance verbessern", "Digital Detox am Wochenende", "Sprachreisen zum Deutschlernen",
    "Fahrradfreundliche Innenstädte", "Lebensmittelverschwendung reduzieren", "Flexible Arbeitszeiten", "Teilzeitarbeit für Führungskräfte",
    "Noten in der Grundschule abschaffen?", "Kulturangebote kostenlos machen?", "Tourismus begrenzen in beliebten Städten", "Mehr Grünflächen in Städten",
    "Altersgrenze für den Führerschein?", "Pflegeberufe besser bezahlen", "Papierlose Büros", "Podcasts als Lernmittel",
    "Wohngemeinschaften für Senioren", "Secondhand-Kleidung kaufen", "Unverpackt einkaufen", "Weniger Verpackungsmüll",
    "Fitnessstudios vs. Sport im Freien", "Musikunterricht für alle Kinder"
  ];

  const schreibenList = [];
  schreibenThemes.forEach((theme, i) => {
    schreibenList.push({
      id: i + 1,
      type: "Forumbeitrag (Goethe/ÖSD B2)",
      title: `${i + 1}. Forumbeitrag: ${theme}`,
      prompt: `در یک انجمن اینترنتی درباره موضوع «${theme}» بحث می‌شود. نظر شخصی خود را بنویسید، حداقل دو دلیل بیاورید، یک جایگزین یا راه‌حل پیشنهاد دهید و مزایای آن را توضیح دهید. (حداقل ۱۵۰ کلمه)`
    });
  });
  schreibenThemes.forEach((theme, i) => {
    schreibenList.push({
      id: 51 + i,
      type: "Beschwerde / Formelle E-Mail",
      title: `${51 + i}. E-Mail (رسمی/شکایت): ${theme}`,
      prompt: `یک ایمیل رسمی درباره موضوع «${theme}» به مدیر یک شرکت یا برگزارکننده دوره بنویسید. مشکل یا درخواست خود را دقیق توضیح دهید، نارضایتی یا پیشنهاد خود را محترمانه بیان کنید و خواستار راه‌حل یا پاسخ سریع شوید.`
    });
  });

  // 100 Sprechen prompts (50 Teil 1 Vortrag + 50 Teil 2 Diskussion)
  const sprechenList = [];
  schreibenThemes.forEach((theme, i) => {
    sprechenList.push({
      id: i + 1,
      type: "Teil 1: Vortrag (ارائه ۴ دقیقه‌ای)",
      title: `${i + 1}. Vortrag: ${theme}`,
      prompt: `درباره موضوع «${theme}» یک ارائه ساختاریافته (حدود ۴ دقیقه) آماده کنید: ۱. مقدمه و تجربه شخصی، ۲. مزایا، ۳. معایب یا چالش‌ها، ۴. نتیجه‌گیری و نظر شخصی.`
    });
  });
  schreibenThemes.forEach((theme, i) => {
    sprechenList.push({
      id: 51 + i,
      type: "Teil 2: Diskussion (بحث ۵ دقیقه‌ای)",
      title: `${51 + i}. Diskussion: ${theme}`,
      prompt: `شما و هم‌گروهی‌تان باید درباره موضوع «${theme}» به یک تصمیم مشترک برسید. مواضع خود را با دلیل بیان کنید، به نظرات طرف مقابل واکنش نشان دهید و در پایان یک جمع‌بندی مشترک ارائه دهید.`
    });
  });

  return {
    lesen: lesenTopics,      // 20 passages x 5 Qs = 100 Fragen
    hoeren: hoerenList,      // 25 tracks x 4 Qs = 100 Fragen
    schreiben: schreibenList,// 100 Schreibaufgaben
    sprechen: sprechenList   // 100 Sprechaufgaben
  };
})();
