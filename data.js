// 30-Day Intensive Study Plan + 61 Individual Grammar Topics (A1-B2) + High-Frequency Vocabulary
const APP_DATA = {
  studyPlan: [
    { day: 1, phase: "مرور A1–B1", title: "روز ۱: ساختار جمله، تمام حروف اضافه، صرف صفت و آرتیکل‌ها", tasks: ["گرامر (۳ مبحث): ساختار جمله (Satzbau)، تمام حروف اضافه، صرف آرتیکل و صفت", "لغت: ۳۰۰ لغت و فعل پایه A1", "Hören: تمرین شنیداری روزمره", "Schreiben: نوشتن ۱ ایمیل رسمی با Redemittel", "Sprechen: تمرین معرفی و موضوعات پایه"] },
    { day: 2, phase: "مرور A1–B1", title: "روز ۲: منفی کردن با nicht، ضمایر ملکی، جمع و جنسیت اسامی", tasks: ["گرامر (۳ مبحث): منفی کردن با nicht و جایگاه آن، ضمایر ملکی، قواعد جمع و تشخیص جنسیت", "لغت: ۳۰۰ لغت و فعل A1–A2", "Hören: پادکست کوتاه آلمانی", "Schreiben: نوشتن ۱ ایمیل درخواست اطلاعات", "Sprechen: تمرین Teil 1 (ارائه کوتاه)"] },
    { day: 3, phase: "مرور A1–B1", title: "روز ۳: افعال جداشدنی، افعال کمکی، جملات امری", tasks: ["گرامر (۳ مبحث): افعال جداشدنی، افعال کمکی (Modalverben)، جملات امری (Imperativ)", "لغت: ۳۰۰ لغت و فعل بی‌قاعده", "Hören: تمرین شنیداری اخبار ساده", "Schreiben: نوشتن ۱ ایمیل تعریف خاطره", "Sprechen: صحبت درباره تجربیات گذشته"] },
    { day: 4, phase: "مرور A1–B1", title: "روز ۴: Perfekt و Präteritum، حروف ربط جایگاه ۰، ۱ و انتهایی", tasks: ["گرامر (۳ مبحث): Perfekt و Präteritum، حروف ربط جایگاه ۰ و ۱، حروف ربط پیرو (weil/dass/wenn)", "لغت: ۳۰۰ لغت موضوعی کار و تحصیل", "Hören: تمرین مصاحبه کوتاه", "Schreiben: نوشتن ۱ ایمیل بیان دلیل و نظر", "Sprechen: تمرین بیان نظر با weil و deshalb"] },
    { day: 5, phase: "مرور A1–B1", title: "روز ۵: جملات موصولی، جملات مجهول، Konjunktiv II", tasks: ["گرامر (۳ مبحث): جملات موصولی (Relativsätze)، جملات مجهول (Passiv)، Konjunktiv II حال", "لغت: ۳۰۰ لغت و فعل با حرف اضافه", "Hören: تمرین شنیداری B1", "Schreiben: نوشتن ۱ ایمیل مودبانه با Konjunktiv II", "Sprechen: تمرین درخواست مودبانه و بحث"] },
    { day: 6, phase: "مرور A1–B1", title: "روز ۶: آینده (Futur I)، N-Deklination، Genitiv", tasks: ["گرامر (۳ مبحث): جملات آینده (Futur I)، صرف N-Deklination، حالت Genitiv", "لغت: ۳۰۰ لغت موضوعی جامعه و شهر", "Hören: تمرین شنیداری B1–B2", "Schreiben: نوشتن ۱ ایمیل شکایت (Beschwerde)", "Sprechen: تمرین ارائه درباره آینده"] },
    { day: 7, phase: "مرور A1–B1", title: "روز ۷: Plusquamperfekt، bevor و nachdem، während", tasks: ["گرامر (۳ مبحث): گذشته کامل (Plusquamperfekt)، bevor و nachdem، während", "لغت: ۳۰۰ لغت موضوعی سفر و فرهنگ", "Hören: تمرین شنیداری داستانی", "Schreiben: نوشتن ۱ ایمیل رسمی با ساختار زمانی", "Sprechen: تمرین Teil 2 (بحث دو نفره)"] },
    { day: 8, phase: "مرور A1–B1", title: "روز ۸: indem/sodass/so...dass، obwohl، um...zu/Infinitiv+zu/ob/als ob", tasks: ["گرامر (۳ مبحث): indem و sodass/so...dass، obwohl و trotzdem، um...zu و Infinitiv mit zu و ob/als ob", "لغت: ۳۰۰ لغت کلیدی B1", "Hören: تمرین شنیداری گفت‌وگو", "Schreiben: نوشتن ۱ متن استدلالی (Forumbeitrag)", "Sprechen: تمرین مقایسه و استدلال"] },
    { day: 9, phase: "مرور A1–B1", title: "روز ۹: جمع‌بندی گرامرهای A1–B1 و رفع اشکال", tasks: ["گرامر: مرور سریع تمام نکات A1–B1", "لغت: مرور ۳۰۰ لغت سخت‌تر هفته اول", "Hören: تست شنیداری کامل B1", "Schreiben: نوشتن ۱ ایمیل زمان‌بندی شده", "Sprechen: شبیه‌سازی کامل مکالمه B1"] },
    { day: 10, phase: "مرور A1–B1", title: "روز ۱۰: آزمون ارزیابی A1–B1", tasks: ["گرامر: تست جامع A1–B1", "لغت: ۳۰۰ لغت جدید (ورود به B2)", "Hören: ۱ بخش کامل Hören", "Schreiben: ۱ ایمیل رسمی کامل", "Sprechen: ۱ ارائه ۴ دقیقه‌ای"] },
    { day: 11, phase: "مرور A1–B1", title: "روز ۱۱: تثبیت افعال بی‌قاعده و حروف اضافه", tasks: ["گرامر: مرور افعال با حرف اضافه و حروف اضافه Genitiv", "لغت: ۳۰۰ لغت پرکاربرد B2", "Hören: پادکست آلمانی سطح B2", "Schreiben: ۱ ایمیل دعوت یا عذرخواهی رسمی", "Sprechen: تمرین بحث موافق و مخالف"] },
    { day: 12, phase: "مرور A1–B1", title: "روز ۱۲: آمادگی ورود به فاز تخصصی B2", tasks: ["گرامر: مرور نهایی جملات پیرو و مجهول", "لغت: ۳۰۰ لغت تخصصی محیط زیست و سلامت", "Hören: تمرین یادداشت‌برداری حین شنیدن", "Schreiben: ۱ متن نظر شخصی", "Sprechen: تمرین پاسخ به سوالات چالشی"] },
    { day: 13, phase: "یادگیری B2", title: "روز ۱۳: عبارات با es، نکات جمله‌سازی B2، einerseits...andererseits", tasks: ["گرامر (۳ مبحث): عبارات با es، نکات جمله‌سازی سطح B2، einerseits...andererseits", "لغت: ۳۰۰ لغت B2 (کار و دورکاری)", "Hören: تمرین Hören B2", "Schreiben: ۱ Forumbeitrag با حروف ربط دوتایی", "Sprechen: ارائه با einerseits...andererseits"] },
    { day: 14, phase: "یادگیری B2", title: "روز ۱۴: Passiv در زمان‌های مختلف، indem/dadurch dass، Konjunktiv I", tasks: ["گرامر (۳ مبحث): Passiv در همه زمان‌ها، indem و dadurch dass، Konjunktiv I", "لغت: ۳۰۰ لغت و ترکیب Nomen-Verb", "Hören: تمرین Hören B2", "Schreiben: ۱ ایمیل رسمی با مجهول", "Sprechen: بحث درباره قوانین محل کار"] },
    { day: 15, phase: "یادگیری B2", title: "روز ۱۵: Relativpronomen im Genitiv، Relativpronomen wer، Indefinitpronomen", tasks: ["گرامر (۳ مبحث): ضمایر موصولی Genitiv (dessen/deren)، ضمیر موصولی wer، ضمایر نامعین", "لغت: ۳۰۰ لغت B2 (آموزش و دانشگاه)", "Hören: تمرین Hören B2", "Schreiben: ۱ ایمیل شکایت یا پیشنهاد", "Sprechen: تمرین Teil 1 (Vortrag)"] },
    { day: 16, phase: "یادگیری B2", title: "روز ۱۶: Konjunktiv II Vergangenheit، Partizipien als Adjektive، Modalpartikel", tasks: ["گرامر (۳ مبحث): Konjunktiv II گذشته، Partizip I & II به عنوان صفت، Modalpartikel", "لغت: ۳۰۰ لغت B2 (رسانه و دیجیتال)", "Hören: اخبار و گزارش آلمانی", "Schreiben: ۱ متن گزارش با Konjunktiv", "Sprechen: تمرین بیان حسرت و شرط گذشته"] },
    { day: 17, phase: "یادگیری B2", title: "روز ۱۷: افعال/اسامی/صفات با حروف اضافه، Modalverbähnliche Verben", tasks: ["گرامر (۳ مبحث): فعل‌ها، اسامی و صفات با حروف اضافه مشخص، افعال شبهِ کمکی، مرور Nomen-Verb", "لغت: ۳۰۰ لغت B2 (اقتصاد و مصرف)", "Hören: مصاحبه تخصصی B2", "Schreiben: ۱ ایمیل رسمی با ساختارهای B2", "Sprechen: تمرین بیان احتمال و استدلال"] },
    { day: 18, phase: "یادگیری B2", title: "روز ۱۸: مرور عمیق حروف اضافه و جمله‌سازی پیشرفته B2", tasks: ["گرامر: اسمی‌سازی و جایگزین‌های مجهول", "لغت: ۳۰۰ لغت B2 (جامعه و فرهنگ)", "Hören: گفت‌وگوی طبیعی آلمانی", "Schreiben: ۱ Forumbeitrag کامل", "Sprechen: استفاده از Modalpartikel در مکالمه"] },
    { day: 19, phase: "یادگیری B2", title: "روز ۱۹: تثبیت تمام گرامرهای چالشی B2", tasks: ["گرامر: مرور Konjunktiv I & II گذشته و Partizipien", "لغت: ۳۰۰ لغت و حرف اضافه تخصصی", "Hören: تست کامل Hören B2", "Schreiben: ۱ ایمیل رسمی کامل در ۳۰ دقیقه", "Sprechen: شبیه‌سازی Teil 1 + Teil 2"] },
    { day: 20, phase: "یادگیری B2", title: "روز ۲۰: تکنیک‌های Lesen B2 + مرور گرامر", tasks: ["گرامر: مرور ۳ مبحث چالشی B2", "لغت: ۳۰۰ لغت جدید B2", "Hören: ۱ فایل صوتی کامل B2", "Schreiben: ۱ متن استدلالی با Redemittel", "Sprechen: تمرین مدیریت زمان در ارائه"] },
    { day: 21, phase: "یادگیری B2", title: "روز ۲۱: تکنیک‌های Hören B2 + مرور گرامر", tasks: ["گرامر: مرور ۳ مبحث چالشی B2", "لغت: ۳۰۰ لغت جدید B2", "Hören: ۲ بخش کامل Hören B2", "Schreiben: ۱ ایمیل شکایت با لحن رسمی", "Sprechen: تمرین متقاعد کردن طرف مقابل"] },
    { day: 22, phase: "یادگیری B2", title: "روز ۲۲: تکنیک‌های Schreiben B2 (گوته و ÖSD)", tasks: ["گرامر: مرور ساختارهای نمره‌آور Schreiben", "لغت: ۳۰۰ لغت و ردمیتل‌های نوشتاری", "Hören: ۱ بخش Hören", "Schreiben: نوشتن ۲ متن کامل", "Sprechen: تمرین روان‌خوانی و تلفظ"] },
    { day: 23, phase: "یادگیری B2", title: "روز ۲۳: تکنیک‌های Sprechen B2 (گوته و ÖSD)", tasks: ["گرامر: مرور ساختارهای گفتاری", "لغت: ۳۰۰ لغت و ردمیتل‌های مکالمه", "Hören: ۱ بخش Hören", "Schreiben: ۱ ایمیل رسمی", "Sprechen: ضبط صدا و تحلیل ارائه ۴ دقیقه‌ای"] },
    { day: 24, phase: "یادگیری B2", title: "روز ۲۴: جمع‌بندی کل گرامرهای B2", tasks: ["گرامر: مرور جامع تمام گرامرهای B2", "لغت: مرور ۳۰۰ لغت کلیدی B2", "Hören: تست شنیداری B2", "Schreiben: ۱ متن کامل", "Sprechen: تمرین بحث آزاد"] },
    { day: 25, phase: "آزمون آزمایشی", title: "روز ۲۵: آزمون آزمایشی کامل ۱ (Lesen & Hören)", tasks: ["اجرای زمان‌بندی شده Lesen و Hören B2", "مرور ۳۰۰ لغت پرتکرار آزمون", "Schreiben: ۱ ایمیل سریع", "Sprechen: ۱۰ دقیقه تمرین موضوعات امتحانی"] },
    { day: 26, phase: "آزمون آزمایشی", title: "روز ۲۶: آزمون آزمایشی کامل ۱ (Schreiben & Sprechen)", tasks: ["نوشتن ۲ متن کامل آزمون با Redemittel", "شبیه‌سازی کامل Sprechen با تایمر", "Hören: گوش دادن به پادکست آلمانی", "لغت: مرور ۳۰۰ لغت نشان‌دار"] },
    { day: 27, phase: "آزمون آزمایشی", title: "روز ۲۷: رفع اشکال گرامرهای چالشی", tasks: ["مرور اشتباهات آزمون ۱", "لغت: ۳۰۰ لغت نهایی", "Hören: تمرین شنیداری", "Schreiben: ۱ ایمیل بی‌نقص", "Sprechen: تمرین پاسخ‌های فوری"] },
    { day: 28, phase: "آزمون آزمایشی", title: "روز ۲۸: آزمون آزمایشی کامل ۲ (شرایط واقعی)", tasks: ["اجرای هر ۴ مهارت در یک روز", "مدیریت زمان و استرس", "مرور ۳۰۰ لغت کلیدی"] },
    { day: 29, phase: "آزمون آزمایشی", title: "روز ۲۹: مرور نهایی Redemittel، افعال و گرامر", tasks: ["مرور جملات طلایی Schreiben و Sprechen", "مرور ۳۰۰ لغت نهایی", "Hören سبک"] },
    { day: 30, phase: "آزمون آزمایشی", title: "روز ۳۰: استراحت ذهنی و آمادگی روز آزمون", tasks: ["مرور بسیار سبک نکات طلایی", "آماده‌سازی مدارک و استراحت کافی"] }
  ],

  grammar: [
    // ================= A1 (15 مبحث مجزا) =================
    {
      id: "a1_01", level: "A1", title: "صرف فعل در زمان حال (Verbkonjugation)",
      summary: "در آلمانی مصدر افعال به -en یا -n ختم می‌شود. برای صرف، ریشه فعل را جدا کرده و پایانه‌های زیر را اضافه می‌کنیم:\n• ich: -e | du: -st | er/sie/es: -t | wir: -en | ihr: -t | sie/Sie: -en\nنکته: در افعال با ریشه مختوم به -t/-d (مثل arbeiten) قبل از -st و -t یک e اضافه می‌شود (du arbeitest). برخی افعال قوی در du و er/sie/es تغییر صدا می‌دهند (a->ä, e->i/ie مثل fahren->fährst, sprechen->sprichst).",
      examples: [
        { de: "Ich wohne in Teheran, aber mein Bruder wohnt in Berlin.", fa: "من در تهران زندگی می‌کنم، اما برادرم در برلین زندگی می‌کند." },
        { de: "Sprichst du Deutsch? – Ja, ich lerne jeden Tag.", fa: "آیا آلمانی صحبت می‌کنی؟ - بله، هر روز یاد می‌گیرم." }
      ]
    },
    {
      id: "a1_02", level: "A1", title: "ساختار جمله پایه (Satzbau: Hauptsatz)",
      summary: "قانون طلایی جمله خبری در آلمانی: فعل صرف‌شده همیشه در جایگاه دوم (Position 2) قرار می‌گیرد.\n• حالت عادی: فاعل (۱) + فعل (۲) + بقیه جمله\n• حالت وارونه (Inversion): اگر قید زمان یا مکان در جایگاه ۱ بیاید، فاعل بلافاصله بعد از فعل (جایگاه ۳) می‌آید.\n• اگر جمله دو بخش فعلی داشته باشد (مثل فعل کمکی + مصدر)، فعل صرف‌شده جایگاه ۲ و بخش دوم انتهای جمله می‌رود.",
      examples: [
        { de: "Ich gehe heute ins Kino.", fa: "من امروز به سینما می‌روم." },
        { de: "Heute gehe ich ins Kino.", fa: "امروز به سینما می‌روم. (فعل همچنان جایگاه دوم)" }
      ]
    },
    {
      id: "a1_03", level: "A1", title: "سوالی کردن جمله (Ja/Nein-Fragen & W-Fragen)",
      summary: "دو نوع سوال در آلمانی داریم:\n۱. سوال بله/خیر (Ja/Nein-Frage): بدون کلمه پرسشی، فعل صرف‌شده در جایگاه اول (Position 1) قرار می‌گیرد.\n۲. سوال با کلمه پرسشی (W-Frage): کلمه پرسشی (Wer, Was, Wo, Wohin, Woher, Wann, Wie, Warum...) در جایگاه ۱ و فعل در جایگاه ۲ می‌آید.",
      examples: [
        { de: "Kommst du morgen zur Party?", fa: "آیا فردا به مهمانی می‌آیی؟ (سوال بله/خیر)" },
        { de: "Wann beginnt der Deutschkurs?", fa: "کلاس آلمانی کی شروع می‌شود؟ (W-Frage)" }
      ]
    },
    {
      id: "a1_04", level: "A1", title: "منفی کردن با nicht و جایگاه آن در حالت‌های مختلف جمله",
      summary: "برای منفی کردن اسم با آرتیکل نامعین یا بدون آرتیکل از kein استفاده می‌کنیم. در سایر موارد از nicht استفاده می‌شود.\nجایگاه دقیق nicht:\n۱. انتهای جمله: وقتی کل جمله یا فعلِ بدون قید منفی شود.\n۲. بلافاصله قبل از چیزی که منفی می‌شود (قبل از صفت، قید مکان/زمان، یا عبارت حرف اضافه‌ای).\n۳. بلافاصله قبل از بخش دوم فعل در انتهای جمله (قبل از مصدر، Partizip II یا پیشوند جداشدنی).",
      examples: [
        { de: "Ich kaufe das Auto nicht. (منفی کردن کل جمله)", fa: "من این ماشین را نمی‌خرم." },
        { de: "Das Wetter ist heute nicht schön. (قبل از صفت)", fa: "هوا امروز خوب نیست." },
        { de: "Ich habe dich gestern nicht angerufen. (قبل از Partizip II)", fa: "دیروز به تو زنگ نزدم." }
      ]
    },
    {
      id: "a1_05", level: "A1", title: "تشخیص جنسیت اسامی (der, die, das)",
      summary: "هر اسم آلمانی یکی از ۳ جنسیت را دارد:\n• مذکر (der): روزها، ماه‌ها، فصل‌ها، مشاغل مردانه، و پسوندهای -er, -ling, -ig, -ismus, -or, -ant.\n• مونث (die): اعداد، اکثر میوه‌ها و درختان، مشاغل زنانه (-in)، و پسوندهای -ung, -heit, -keit, -schaft, -tät, -ion, -ik, -ei, -e (اکثر اسامی دوهجایی مختوم به -e).\n• خنثی (das): مصدرهای اسمی‌شده (das Lesen)، رنگ‌ها، فلزات، و پسوندهای -chen, -lein, -ment, -um, -tum.",
      examples: [
        { de: "der Frühling, der Tourismus, der Motor", fa: "بهار، گردشگری، موتور (مذکر)" },
        { de: "die Freiheit, die Universität, die Übung", fa: "آزادی، دانشگاه، تمرین (مونث)" },
        { de: "das Brötchen, das Museum, das Schwimmen", fa: "نان کوچک، موزه، شنا کردن (خنثی)" }
      ]
    },
    {
      id: "a1_06", level: "A1", title: "قواعد جمع اسامی (Pluralbildung)",
      summary: "آرتیکل جمع همیشه die است. ۵ الگوی اصلی جمع بستن:\n۱. بدون تغییر یا فقط اوملاوت: der Lehrer -> die Lehrer | der Apfel -> die Äpfel\n۲. پسوند -e (گاهی با اوملاوت): der Tisch -> die Tische | die Stadt -> die Städte\n۳. پسوند -er (اغلب با اوملاوت): das Kind -> die Kinder | das Haus -> die Häuser\n۴. پسوند -n / -en (تقریباً همه اسامی مونث و مختوم به -e): die Frau -> die Frauen | die Tasche -> die Taschen\n۵. پسوند -s (کلمات خارجی و مخفف‌ها): das Auto -> die Autos | das Handy -> die Handys",
      examples: [
        { de: "ein Buch -> zwei Bücher | eine Zeitung -> zwei Zeitungen", fa: "دو کتاب | دو روزنامه" },
        { de: "der Mann -> die Männer | das Zimmer -> die Zimmer", fa: "مردها | اتاق‌ها" }
      ]
    },
    {
      id: "a1_07", level: "A1", title: "ضمایر ملکی و صرف آن‌ها در حالت‌های مختلف (Possessivartikel)",
      summary: "ریشه‌های ملکی: mein (من)، dein (تو)، sein (او مذکر/خنثی)، ihr (او مونث/آن‌ها)، unser (ما)، euer (شما جمع؛ در صرف e دوم می‌افتد: eure)، Ihr (شما رسمی).\nجدول صرف در حالت‌ها:\n• Nominativ: mein (m/n) | meine (f/pl)\n• Akkusativ: meinen (m) | mein (n) | meine (f/pl)\n• Dativ: meinem (m/n) | meiner (f) | meinen (pl + n اسم)\n• Genitiv: meines (m/n + s/es اسم) | meiner (f/pl)",
      examples: [
        { de: "Ich sehe meinen (Akk) Bruder und helfe meiner (Dat) Schwester.", fa: "برادرم را می‌بینم و به خواهرم کمک می‌کنم." },
        { de: "Eure (Nom Pl) Kinder sind sehr höflich.", fa: "بچه‌های شما خیلی مودب هستند." }
      ]
    },
    {
      id: "a1_08", level: "A1", title: "حالت مفعولی مستقیم: آکوزاتیو (Akkusativ)",
      summary: "آکوزاتیو مفعول مستقیم جمله است (پرسش Wen? چه کسی را؟ / Was? چه چیزی را؟).\nتغییر آرتیکل فقط در اسم مذکر (Maskulin) اتفاق می‌افتد:\n• der -> den | ein -> einen | kein -> keinen | mein -> meinen\n• مونث (die)، خنثی (das) و جمع (die) بدون تغییر می‌مانند.\nضمایر شخصی در Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie/Sie.",
      examples: [
        { de: "Ich habe einen (m) Laptop und eine (f) Tasche.", fa: "من یک لپ‌تاپ و یک کیف دارم." },
        { de: "Er besucht mich heute Abend.", fa: "او امشب به دیدن من می‌آید." }
      ]
    },
    {
      id: "a1_09", level: "A1", title: "حالت مفعولی غیرمستقیم: داتیو (Dativ)",
      summary: "داتیو گیرنده عمل یا مفعول غیرمستقیم است (پرسش Wem? به چه کسی؟).\nتغییر آرتیکل در هر ۳ جنس و جمع:\n• مذکر و خنثی: dem / einem / keinem / meinem\n• مونث: der / einer / keiner / meiner\n• جمع: den + (n به آخر اسم اضافه می‌شود، مگر اسم خودش به n یا s ختم شود)\nافعال داتیوساز مهم: helfen, danken, gefallen, gehören, schmecken, passen, antworten, glauben.\nضمایر شخصی در Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen.",
      examples: [
        { de: "Ich danke dir für deine Hilfe.", fa: "به خاطر کمکت از تو تشکر می‌کنم." },
        { de: "Das Essen schmeckt den Kindern (Dat Pl) gut.", fa: "غذا به بچه‌ها مزه می‌دهد." }
      ]
    },
    {
      id: "a1_10", level: "A1", title: "افعال کمکی (Modalverben)",
      summary: "۶ فعل کمکی: können (توانستن)، müssen (اجبار)، dürfen (اجازه)، sollen (توصیه/باید)، wollen (خواستن)، mögen/möchten (دوست داشتن/میل داشتن).\nساختار: فعل کمکی در جایگاه ۲ صرف می‌شود و فعل اصلی به صورت مصدر (Infinitiv) در آخر جمله می‌آید. در ich و er/sie/es بدون پسوند هستند (ich kann, er will, sie muss).",
      examples: [
        { de: "Hier darf man nicht parken.", fa: "اینجا اجازه پارک کردن نیست." },
        { de: "Wir müssen morgen früh aufstehen.", fa: "فردا باید زود بیدار شویم." }
      ]
    },
    {
      id: "a1_11", level: "A1", title: "افعال جداشدنی (Trennbare Verben)",
      summary: "پیشوندهای جداشدنی (استرس‌دار): ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, zu-, zurück-.\n• زمان حال: پیشوند به انتهای جمله می‌رود (Ich rufe dich an).\n• با فعل کمکی: فعل کامل و به هم چسبیده در انتهای جمله می‌آید (Ich muss dich anrufen).\n• در Perfekt: ge- بین پیشوند و ریشه می‌آید (angerufen).",
      examples: [
        { de: "Der Unterricht fängt um 9 Uhr an.", fa: "کلاس ساعت ۹ شروع می‌شود." },
        { de: "Ich habe das Fenster aufgemacht.", fa: "پنجره را باز کردم." }
      ]
    },
    {
      id: "a1_12", level: "A1", title: "جملات امری (Imperativ)",
      summary: "برای دستور یا درخواست:\n• du: ریشه فعل بدون -st و بدون ضمیر du (Komm! Mach!). افعال با تغییر e->i حفظ می‌شوند (Gib! Lies! Iss!)، اما اوملاوت a->ä حذف می‌شود (Fahr!).\n• ihr: فعل صرف‌شده برای ihr بدون ضمیر (Kommt! Lest!).\n• Sie (رسمی): فعل + Sie (Kommen Sie bitte!).\n• استثنای sein: Sei ruhig! / Seid ruhig! / Seien Sie ruhig!",
      examples: [
        { de: "Lies bitte den Satz vor!", fa: "لطفاً جمله را بلند بخوان!" },
        { de: "Sprechen Sie bitte etwas langsamer!", fa: "لطفاً کمی آهسته‌تر صحبت کنید!" }
      ]
    },
    {
      id: "a1_13", level: "A1", title: "گذشته مکالمه: پرفکت (Perfekt)",
      summary: "ساختار: haben یا sein (جایگاه ۲) + Partizip II (انتهای جمله).\n• باقاعده: ge + ریشه + t (gemacht, gelernt). افعال مختوم به -ieren بدون ge- هستند (studiert).\n• بی‌قاعده: ge + ریشه تغییریافته + en (gesprochen, geschrieben).\n• با sein: افعال حرکتی با تغییر مکان (gehen, fahren, fliegen, kommen) و افعال تغییر حالت (aufstehen, einschlafen, sterben, werden) + sein و bleiben.",
      examples: [
        { de: "Ich habe gestern ein Buch gelesen.", fa: "دیروز یک کتاب خواندم." },
        { de: "Wir sind letztes Jahr nach Österreich geflogen.", fa: "سال گذشته به اتریش پرواز کردیم." }
      ]
    },

    // ================= A2 (13 مبحث مجزا) =================
    {
      id: "a2_01", level: "A2", title: "صرف آرتیکل‌ها در ۴ حالت (Kasus Übersicht)",
      summary: "مرور کامل تغییر آرتیکل معین (der/die/das) و نامعین (ein/eine/ein):\n• Nom: der/ein | die/eine | das/ein | die\n• Akk: den/einen | die/eine | das/ein | die\n• Dat: dem/einem | der/einer | dem/einem | den (+n)\n• Gen: des/eines (+s/es) | der/einer | des/eines (+s/es) | der",
      examples: [
        { de: "Der Lehrer gibt dem Schüler einen Test.", fa: "معلم به دانش‌آموز یک امتحان می‌دهد." }
      ]
    },
    {
      id: "a2_02", level: "A2", title: "تمام حروف اضافه (Akkusativ, Dativ, Wechselpräpositionen)",
      summary: "۱. همیشه Akkusativ: für, durch, gegen, ohne, um, bis, entlang.\n۲. همیشه Dativ: aus, bei, mit, nach, seit, von, zu, gegenüber, außer.\n۳. دوحالته (Wechselpräpositionen): in, an, auf, unter, über, vor, hinter, neben, zwischen.\n   - حرکت به سمت جایی (Wohin?) -> Akkusativ (stellen, legen, setzen, hängen)\n   - سکون در جایی (Wo?) -> Dativ (stehen, liegen, sitzen, hängen)",
      examples: [
        { de: "Ich hänge das Bild an die Wand (Akk). Jetzt hängt es an der Wand (Dat).", fa: "تابلو را به دیوار آویزان می‌کنم. الان روی دیوار آویزان است." },
        { de: "Nach der Arbeit fahre ich mit dem Bus ohne meinen Kollegen nach Hause.", fa: "بعد از کار با اتوبوس بدون همکارم به خانه می‌روم." }
      ]
    },
    {
      id: "a2_03", level: "A2", title: "صرف صفت‌ها (Adjektivdeklination)",
      summary: "۱. بعد از آرتیکل معین (der, dieser, jeder): -e در Nom مفرد و Akk مونث/خنثی؛ در بقیه موارد همیشه -en.\n۲. بعد از آرتیکل نامعین (ein, kein, mein...): در Nom مفرد و Akk مونث/خنثی، صفت علامت جنس را می‌گیرد (ein guter Mann, eine gute Frau, ein gutes Kind)؛ در بقیه موارد -en.\n۳. بدون آرتیکل (Nullartikel): صفت علامت آرتیکل معین را می‌گیرد (guter Wein, frische Milch, kaltes Wasser)، به جز Gen مذکر/خنثی (-en).",
      examples: [
        { de: "Der schnelle Zug fährt durch die schöne Landschaft.", fa: "قطار سریع‌السیر از میان منظره زیبا عبور می‌کند." },
        { de: "Ich trinke gern heißen Kaffee mit frischer Milch.", fa: "دوست دارم قهوه داغ با شیر تازه بنوشم." }
      ]
    },
    {
      id: "a2_04", level: "A2", title: "افعال انعکاسی (Reflexive Verben)",
      summary: "افعالی که با ضمیر انعکاسی (mich, dich, sich, uns, euch, sich) می‌آیند. اگر مفعول Akkusativ دیگری در جمله باشد، ضمیر انعکاسی برای ich و du به Dativ (mir, dir) تبدیل می‌شود.\nمثال‌های پرکاربرد: sich freuen auf/über، sich interessieren für، sich erinnern an، sich beeilen، sich duschen، sich anziehen.",
      examples: [
        { de: "Ich interessiere mich für Musik.", fa: "من به موسیقی علاقه دارم." },
        { de: "Ich putze mir (Dat) die Zähne (Akk).", fa: "دندان‌هایم را مسواک می‌زنم." }
      ]
    },
    {
      id: "a2_05", level: "A2", title: "گذشته ساده: پرتریتوم (Präteritum)",
      summary: "در نوشتار، داستان‌ها و اخبار به کار می‌رود، اما برای sein, haben, werden و افعال کمکی (Modalverben) در مکالمه روزمره نیز استفاده می‌شود.\n• sein: ich war, du warst, er war, wir waren\n• haben: ich hatte, du hattest, er hatte, wir hatten\n• Modalverben: konnte, musste, durfte, sollte, wollte, mochte\n• افعال باقاعده: ریشه + -te, -test, -te, -ten...",
      examples: [
        { de: "Gestern war ich müde und wollte früh schlafen.", fa: "دیروز خسته بودم و می‌خواستم زود بخوابم." },
        { de: "Er kaufte ein Ticket und fuhr nach Hamburg.", fa: "او یک بلیت خرید و به هامبورگ رفت." }
      ]
    },
    {
      id: "a2_06", level: "A2", title: "حروف ربط جایگاه صفر (Position 0)",
      summary: "این ۵ حرف ربط دو جمله اصلی (Hauptsatz) را به هم وصل می‌کنند و جایگاه فعل را تغییر نمی‌دهند:\n• und (و) | oder (یا) | aber (اما) | denn (زیرا) | sondern (بلکه - بعد از جمله منفی).",
      examples: [
        { de: "Ich lerne Deutsch, denn ich möchte in Wien arbeiten.", fa: "آلمانی می‌خوانم، زیرا می‌خواهم در وین کار کنم." },
        { de: "Er wohnt nicht in Bonn, sondern er wohnt in Köln.", fa: "او در بن زندگی نمی‌کند، بلکه در کلن زندگی می‌کند." }
      ]
    },
    {
      id: "a2_07", level: "A2", title: "حروف ربط جایگاه ۱ (deshalb, trotzdem, dann, sonst)",
      summary: "این کلمات قید ربطی هستند؛ اگر اول جمله دوم بیایند، جایگاه ۱ را اشغال می‌کنند و فعل صرف‌شده باید بلافاصله بعد از آن‌ها (جایگاه ۲) بیاید:\n• deshalb / deswegen / darum: به همین دلیل\n• trotzdem: با این حال\n• dann / danach: سپس / بعد از آن\n• sonst: وگرنه",
      examples: [
        { de: "Ich habe Kopfschmerzen, deshalb gehe ich heute nicht arbeiten.", fa: "سردرد دارم، به همین دلیل امروز سر کار نمی‌روم." },
        { de: "Es ist sehr kalt, trotzdem geht sie joggen.", fa: "خیلی سرد است، با این حال او به دویدن می‌رود." }
      ]
    },
    {
      id: "a2_08", level: "A2", title: "حرف ربط dass (جمله پیرو)",
      summary: "به معنی «که» و سازنده جمله پیرو (Nebensatz) است؛ یعنی فعل صرف‌شده به انتهای جمله می‌رود. بعد از افعال بیان نظر، احساس یا خبر (glauben, denken, meinen, wissen, hoffen, sagen) می‌آید.",
      examples: [
        { de: "Ich glaube, dass diese Prüfung gut machbar ist.", fa: "فکر می‌کنم که این امتحان به خوبی قابل انجام است." }
      ]
    },
    {
      id: "a2_09", level: "A2", title: "حرف ربط weil (جمله پیرو)",
      summary: "به معنی «چون / زیرا» و سازنده جمله پیرو (فعل در انتهای جمله). اگر جمله با weil شروع شود، جمله اصلی بلافاصله بعد از ویرگول با فعل شروع می‌شود.",
      examples: [
        { de: "Ich lerne viel, weil ich die B2-Prüfung bestehen will.", fa: "زیاد می‌خوانم، چون می‌خواهم در امتحان B2 قبول شوم." },
        { de: "Weil ich krank bin, bleibe ich im Bett.", fa: "چون مریضم، در تخت می‌مانم." }
      ]
    },
    {
      id: "a2_10", level: "A2", title: "حرف ربط wenn (و تفاوت با als)",
      summary: "• wenn (Nebensatz): ۱. به معنی «اگر» (شرطی) در هر زمانی، ۲. به معنی «وقتی که» برای زمان حال/آینده یا اتفاقات تکراری در گذشته (immer wenn).\n• als (Nebensatz): به معنی «وقتی که» فقط برای یک اتفاق یک‌باره در گذشته (مثل دوران کودکی یا یک سفر خاص).",
      examples: [
        { de: "Wenn ich Zeit habe, lese ich ein Buch.", fa: "وقتی/اگر وقت داشته باشم، کتاب می‌خوانم." },
        { de: "Als ich ein Kind war, lebte ich in Shiraz.", fa: "وقتی بچه بودم، در شیراز زندگی می‌کردم." }
      ]
    },
    {
      id: "a2_11", level: "A2", title: "افعال با حروف اضافه (Verben mit Präpositionen)",
      summary: "بسیاری از افعال آلمانی حرف اضافه ثابت با حالت مشخص (Akk یا Dat) دارند:\nwarten auf (+Akk)، denken an (+Akk)، sich freuen über/auf (+Akk)، träumen von (+Dat)، sprechen mit/über، teilnehmen an (+Dat)، bitten um (+Akk).\nپرسش برای اشیا: wo(r)+Präposition (Woran denkst du?)؛ برای انسان: Präposition+Wen/Wem (An wen denkst du?).",
      examples: [
        { de: "Ich warte auf den Bus. – Worauf wartest du?", fa: "منتظر اتوبوس هستم. - منتظر چه چیزی هستی؟" },
        { de: "Er nimmt an dem Kurs teil.", fa: "او در این دوره شرکت می‌کند." }
      ]
    },

    // ================= B1 (16 مبحث مجزا) =================
    {
      id: "b1_01", level: "B1", title: "جملات موصولی (Relativsätze)",
      summary: "توضیح اسم مرجع با ضمیر موصولی (der, die, das... در Dativ جمع: denen). جنس و عدد از اسم مرجع، و حالت دستوری از فعل جمله موصولی گرفته می‌شود. اگر فعل حرف اضافه داشته باشد، حرف اضافه قبل از ضمیر می‌آید.",
      examples: [
        { de: "Der Mann, dem ich geholfen habe, ist mein Nachbar.", fa: "مردی که به او کمک کردم همسایه‌ام است." },
        { de: "Die Stadt, in der ich wohne, ist sehr ruhig.", fa: "شهری که در آن زندگی می‌کنم خیلی آرام است." }
      ]
    },
    {
      id: "b1_02", level: "B1", title: "جملات مجهول پایه (Passiv: werden / sein)",
      summary: "• مجهول جریانی (Vorgangspassiv): werden + Partizip II (تمرکز روی فرآیند انجام کار).\n• مجهول حالتی (Zustandspassiv): sein + Partizip II (تمرکز روی وضعیت و نتیجه نهایی).\n• ذکر فاعل: برای شخص با von (+Dat) و برای ابزار/علت با durch (+Akk).",
      examples: [
        { de: "Die E-Mail wird gerade von der Sekretärin geschrieben.", fa: "ایمیل الان توسط منشی در حال نوشته شدن است." },
        { de: "Das Geschäft ist heute geschlossen.", fa: "مغازه امروز بسته است. (حالت)" }
      ]
    },
    {
      id: "b1_03", level: "B1", title: "Konjunktiv II (زمان حال و درخواست مودبانه)",
      summary: "برای بیان آرزوهای غیرواقعی، شرط حال، نصیحت (sollte) و درخواست مودبانه:\n• wäre, hätte, könnte, müsste, sollte, dürfte + würde + Infinitiv (برای سایر افعال).",
      examples: [
        { de: "Hätten Sie einen Moment Zeit für mich?", fa: "آیا یک لحظه وقت برای من دارید؟" },
        { de: "An deiner Stelle würde ich das Angebot annehmen.", fa: "به جای تو بودم این پیشنهاد را قبول می‌کردم." }
      ]
    },
    {
      id: "b1_04", level: "B1", title: "جملات آینده (Futur I)",
      summary: "ساختار: werden (صرف‌شده در جایگاه ۲) + Infinitiv (انتهای جمله). برای برنامه‌ریزی آینده، وعده و پیش‌بینی استفاده می‌شود.",
      examples: [
        { de: "Im nächsten Jahr werden wir eine neue Wohnung mieten.", fa: "سال آینده یک آپارتمان جدید اجاره خواهیم کرد." }
      ]
    },
    {
      id: "b1_05", level: "B1", title: "N-Deklination (صرف N)",
      summary: "اسامی مذکر خاص (موجودات زنده، ملیت‌ها و پسوندهای -e, -ant, -ent, -ist, -oge, -at مثل der Student, der Kollege, der Mensch, der Nachbar, der Herr, der Name) در تمام حالت‌های غیر از Nominativ مفرد پسوند -(e)n می‌گیرند.",
      examples: [
        { de: "Ich kenne den neuen Kollegen (Akk) und spreche mit dem Kunden (Dat).", fa: "همکار جدید را می‌شناسم و با مشتری صحبت می‌کنم." }
      ]
    },
    {
      id: "b1_06", level: "B1", title: "صفات جایگزین اسم (Nominalisierte Adjektive)",
      summary: "صفات می‌توانند به اسم تبدیل شوند (حرف اول بزرگ نوشته می‌شود)، اما همچنان دقیقاً مانند صفت بر اساس آرتیکل قبلشان صرف می‌شوند! (مثل der/ein Deutsche, viele Jugendliche, etwas Gutes, nichts Neues).",
      examples: [
        { de: "Der Verletzte wurde ins Krankenhaus gebracht.", fa: "فرد مجروح به بیمارستان منتقل شد." },
        { de: "Ich wünsche Ihnen alles Gute!", fa: "برایتان آرزوی بهترین‌ها را دارم!" }
      ]
    },
    {
      id: "b1_07", level: "B1", title: "گذشته کامل (Plusquamperfekt)",
      summary: "ساختار: hatte / war (Präteritum از haben/sein) + Partizip II. برای بیان عملی که قبل از یک اتفاق دیگر در گذشته رخ داده است (گذشتهِ گذشته).",
      examples: [
        { de: "Als ich am Bahnhof ankam, war der Zug schon abgefahren.", fa: "وقتی به ایستگاه رسیدم، قطار از قبل حرکت کرده بود." }
      ]
    },
    {
      id: "b1_08", level: "B1", title: "حرف ربط bevor",
      summary: "به معنی «قبل از اینکه» (Nebensatz - فعل در آخر). عملی که در جمله اصلی می‌آید از نظر زمانی قبل از عملِ جمله bevor انجام می‌شود.",
      examples: [
        { de: "Bevor ich ins Bett gehe, putze ich mir die Zähne.", fa: "قبل از اینکه به رختخواب بروم، مسواک می‌زنم." }
      ]
    },
    {
      id: "b1_09", level: "B1", title: "حرف ربط nachdem",
      summary: "به معنی «بعد از اینکه» (Nebensatz). قانون تغییر زمان: جمله nachdem همیشه یک زمان عقب‌تر از جمله اصلی است (اگر جمله اصلی گذشته باشد، جمله nachdem باید Plusquamperfekt باشد).",
      examples: [
        { de: "Nachdem er das Studium abgeschlossen hatte, fand er eine gute Stelle.", fa: "بعد از اینکه تحصیلش را تمام کرد، شغل خوبی پیدا کرد." }
      ]
    },
    {
      id: "b1_10", level: "B1", title: "حرف ربط و حرف اضافه während",
      summary: "۱. به عنوان حرف ربط (Nebensatz): به معنی «در حالی که» (هم‌زمانی دو کار یا تضاد).\n۲. به عنوان حرف اضافه (با Genitiv): به معنی «در طولِ...» (während des Kurses).",
      examples: [
        { de: "Während ich koche, hört mein Bruder Musik.", fa: "در حالی که آشپزی می‌کنم، برادرم موسیقی گوش می‌دهد." },
        { de: "Während des Unterrichts darf man nicht telefonieren.", fa: "در طول کلاس نباید تلفنی صحبت کرد." }
      ]
    },
    {
      id: "b1_11", level: "B1", title: "حالت مضاف‌الیه: Genitiv",
      summary: "برای بیان مالکیت و بعد از حروف اضافه Genitiv (wegen, trotz, während, statt). در مذکر و خنثی مفرد آرتیکل des/eines می‌شود و اسم پسوند -s یا -es می‌گیرد. در مونث و جمع آرتیکل der می‌شود.",
      examples: [
        { de: "Trotz des Regens gehen wir spazieren.", fa: "با وجود باران، پیاده‌روی می‌رویم." },
        { de: "Das Haus meiner Großeltern liegt auf dem Land.", fa: "خانه پدربزرگ و مادربزرگم در روستا قرار دارد." }
      ]
    },
    {
      id: "b1_12", level: "B1", title: "حرف ربط indem",
      summary: "به معنی «از طریقِ اینکه / با انجامِ...» (Nebensatz) برای بیان روش و وسیله رسیدن به یک هدف.",
      examples: [
        { de: "Man kann Strom sparen, indem man das Licht ausschaltet.", fa: "با خاموش کردن چراغ می‌توان در مصرف برق صرفه‌جویی کرد." }
      ]
    },
    {
      id: "b1_13", level: "B1", title: "حروف ربط sodass و so..., dass",
      summary: "برای بیان نتیجه (Nebensatz):\n• sodass: در یک جمله پیرو بدون اشاره قبلی (در نتیجه / طوری که).\n• so + صفت/قید + , dass: وقتی بخواهیم روی شدت صفت تأکید کنیم.",
      examples: [
        { de: "Er spricht sehr deutlich, sodass ihn alle verstehen.", fa: "او خیلی واضح صحبت می‌کند، طوری که همه متوجه می‌شوند." },
        { de: "Der Film war so langweilig, dass ich eingeschlafen bin.", fa: "فیلم آن‌قدر خسته‌کننده بود که خوابم برد." }
      ]
    },
    {
      id: "b1_14", level: "B1", title: "حرف ربط obwohl (تضاد)",
      summary: "به معنی «با وجود اینکه / اگرچه» (Nebensatz - فعل در انتها). معادل جمله‌سازی آن با trotzdem در جایگاه ۱ است.",
      examples: [
        { de: "Obwohl ich wenig geschlafen habe, bin ich heute fit.", fa: "با وجود اینکه کم خوابیده‌ام، امروز سرحال هستم." }
      ]
    },
    {
      id: "b1_15", level: "B1", title: "حرف ربط دوگانه Entweder...oder",
      summary: "به معنی «یا ... یا ...» برای بیان دو گزینه که فقط یکی ممکن است. بعد از entweder می‌تواند فاعل یا فعل بیاید.",
      examples: [
        { de: "Entweder fahren wir mit dem Zug oder wir nehmen das Auto.", fa: "یا با قطار می‌رویم یا ماشین را می‌بریم." }
      ]
    },
    {
      id: "b1_16", level: "B1", title: "ساختارهای um...zu, Infinitiv mit zu, ob, statt...dass, als ob",
      summary: "• um...zu + Infinitiv: برای بیان هدف (وقتی فاعل دو جمله یکی است؛ اگر متفاوت باشد: damit).\n• Infinitiv mit zu: بعد از افعالی مثل versuchen, hoffen, planen, es ist wichtig.\n• ob (Nebensatz): آیا (سوال غیرمستقیم بله/خیر).\n• statt...dass / statt...zu: به جای اینکه.\n• als ob (+ Konjunktiv II): طوری که انگار...",
      examples: [
        { de: "Ich übe täglich, um fließend Deutsch zu sprechen.", fa: "روزانه تمرین می‌کنم تا روان آلمانی صحبت کنم." },
        { de: "Anstatt zu lernen, spielt er Computerspiele.", fa: "به جای اینکه درس بخواند، بازی کامپیوتری می‌کند." },
        { de: "Sie tut so, als ob sie mich nicht kennen würde.", fa: "طوری رفتار می‌کند که انگار مرا نمی‌شناسد." }
      ]
    },

    // ================= B2 (14 مبحث مجزا) =================
    {
      id: "b2_01", level: "B2", title: "عبارات با es (es-Sätze)",
      summary: "سه کاربرد کلیدی es در B2:\n۱. فاعل صوری ثابت (غیرقابل حذف): es gibt, es geht um (+Akk), es handelt sich um (+Akk), es kommt auf (+Akk) an.\n۲. جایگزین جمله پیرو (Korrelat-es): در جایگاه ۱ یا بعد از افعالی مثل finden/halten برای اشاره به جمله dass یا Infinitiv+zu در ادامه.\n۳. تغییر حالت: es fällt mir schwer/leicht (برایم سخت/آسان است).",
      examples: [
        { de: "Es fällt mir schwer, mir alle Wörter zu merken.", fa: "برایم سخت است همه لغات را به خاطر بسپارم." },
        { de: "In der Diskussion geht es um das Thema Umweltschutz.", fa: "در این بحث صحبت از موضوع حفاظت از محیط زیست است." }
      ]
    },
    {
      id: "b2_02", level: "B2", title: "نکات جمله‌سازی سطح B2 (Satzbau B2)",
      summary: "۱. Vorfeld: قرار دادن کل یک جمله پیرو (Nebensatz) یا عبارت حرف اضافه‌ای در جایگاه ۱ برای تأکید -> جمله اصلی بلافاصله با فعل شروع می‌شود.\n۲. Mittelfeld: ترتیب ضمایر (Nom -> Akk -> Dat)؛ ترتیب اسم‌ها (Dat -> Akk)؛ ترتیب قیدها (TeKaMoLo).\n۳. Nachfeld: آوردن عبارات مقایسه (als/wie) یا جملات طولانی بعد از بخش دوم فعل.",
      examples: [
        { de: "Angesichts der aktuellen Lage müssen wir schnell handeln.", fa: "با توجه به وضعیت فعلی باید سریع اقدام کنیم." },
        { de: "Ich habe es ihm gestern leider nicht sagen können.", fa: "متأسفانه دیروز نتوانستم آن را به او بگویم." }
      ]
    },
    {
      id: "b2_03", level: "B2", title: "Passiv در زمان‌های مختلف + جایگزین‌های مجهول",
      summary: "• Präsens: wird gemacht | Präteritum: wurde gemacht\n• Perfekt: ist gemacht worden (بدون ge!) | Plusquamperfekt: war gemacht worden\n• Futur I: wird gemacht werden | با Modalverb: muss gemacht werden\n• جایگزین‌های مجهول: sich lassen + Infinitiv، sein + zu + Infinitiv، پسوندهای -bar / -lich.",
      examples: [
        { de: "Die Ergebnisse sind bereits veröffentlicht worden.", fa: "نتایج از قبل منتشر شده‌اند. (Passiv Perfekt)" },
        { de: "Diese Aufgabe ist bis morgen zu erledigen.", fa: "این تکلیف باید تا فردا انجام شود. (جایگزین مجهول)" }
      ]
    },
    {
      id: "b2_04", level: "B2", title: "einerseits...andererseits (و حروف ربط دوتایی B2)",
      summary: "ساختارهای استدلالی و مقایسه‌ای ضروری برای Schreiben و Sprechen:\n• einerseits ..., andererseits ... (از یک سو... از سوی دیگر...)\n• sowohl ... als auch ... (هم... هم...)\n• weder ... noch ... (نه... نه...)\n• nicht nur ..., sondern auch ... (نه تنها... بلکه...)\n• zwar ..., aber ... (اگرچه... اما...)",
      examples: [
        { de: "Einerseits ist das Studium im Ausland teuer, andererseits sammelt man wertvolle Erfahrungen.", fa: "از یک سو تحصیل در خارج گران است، از سوی دیگر تجربیات ارزشمندی کسب می‌شود." }
      ]
    },
    {
      id: "b2_05", level: "B2", title: "Konjunktiv I (نقل قول غیرمستقیم)",
      summary: "در اخبار و گزارش‌های رسمی برای نقل قول غیرمستقیم:\n• ساخت: ریشه مصدر + -e, -est, -e, -en, -et, -en (مهم‌ترین: er sei, er habe, er werde, er könne, er mache).\n• قانون جایگزینی: هرجا شکل Konjunktiv I با زمان حال ساده یکی باشد (مثل جمع)، از Konjunktiv II (hätten, würden...) استفاده می‌کنیم.",
      examples: [
        { de: "Der Sprecher betonte, die Firma habe keine finanziellen Probleme.", fa: "سخنگو تأکید کرد که شرکت هیچ مشکل مالی ندارد." }
      ]
    },
    {
      id: "b2_06", level: "B2", title: "ساختارهای indem و dadurch, dass",
      summary: "هر دو برای بیان روش و علت ابزاری (به معنی «با این کار که / از طریقِ اینکه...») به کار می‌روند. dadurch, dass در متون رسمی و امتحان B2 بسیار پرکاربردتر است (dadurch در جمله اصلی + dass جمله پیرو می‌سازد).",
      examples: [
        { de: "Man verbessert sein Deutsch dadurch, dass man regelmäßig Nachrichten hört.", fa: "آلمانی خود را از طریق گوش دادن منظم به اخبار تقویت می‌کنیم." }
      ]
    },
    {
      id: "b2_07", level: "B2", title: "Relativpronomen im Genitiv (dessen / deren)",
      summary: "برای بیان مالکیت در جملات موصولی:\n• مرجع مذکر یا خنثی مفرد -> dessen\n• مرجع مونث یا جمع -> deren\nنکته طلایی: اسم بلافاصله بعد از dessen/deren بدون آرتیکل می‌آید!",
      examples: [
        { de: "Die Autorin, deren neues Buch ein Bestseller ist, gibt heute ein Interview.", fa: "نویسنده‌ای که کتاب جدیدش پرفروش است، امروز مصاحبه می‌دهد." }
      ]
    },
    {
      id: "b2_08", level: "B2", title: "Relativpronomen wer (wer...der / was)",
      summary: "• wer (کسی که / هر کس که): بدون اسم مرجع، در حالت‌های wer (Nom), wen (Akk), wem (Dat). در جمله اصلی با der/den/dem ادامه می‌یابد.\n• was: بعد از alles, nichts, etwas, viel, das Beste یا برای اشاره به کل جمله قبلی.",
      examples: [
        { de: "Wer ein Ziel hat, (der) findet auch einen Weg.", fa: "هر کس هدفی دارد، راهی هم پیدا می‌کند." },
        { de: "Er hat die Prüfung bestanden, was mich sehr freut.", fa: "او در امتحان قبول شد، که این مرا خیلی خوشحال می‌کند." }
      ]
    },
    {
      id: "b2_09", level: "B2", title: "Indefinitpronomen (ضمایر نامعین)",
      summary: "ضمایری که به شخص یا چیز نامشخص اشاره دارند:\n• man (Nom) -> einen (Akk) -> einem (Dat)\n• jemand / niemand (Akk: -en, Dat: -em)\n• etwas / nichts (تغییر نمی‌کنند)\n• jeder, alle, manche, einige, mehrere, irgendwelche, keiner.",
      examples: [
        { de: "Es ist nicht immer leicht, jemandem zu vertrauen.", fa: "همیشه آسان نیست که به کسی اعتماد کنیم." }
      ]
    },
    {
      id: "b2_10", level: "B2", title: "Konjunktiv II Vergangenheit (گذشته)",
      summary: "برای بیان حسرت، انتقاد یا شرط غیرواقعی در گذشته:\n• عادی: hätte / wäre + Partizip II\n• با افعال کمکی: hätte + Infinitiv + Modalverb (هر دو مصدر در آخر جمله!).",
      examples: [
        { de: "Hätte ich das früher gewusst, wäre ich nicht gekommen.", fa: "اگر این را زودتر می‌دانستم، نمی‌آمدم." },
        { de: "Du hättest mehr lernen sollen.", fa: "باید بیشتر درس می‌خواندی." }
      ]
    },
    {
      id: "b2_11", level: "B2", title: "Partizipien als Adjektive (Partizip I & II)",
      summary: "استفاده از وجه وصفی قبل از اسم با صرف صفت:\n• Partizip I (مصدر + d): کار در حال انجام و فاعلی (der lachende Junge).\n• Partizip II (شکل سوم فعل): کار تمام‌شده و مفعولی (das gekochte Essen).",
      examples: [
        { de: "Die steigenden Preise belasten viele Familien.", fa: "قیمت‌های در حال افزایش به بسیاری از خانواده‌ها فشار می‌آورند." },
        { de: "Die gut vorbereiteten Teilnehmer bestanden problemlos.", fa: "شرکت‌کنندگانِ خوب آماده‌شده بدون مشکل قبول شدند." }
      ]
    },
    {
      id: "b2_12", level: "B2", title: "تمام فعل‌ها، اسامی و صفت‌های با حروف اضافه مشخص",
      summary: "• افعال مهم: achten auf (+Akk), beitragen zu (+Dat), verzichten auf (+Akk), sich auseinandersetzen mit (+Dat), zweifeln an (+Dat).\n• اسامی مهم: die Angst vor (+Dat), das Interesse an (+Dat), der Grund für (+Akk), die Kritik an (+Dat).\n• صفات مهم: abhängig von (+Dat), begeistert von (+Dat), stolz auf (+Akk), verantwortlich für (+Akk), geeignet für (+Akk).",
      examples: [
        { de: "Viele Jugendliche sind von sozialen Medien abhängig.", fa: "بسیاری از جوانان به شبکه‌های اجتماعی وابسته‌اند." },
        { de: "Wir müssen uns mit den Folgen auseinandersetzen.", fa: "باید با پیامدها دست‌وپنجه نرم کنیم / بررسی‌شان کنیم." }
      ]
    },
    {
      id: "b2_13", level: "B2", title: "Modalpartikel (ذرات بیانی)",
      summary: "کلماتی که احساس و لحن جمله را می‌رسانند (در وسط جمله):\n• doch (تأکید/یادآوری/دعوت) | mal (ملایم کردن) | ja (تعجب/بدیهی بودن) | eben / halt (پذیرش واقعیت) | wohl (احتمال) | eigentlich (در واقع/سوال کنجکاوانه).",
      examples: [
        { de: "Das ist ja unglaublich! / Komm doch mal rein!", fa: "این که باورکردنی نیست! / بیا تو دیگه!" }
      ]
    },
    {
      id: "b2_14", level: "B2", title: "Modalverbähnliche Verben (افعال شبهِ کمکی)",
      summary: "افعالی که با zu + Infinitiv می‌آیند و معنی شبیه افعال کمکی می‌دهند:\n• scheinen + zu + Infinitiv (به نظر رسیدن)\n• pflegen + zu + Infinitiv (عادت داشتن)\n• drohen + zu + Infinitiv (در آستانه خطر بودن)\n• versprechen + zu + Infinitiv (نوید دادن)\n• brauchen + (nicht/nur) + zu + Infinitiv (نیاز نداشتن / فقط لازم بودن).",
      examples: [
        { de: "Sie brauchen das Formular nicht auszufüllen.", fa: "نیازی نیست فرم را پر کنید." },
        { de: "Die Situation droht zu eskalieren.", fa: "وضعیت در آستانه بحرانی شدن است." }
      ]
    }
  ],

  vocab: [
    { de: "sich entscheiden für (+Akk)", fa: "تصمیم گرفتن برای", level: "B1", type: "Verb", example: "Ich habe mich für den Kurs entschieden." },
    { de: "verzichten auf (+Akk)", fa: "صرف‌نظر کردن از", level: "B2", type: "Verb", example: "Viele Menschen können nicht auf ihr Smartphone verzichten." },
    { de: "beitragen zu (+Dat)", fa: "کمک کردن / سهم داشتن در", level: "B2", type: "Verb", example: "Sport trägt zur Gesundheit bei." },
    { de: "abhängen von (+Dat)", fa: "بستگی داشتن به", level: "B1", type: "Verb", example: "Das hängt vom Wetter ab." },
    { de: "sich auseinandersetzen mit", fa: "بررسی عمیق کردن / دست‌وپنجه نرم کردن با", level: "B2", type: "Verb", example: "Wir müssen uns mit diesem Thema auseinandersetzen." },
    { de: "beeinflussen", fa: "تحت تأثیر قرار دادن", level: "B2", type: "Verb", example: "Soziale Medien beeinflussen unser Kaufverhalten." },
    { de: "ermöglichen", fa: "امکان‌پذیر کردن", level: "B2", type: "Verb", example: "Das Stipendium ermöglicht mir das Studium." },
    { de: "vermeiden", fa: "اجتناب کردن از", level: "B1", type: "Verb", example: "Man sollte Plastikmüll vermeiden." },
    { de: "überzeugen (von)", fa: "متقاعد کردن", level: "B2", type: "Verb", example: "Seine Argumente haben mich überzeugt." },
    { de: "die Voraussetzung, -en", fa: "پیش‌نیاز / شرط لازم", level: "B2", type: "Nomen", example: "Gute Deutschkenntnisse sind eine wichtige Voraussetzung." },
    { de: "die Maßnahme, -n", fa: "اقدام / تدبیر", level: "B2", type: "Nomen", example: "Die Regierung muss strenge Maßnahmen ergreifen." },
    { de: "der Zusammenhang, -¨e", fa: "ارتباط / زمینه", level: "B2", type: "Nomen", example: "In diesem Zusammenhang ist es wichtig zu erwähnen..." },
    { de: "die Herausforderung, -en", fa: "چالش", level: "B2", type: "Nomen", example: "Der Klimawandel ist eine globale Herausforderung." },
    { de: "nachhaltig", fa: "پایدار (محیط زیست/بلندمدت)", level: "B2", type: "Adjektiv", example: "Wir brauchen eine nachhaltige Lösung." },
    { de: "aktuell / heutzutage", fa: "در حال حاضر / امروزه", level: "B1", type: "Adverb", example: "Heutzutage arbeiten viele Menschen im Homeoffice." },
    { de: "allerdings", fa: "البته / با این حال", level: "B2", type: "Konnektor", example: "Die Idee ist gut, allerdings sehr teuer." },
    { de: "hingegen / im Gegensatz dazu", fa: "در مقابل / برعکس", level: "B2", type: "Konnektor", example: "Im Gegensatz dazu bevorzugen ältere Menschen Bücher." },
    { de: "zur Verfügung stehen", fa: "در دسترس بودن", level: "B2", type: "NVV", example: "Für Fragen stehe ich Ihnen gerne zur Verfügung." },
    { de: "eine Rolle spielen", fa: "نقش داشتن", level: "B1", type: "NVV", example: "Geld spielt dabei eine große Rolle." },
    { de: "Kritik üben an (+Dat)", fa: "انتقاد کردن از", level: "B2", type: "NVV", example: "Experten üben Kritik an dem neuen Gesetz." }
  ]
};
