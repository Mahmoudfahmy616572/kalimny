// مولّد تلقائياً من الـ syllabus (scripts/generate-unit-summaries.mjs).
// المحتوى الأجنبي كله مأخوذ من جمل/مفردات الـ syllabus الصحيحة؛
// والـ overview بالعربي مبني من عنوان وقواعد ومحاور الوحدة. بيانات ثابتة.
import type { UnitHandAuthored } from "../unit-summary/types";

export const UNIT_SUMMARY_DE: Record<string, UnitHandAuthored> = {
  "de-a1-u01": {
    "unitId": "de-a1-u01",
    "overview": "في وحدة «التحيات والتعريف بالنفس» (Hallo, ich heiße...)، الهدف إنك أقدر أحيّي حد، أعرّف بنفسي (اسمي/منين)، وأسأل غيري بنفس الأسئلة. غطّينا القواعد الأساسية: Verb sein: ich bin, du bist, er/sie ist؛ Präsens: ich heiße, ich wohne, ich komme؛ Personalpronomen: ich, du, er, sie, es, wir, sie/Sie. وركّزنا على المفردات في محاور: التحيات، الاسم والبلد، الوداع. ومن الجمل اللي اتدربنا عليها «Hallo, ich heiße Ahmed.» و«Wie heißt du?» و«Ich komme aus Ägypten.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Hallo, ich heiße Ahmed. Wie heißt du? Ich komme aus Ägypten.",
        "modelAnswer": "أهلاً، اسمي أحمد. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحيات» باستخدام: Verb sein: ich bin, du bist, er/sie ist.",
        "prompt": "Hallo, ich heiße Ahmed. Wie heißt du? Ich komme aus Ägypten.",
        "modelAnswer": "أهلاً، اسمي أحمد. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hallo، guten Morgen، guten Abend",
        "modelAnswer": "أهلاً/هاي / صباح الخير / مساء الخير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich komme aus Ägypten. Freut mich! Tschüss, bis bald!",
        "modelAnswer": "أنا من مصر. / تشرّفت! / باي، أراك قريباً!"
      }
    }
  },
  "de-a1-u02": {
    "unitId": "de-a1-u02",
    "overview": "في وحدة «الأرقام والوقت» (Wie spät ist es?)، الهدف إنك أقدر أقول الأرقام من 0 لـ100، وأسأل وأقول الوقت، وأسمي أيام الأسبوع. غطّينا القواعد الأساسية: Zahlen 0–100؛ Wie spät ist es? — Es ist ... Uhr / halb ...؛ um + Uhrzeit, am + Wochentag. وركّزنا على المفردات في محاور: الأرقام، الساعة، أيام الأسبوع والتواريخ. ومن الجمل اللي اتدربنا عليها «Wie spät ist es?» و«Es ist drei Uhr.» و«Es ist halb acht.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wie spät ist es? Es ist drei Uhr. Es ist halb acht.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة سبعة ونص."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأرقام» باستخدام: Zahlen 0–100.",
        "prompt": "Wie spät ist es? Es ist drei Uhr. Es ist halb acht.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة سبعة ونص."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Uhr / die Uhrzeit، die Minute، heute",
        "modelAnswer": "الساعة/الوقت / دقيقة / النهارده"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es ist halb acht. Heute ist Montag. Mein Geburtstag ist am Freitag.",
        "modelAnswer": "الساعة سبعة ونص. / النهارده يوم الاثنين. / عيد ميلادي يوم الجمعة."
      }
    }
  },
  "de-a1-u03": {
    "unitId": "de-a1-u03",
    "overview": "في وحدة «العائلة والأصدقاء» (Das ist meine Familie)، الهدف إنك أقدر أعرّف أفراد العائلة، وأوصفهم بصفات بسيطة، وأسأل عن السن. غطّينا القواعد الأساسية: Verb haben: ich habe ... Jahre؛ Possessivartikel: mein, dein, sein, ihr؛ Adjektive: groß, klein, jung, alt, lustig. وركّزنا على المفردات في محاور: أفراد العائلة، الأصدقاء، الوصف البسيط. ومن الجمل اللي اتدربنا عليها «Das ist meine Schwester.» و«Ich habe zwei Brüder.» و«Sie ist groß und lustig.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das ist meine Schwester. Ich habe zwei Brüder. Sie ist groß und lustig.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أفراد العائلة» باستخدام: Verb haben: ich habe ... Jahre.",
        "prompt": "Das ist meine Schwester. Ich habe zwei Brüder. Sie ist groß und lustig.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Mutter، der Vater، die Schwester",
        "modelAnswer": "أم / أب / أخت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sie ist groß und lustig. Wie alt ist sie? Er ist mein bester Freund.",
        "modelAnswer": "هي طويلة ومضحكة. / عندها كام سنة؟ / ده أعز أصحابي."
      }
    }
  },
  "de-a1-u04": {
    "unitId": "de-a1-u04",
    "overview": "في وحدة «الأكل والشرب» (Ich möchte einen Kaffee)، الهدف إنك أقدر أطلب أكل وشرب بأدب، وأقول بحب إيه ومش بحب إيه. غطّينا القواعد الأساسية: Präsens: ich möchte, ich esse, ich trinke nicht؛ mögen / möchten + Nomen؛ ein bisschen / kein mit Getränken؛ Ich hätte gern ..., bitte. وركّزنا على المفردات في محاور: أكل البيت والمطعم، المشروبات، الإفطار والعشاء. ومن الجمل اللي اتدربنا عليها «Ich möchte einen Kaffee, bitte.» و«Was isst du?» و«Ich mag Käse sehr gern.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich möchte einen Kaffee, bitte. Was isst du? Ich mag Käse sehr gern.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أكل البيت والمطعم» باستخدام: Präsens: ich möchte, ich esse, ich trinke nicht.",
        "prompt": "Ich möchte einen Kaffee, bitte. Was isst du? Ich mag Käse sehr gern.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Brot، das Wasser، der Käse",
        "modelAnswer": "عيش/خبز / مية / جبنة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich mag Käse sehr gern. Ich trinke keinen Tee. Das Abendessen ist fertig!",
        "modelAnswer": "بحب الجبنة أوي. / مش بشرب شاي. / العشا جاهز!"
      }
    }
  },
  "de-a1-u05": {
    "unitId": "de-a1-u05",
    "overview": "في وحدة «الطقس والملابس» (Wie ist das Wetter?)، الهدف إنك أقدر أقول إيه حالة الطقس، وأوصف اللي لابسه دلوقتي. غطّينا القواعد الأساسية: Es ist + Adjektiv: es ist kalt / es ist heiß؛ Verb tragen: ich trage, du trägst؛ Adjektive: schön, schlecht, kalt, heiß. وركّزنا على المفردات في محاور: الطقس، الملابس، الوصف. ومن الجمل اللي اتدربنا عليها «Das Wetter ist heute schön.» و«Es ist kalt, ich trage meinen Mantel.» و«Wie ist das Wetter in Berlin?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das Wetter ist heute schön. Es ist kalt, ich trage meinen Mantel. Wie ist das Wetter in Berlin?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في برلين؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطقس» باستخدام: Es ist + Adjektiv: es ist kalt / es ist heiß.",
        "prompt": "Das Wetter ist heute schön. Es ist kalt, ich trage meinen Mantel. Wie ist das Wetter in Berlin?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في برلين؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Wetter، die Temperatur، kalt",
        "modelAnswer": "الطقس / درجة الحرارة / بارد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Wie ist das Wetter in Berlin? Die Sonne scheint, es ist heiß. Im Winter regnet es oft.",
        "modelAnswer": "الجو عامل إيه في برلين؟ / الشمس طالعة والجو حار. / الشتا بتمطر كتير."
      }
    }
  },
  "de-a1-u06": {
    "unitId": "de-a1-u06",
    "overview": "في وحدة «الأماكن والاتجاهات» (Wo ist die Apotheke?)، الهدف إنك أقدر أسأل عن مكان وأفهم وإدي اتجاهات بسيطة في الشارع. غطّينا القواعد الأساسية: bestimmte Artikel: der, die, das؛ es gibt + Ort؛ Wo ist ...? — links, rechts, geradeaus؛ Präpositionen: neben, gegenüber, weit. وركّزنا على المفردات في محاور: محلات ومعالم الحي، الاتجاهات، اماكن. ومن الجمل اللي اتدربنا عليها «Wo ist die Apotheke, bitte?» و«Links, dann geradeaus.» و«Es gibt einen Supermarkt hier.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wo ist die Apotheke, bitte? Links, dann geradeaus. Es gibt einen Supermarkt hier.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، بعدين كلها قدامك. / في سوبر ماركت هنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «محلات ومعالم الحي» باستخدام: bestimmte Artikel: der, die, das.",
        "prompt": "Wo ist die Apotheke, bitte? Links, dann geradeaus. Es gibt einen Supermarkt hier.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، بعدين كلها قدامك. / في سوبر ماركت هنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Apotheke، die Bäckerei، der Supermarkt",
        "modelAnswer": "صيدلية / مخبز / سوبر ماركت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es gibt einen Supermarkt hier. Das ist neben dem Bahnhof. Entschuldigung, ich suche die Bäckerei.",
        "modelAnswer": "في سوبر ماركت هنا. / ده جنب محطة القطار. / لو سمحت، بدور على المخبز."
      }
    }
  },
  "de-a1-u07": {
    "unitId": "de-a1-u07",
    "overview": "في وحدة «الأسئلة الأساسية» (Wie sagt man ... auf Deutsch?)، الهدف إنك أقدر أسأل عن معنى كلمة، وأطلب التكرار والبطء، وأفهم رد بسيط. غطّينا القواعد الأساسية: Fragewörter: wer, was, wo, wann, wie, warum؛ Wie sagt man ... auf Deutsch?؛ Können Sie bitte wiederholen?. وركّزنا على المفردات في محاور: السؤال عن المعنى، التعلم، عدم الفهم. ومن الجمل اللي اتدربنا عليها «Wie sagt man «bread» auf Deutsch?» و«Können Sie bitte wiederholen?» و«Bitte sprechen Sie langsamer.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wie sagt man «bread» auf Deutsch? Können Sie bitte wiederholen? Bitte sprechen Sie langsamer.",
        "modelAnswer": "إزاي أقول «bread» بالألمانية؟ / ممكن تكرر من فضلك؟ (رسمي) / اتكلم ببطء أكتر من فضلك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السؤال عن المعنى» باستخدام: Fragewörter: wer, was, wo, wann, wie, warum.",
        "prompt": "Wie sagt man «bread» auf Deutsch? Können Sie bitte wiederholen? Bitte sprechen Sie langsamer.",
        "modelAnswer": "إزاي أقول «bread» بالألمانية؟ / ممكن تكرر من فضلك؟ (رسمي) / اتكلم ببطء أكتر من فضلك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "wie، warum، wann",
        "modelAnswer": "إزاي / ليه / إمتى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Bitte sprechen Sie langsamer. Was bedeutet das? Ich verstehe nicht.",
        "modelAnswer": "اتكلم ببطء أكتر من فضلك. / ده معناه إيه؟ / مش فاهم."
      }
    }
  },
  "de-a1-u08": {
    "unitId": "de-a1-u08",
    "overview": "في وحدة «الروتين اليومي والشغل» (Mein typischer Tag)، الهدف إنك أقدر أحكي عن روتيني اليومي ويوم شغلي بالمضارع البسيط. غطّينا القواعد الأساسية: Präsens regulärer Verben: lernen, arbeiten؛ reflexive Verben: aufstehen, schlafen gehen؛ um + Uhrzeit: Ich stehe um sieben auf. وركّزنا على المفردات في محاور: الصباح والمساء، الشغل والدراسة، العادة. ومن الجمل اللي اتدربنا عليها «Ich stehe um sieben auf.» و«Normalerweise fahre ich um acht zur Arbeit.» و«Gehst du spät schlafen?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich stehe um sieben auf. Normalerweise fahre ich um acht zur Arbeit. Gehst du spät schlafen?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بروح نام متأخر؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصباح والمساء» باستخدام: Präsens regulärer Verben: lernen, arbeiten.",
        "prompt": "Ich stehe um sieben auf. Normalerweise fahre ich um acht zur Arbeit. Gehst du spät schlafen?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بروح نام متأخر؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "aufstehen، schlafen gehen، der Wecker",
        "modelAnswer": "ينهض/يصحى / يروح نام / منبّه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Gehst du spät schlafen? Mein Tag ist lang. Was machst du morgens?",
        "modelAnswer": "بروح نام متأخر؟ / يومي طويل. / بتعمل إيه الصبح؟"
      }
    }
  },
  "de-a1-u09": {
    "unitId": "de-a1-u09",
    "overview": "في وحدة «التسوق والأسعار» (Wie viel kostet das?)، الهدف إنك أقدر أسأل عن السعر، وأشتري، وأسأل عن اللون والمقاس. غطّينا القواعد الأساسية: Zahlen 100–1000؛ Wie viel kostet das? — Das kostet ... Euro؛ ich möchte + Artikel: ich möchte ein Hemd؛ teuer / billig. وركّزنا على المفردات في محاور: المحلات، السعر والمال، اللون والمقاس. ومن الجمل اللي اتدربنا عليها «Wie viel kostet das?» و«Das kostet zehn Euro.» و«Ich möchte das Hemd anprobieren.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wie viel kostet das? Das kostet zehn Euro. Ich möchte das Hemd anprobieren.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المحلات» باستخدام: Zahlen 100–1000.",
        "prompt": "Wie viel kostet das? Das kostet zehn Euro. Ich möchte das Hemd anprobieren.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Preis، wie viel، teuer",
        "modelAnswer": "سعر / كام/كم / غالي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich möchte das Hemd anprobieren. Das ist zu teuer, danke. Haben Sie das in einer anderen Farbe?",
        "modelAnswer": "حابب أجرب القميص ده. / غالي أوي، شكراً. / عندك ده بلون تاني؟"
      }
    }
  },
  "de-a1-u10": {
    "unitId": "de-a1-u10",
    "overview": "في وحدة «الصحة والجسم» (Mir tut der Kopf weh)، الهدف إنك أقدر أوصف ألم بسيط، وأنصح بالراحة، وأروح لدكتور. غطّينا القواعد الأساسية: wehtun: Mir tut der Kopf weh / Mir tut der Magen weh؛ muss + Verb: Du musst ausruhen؛ Pronomen Akkusativ: ihn, sie, es — Ich nehme es. وركّزنا على المفردات في محاور: أجهزة الجسم، عند الطبيب، الدواء والراحة. ومن الجمل اللي اتدربنا عليها «Mir tut der Kopf weh.» و«Ich bin krank, ich habe Fieber.» و«Du musst einen Termin machen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Mir tut der Kopf weh. Ich bin krank, ich habe Fieber. Du musst einen Termin machen.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أجهزة الجسم» باستخدام: wehtun: Mir tut der Kopf weh / Mir tut der Magen weh.",
        "prompt": "Mir tut der Kopf weh. Ich bin krank, ich habe Fieber. Du musst einen Termin machen.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Kopf، der Magen، der Hals",
        "modelAnswer": "رأس / معدة / حلق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Du musst einen Termin machen. Ich gehe in die Apotheke. Haben Sie etwas gegen die Erkältung?",
        "modelAnswer": "لازم تحجز موعد. / رايح الصيدلية. / عندك حاجة للرشح؟"
      }
    }
  },
  "de-a1-u11": {
    "unitId": "de-a1-u11",
    "overview": "في وحدة «الهوايات والوقت الحر» (Was machst du am Wochenende?)، الهدف إنك أقدر أحكي عن هواياتي وأسأل غيري عنها بالمضارع البسيط. غطّينا القواعد الأساسية: mögen / machen + Aktivität: Ich mache Sport؛ Artikel bei Aktivitäten: Fußball spielen, Musik hören؛ Adverbien: oft, manchmal, nie. وركّزنا على المفردات في محاور: الرياضة، الفن والترفيه، العادات. ومن الجمل اللي اتدربنا عليها «Was machst du am Wochenende?» و«Ich höre gern Musik.» و«Ich spiele am Samstag Fußball.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Was machst du am Wochenende? Ich höre gern Musik. Ich spiele am Samstag Fußball.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: mögen / machen + Aktivität: Ich mache Sport.",
        "prompt": "Was machst du am Wochenende? Ich höre gern Musik. Ich spiele am Samstag Fußball.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Sport، die Musik، das Kino",
        "modelAnswer": "رياضة / موسيقى / سينما"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich spiele am Samstag Fußball. Ich gehe nie ins Kino. Und du, was machst du lieber?",
        "modelAnswer": "بلعب كورة يوم السبت. / مبيروحش السينما أبدًا. / وإنت، بتحب تعمل إيه أكتر؟"
      }
    }
  },
  "de-a1-u12": {
    "unitId": "de-a1-u12",
    "overview": "في وحدة «مراجعة ومحادثة حرة A1» (Reden wir!)، الهدف إنك محادثة حرة: أقدر أقول رأيي بسيط، وأجاوب على أسئلة يومية، وأستخدم كل اللي اتعلمت. غطّينا القواعد الأساسية: Revision: sein / haben im Präsens؛ Recap: Präsens, Fragen mit W-Fragen / ja-nein, Akkusativ؛ einfache Konjunktionen: und, aber, weil. وركّزنا على المفردات في محاور: التقييم والتقدم، الرأي البسيط، الاتفاق. ومن الجمل اللي اتدربنا عليها «Wie geht's? — Mir geht's gut, danke.» و«Was hast du heute gemacht?» و«War es leicht oder schwer?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wie geht's? — Mir geht's gut, danke. Was hast du heute gemacht? War es leicht oder schwer?",
        "modelAnswer": "عامل إيه؟ — تمام، شكراً. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التقييم والتقدم» باستخدام: Revision: sein / haben im Präsens.",
        "prompt": "Wie geht's? — Mir geht's gut, danke. Was hast du heute gemacht? War es leicht oder schwer?",
        "modelAnswer": "عامل إيه؟ — تمام، شكراً. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Fortschritt، leicht، schwer",
        "modelAnswer": "تقدم / سهل / صعب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "War es leicht oder schwer? Da bin ich einverstanden. Bis wir uns nächste Woche sehen!",
        "modelAnswer": "كان سهل ولا صعب؟ / موافقك. / نشوفنا الأسبوع الجاي!"
      }
    }
  },
  "de-a2-u01": {
    "unitId": "de-a2-u01",
    "overview": "في وحدة «شغل وأهل» (Berufe und Familie)، الهدف إنك أعرّف بنفسي وشغلي وعائلتي بجمل البسيطة وأستخدم ضمائر الملكية صح. غطّينا القواعد الأساسية: Possessivartikel: mein, dein, sein (Nom./Akk.)؛ Perfekt mit haben/sein (Wiederholung)؛ Wortstellung im Hauptsatz. وركّزنا على المفردات في محاور: الشغل، العائلة، الذات. ومن الجمل اللي اتدربنا عليها «Ich arbeite als Verkäufer in einem kleinen Laden.» و«Meine Schwester wohnt in Köln.» و«Hast du Geschwister?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich arbeite als Verkäufer in einem kleinen Laden. Meine Schwester wohnt in Köln. Hast du Geschwister?",
        "modelAnswer": "بشتغل بائع في محل صغير. / أختي ساكنة في كولونيا. / عندك إخوات؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشغل» باستخدام: Possessivartikel: mein, dein, sein (Nom./Akk.).",
        "prompt": "Ich arbeite als Verkäufer in einem kleinen Laden. Meine Schwester wohnt in Köln. Hast du Geschwister?",
        "modelAnswer": "بشتغل بائع في محل صغير. / أختي ساكنة في كولونيا. / عندك إخوات؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Beruf، die Familie، verheiratet",
        "modelAnswer": "الشغل / العائلة / متزوج"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hast du Geschwister? Ich verdiene genug für meine Familie. Ich arbeite als Verkäufer in einem kleinen Laden.",
        "modelAnswer": "عندك إخوات؟ / بكسب كفاية عيلتي. / بشتغل بائع في محل صغير."
      }
    }
  },
  "de-a2-u02": {
    "unitId": "de-a2-u02",
    "overview": "في وحدة «السكن والمكان» (Wohnen)، الهدف إنك أوصف سكني وأتحدث عن الأماكن باستخدام حركات الاتجاه بدقة. غطّينا القواعد الأساسية: Wechselpräpositionen (Dat. + Akk.): an, auf, in؛ wo? vs wohin?؛ Präpositionalphrasen als Subjekt/Adverbial. وركّزنا على المفردات في محاور: البيت، الحي، الاتجاهات. ومن الجمل اللي اتدربنا عليها «Ich hänge das Bild an die Wand.» و«Meine Wohnung liegt in der Innenstadt.» و«Das Licht steht auf dem Tisch.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich hänge das Bild an die Wand. Meine Wohnung liegt in der Innenstadt. Das Licht steht auf dem Tisch.",
        "modelAnswer": "بحط اللوحة على الحيطة. / شقتي في وسط البلد. / اللمبة على الترابيزة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البيت» باستخدام: Wechselpräpositionen (Dat. + Akk.): an, auf, in.",
        "prompt": "Ich hänge das Bild an die Wand. Meine Wohnung liegt in der Innenstadt. Das Licht steht auf dem Tisch.",
        "modelAnswer": "بحط اللوحة على الحيطة. / شقتي في وسط البلد. / اللمبة على الترابيزة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Zimmer، der Umzug، die Nachbarn",
        "modelAnswer": "الغرفة / النقل / الجيران"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Das Licht steht auf dem Tisch. Wir sind gerade umgezogen. Ich hänge das Bild an die Wand.",
        "modelAnswer": "اللمبة على الترابيزة. / إحنا لسه متنقلين دلوقتي. / بحط اللوحة على الحيطة."
      }
    }
  },
  "de-a2-u03": {
    "unitId": "de-a2-u03",
    "overview": "في وحدة «السفر والسياحة» (Tourismus)، الهدف إنك أخطط لرحلة وأصف أماكن سياحية وأعبّر عن تفضيلاتي. غطّينا القواعد الأساسية: Adjektivdeklination nach unbestimmtem Artikel: ein schönes Haus؛ Konjunktiv II höflich: Ich hätte gern, Könnten Sie؛ Tempuswechsel Perfekt in Reiseberichten. وركّزنا على المفردات في محاور: السفر، الحجز، الأماكن. ومن الجمل اللي اتدربنا عليها «Ich hätte gern ein Einzelzimmer mit Aussicht.» و«Wir haben das Hotel im Internet gebucht.» و«Die Stadt ist für ihre Altstadt bekannt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich hätte gern ein Einzelzimmer mit Aussicht. Wir haben das Hotel im Internet gebucht. Die Stadt ist für ihre Altstadt bekannt.",
        "modelAnswer": "أودّ غرفة مفردة بمنظر حلو. / حجزنا الفندق على النت. / المدينة مشهورة بقديمها."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السفر» باستخدام: Adjektivdeklination nach unbestimmtem Artikel: ein schönes Haus.",
        "prompt": "Ich hätte gern ein Einzelzimmer mit Aussicht. Wir haben das Hotel im Internet gebucht. Die Stadt ist für ihre Altstadt bekannt.",
        "modelAnswer": "أودّ غرفة مفردة بمنظر حلو. / حجزنا الفندق على النت. / المدينة مشهورة بقديمها."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Reise، das Gepäck، buchen",
        "modelAnswer": "الرحلة / الشنط / يحجز"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die Stadt ist für ihre Altstadt bekannt. Könnten Sie mir bitte helfen? Ich hätte gern ein Einzelzimmer mit Aussicht.",
        "modelAnswer": "المدينة مشهورة بقديمها. / تقدر تساعدني لو سمحت؟ / أودّ غرفة مفردة بمنظر حلو."
      }
    }
  },
  "de-a2-u04": {
    "unitId": "de-a2-u04",
    "overview": "في وحدة «التسوّق» (Einkaufen)، الهدف إنك أشتري حاجات وأسأل عن السعر والمقاس وأقارن بين المنتجات. غطّينا القواعد الأساسية: Temporale Präpositionen: am, im, bis, seit؛ Preisangaben: kostet, kostet ... , billig, teuer؛ Perfekt mit trennbaren Verben: anprobe. وركّزنا على المفردات في محاور: المحلات، الأسعار، المقاسات. ومن الجمل اللي اتدربنا عليها «Was kostet das T-Shirt?» و«Ich probiere die Jacke mal an.» و«Kann ich mit Karte zahlen?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Was kostet das T-Shirt? Ich probiere die Jacke mal an. Kann ich mit Karte zahlen?",
        "modelAnswer": "التيشيرت ده بكم؟ / بجرّب الجاكيت. / أدفع بالكارت؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المحلات» باستخدام: Temporale Präpositionen: am, im, bis, seit.",
        "prompt": "Was kostet das T-Shirt? Ich probiere die Jacke mal an. Kann ich mit Karte zahlen?",
        "modelAnswer": "التيشيرت ده بكم؟ / بجرّب الجاكيت. / أدفع بالكارت؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Preis، die Größe، umtauschen",
        "modelAnswer": "السعر / المقاس / يبدّل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Kann ich mit Karte zahlen? Ich möchte das umtauschen, es ist zu groß. Was kostet das T-Shirt?",
        "modelAnswer": "أدفع بالكارت؟ / عايز أبدّله، كبير عليّا. / التيشيرت ده بكم؟"
      }
    }
  },
  "de-a2-u05": {
    "unitId": "de-a2-u05",
    "overview": "في وحدة «جولة في المدينة» (Stadtbesichtigung)، الهدف إنك أرشد زائرًا في المدينة وأصف المباني والمعالم بلباقة. غطّينا القواعد الأساسية: Adjektivdeklination (bestimmter Artikel): der alte Dom؛ Relativsätze mit wo/der (erste Berührung)؛ Imperativ höflich: Schauen Sie mal. وركّزنا على المفردات في محاور: المدينة، التنقّل، الوصف. ومن الجمل اللي اتدربنا عليها «Gehen Sie geradeaus bis zum Rathaus.» و«Der Dom, der im 14. Jahrhundert gebaut wurde, ist beeindruckend.» و«Schauen Sie mal, wie schön der Platz ist!». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Gehen Sie geradeaus bis zum Rathaus. Der Dom, der im 14. Jahrhundert gebaut wurde, ist beeindruckend. Schauen Sie mal, wie schön der Platz ist!",
        "modelAnswer": "امشي على طول لحد البلدية. / الكاتدرائية اللي اتبنّت في القرن ال14 مبهرة. / بص شوف الساحة حلوة قد إيه!"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المدينة» باستخدام: Adjektivdeklination (bestimmter Artikel): der alte Dom.",
        "prompt": "Gehen Sie geradeaus bis zum Rathaus. Der Dom, der im 14. Jahrhundert gebaut wurde, ist beeindruckend. Schauen Sie mal, wie schön der Platz ist!",
        "modelAnswer": "امشي على طول لحد البلدية. / الكاتدرائية اللي اتبنّت في القرن ال14 مبهرة. / بص شوف الساحة حلوة قد إيه!"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Dom، das Rathaus، der Platz",
        "modelAnswer": "الكاتدرائية / البلدية / الساحة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Schauen Sie mal, wie schön der Platz ist! Die Altstadt ist zu Fuß gut erreichbar. Gehen Sie geradeaus bis zum Rathaus.",
        "modelAnswer": "بص شوف الساحة حلوة قد إيه! / المدينة القديمة سهلة المشي ليها. / امشي على طول لحد البلدية."
      }
    }
  },
  "de-a2-u06": {
    "unitId": "de-a2-u06",
    "overview": "في وحدة «ثقافة وفنون» (Kultur)، الهدف إنك أتحدث عن الفن والموسيقى والمسرح وأعبّر عن رأيي بلباقة. غطّينا القواعد الأساسية: Konjunktiv II: könnte, sollte, würde؛ wenn / falls (Bedingung)؛ Meinung äußern: Ich finde, .... وركّزنا على المفردات في محاور: الفنون، المسرح، الذوق. ومن الجمل اللي اتدربنا عليها «Wenn ich Zeit hätte, würde ich öfter ins Museum gehen.» و«Ich finde, das Stück sollte man nicht verpassen.» و«Könntest du mir bitte die Kamera reichen?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wenn ich Zeit hätte, würde ich öfter ins Museum gehen. Ich finde, das Stück sollte man nicht verpassen. Könntest du mir bitte die Kamera reichen?",
        "modelAnswer": "لو كان عندي وقت، كنت بروح المتحف أكتر. / أنا شايف المسرحية دي متفوتهاش. / تقدر توصلني الكاميرا؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفنون» باستخدام: Konjunktiv II: könnte, sollte, würde.",
        "prompt": "Wenn ich Zeit hätte, würde ich öfter ins Museum gehen. Ich finde, das Stück sollte man nicht verpassen. Könntest du mir bitte die Kamera reichen?",
        "modelAnswer": "لو كان عندي وقت، كنت بروح المتحف أكتر. / أنا شايف المسرحية دي متفوتهاش. / تقدر توصلني الكاميرا؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Museum، die Ausstellung، die Musik",
        "modelAnswer": "المتحف / المعرض / الموسيقى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Könntest du mir bitte die Kamera reichen? Die Ausstellung ist bis Ende Mai offen. Wenn ich Zeit hätte, würde ich öfter ins Museum gehen.",
        "modelAnswer": "تقدر توصلني الكاميرا؟ / المعرض مفتوح لآخر مايو. / لو كان عندي وقت، كنت بروح المتحف أكتر."
      }
    }
  },
  "de-a2-u07": {
    "unitId": "de-a2-u07",
    "overview": "في وحدة «رياضة ولياقة» (Sport und Fitness)، الهدف إنك أتحدث عن رياضاتي المفضلة وأصف التمارين وأقدّم نصائح بسيطة. غطّينا القواعد الأساسية: weil / deshalb (Grund)؛ dass-Sätze؛ Adjektive als Prädikativ: fit, müde. وركّزنا على المفردات في محاور: الرياضة، الصحة، التحفيز. ومن الجمل اللي اتدربنا عليها «Ich trainiere dreimal die Woche, weil es mir Spaß macht.» و«Wir haben gewonnen, deshalb sind wir glücklich.» و«Ich hoffe, dass die Verletzung schnell heilt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich trainiere dreimal die Woche, weil es mir Spaß macht. Wir haben gewonnen, deshalb sind wir glücklich. Ich hoffe, dass die Verletzung schnell heilt.",
        "modelAnswer": "بتمرن تلات مرات في الأسبوع لأنه بيبسطني. / كسبنا، عشان كده إحنا مبسوطين. / بأمل الإتصابة تخف بسرعة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: weil / deshalb (Grund).",
        "prompt": "Ich trainiere dreimal die Woche, weil es mir Spaß macht. Wir haben gewonnen, deshalb sind wir glücklich. Ich hoffe, dass die Verletzung schnell heilt.",
        "modelAnswer": "بتمرن تلات مرات في الأسبوع لأنه بيبسطني. / كسبنا، عشان كده إحنا مبسوطين. / بأمل الإتصابة تخف بسرعة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Mannschaft، trainieren، der Wettbewerb",
        "modelAnswer": "الفريق / بيتمرن / المنافسة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich hoffe, dass die Verletzung schnell heilt. Bleib dran, du schaffst das! Ich trainiere dreimal die Woche, weil es mir Spaß macht.",
        "modelAnswer": "بأمل الإتصابة تخف بسرعة. / كمّل، أنت تقدر! / بتمرن تلات مرات في الأسبوع لأنه بيبسطني."
      }
    }
  },
  "de-a2-u08": {
    "unitId": "de-a2-u08",
    "overview": "في وحدة «الصحة والمرض» (Gesundheit und Krankheit)، الهدف إنك أصف أعراضي وأشرح شكواي الطبية وأستمع لنصائح الطبيب. غطّينا القواعد الأساسية: Reflexive Verben: sich fühlen, sich ausruhen؛ Akkusativ-Verben der Beschwerde: mich weh tun؛ Imperativ des Arztes: Trinken Sie viel Wasser. وركّزنا على المفردات في محاور: الأعراض، الصيدلية، النصيحة. ومن الجمل اللي اتدربنا عليها «Ich fühle mich nicht gut, ich habe Kopfschmerzen.» و«Der Hals tut weh und ich bin müde.» و«Trinken Sie viel Wasser und ruhen Sie sich aus.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich fühle mich nicht gut, ich habe Kopfschmerzen. Der Hals tut weh und ich bin müde. Trinken Sie viel Wasser und ruhen Sie sich aus.",
        "modelAnswer": "مش حاسس بنفسي، راسي وجّعني. / حلقي موجعني ومتعب. / اشرب مياه كتير واسترح."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأعراض» باستخدام: Reflexive Verben: sich fühlen, sich ausruhen.",
        "prompt": "Ich fühle mich nicht gut, ich habe Kopfschmerzen. Der Hals tut weh und ich bin müde. Trinken Sie viel Wasser und ruhen Sie sich aus.",
        "modelAnswer": "مش حاسس بنفسي، راسي وجّعني. / حلقي موجعني ومتعب. / اشرب مياه كتير واسترح."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Erkältung، das Rezept، die Tablette",
        "modelAnswer": "الرشح / الوصفة الطبية / الحبة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Trinken Sie viel Wasser und ruhen Sie sich aus. Ich brauche ein Rezept für die Tabletten. Ich fühle mich nicht gut, ich habe Kopfschmerzen.",
        "modelAnswer": "اشرب مياه كتير واسترح. / محتاج وصفة للحبوب. / مش حاسس بنفسي، راسي وجّعني."
      }
    }
  },
  "de-a2-u09": {
    "unitId": "de-a2-u09",
    "overview": "في وحدة «الشغل اليوم» (Arbeitsleben)، الهدف إنك أصف يوم عملي وأتحدث عن مهامي وأخطط لوقتي بجمل زمنية. غطّينا القواعد الأساسية: wenn / als (unterschiedliche Zeiten)؛ Wechselpräpositionen im Arbeitskontext؛ Präsens als Erzählzeit. وركّزنا على المفردات في محاور: الشغل، المهام، الوقت. ومن الجمل اللي اتدربنا عليها «Wenn die Besprechung fertig ist, gehe ich nach Hause.» و«Als ich ankam, hatte der Chef schon angerufen.» و«Ich erledige den Bericht bis Mittag.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wenn die Besprechung fertig ist, gehe ich nach Hause. Als ich ankam, hatte der Chef schon angerufen. Ich erledige den Bericht bis Mittag.",
        "modelAnswer": "لما الاجتماع يخلص، أروح البيت. / لما وصلت، المدير كان اتصل قبل كده. / خلّص التقرير قبل الضهر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشغل» باستخدام: wenn / als (unterschiedliche Zeiten).",
        "prompt": "Wenn die Besprechung fertig ist, gehe ich nach Hause. Als ich ankam, hatte der Chef schon angerufen. Ich erledige den Bericht bis Mittag.",
        "modelAnswer": "لما الاجتماع يخلص، أروح البيت. / لما وصلت، المدير كان اتصل قبل كده. / خلّص التقرير قبل الضهر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Besprechung، die Pause، der Bericht",
        "modelAnswer": "الاجتماع / الاستراحة / التقرير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich erledige den Bericht bis Mittag. Danach mache ich eine kurze Pause. Wenn die Besprechung fertig ist, gehe ich nach Hause.",
        "modelAnswer": "خلّص التقرير قبل الضهر. / بعدها باخد استراحة صغيرة. / لما الاجتماع يخلص، أروح البيت."
      }
    }
  },
  "de-a2-u10": {
    "unitId": "de-a2-u10",
    "overview": "في وحدة «في المطعم» (Im Restaurant)، الهدف إنك أطلب في المطعم وأصف أكل مفضل وأعبّر عن رضاي أو شكواي. غطّينا القواعد الأساسية: Passiv Präsens: wird zubereitet, werden bestellt؛ höfliche Bestellung: Ich möchte gern؛ Sätze mit weil (Begründung). وركّزنا على المفردات في محاور: الأكل، المطعم، الطلبات. ومن الجمل اللي اتدربنا عليها «Ich möchte gern das Tagesgericht bestellen.» و«Das Gericht wird frisch zubereitet.» و«Die Suppe war leider kalt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich möchte gern das Tagesgericht bestellen. Das Gericht wird frisch zubereitet. Die Suppe war leider kalt.",
        "modelAnswer": "أحبّ أطلب طبق اليوم. / الطبق بيتعمل طازة. / للأسف الشوربة كانت باردة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأكل» باستخدام: Passiv Präsens: wird zubereitet, werden bestellt.",
        "prompt": "Ich möchte gern das Tagesgericht bestellen. Das Gericht wird frisch zubereitet. Die Suppe war leider kalt.",
        "modelAnswer": "أحبّ أطلب طبق اليوم. / الطبق بيتعمل طازة. / للأسف الشوربة كانت باردة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Speisekarte، die Vorspeise، das Hauptgericht",
        "modelAnswer": "منيو الأكل / المقبلات / الطبق الرئيسي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die Suppe war leider kalt. Könnten wir bitte die Rechnung haben? Ich möchte gern das Tagesgericht bestellen.",
        "modelAnswer": "للأسف الشوربة كانت باردة. / نقدر ناخد الحساب لو سمحت؟ / أحبّ أطلب طبق اليوم."
      }
    }
  },
  "de-a2-u11": {
    "unitId": "de-a2-u11",
    "overview": "في وحدة «عن الشركة» (Firmenporträt)، الهدف إنك أعرّف بشركة وأصف منتجاتها ونموّها بلغة إخبارية بسيطة. غطّينا القواعد الأساسية: Präteritum der Modalverben: konnte, wollte, musste؛ Relativpronomen Nom./Akk.: der, den؛ Passiv Präsens (Wiederholung). وركّزنا على المفردات في محاور: الشركات، المنتجات، النمو. ومن الجمل اللي اتدربنا عليها «Die Firma wurde 1998 gegründet.» و«Das Produkt, das wir herstellen, ist im ganzen Land bekannt.» و«Der Markt musste sich verändern.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Firma wurde 1998 gegründet. Das Produkt, das wir herstellen, ist im ganzen Land bekannt. Der Markt musste sich verändern.",
        "modelAnswer": "الشركة اتأسّست سنة 1998. / المنتج اللي بنصنعه مشهور في البلد كلها. / السوق كان لازم يتغيّر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشركات» باستخدام: Präteritum der Modalverben: konnte, wollte, musste.",
        "prompt": "Die Firma wurde 1998 gegründet. Das Produkt, das wir herstellen, ist im ganzen Land bekannt. Der Markt musste sich verändern.",
        "modelAnswer": "الشركة اتأسّست سنة 1998. / المنتج اللي بنصنعه مشهور في البلد كلها. / السوق كان لازم يتغيّر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Firma، gegründet، das Produkt",
        "modelAnswer": "الشركة / تأسّس / المنتج"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Der Markt musste sich verändern. Heute arbeiten dort über 200 Mitarbeiter. Die Firma wurde 1998 gegründet.",
        "modelAnswer": "السوق كان لازم يتغيّر. / دلوقتي بيشتغل هناك أكتر من 200 موظف. / الشركة اتأسّست سنة 1998."
      }
    }
  },
  "de-a2-u12": {
    "unitId": "de-a2-u12",
    "overview": "في وحدة «الأكل والصحة» (Ernährung)، الهدف إنك أتكلم عن عادات الأكل وأصف وجباتي وأعبّر عن التفضيلات الصحية. غطّينا القواعد الأساسية: Genitiv: des Brotes, des Wassers؛ Adjektivendungen nach keiner/kein؛ Präpositionalobjekt mit für/ohne. وركّزنا على المفردات في محاور: الأكل، العادات، الصحة. ومن الجمل اللي اتدربنا عليها «Das Brot ist frisch, deshalb schmeckt es gut.» و«Ich esse ohne Fleisch, weil ich Gemüse bevorzuge.» و«Wegen des Wetters kochen wir heute zu Hause.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das Brot ist frisch, deshalb schmeckt es gut. Ich esse ohne Fleisch, weil ich Gemüse bevorzuge. Wegen des Wetters kochen wir heute zu Hause.",
        "modelAnswer": "العيش طازة، عشان كده طعمه حلو. / بآكل من غير لحمة لأنّي أفضّل الخضار. /  بسبب الجو، النهاردة بناكل في البيت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأكل» باستخدام: Genitiv: des Brotes, des Wassers.",
        "prompt": "Das Brot ist frisch, deshalb schmeckt es gut. Ich esse ohne Fleisch, weil ich Gemüse bevorzuge. Wegen des Wetters kochen wir heute zu Hause.",
        "modelAnswer": "العيش طازة، عشان كده طعمه حلو. / بآكل من غير لحمة لأنّي أفضّل الخضار. /  بسبب الجو، النهاردة بناكل في البيت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Ernährung، das Frühstück، die Zutat",
        "modelAnswer": "التغذية / الفطار / المكوّن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Wegen des Wetters kochen wir heute zu Hause. Das Frühstück ist wichtig für den Tag. Das Brot ist frisch, deshalb schmeckt es gut.",
        "modelAnswer": " بسبب الجو، النهاردة بناكل في البيت. / الفطار مهم لليوم. / العيش طازة، عشان كده طعمه حلو."
      }
    }
  },
  "de-b1-u01": {
    "unitId": "de-b1-u01",
    "overview": "في وحدة «الصداقة» (Freundschaft)، الهدف إنك أتكلم عن علاقاتي وأصف أصدقائي وأعبّر عن الولاء والمشاعر بأسلوب B1. غطّينا القواعد الأساسية: Adjektive als Nomen: der Alte, die Alte؛ n-Deklination: den jungen Mann؛ Adjektivendungen nach Possessivartikel. وركّزنا على المفردات في محاور: الصداقة، الصفات، المشاعر. ومن الجمل اللي اتدربنا عليها «Meinem besten Freund kann ich alles anvertrauen.» و«Wir haben uns mal gestritten, sind aber wieder versöhnt.» و«Die junge Kollegin hilft mir immer.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Meinem besten Freund kann ich alles anvertrauen. Wir haben uns mal gestritten, sind aber wieder versöhnt. Die junge Kollegin hilft mir immer.",
        "modelAnswer": "أحكي لصاحب المفضل أي حاجة. / اتخانقنا بعدين اتصالحنا. / الزميلة الصغيرة دايمًا بتساعدني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصداقة» باستخدام: Adjektive als Nomen: der Alte, die Alte.",
        "prompt": "Meinem besten Freund kann ich alles anvertrauen. Wir haben uns mal gestritten, sind aber wieder versöhnt. Die junge Kollegin hilft mir immer.",
        "modelAnswer": "أحكي لصاحب المفضل أي حاجة. / اتخانقنا بعدين اتصالحنا. / الزميلة الصغيرة دايمًا بتساعدني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Freundschaft، vertraut، der Vertraute",
        "modelAnswer": "الصداقة / قريب ومحسوس / الموثوق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die junge Kollegin hilft mir immer. Freundschaft braucht Verständnis. Meinem besten Freund kann ich alles anvertrauen.",
        "modelAnswer": "الزميلة الصغيرة دايمًا بتساعدني. / الصداقة محتاجة فهم. / أحكي لصاحب المفضل أي حاجة."
      }
    }
  },
  "de-b1-u02": {
    "unitId": "de-b1-u02",
    "overview": "في وحدة «الشغل والعمل» (Beruf und Arbeit)، الهدف إنك أحكي مسيرتي المهنية بالأزمنة البسيطة وأصف بيئة عملي بدقة. غطّينا القواعد الأساسية: Präteritum von sein/haben/werden: war, hatte, wurde؛ Konnektoren: während, danach, daraufhin؛ Partizipialattribute (erste Berührung): die geplante Maßnahme. وركّزنا على المفردات في محاور: المسيرة، بيئة العمل، التغيير. ومن الجمل اللي اتدربنا عليها «Ich war fünf Jahre in derselben Firma tätig.» و«Danach wurde ich Teamleiterin.» و«Die geplante Maßnahme wurde gut angenommen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich war fünf Jahre in derselben Firma tätig. Danach wurde ich Teamleiterin. Die geplante Maßnahme wurde gut angenommen.",
        "modelAnswer": "شتغلت تمن سنين في نفس الشركة. / بعدها بقيت قائدة الفريق. / الإجراء المخطط اتقبل كويس."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المسيرة» باستخدام: Präteritum von sein/haben/werden: war, hatte, wurde.",
        "prompt": "Ich war fünf Jahre in derselben Firma tätig. Danach wurde ich Teamleiterin. Die geplante Maßnahme wurde gut angenommen.",
        "modelAnswer": "شتغلت تمن سنين في نفس الشركة. / بعدها بقيت قائدة الفريق. / الإجراء المخطط اتقبل كويس."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Laufbahn، die Stelle، übernehmen",
        "modelAnswer": "المسار المهني / الوظيفة / يتولّى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die geplante Maßnahme wurde gut angenommen. Ich hatte viel Erfahrung im Vertrieb. Ich war fünf Jahre in derselben Firma tätig.",
        "modelAnswer": "الإجراء المخطط اتقبل كويس. / كانت عندي خبرة كتير في المبيعات. / شتغلت تمن سنين في نفس الشركة."
      }
    }
  },
  "de-b1-u03": {
    "unitId": "de-b1-u03",
    "overview": "في وحدة «السكن والمنزل» (Wohnen)، الهدف إنك أصف منزلي الجديد وأربط الأماكن بصفاتها عبر جمل وصفية مركّبة. غطّينا القواعد الأساسية: Relativsätze mit Dativ: der Wohnung, in der...؛ Präpositionalattribut + Relativsatz؛ Wechselpräpositionen (Wiederholung). وركّزنا على المفردات في محاور: المنزل، الوصف، الأمور اليومية. ومن الجمل اللي اتدربنا عليها «Die Wohnung, in der wir wohnen, hat einen schönen Balkon.» و«Der Vermieter, mit dem ich sprach, war freundlich.» و«Wegen der Heizung müssen wir oft lüften.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Wohnung, in der wir wohnen, hat einen schönen Balkon. Der Vermieter, mit dem ich sprach, war freundlich. Wegen der Heizung müssen wir oft lüften.",
        "modelAnswer": "الشقق اللي ساكنين فيها ليها بلكونة حلوة. / المالك اللي كلمته كان لطيف. / عشان التدفئة، لازم نفتح الشباك كتير."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المنزل» باستخدام: Relativsätze mit Dativ: der Wohnung, in der....",
        "prompt": "Die Wohnung, in der wir wohnen, hat einen schönen Balkon. Der Vermieter, mit dem ich sprach, war freundlich. Wegen der Heizung müssen wir oft lüften.",
        "modelAnswer": "الشقق اللي ساكنين فيها ليها بلكونة حلوة. / المالك اللي كلمته كان لطيف. / عشان التدفئة، لازم نفتح الشباك كتير."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Einrichtung، das Mietverhältnis، die Räumlichkeiten",
        "modelAnswer": "الأثاث والترتيب / علاقة الإيجار / المساحات"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Wegen der Heizung müssen wir oft lüften. Das Kaufhaus an der Ecke schließt um acht. Die Wohnung, in der wir wohnen, hat einen schönen Balkon.",
        "modelAnswer": "عشان التدفئة، لازم نفتح الشباك كتير. / المعرض اللي في الدايرة قافل تمانية. / الشقق اللي ساكنين فيها ليها بلكونة حلوة."
      }
    }
  },
  "de-b1-u04": {
    "unitId": "de-b1-u04",
    "overview": "في وحدة «خدمة الزبائن» (Kundenservice)، الهدف إنك أشكوا وأطلب حلولًا وأعبّر عن الاستمرار رغم العوائق بلباقة. غطّينا القواعد الأساسية: obwohl / trotzdem (Konzession)؛ Beschwerde-Formeln: Ich möchte mich beschweren؛ Passiv im Servicekontext: wird erstattet. وركّزنا على المفردات في محاور: الخدمة، الشكوى، الحلول. ومن الجمل اللي اتدربنا عليها «Ich möchte mich beschweren, obwohl das Problem klein ist.» و«Die Rücksendung wurde bereits bearbeitet.» و«Trotzdem danke ich für Ihre Geduld.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich möchte mich beschweren, obwohl das Problem klein ist. Die Rücksendung wurde bereits bearbeitet. Trotzdem danke ich für Ihre Geduld.",
        "modelAnswer": "عايز أشكو رغم إن المشكلة صغيرة. / الرجوع اتعالج خلاص. / ورغم كده متشكر لصبرك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الخدمة» باستخدام: obwohl / trotzdem (Konzession).",
        "prompt": "Ich möchte mich beschweren, obwohl das Problem klein ist. Die Rücksendung wurde bereits bearbeitet. Trotzdem danke ich für Ihre Geduld.",
        "modelAnswer": "عايز أشكو رغم إن المشكلة صغيرة. / الرجوع اتعالج خلاص. / ورغم كده متشكر لصبرك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Reklamation، erstattet، der Kunde",
        "modelAnswer": "الشكوى / يُردّ/يتعوّض / الزبون"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Trotzdem danke ich für Ihre Geduld. Ihre Reklamation wird innerhalb von sieben Tagen erstattet. Ich möchte mich beschweren, obwohl das Problem klein ist.",
        "modelAnswer": "ورغم كده متشكر لصبرك. / شكواك هتتعدّل خلال سبعة أيام. / عايز أشكو رغم إن المشكلة صغيرة."
      }
    }
  },
  "de-b1-u05": {
    "unitId": "de-b1-u05",
    "overview": "في وحدة «المستقبل» (Zukunft)، الهدف إنك أتنبأ بالمستقبل وأضع خططًا وأعبّر عن الآمال والأفكار الواعدة. غطّينا القواعد الأساسية: Futur I: ich werde arbeiten, es wird regnen؛ wahrscheinlich / vielleicht / bestimmt (Prognose)؛ Infinitiv mit zu nach planen. وركّزنا على المفردات في محاور: التخطيط، التنبؤ، الأهداف. ومن الجمل اللي اتدربنا عليها «Ich werde nächstes Jahr einen Kurs besuchen.» و«Es wird vermutlich kälter werden.» و«Ich plane, mehr Zeit für die Familie zu nehmen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich werde nächstes Jahr einen Kurs besuchen. Es wird vermutlich kälter werden. Ich plane, mehr Zeit für die Familie zu nehmen.",
        "modelAnswer": "هحضر دورة السنة الجاية. / على الأرجح هيبرد أكتر. / بخطط آخد وقت أكتر للعيلة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التخطيط» باستخدام: Futur I: ich werde arbeiten, es wird regnen.",
        "prompt": "Ich werde nächstes Jahr einen Kurs besuchen. Es wird vermutlich kälter werden. Ich plane, mehr Zeit für die Familie zu nehmen.",
        "modelAnswer": "هحضر دورة السنة الجاية. / على الأرجح هيبرد أكتر. / بخطط آخد وقت أكتر للعيلة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Zukunft، die Prognose، planen",
        "modelAnswer": "المستقبل / التنبؤ / يخطط"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich plane, mehr Zeit für die Familie zu nehmen. Bestimmt finden wir eine Lösung. Ich werde nächstes Jahr einen Kurs besuchen.",
        "modelAnswer": "بخطط آخد وقت أكتر للعيلة. / أكيد هنلاقي حل. / هحضر دورة السنة الجاية."
      }
    }
  },
  "de-b1-u06": {
    "unitId": "de-b1-u06",
    "overview": "في وحدة «دعوات ومواعيد» (Einladungen)، الهدف إنك أدعو الناس وأعتذر وأقبل الدعوات باستخدام الأساليب المهذبة. غطّينا القواعد الأساسية: Infinitiv mit zu: Ich freue mich, ... zu kommen؛ Einladungsformeln: Lust haben, mitkommen؛ etwas vorhaben + Akkusativ. وركّزنا على المفردات في محاور: الدعوات، اللباقة، الخطط. ومن الجمل اللي اتدربنا عليها «Hast du Lust, am Samstag mitzukommen?» و«Ich freue mich, dich zu sehen.» و«Leider muss ich absagen, ich habe einen Termin.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Hast du Lust, am Samstag mitzukommen? Ich freue mich, dich zu sehen. Leider muss ich absagen, ich habe einen Termin.",
        "modelAnswer": "عايز تيجي معانا السبت؟ / فرحان إني هشوفك. / للأسف لازم أعذر، عندي موعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الدعوات» باستخدام: Infinitiv mit zu: Ich freue mich, ... zu kommen.",
        "prompt": "Hast du Lust, am Samstag mitzukommen? Ich freue mich, dich zu sehen. Leider muss ich absagen, ich habe einen Termin.",
        "modelAnswer": "عايز تيجي معانا السبت؟ / فرحان إني هشوفك. / للأسف لازم أعذر، عندي موعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Einladung، mitkommen، das Vorhaben",
        "modelAnswer": "الدعوة / يجي معاه / النية/الخطة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Leider muss ich absagen, ich habe einen Termin. Ich sage dir nächste Woche zu. Hast du Lust, am Samstag mitzukommen?",
        "modelAnswer": "للأسف لازم أعذر، عندي موعد. / هأكّدلك الأسبوع الجاية. / عايز تيجي معانا السبت؟"
      }
    }
  },
  "de-b1-u07": {
    "unitId": "de-b1-u07",
    "overview": "في وحدة «الاستشارة والمشورة» (Beratung)، الهدف إنك أستشير وأقدّم نصائح وأربط الأحداث السابقة بالحاضر بدقّة. غطّينا القواعد الأساسية: Plusquamperfekt: hatte ... gemacht؛ Beratungsformeln: Ich würde vorschlagen؛ Modalpartikeln in der Beratung: doch, mal, eben. وركّزنا على المفردات في محاور: النصيحة، الخبرة، القرار. ومن الجمل اللي اتدربنا عليها «Ich hatte das Problem schon analysiert, bevor du anriefst.» و«Ich würde vorschlagen, beide Optionen abzuwägen.» و«Wir sollten die Ursache erst erörtern.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ich hatte das Problem schon analysiert, bevor du anriefst. Ich würde vorschlagen, beide Optionen abzuwägen. Wir sollten die Ursache erst erörtern.",
        "modelAnswer": "كنت حلّلت المشكلة قبل ما تكلّم. / بقترح نقارن بين الخيارين. / الأحسن نفحص السبب الأول."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «النصيحة» باستخدام: Plusquamperfekt: hatte ... gemacht.",
        "prompt": "Ich hatte das Problem schon analysiert, bevor du anriefst. Ich würde vorschlagen, beide Optionen abzuwägen. Wir sollten die Ursache erst erörtern.",
        "modelAnswer": "كنت حلّلت المشكلة قبل ما تكلّم. / بقترح نقارن بين الخيارين. / الأحسن نفحص السبب الأول."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Beratung، der Rat، vorschlagen",
        "modelAnswer": "الاستشارة / النصيحة / يقترح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Wir sollten die Ursache erst erörtern. Die Empfehlung ist doch etwas mutig. Ich hatte das Problem schon analysiert, bevor du anriefst.",
        "modelAnswer": "الأحسن نفحص السبب الأول. / التوصية شوية جريئة. / كنت حلّلت المشكلة قبل ما تكلّم."
      }
    }
  },
  "de-b1-u08": {
    "unitId": "de-b1-u08",
    "overview": "في وحدة «اختيار الشغل» (Berufsfindung)، الهدف إنك أحلل مسيرتي المهنية كما لو كانت رُويت للتوّ وأستنتج بدروس من الماضي. غطّينا القواعد الأساسية: Konjunktiv II Vergangenheit: hätte ... gemacht, wäre ... geworden؛  hätte / wäre + Partizip II؛ Vergangenheitsbetrachtung: Wenn ich ... hätte. وركّزنا على المفردات في محاور: الاختيار، التأمّل، التوجيه. ومن الجمل اللي اتدربنا عليها «Wenn ich mehr Zeit gehabt hätte, wäre ich länger geblieben.» و«Ich hätte die Bewerbung früher abschicken sollen.» و«Das Praktikum gab mir wichtige Einsichten.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wenn ich mehr Zeit gehabt hätte, wäre ich länger geblieben. Ich hätte die Bewerbung früher abschicken sollen. Das Praktikum gab mir wichtige Einsichten.",
        "modelAnswer": "لو كان عندي وقت أكتر، كنت فضلت أكتر. / كنت لازم أبعت التقديم بدري. / التدريب العملي ادّاني ملاحظات مهمة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاختيار» باستخدام: Konjunktiv II Vergangenheit: hätte ... gemacht, wäre ... geworden.",
        "prompt": "Wenn ich mehr Zeit gehabt hätte, wäre ich länger geblieben. Ich hätte die Bewerbung früher abschicken sollen. Das Praktikum gab mir wichtige Einsichten.",
        "modelAnswer": "لو كان عندي وقت أكتر، كنت فضلت أكتر. / كنت لازم أبعت التقديم بدري. / التدريب العملي ادّاني ملاحظات مهمة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Berufswahl، die Bewerbungsunterlagen، das Praktikum",
        "modelAnswer": "اختيار المهنة / أوراق التقديم / التدريب العملي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Das Praktikum gab mir wichtige Einsichten. Ich orientiere mich gerade neu. Wenn ich mehr Zeit gehabt hätte, wäre ich länger geblieben.",
        "modelAnswer": "التدريب العملي ادّاني ملاحظات مهمة. / بحدّد اتجاهي من جديد دلوقتي. / لو كان عندي وقت أكتر، كنت فضلت أكتر."
      }
    }
  },
  "de-b1-u09": {
    "unitId": "de-b1-u09",
    "overview": "في وحدة «الصحة» (Gesundheit)، الهدف إنك أناقش عادات صحية وأربط السبب بالنتيجة بلغة واعية. غطّينا القواعد الأساسية: Genitiv nach Präpositionen: wegen, trotz, während؛ Pronominaladverb: darauf, damit؛ Adjektiv + Präposition: abhängig von. وركّزنا على المفردات في محاور: الصحة، الأسباب، العادات. ومن الجمل اللي اتدربنا عليها «Wegen des Schlafmangels bin ich ständig müde.» و«Trotz der Mühe ist die Untersuchung wichtig.» و«Ich bin abhängig von Kaffee, darauf muss ich achten.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wegen des Schlafmangels bin ich ständig müde. Trotz der Mühe ist die Untersuchung wichtig. Ich bin abhängig von Kaffee, darauf muss ich achten.",
        "modelAnswer": "عشان قلة النوم، أنا متعب طول الوقت. / رغم التعب، الفحص مهم. / معتمد على القهوة، لازم أنتبه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصحة» باستخدام: Genitiv nach Präpositionen: wegen, trotz, während.",
        "prompt": "Wegen des Schlafmangels bin ich ständig müde. Trotz der Mühe ist die Untersuchung wichtig. Ich bin abhängig von Kaffee, darauf muss ich achten.",
        "modelAnswer": "عشان قلة النوم، أنا متعب طول الوقت. / رغم التعب، الفحص مهم. / معتمد على القهوة، لازم أنتبه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Vorsorge، die Untersuchung، trotz",
        "modelAnswer": "الوقاية / الفحص / رغم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich bin abhängig von Kaffee, darauf muss ich achten. Darauf kommt es bei der Behandlung an. Wegen des Schlafmangels bin ich ständig müde.",
        "modelAnswer": "معتمد على القهوة، لازم أنتبه. / ده اللي بيعتمد عليه العلاج. / عشان قلة النوم، أنا متعب طول الوقت."
      }
    }
  },
  "de-b1-u10": {
    "unitId": "de-b1-u10",
    "overview": "في وحدة «فرص ضاعت» (Verpasste Gelegenheiten)، الهدف إنك أعبّر عن الندم وتحليل المواقف وأربط النتائج بأسبابها بأسلوب فصيح بسيط. غطّينا القواعد الأساسية: Folge-Konnektoren: zu ... um zu, so ... dass؛ hätte gern gewollt + Infinitiv؛ Modalverben im Konjunktiv II (Wiederholung). وركّزنا على المفردات في محاور: الندم، التحليل، الفرص. ومن الجمل اللي اتدربنا عليها «Die Stadt ist zu groß, um sie an einem Tag zu sehen.» و«Er war so müde, dass er alles vergaß.» و«Ich hätte die Chance nicht verpassen sollen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Stadt ist zu groß, um sie an einem Tag zu sehen. Er war so müde, dass er alles vergaß. Ich hätte die Chance nicht verpassen sollen.",
        "modelAnswer": "المدينة كبيرة أوي عشان تشوفها في يوم. / كان تعبان لدرجة إنه نسى كل حاجة. / كنت ما ينفعش أفوت الفرصة دي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الندم» باستخدام: Folge-Konnektoren: zu ... um zu, so ... dass.",
        "prompt": "Die Stadt ist zu groß, um sie an einem Tag zu sehen. Er war so müde, dass er alles vergaß. Ich hätte die Chance nicht verpassen sollen.",
        "modelAnswer": "المدينة كبيرة أوي عشان تشوفها في يوم. / كان تعبان لدرجة إنه نسى كل حاجة. / كنت ما ينفعش أفوت الفرصة دي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Gelegenheit، verpassen، bereuen",
        "modelAnswer": "الفرصة / يفوّت / يندم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich hätte die Chance nicht verpassen sollen. Das Versäumnis hatte ernste Folgen. Die Stadt ist zu groß, um sie an einem Tag zu sehen.",
        "modelAnswer": "كنت ما ينفعش أفوت الفرصة دي. / التفريط كان ليه نتائج خطيرة. / المدينة كبيرة أوي عشان تشوفها في يوم."
      }
    }
  },
  "de-b1-u11": {
    "unitId": "de-b1-u11",
    "overview": "في وحدة «لحظات سعادة» (Glücksmomente)، الهدف إنك أصف لحظات سعيدة وأصف الشخصيات والمشاعر بأسلوب حيّ. غطّينا القواعد الأساسية: Partizipien als Adjektive: die gelaufene Sache, die geplante Reise؛ es-Ausdrücke: es gibt, es ist mir wichtig؛ Modalpartikeln: ja, doch, mal. وركّزنا على المفردات في محاور: السعادة، اللحظات، الوصف. ومن الجمل اللي اتدربنا عليها «Es ist mir wichtig, solche Momente zu genießen.» و«Die geplante Reise wurde zu einem unvergesslichen Erlebnis.» و«Die gelaufene Sache hat mich doch überrascht.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Es ist mir wichtig, solche Momente zu genießen. Die geplante Reise wurde zu einem unvergesslichen Erlebnis. Die gelaufene Sache hat mich doch überrascht.",
        "modelAnswer": "مهم بالنسبة لي إني أستمتع باللحظات دي. / الرحلة المخطط لها بقت تجربة مش هتنسي. / الحاجة اللي حصلت فعلاً مفاجأتني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السعادة» باستخدام: Partizipien als Adjektive: die gelaufene Sache, die geplante Reise.",
        "prompt": "Es ist mir wichtig, solche Momente zu genießen. Die geplante Reise wurde zu einem unvergesslichen Erlebnis. Die gelaufene Sache hat mich doch überrascht.",
        "modelAnswer": "مهم بالنسبة لي إني أستمتع باللحظات دي. / الرحلة المخطط لها بقت تجربة مش هتنسي. / الحاجة اللي حصلت فعلاً مفاجأتني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Glücksmoment، das Erlebnis، die Erinnerung",
        "modelAnswer": "لحظة السعادة / التجربة / الذكرى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die gelaufene Sache hat mich doch überrascht. Es gibt Tage, da läuft alles super. Es ist mir wichtig, solche Momente zu genießen.",
        "modelAnswer": "الحاجة اللي حصلت فعلاً مفاجأتني. / في أيام كل حاجة ماشية حلو. / مهم بالنسبة لي إني أستمتع باللحظات دي."
      }
    }
  },
  "de-b1-u12": {
    "unitId": "de-b1-u12",
    "overview": "في وحدة «احتفالات بالشغل» (Feiern im Betrieb)، الهدف إنك أصف مناسبات العمل وأعبّر عن التنظيم والأغراض بلغة إدارية ميسّرة. غطّينا القواعد الأساسية: Passiv mit Modalverben: muss ... vorbereitet werden؛ Modalpartikeln in Aufforderungen: wir müssen mal؛ um ... zu / damit (Zweck). وركّزنا على المفردات في محاور: الاحتفالات، التنظيم، الأغراض. ومن الجمل اللي اتدربنا عليها «Das Buffet muss bis 16 Uhr vorbereitet werden.» و«Wir müssen die Einladungen mal rechtzeitig schicken.» و«Die Feier wurde ausgerichtet, damit sich alle treffen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das Buffet muss bis 16 Uhr vorbereitet werden. Wir müssen die Einladungen mal rechtzeitig schicken. Die Feier wurde ausgerichtet, damit sich alle treffen.",
        "modelAnswer": "البوفيه لازم يتجهّز لحد الساعة 4. / لازم نبعت الدعوات بدري. / الحفلة اتعملت عشان الكل يتقابل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاحتفالات» باستخدام: Passiv mit Modalverben: muss ... vorbereitet werden.",
        "prompt": "Das Buffet muss bis 16 Uhr vorbereitet werden. Wir müssen die Einladungen mal rechtzeitig schicken. Die Feier wurde ausgerichtet, damit sich alle treffen.",
        "modelAnswer": "البوفيه لازم يتجهّز لحد الساعة 4. / لازم نبعت الدعوات بدري. / الحفلة اتعملت عشان الكل يتقابل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Jubiläum، die Feier، der Anlass",
        "modelAnswer": "العيد السنوي للشركة / الاحتفال / المناسبة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die Feier wurde ausgerichtet, damit sich alle treffen. Um Zeit zu sparen, machen wir alles am Vortag. Das Buffet muss bis 16 Uhr vorbereitet werden.",
        "modelAnswer": "الحفلة اتعملت عشان الكل يتقابل. / لتوفير الوقت، هنعمل كل حاجة قبلها بيوم. / البوفيه لازم يتجهّز لحد الساعة 4."
      }
    }
  },
  "de-b2-u01": {
    "unitId": "de-b2-u01",
    "overview": "في وحدة «الوطن يعني إيه؟» (Heimat ist …)، الهدف إنك أناقش معنى الوطن والانتماء بأسلوب حجاجي وأضبط التركيب والنفي بدقة. غطّينا القواعد الأساسية: Wortstellung in Nebensätzen und mit Verneinung: nicht ... nur؛ Verneinung: kein / nicht / niemand / nichts (Nuancen)؛ Modalpartikeln zur Abschwächung: eigentlich, durchaus. وركّزنا على المفردات في محاور: الانتماء، الوطن، الحجاج. ومن الجمل اللي اتدربنا عليها «Heimat ist nicht unbedingt der Geburtsort.» و«Wir gehören eigentlich überall dazu, wo wir willkommen sind.» و«Durchaus prägen uns die Traditionen unserer Familie.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Heimat ist nicht unbedingt der Geburtsort. Wir gehören eigentlich überall dazu, wo wir willkommen sind. Durchaus prägen uns die Traditionen unserer Familie.",
        "modelAnswer": "الوطن مش بالضرورة مكان الولادة. / احنا أصلًا من أي مكان بيرحب بينا. / التقاليد العائلية فعلًا بتشكّلنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الانتماء» باستخدام: Wortstellung in Nebensätzen und mit Verneinung: nicht ... nur.",
        "prompt": "Heimat ist nicht unbedingt der Geburtsort. Wir gehören eigentlich überall dazu, wo wir willkommen sind. Durchaus prägen uns die Traditionen unserer Familie.",
        "modelAnswer": "الوطن مش بالضرورة مكان الولادة. / احنا أصلًا من أي مكان بيرحب بينا. / التقاليد العائلية فعلًا بتشكّلنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Heimat، das Zugehörigkeitsgefühl، die Prägung",
        "modelAnswer": "الوطنيه/الانتماء / شعور الانتماء / التأثّر والتشكيل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Durchaus prägen uns die Traditionen unserer Familie. Manche suchen das Fremde, um sich selbst zu finden. Heimat ist nicht unbedingt der Geburtsort.",
        "modelAnswer": "التقاليد العائلية فعلًا بتشكّلنا. / في ناس بتدور على الغريب عشان تلاقي نفسها. / الوطن مش بالضرورة مكان الولادة."
      }
    }
  },
  "de-b2-u02": {
    "unitId": "de-b2-u02",
    "overview": "في وحدة «اتكلم معايا» (Sprich mit mir!)، الهدف إنك أقارن مستويات وأعبّر عن التطور بأسلوب دقيق باستخدام أدوات المقارنة. غطّينا القواعد الأساسية: Vergleichssätze: als, wie, je ... desto؛ unregelmäßige Vergleiche: besser, mehr, gern؛ Modalverben + Infinitiv im Vergleich. وركّزنا على المفردات في محاور: التواصل، التقدّم، المقارنة. ومن الجمل اللي اتدربنا عليها «Je mehr du übst, desto sicherer wirst du.» و«Er spricht fließender als seine Kollegen.» و«Die Verhandlung lief so gut, wie wir es erwartet hatten.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je mehr du übst, desto sicherer wirst du. Er spricht fließender als seine Kollegen. Die Verhandlung lief so gut, wie wir es erwartet hatten.",
        "modelAnswer": "كل ما تتمرن أكتر، بتشعر بثقة أكتر. / بيتكلم انسيابي أكتر من زمايله. / التفاوض مشي زي ما توقعنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التواصل» باستخدام: Vergleichssätze: als, wie, je ... desto.",
        "prompt": "Je mehr du übst, desto sicherer wirst du. Er spricht fließender als seine Kollegen. Die Verhandlung lief so gut, wie wir es erwartet hatten.",
        "modelAnswer": "كل ما تتمرن أكتر، بتشعر بثقة أكتر. / بيتكلم انسيابي أكتر من زمايله. / التفاوض مشي زي ما توقعنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Austausch، die Verständigung، fließender",
        "modelAnswer": "التبادل / التفاهم / أكثر انسيابية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die Verhandlung lief so gut, wie wir es erwartet hatten. Du solltest dich eher auf den Hören konzentrieren. Je mehr du übst, desto sicherer wirst du.",
        "modelAnswer": "التفاوض مشي زي ما توقعنا. / الأحسن تركز على الاستماع. / كل ما تتمرن أكتر، بتشعر بثقة أكتر."
      }
    }
  },
  "de-b2-u03": {
    "unitId": "de-b2-u03",
    "overview": "في وحدة «الشغل نص الحياة» (Arbeit ist das halbe Leben?)، الهدف إنك أزن بين الخيارات وأطرح الاحتمالات بلغة متوازنة وأستعمل أزواج الروابط. غطّينا القواعد الأساسية: Zweiteilige Konnektoren: entweder ... oder, weder ... noch, sowohl ... als auch؛ Implikation: wenn ... , dann ...؛ Aurede: es sei denn, andernfalls. وركّزنا على المفردات في محاور: الشغل، الموازنة، الاحتمالات. ومن الجمل اللي اتدربنا عليها «Entweder wir verlängern die Frist, oder wir streichen das Projekt.» و«Weder der Lohn noch die Bedingungen passen.» و«Sowohl Erfahrung als auch Ehrlichkeit zählen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Entweder wir verlängern die Frist, oder wir streichen das Projekt. Weder der Lohn noch die Bedingungen passen. Sowohl Erfahrung als auch Ehrlichkeit zählen.",
        "modelAnswer": "إمّا نمدّ الموعد، وإلا نلغي المشروع. / لا الأجر ولا الشروط مناسبين. / الخبرة والصدق الاتنين بيتحسبوا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشغل» باستخدام: Zweiteilige Konnektoren: entweder ... oder, weder ... noch, sowohl ... als auch.",
        "prompt": "Entweder wir verlängern die Frist, oder wir streichen das Projekt. Weder der Lohn noch die Bedingungen passen. Sowohl Erfahrung als auch Ehrlichkeit zählen.",
        "modelAnswer": "إمّا نمدّ الموعد، وإلا نلغي المشروع. / لا الأجر ولا الشروط مناسبين. / الخبرة والصدق الاتنين بيتحسبوا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Work-Life-Balance، die Belastung، die Wahl",
        "modelAnswer": "التوازن بين الشغل والحياة / العبء / الاختيار"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sowohl Erfahrung als auch Ehrlichkeit zählen. Das Arbeitsklima ist andernfalls kaum zu ertragen. Entweder wir verlängern die Frist, oder wir streichen das Projekt.",
        "modelAnswer": "الخبرة والصدق الاتنين بيتحسبوا. / جو الشغل وإلا مش هينفع نتحمّله. / إمّا نمدّ الموعد، وإلا نلغي المشروع."
      }
    }
  },
  "de-b2-u04": {
    "unitId": "de-b2-u04",
    "overview": "في وحدة «العيش مع بعض» (Zusammen leben)، الهدف إنك أعبّر عن الأغراض والبدائل في الحياة اليومية بأسلوب متقدّم قليلًا. غطّينا القواعد الأساسية: Infinitiv mit zu nach um / ohne / (an)statt؛ Alternativen: anstatt zu diskutieren؛ Kausalkette: dadurch, dass. وركّزنا على المفردات في محاور: التعايش، السلوك، الأغراض. ومن الجمل اللي اتدربنا عليها «Statt zu klagen, könnten wir eine Lösung suchen.» و«Ohne Rücksicht zu nehmen, regelt man nichts.» و«Dadurch, dass wir reden, vermeiden wir Missverständnisse.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Statt zu klagen, könnten wir eine Lösung suchen. Ohne Rücksicht zu nehmen, regelt man nichts. Dadurch, dass wir reden, vermeiden wir Missverständnisse.",
        "modelAnswer": "بدل ما نشتكي، ممكن ندور على حل. / من غير مراعاة، محدش بيظبط حاجة. / عشان بنتكلّم، بنتجنب سوء الفهم."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعايش» باستخدام: Infinitiv mit zu nach um / ohne / (an)statt.",
        "prompt": "Statt zu klagen, könnten wir eine Lösung suchen. Ohne Rücksicht zu nehmen, regelt man nichts. Dadurch, dass wir reden, vermeiden wir Missverständnisse.",
        "modelAnswer": "بدل ما نشتكي، ممكن ندور على حل. / من غير مراعاة، محدش بيظبط حاجة. / عشان بنتكلّم، بنتجنب سوء الفهم."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Miteinander، die Rücksicht، die Konfliktlösung",
        "modelAnswer": "التعايش / المراعاة / حلّ الخلاف"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Dadurch, dass wir reden, vermeiden wir Missverständnisse. Anstatt die Nachbarn zu stören, gehen wir runter. Statt zu klagen, könnten wir eine Lösung suchen.",
        "modelAnswer": "عشان بنتكلّم، بنتجنب سوء الفهم. / بدل ما نزعج الجيران، هننزل تحت. / بدل ما نشتكي، ممكن ندور على حل."
      }
    }
  },
  "de-b2-u05": {
    "unitId": "de-b2-u05",
    "overview": "في وحدة «العلم بيبني المعرفة» (Wer Wissen schafft, macht Wissenschaft)، الهدف إنك أكتب عن البحث والمعرفة بأسلوب منهجي وأستعمل الوصلات الاسمية والوصفية. غطّينا القواعد الأساسية: Relativsätze mit wer / was؛ Nomen-Verb-Verbindungen: eine Frage stellen – die Fragestellung؛ Nominalisierung von Verben: die Entscheidung – entscheiden. وركّزنا على المفردات في محاور: البحث، المعرفة، المنهج. ومن الجمل اللي اتدربنا عليها «Wer die Quelle nicht prüft, kann nicht argumentieren.» و«Die These lässt sich mit aktuellen Daten belegen.» و«Die Auswertung der Daten dauert mehrere Wochen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wer die Quelle nicht prüft, kann nicht argumentieren. Die These lässt sich mit aktuellen Daten belegen. Die Auswertung der Daten dauert mehrere Wochen.",
        "modelAnswer": "مين ما بيتحقّقش من المصدر، مش بيقدر يجادل. / الأطروحة ممكن تتأيّد ببيانات حديثة. / تحليل البيانات بياخد أسابيع."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البحث» باستخدام: Relativsätze mit wer / was.",
        "prompt": "Wer die Quelle nicht prüft, kann nicht argumentieren. Die These lässt sich mit aktuellen Daten belegen. Die Auswertung der Daten dauert mehrere Wochen.",
        "modelAnswer": "مين ما بيتحقّقش من المصدر، مش بيقدر يجادل. / الأطروحة ممكن تتأيّد ببيانات حديثة. / تحليل البيانات بياخد أسابيع."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Forschung، die These، die Quelle",
        "modelAnswer": "البحث العلمي / الأطروحة / المصدر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die Auswertung der Daten dauert mehrere Wochen. Das ist eine Frage, die viel diskutiert wird. Wer die Quelle nicht prüft, kann nicht argumentieren.",
        "modelAnswer": "تحليل البيانات بياخد أسابيع. / دي سؤال بيتناقش فيه كتير. / مين ما بيتحقّقش من المصدر، مش بيقدر يجادل."
      }
    }
  },
  "de-b2-u06": {
    "unitId": "de-b2-u06",
    "overview": "في وحدة «اللياقة والصحة» (Fit für …)، الهدف إنك أصف الخطط الصحية والممارسين بأسلوب موضوعي مستعملًا صيغ التعميم. غطّينا القواعد الأساسية: Passiv und Passiversatzformen: man sagt, es wird empfohlen؛ Vorgangspassiv vs. Zustandspassiv؛ Impersonales es: es geht darum. وركّزنا على المفردات في محاور: اللياقة، التعميم، النصح. ومن الجمل اللي اتدربنا عليها «Es wird empfohlen, dreimal pro Woche zu trainieren.» و«Man sagt, dass Bewegung vor Stress schützt.» و«Es geht darum, Gewohnheiten langfristig zu ändern.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Es wird empfohlen, dreimal pro Woche zu trainieren. Man sagt, dass Bewegung vor Stress schützt. Es geht darum, Gewohnheiten langfristig zu ändern.",
        "modelAnswer": "الموصى بيها إنك تتمرن 3 مرات في الأسبوع. / بيقولوا إن الحركة بتحمي من التوتر. / الموضوع إننا نغيّر عاداتنا على المدى الطويل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «اللياقة» باستخدام: Passiv und Passiversatzformen: man sagt, es wird empfohlen.",
        "prompt": "Es wird empfohlen, dreimal pro Woche zu trainieren. Man sagt, dass Bewegung vor Stress schützt. Es geht darum, Gewohnheiten langfristig zu ändern.",
        "modelAnswer": "الموصى بيها إنك تتمرن 3 مرات في الأسبوع. / بيقولوا إن الحركة بتحمي من التوتر. / الموضوع إننا نغيّر عاداتنا على المدى الطويل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Empfehlung، die Maßnahme، der Ernährungsplan",
        "modelAnswer": "التوصية / الإجراء / خطة التغذية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es geht darum, Gewohnheiten langfristig zu ändern. Die Maßnahme wurde von vielen begrüßt. Es wird empfohlen, dreimal pro Woche zu trainieren.",
        "modelAnswer": "الموضوع إننا نغيّر عاداتنا على المدى الطويل. / الإجراء اتقبّله كتير. / الموصى بيها إنك تتمرن 3 مرات في الأسبوع."
      }
    }
  },
  "de-b2-u07": {
    "unitId": "de-b2-u07",
    "overview": "في وحدة «عوالم ثقافية» (Kulturwelten)، الهدف إنك أقارن ثقافات وأعبّر عن أسباب وأوجه بأدوات لغوية دقيقة. غطّينا القواعد الأساسية: Indefinitpronomen: manche, diverse, sämtliche؛ Genitiv-Präpositionen: aufgrund, hinsichtlich, bezüglich؛ Nominalphrase mit Genitiv als Subjekt. وركّزنا على المفردات في محاور: الثقافات، المقارنة، الأسباب. ومن الجمل اللي اتدربنا عليها «Aufgrund der Vielfalt lohnt sich der Besuch.» و«Sämtliche Rituale erzählen eine Geschichte.» و«Hinsichtlich der Sprache gibt es große Unterschiede.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Aufgrund der Vielfalt lohnt sich der Besuch. Sämtliche Rituale erzählen eine Geschichte. Hinsichtlich der Sprache gibt es große Unterschiede.",
        "modelAnswer": "بسبب التنوّع، الزيارة تستاهل. / كل الطقوس بتحكي قصة. / بالنسبة للغة، في اختلافات كتير."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الثقافات» باستخدام: Indefinitpronomen: manche, diverse, sämtliche.",
        "prompt": "Aufgrund der Vielfalt lohnt sich der Besuch. Sämtliche Rituale erzählen eine Geschichte. Hinsichtlich der Sprache gibt es große Unterschiede.",
        "modelAnswer": "بسبب التنوّع، الزيارة تستاهل. / كل الطقوس بتحكي قصة. / بالنسبة للغة، في اختلافات كتير."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Kulturszene، das Ritual، die Vielfalt",
        "modelAnswer": "المشهد الثقافي / الطقس/العادة / التنوع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hinsichtlich der Sprache gibt es große Unterschiede. Manche Bräuche wirken zunächst fremd. Aufgrund der Vielfalt lohnt sich der Besuch.",
        "modelAnswer": "بالنسبة للغة، في اختلافات كتير. / في عادات بتبان غريبة في الأول. / بسبب التنوّع، الزيارة تستاهل."
      }
    }
  },
  "de-b2-u08": {
    "unitId": "de-b2-u08",
    "overview": "في وحدة «اللي حصل تاريخًا» (Das macht(e) Geschichte)، الهدف إنك أنقل كلام الآخرين بشكل غير مباشر وأروي أحداثًا تاريخية بدقة. غطّينا القواعد الأساسية: Indirekte Rede mit Konjunktiv I: er sagte, er komme später؛ Konjunktiv II als Höflichkeitsform in der Wiedergabe؛ Zeitkonkordanz in der Wiedergabe. وركّزنا على المفردات في محاور: التاريخ، النقل، الأحداث. ومن الجمل اللي اتدربنا عليها «Er berichtete, die Verhandlungen seien ergebnislos geblieben.» و«Die Quellenlage lässt mehrere Deutungen zu.» و«Sie sagte, sie komme am nächsten Tag wieder.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Er berichtete, die Verhandlungen seien ergebnislos geblieben. Die Quellenlage lässt mehrere Deutungen zu. Sie sagte, sie komme am nächsten Tag wieder.",
        "modelAnswer": "روى إن التفاوض فضل من غير نتائج. / وضع المصادر بيسمح بأكتر من تفسير. / قالت إنها هترجي تاني يوم."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التاريخ» باستخدام: Indirekte Rede mit Konjunktiv I: er sagte, er komme später.",
        "prompt": "Er berichtete, die Verhandlungen seien ergebnislos geblieben. Die Quellenlage lässt mehrere Deutungen zu. Sie sagte, sie komme am nächsten Tag wieder.",
        "modelAnswer": "روى إن التفاوض فضل من غير نتائج. / وضع المصادر بيسمح بأكتر من تفسير. / قالت إنها هترجي تاني يوم."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Zeitgeschichte، die Quellenlage، berichten",
        "modelAnswer": "التاريخ المعاصر / وضع المصادر / يُبلّغ ويروي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sie sagte, sie komme am nächsten Tag wieder. Die Wende von 1989 wirkte weit über Europa hinaus. Er berichtete, die Verhandlungen seien ergebnislos geblieben.",
        "modelAnswer": "قالت إنها هترجي تاني يوم. / تحوّل 1989 أثّر بعيد أكتر من أوروبا. / روى إن التفاوض فضل من غير نتائج."
      }
    }
  },
  "de-b2-u09": {
    "unitId": "de-b2-u09",
    "overview": "في وحدة «مشاعر وتعبير» (Mit viel Gefühl …)، الهدف إنك أعبّر عن المشاعر بأسلوب مقنع وأستعمل التراكيب الاسمية لإيجاز الخطاب. غطّينا القواعد الأساسية: Nominalisierung von Nebensätzen: weil es regnet – wegen des Regens؛ Modalpartikeln zur Stimmung: aber, schon, ja؛ Partizipialattribute: die geplante Maßnahme. وركّزنا على المفردات في محاور: المشاعر، الإقناع، الإيجاز. ومن الجمل اللي اتدربنا عليها «Wegen des starken Regens fiel das Fest aus.» و«Die Schilderung war so eindringlich, dass alle schwiegen.» و«Mit der geplanten Maßnahme rechnet niemand.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wegen des starken Regens fiel das Fest aus. Die Schilderung war so eindringlich, dass alle schwiegen. Mit der geplanten Maßnahme rechnet niemand.",
        "modelAnswer": "بسبب المطر الغزير، الحفلة اتلغت. / السرد كان مؤثّر لدرجة إن الكل سكت. / حدش متوقع الإجراء المخطط."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المشاعر» باستخدام: Nominalisierung von Nebensätzen: weil es regnet – wegen des Regens.",
        "prompt": "Wegen des starken Regens fiel das Fest aus. Die Schilderung war so eindringlich, dass alle schwiegen. Mit der geplanten Maßnahme rechnet niemand.",
        "modelAnswer": "بسبب المطر الغزير، الحفلة اتلغت. / السرد كان مؤثّر لدرجة إن الكل سكت. / حدش متوقع الإجراء المخطط."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Gefühl، die Betroffenheit، die Ergriffenheit",
        "modelAnswer": "الشعور / التأثّر / التأثر العميق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Mit der geplanten Maßnahme rechnet niemand. Er hat ja wahrscheinlich die Nachricht übersehen. Wegen des starken Regens fiel das Fest aus.",
        "modelAnswer": "حدش متوقع الإجراء المخطط. / هو أصلًا غالباً فاتته الخبر. / بسبب المطر الغزير، الحفلة اتلغت."
      }
    }
  },
  "de-b2-u10": {
    "unitId": "de-b2-u10",
    "overview": "في وحدة «نظرة للمستقبل» (Ein Blick in die Zukunft)، الهدف إنك أتنبأ وأصف الاتجاهات باستعمال المقارنات الشرطية والجمل الوصفية. غطّينا القواعد الأساسية: Vergleich mit als ob / als wenn (Konj. II)؛ Modalsätze: dadurch, dass, indem؛ Hypothese: wenn ... , würde .... وركّزنا على المفردات في محاور: المستقبل، الاتجاهات، التوقّع. ومن الجمل اللي اتدربنا عليها «Als ob es von selbst besser würde, sieht es nicht aus.» و«Dadurch, dass wir investieren, schaffen wir Arbeitsplätze.» و«Wenn wir voraussichtlich weitermachen, wird es knapp.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Als ob es von selbst besser würde, sieht es nicht aus. Dadurch, dass wir investieren, schaffen wir Arbeitsplätze. Wenn wir voraussichtlich weitermachen, wird es knapp.",
        "modelAnswer": "مش باين إنها هتحسن لوحدها. / إننا بنستثمر بيوفر شغل. / لو كملنا على الأرجح، هيبقى ضيق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المستقبل» باستخدام: Vergleich mit als ob / als wenn (Konj. II).",
        "prompt": "Als ob es von selbst besser würde, sieht es nicht aus. Dadurch, dass wir investieren, schaffen wir Arbeitsplätze. Wenn wir voraussichtlich weitermachen, wird es knapp.",
        "modelAnswer": "مش باين إنها هتحسن لوحدها. / إننا بنستثمر بيوفر شغل. / لو كملنا على الأرجح، هيبقى ضيق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Prognose، der Trend، voraussichtlich",
        "modelAnswer": "التنبؤ / الاتجاه / على الأرجح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Wenn wir voraussichtlich weitermachen, wird es knapp. Indem wir messen, verbessern wir die Qualität. Als ob es von selbst besser würde, sieht es nicht aus.",
        "modelAnswer": "لو كملنا على الأرجح، هيبقى ضيق. / إننا بنقيس، ده اللي بيحسّن الجودة. / مش باين إنها هتحسن لوحدها."
      }
    }
  },
  "de-b2-u11": {
    "unitId": "de-b2-u11",
    "overview": "في وحدة «مشاعر وأفكار عملاقة» (Mit Gefühl in die Zukunft)، الهدف إنك أجمع بين الوصف العميق والتحليل في نص واحد متّسق مع ربط الأفكار بأدوات ربط عالية. غطّينا القواعد الأساسية: Partizipien als Adjektive (erweitert): die künftig erwartete Zahl؛ Nomen/Verben/Adjektive mit Präpositionen: abhängig von, sich konzentrieren auf؛ Konnektoren: allerdings, mittlerweile, vielmehr. وركّزنا على المفردات في محاور: الربط، التحليل، التقدّم. ومن الجمل اللي اتدربنا عليها «Die Zahl der Nutzer ist mittlerweile deutlich gestiegen.» و«Wir sind allerdings weiterhin abhängig von Daten.» و«Vielmehr sollten wir die Grundlage stärken.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Zahl der Nutzer ist mittlerweile deutlich gestiegen. Wir sind allerdings weiterhin abhängig von Daten. Vielmehr sollten wir die Grundlage stärken.",
        "modelAnswer": "عدد المستخدمين من وقتنا ده زاد واضح. / على أي حال، إحنا لسه معتمدين على البيانات. / بل بالأحرى نقوّي الأساس."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الربط» باستخدام: Partizipien als Adjektive (erweitert): die künftig erwartete Zahl.",
        "prompt": "Die Zahl der Nutzer ist mittlerweile deutlich gestiegen. Wir sind allerdings weiterhin abhängig von Daten. Vielmehr sollten wir die Grundlage stärken.",
        "modelAnswer": "عدد المستخدمين من وقتنا ده زاد واضح. / على أي حال، إحنا لسه معتمدين على البيانات. / بل بالأحرى نقوّي الأساس."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Erwartung، die Abhängigkeit، mittlerweile",
        "modelAnswer": "التوقّع / التبعية / بينما/من وقتنا ده"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Vielmehr sollten wir die Grundlage stärken. Die künftig erwartete Zahl wurde korrigiert. Die Zahl der Nutzer ist mittlerweile deutlich gestiegen.",
        "modelAnswer": "بل بالأحرى نقوّي الأساس. / العدد المتوقّع قادم اتعدّل. / عدد المستخدمين من وقتنا ده زاد واضح."
      }
    }
  },
  "de-b2-u12": {
    "unitId": "de-b2-u12",
    "overview": "في وحدة «مراجعة المستوى B2» (Wiederholung B2)، الهدف إنك أراجع أهمّ هياكل B2 وأستعملها بثقة في مواقف متنوعة. غطّينا القواعد الأساسية: Indirekte Rede + Konjunktiv I (Sicherung)؛ Passiv und Passiversatzformen (Sicherung)؛ Konnektoren: je ... desto, obwohl, um ... zu (Sicherung). وركّزنا على المفردات في محاور: المراجعة، الاستخدام، الطلاقة. ومن الجمل اللي اتدربنا عليها «Wiederhole die Konnektoren, bevor du den Text schreibst.» و«Der Zusammenhang zwischen den Sätzen muss klar sein.» و«Mit der Zeit wird die Formulierung sicherer.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Wiederhole die Konnektoren, bevor du den Text schreibst. Der Zusammenhang zwischen den Sätzen muss klar sein. Mit der Zeit wird die Formulierung sicherer.",
        "modelAnswer": "راجع الروابط قبل ما تكتب النص. / الارتباط بين الجمل لازم يكون واضح. / مع الوقت الصياغة بتبقى أثّق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المراجعة» باستخدام: Indirekte Rede + Konjunktiv I (Sicherung).",
        "prompt": "Wiederhole die Konnektoren, bevor du den Text schreibst. Der Zusammenhang zwischen den Sätzen muss klar sein. Mit der Zeit wird die Formulierung sicherer.",
        "modelAnswer": "راجع الروابط قبل ما تكتب النص. / الارتباط بين الجمل لازم يكون واضح. / مع الوقت الصياغة بتبقى أثّق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Wiederholung، die Sicherung، der Zusammenhang",
        "modelAnswer": "المراجعة / الترسيخ / الارتباط"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Mit der Zeit wird die Formulierung sicherer. Jetzt hast du ein gutes Repertoire für B2. Wiederhole die Konnektoren, bevor du den Text schreibst.",
        "modelAnswer": "مع الوقت الصياغة بتبقى أثّق. / دلوقتي عندك مخزون لغوي كويس لـB2. / راجع الروابط قبل ما تكتب النص."
      }
    }
  },
  "de-c1-u01": {
    "unitId": "de-c1-u01",
    "overview": "في وحدة «كلام يومي بعمق» (Alltägliches – und ein Wort dazu)، الهدف إنك أناقش مواضيع يومية بأسلوب متمكّن مع تنويع روابط وأقلب بين الأساليب. غطّينا القواعد الأساسية: Konnektoren: andernfalls, folglich, außer wenn؛ Trennbare und untrennbare Verben (Feinheiten)؛ Redewiedergabe: er fügte hinzu, er wandte ein. وركّزنا على المفردات في محاور: المناقشة، التنويع، الكلام اليومي. ومن الجمل اللي اتدربنا عليها «Folglich müssen wir die Frage anders stellen.» و«Außer wenn es dringend ist, lehne ich das ab.» و«Er wandte ein, die Daten seien veraltet.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Folglich müssen wir die Frage anders stellen. Außer wenn es dringend ist, lehne ich das ab. Er wandte ein, die Daten seien veraltet.",
        "modelAnswer": "وبالتالي لازم نغيّر شكل السؤال. / إلا لو مستعجل، برشّح أرفض. / اعتذر إن البيانات قديمة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المناقشة» باستخدام: Konnektoren: andernfalls, folglich, außer wenn.",
        "prompt": "Folglich müssen wir die Frage anders stellen. Außer wenn es dringend ist, lehne ich das ab. Er wandte ein, die Daten seien veraltet.",
        "modelAnswer": "وبالتالي لازم نغيّر شكل السؤال. / إلا لو مستعجل، برشّح أرفض. / اعتذر إن البيانات قديمة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Alltägliche، die Wortwahl، das Gegenargument",
        "modelAnswer": "الحياة اليومية / اختيار الكلمات / الحجة المعاكسة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Er wandte ein, die Daten seien veraltet. Andernfalls verlieren wir den Faden. Folglich müssen wir die Frage anders stellen.",
        "modelAnswer": "اعتذر إن البيانات قديمة. / وإلا هنضيّع الكلام. / وبالتالي لازم نغيّر شكل السؤال."
      }
    }
  },
  "de-c1-u02": {
    "unitId": "de-c1-u02",
    "overview": "في وحدة «الشغل والاقتصاد» (An die Arbeit! Wirtschaft im Blick)، الهدف إنك أكتب عن الشغل والاقتصاد بنبرة تحليلية متوازنة مع إيجاز الـNominalstil. غطّينا القواعد الأساسية: Nominal- und Verbalstil: wir entscheiden – die Entscheidung؛ Subjekt- und Objektsätze mit dass؛ Nominalisierung von Temporal-, Kausal- und Modalsätzen. وركّزنا على المفردات في محاور: الاقتصاد، التحليل، الأسلوب الرسمي. ومن الجمل اللي اتدربنا عليها «Nachdem die Zahlen vorlagen, folgte die Entscheidung.» و«Die Umstrukturierung führte zu spürbaren Einsparungen.» و«Es ist unbestritten, dass die Kennzahl sinkt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Nachdem die Zahlen vorlagen, folgte die Entscheidung. Die Umstrukturierung führte zu spürbaren Einsparungen. Es ist unbestritten, dass die Kennzahl sinkt.",
        "modelAnswer": "بعد ما البيانات وصلت، جه القرار. / إعادة الهيكلة وفّرت توفير ملموس. / من غير نقاش إن المؤشّر بيينزل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاقتصاد» باستخدام: Nominal- und Verbalstil: wir entscheiden – die Entscheidung.",
        "prompt": "Nachdem die Zahlen vorlagen, folgte die Entscheidung. Die Umstrukturierung führte zu spürbaren Einsparungen. Es ist unbestritten, dass die Kennzahl sinkt.",
        "modelAnswer": "بعد ما البيانات وصلت، جه القرار. / إعادة الهيكلة وفّرت توفير ملموس. / من غير نقاش إن المؤشّر بيينزل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Konjunktur، die Ertragslage، die Rezession",
        "modelAnswer": "الازدهار الاقتصادي / وضع الأرباح / الركود"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es ist unbestritten, dass die Kennzahl sinkt. Wegen der Rezession verschiebt das Unternehmen den Umbau. Nachdem die Zahlen vorlagen, folgte die Entscheidung.",
        "modelAnswer": "من غير نقاش إن المؤشّر بيينزل. / بسبب الركود، الشركة بتأجّل التغيير. / بعد ما البيانات وصلت، جه القرار."
      }
    }
  },
  "de-c1-u03": {
    "unitId": "de-c1-u03",
    "overview": "في وحدة «أهداف وصحة» (Ziele – gesund und munter)، الهدف إنك أضع أهدافًا وأحلّل عوائقها بأسلوب متقدّم مع جمل وصفية طويلة. غطّينا القواعد الأساسية: Weiterführende Nebensätze mit Relativpronomen؛ Negative Konsekutivsätze: zu ... um zu, als dass؛ Modales Partizip II: die bereits erwähnte Maßnahme. وركّزنا على المفردات في محاور: الأهداف، الصحة، الوصول. ومن الجمل اللي اتدربنا عليها «Das Ziel, für das wir uns engagieren, ist erreichbar.» و«Die Aufgabe ist zu komplex, als dass man sie sofort lösen könnte.» و«Die bereits erwähnte Maßnahme wird evaluiert.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das Ziel, für das wir uns engagieren, ist erreichbar. Die Aufgabe ist zu komplex, als dass man sie sofort lösen könnte. Die bereits erwähnte Maßnahme wird evaluiert.",
        "modelAnswer": "الهدف اللي ملتزمين بيه ممكن نوصله. / المهمة معقدة أوي إنها تتحل على طول. / الإجراء اللي اتكلمنا عنه قبل كده بيتم تقييمه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأهداف» باستخدام: Weiterführende Nebensätze mit Relativpronomen.",
        "prompt": "Das Ziel, für das wir uns engagieren, ist erreichbar. Die Aufgabe ist zu komplex, als dass man sie sofort lösen könnte. Die bereits erwähnte Maßnahme wird evaluiert.",
        "modelAnswer": "الهدف اللي ملتزمين بيه ممكن نوصله. / المهمة معقدة أوي إنها تتحل على طول. / الإجراء اللي اتكلمنا عنه قبل كده بيتم تقييمه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "das Vorhaben، die Hürde، die Selbstmotivation",
        "modelAnswer": "المشروع/النية / العقبة / التحفيز الذاتي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Die bereits erwähnte Maßnahme wird evaluiert. Er ist beharrlich, sodass er die Hürden überwindet. Das Ziel, für das wir uns engagieren, ist erreichbar.",
        "modelAnswer": "الإجراء اللي اتكلمنا عنه قبل كده بيتم تقييمه. / مثابر، عشان كده بيتخطى العقبات. / الهدف اللي ملتزمين بيه ممكن نوصله."
      }
    }
  },
  "de-c1-u04": {
    "unitId": "de-c1-u04",
    "overview": "في وحدة «الحق والشخصية» (Recht so! Du bist, was du bist)، الهدف إنك أناقش القضايا والهوية بنبرة موزونة مع التحكم في التراكيب المركّبة. غطّينا القواعد الأساسية: Infinitivsätze (Gegenwart/Verangenheit): ohne es zu sagen, es gesagt zu haben؛ Passiv-Besonderheiten: Vorgang vs. Zustand, gemäß werden؛ Subjektive Modalverben: scheinen, gelten, pflegen. وركّزنا على المفردات في محاور: القانون، الهوية، التقدير. ومن الجمل اللي اتدربنا عليها «Ohne es zu bemerken, übernehmen wir fremde Normen.» و«Das Urteil gilt als richtungsweisend.» و«Es scheint, als sei die Debatte vorbei.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ohne es zu bemerken, übernehmen wir fremde Normen. Das Urteil gilt als richtungsweisend. Es scheint, als sei die Debatte vorbei.",
        "modelAnswer": "من غير ما نحس، بنستقبل معايير غريبة. / الحكم بيتّخذ كمرجع. / باين إن النقاش خلص."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القانون» باستخدام: Infinitivsätze (Gegenwart/Verangenheit): ohne es zu sagen, es gesagt zu haben.",
        "prompt": "Ohne es zu bemerken, übernehmen wir fremde Normen. Das Urteil gilt als richtungsweisend. Es scheint, als sei die Debatte vorbei.",
        "modelAnswer": "من غير ما نحس، بنستقبل معايير غريبة. / الحكم بيتّخذ كمرجع. / باين إن النقاش خلص."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Norm، das Recht، die Prägung",
        "modelAnswer": "المعيار / الحق/القانون / التشكيل والتأثّر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es scheint, als sei die Debatte vorbei. Die Identität, die sich entwickelt hat, ist vielschichtig. Ohne es zu bemerken, übernehmen wir fremde Normen.",
        "modelAnswer": "باين إن النقاش خلص. / اللي اتشكّلت من هوية طبقاتها كتير. / من غير ما نحس، بنستقبل معايير غريبة."
      }
    }
  },
  "de-c1-u05": {
    "unitId": "de-c1-u05",
    "overview": "في وحدة «فنون وذكريات» (Die schöne Welt der Künste – Erinnerungen)، الهدف إنك أكتب نصًّا وصفيًا عن الفن والذكريات بأسلوب متمكّن ومتّسق. غطّينا القواعد الأساسية: Nominalisierung von Präpositionalergänzungen؛ Konnektoren: allerdings, mittlerweile, vielmehr؛ Konditionalsätze: sofern, falls, unter der Bedingung dass. وركّزنا على المفردات في محاور: الفنون، الذاكرة، الأسلوب. ومن الجمل اللي اتدربنا عليها «Die Ausstellung, mittlerweile über zwei Jahre alt, beeindruckt noch immer.» و«Vielmehr zählt die emotionale Wirkung des Werks.» و«Sofern die Finanzierung hält, wird das Archiv geöffnet.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Ausstellung, mittlerweile über zwei Jahre alt, beeindruckt noch immer. Vielmehr zählt die emotionale Wirkung des Werks. Sofern die Finanzierung hält, wird das Archiv geöffnet.",
        "modelAnswer": "المعرض، اللي من وقتنا ده أكتر من سنتين، لسه مبهر. / بالأحرى اللي مهم هو الأثر العاطفي للعمل. / طالما التمويل مستمر، الأرشيف هيفتح."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفنون» باستخدام: Nominalisierung von Präpositionalergänzungen.",
        "prompt": "Die Ausstellung, mittlerweile über zwei Jahre alt, beeindruckt noch immer. Vielmehr zählt die emotionale Wirkung des Werks. Sofern die Finanzierung hält, wird das Archiv geöffnet.",
        "modelAnswer": "المعرض، اللي من وقتنا ده أكتر من سنتين، لسه مبهر. / بالأحرى اللي مهم هو الأثر العاطفي للعمل. / طالما التمويل مستمر، الأرشيف هيفتح."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Kunstwelt، das Erinnerungsstück، die Ausstellung",
        "modelAnswer": "عالم الفن / تذكار / المعرض"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sofern die Finanzierung hält, wird das Archiv geöffnet. Die Kreation wirkt allerdings etwas überladen. Die Ausstellung, mittlerweile über zwei Jahre alt, beeindruckt noch immer.",
        "modelAnswer": "طالما التمويل مستمر، الأرشيف هيفتح. / الإبداع فيه شوية زيادة من وجهة نظري. / المعرض، اللي من وقتنا ده أكتر من سنتين، لسه مبهر."
      }
    }
  },
  "de-c1-u06": {
    "unitId": "de-c1-u06",
    "overview": "في وحدة «حديث حرّ C1» (Freies Gespräch C1)، الهدف إنك أدير نقاشًا حرًّا بأسلوب ناضج: ألخّص، أنقل، وأردّ بلباقة عالية. غطّينا القواعد الأساسية: Redewiedergabe (gesichert): er argumentierte, er räumte ein؛ Modalitätsverben: dürfen, müssen, können im Diskurs؛ Diskursorganisation: eingangs, in diesem Zusammenhang, abschließend. وركّزنا على المفردات في محاور: التسيير، الإقناع، التلخيص. ومن الجمل اللي اتدربنا عليها «Eingangs möchte ich die These kurz zusammenfassen.» و«Er räumte ein, dass die Argumentation Lücken hatte.» و«In diesem Zusammenhang ist die Statistik entscheidend.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Eingangs möchte ich die These kurz zusammenfassen. Er räumte ein, dass die Argumentation Lücken hatte. In diesem Zusammenhang ist die Statistik entscheidend.",
        "modelAnswer": "في الأول بحب ألخّص الأطروحة باختصار. / اعترف إن الحجاج فيه ثغرات. / في السياق ده، الإحصائية هي الحاسمة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التسيير» باستخدام: Redewiedergabe (gesichert): er argumentierte, er räumte ein.",
        "prompt": "Eingangs möchte ich die These kurz zusammenfassen. Er räumte ein, dass die Argumentation Lücken hatte. In diesem Zusammenhang ist die Statistik entscheidend.",
        "modelAnswer": "في الأول بحب ألخّص الأطروحة باختصار. / اعترف إن الحجاج فيه ثغرات. / في السياق ده، الإحصائية هي الحاسمة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Diskussionsrunde، das Argument، das Eingeständnis",
        "modelAnswer": "جولة النقاش / الحجة / الاعتراف"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "In diesem Zusammenhang ist die Statistik entscheidend. Abschließend lässt sich sagen: es kommt auf die Umsetzung an. Eingangs möchte ich die These kurz zusammenfassen.",
        "modelAnswer": "في السياق ده، الإحصائية هي الحاسمة. / في الآخر ينفع نقول: الموضوع كله على التنفيذ. / في الأول بحب ألخّص الأطروحة باختصار."
      }
    }
  },
  "de-c2-u01": {
    "unitId": "de-c2-u01",
    "overview": "في وحدة «الدقة المعجمية» (Die Feinheiten des Wortschatzes)، الهدف إنك أفرّق بين مترادفات دقيقة وأستخدمها في سياقها الصحيح. غطّينا القواعد الأساسية: Falschfreunde und Nuancen؛ lexikalische Präzision؛ Register und Konnotation. وركّزنا على المفردات في محاور: الترادفات، الدقة، التمييز. ومن الجمل اللي اتدربنا عليها «Das ist nicht genau das, was ich meinte.» و«Der passende Ausdruck wäre « Nuance ».» و«Es gibt einen Unterschied in der Konnotation.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Das ist nicht genau das, was ich meinte. Der passende Ausdruck wäre « Nuance ». Es gibt einen Unterschied in der Konnotation.",
        "modelAnswer": "مش بالظبط قصدي. / المصطلح الصح هو «فارق دقيق». / في فرق في الدلالة الضمنية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الترادفات» باستخدام: Falschfreunde und Nuancen.",
        "prompt": "Das ist nicht genau das, was ich meinte. Der passende Ausdruck wäre « Nuance ». Es gibt einen Unterschied in der Konnotation.",
        "modelAnswer": "مش بالظبط قصدي. / المصطلح الصح هو «فارق دقيق». / في فرق في الدلالة الضمنية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "beobachten / ansehen / sehen، bitten / fordern / anflehen، sagen / behaupten / vorgeben",
        "modelAnswer": "يلاحظ/ينظر/يرى / يطلب/يُلزَم/يتوسل / يقول/يؤكد/يزعم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es gibt einen Unterschied in der Konnotation. Klären wir die Wörter, bevor wir weitermachen. Das ist nicht genau das, was ich meinte.",
        "modelAnswer": "في فرق في الدلالة الضمنية. / نوضّح الكلمات قبل ما نكمل. / مش بالظبط قصدي."
      }
    }
  },
  "de-c2-u02": {
    "unitId": "de-c2-u02",
    "overview": "في وحدة «الإضاءة والسخرية» (Ironie und Feinsinn)، الهدف إنك أستخدم السخرية والتهكم اللطيف وأفكّك الحجج الدقيقة. غطّينا القواعد الأساسية: Ironie und Litotes؛ zarte Zugeständnisse (zwar ... aber)؛ Abschwächen und Betonen. وركّزنا على المفردات في محاور: السخرية، التلاعب بالأسلوب، النقد. ومن الجمل اللي اتدربنا عليها «Zwar ist die Idee verlockend; trotzdem ist sie fragil.» و«Das ist eine ... originelle Lösung.» و«Gemeint ist: niemand ist bereit.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Zwar ist die Idee verlockend; trotzdem ist sie fragil. Das ist eine ... originelle Lösung. Gemeint ist: niemand ist bereit.",
        "modelAnswer": "صحيح الفكرة مغرية، ومع ذلك هشّة. / دي حل... أصيل (بمعنى ساخر). / اللي مقصود: محدش مستعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السخرية» باستخدام: Ironie und Litotes.",
        "prompt": "Zwar ist die Idee verlockend; trotzdem ist sie fragil. Das ist eine ... originelle Lösung. Gemeint ist: niemand ist bereit.",
        "modelAnswer": "صحيح الفكرة مغرية، ومع ذلك هشّة. / دي حل... أصيل (بمعنى ساخر). / اللي مقصود: محدش مستعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Ironie، die Doppeldeutigkeit، zwar",
        "modelAnswer": "سخرية / إيهام/لمحة / نعم/صحيح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Gemeint ist: niemand ist bereit. Mildern wir den Ton ab. Zwar ist die Idee verlockend; trotzdem ist sie fragil.",
        "modelAnswer": "اللي مقصود: محدش مستعد. / نلطّف النبرة. / صحيح الفكرة مغرية، ومع ذلك هشّة."
      }
    }
  },
  "de-c2-u03": {
    "unitId": "de-c2-u03",
    "overview": "في وحدة «الأدب والأساليب الرفيعة» (Schönheiten der Sprache)، الهدف إنك أناقش نصًّا أدبيًا أو فنًّا بأسلوب راقٍ ومفردات عميقة. غطّينا القواعد الأساسية: literarische Wendungen؛ Metapher und Vergleich؛ abstrakter Ausdruck. وركّزنا على المفردات في محاور: الأدب، البلاغة، التذوّق. ومن الجمل اللي اتدربنا عليها «Die Metapher durchzieht das ganze Werk.» و«Der Stil ist von seltener Eleganz.» و«Diese Passage hat mich tief berührt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Die Metapher durchzieht das ganze Werk. Der Stil ist von seltener Eleganz. Diese Passage hat mich tief berührt.",
        "modelAnswer": "الاستعارة موجودة في كل العمل. / الأسلوب نادر الأناقة. / المقطع ده أثر فيّ بعمق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأدب» باستخدام: literarische Wendungen.",
        "prompt": "Die Metapher durchzieht das ganze Werk. Der Stil ist von seltener Eleganz. Diese Passage hat mich tief berührt.",
        "modelAnswer": "الاستعارة موجودة في كل العمل. / الأسلوب نادر الأناقة. / المقطع ده أثر فيّ بعمق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Prosa، der Vers، die Metapher",
        "modelAnswer": "نثر / بيت شعر / استعارة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Diese Passage hat mich tief berührt. Das Erbe jener Epoche bleibt bestehen. Die Metapher durchzieht das ganze Werk.",
        "modelAnswer": "المقطع ده أثر فيّ بعمق. / إرث العصر ده لسه موجود. / الاستعارة موجودة في كل العمل."
      }
    }
  },
  "de-c2-u04": {
    "unitId": "de-c2-u04",
    "overview": "في وحدة «المهنية الأكاديمية» (Präsentation und Verteidigung)، الهدف إنك أُقدّم فكرتي بوضوح في سياق أكاديمي أو مهني عالٍ. غطّينا القواعد الأساسية: Formulierungen der Verteidigung؛ Struktur eines Vortrags؛ Hypothesen und ihre Konsequenzen. وركّزنا على المفردات في محاور: العرض، الأكاديمية، المهنة. ومن الجمل اللي اتدربنا عليها «Meine zentrale Hypothese lautet wie folgt.» و«Die Methodik basiert auf drei Schritten.» و«Ich werde diesen Punkt an späterer Stelle differenzieren.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Meine zentrale Hypothese lautet wie folgt. Die Methodik basiert auf drei Schritten. Ich werde diesen Punkt an späterer Stelle differenzieren.",
        "modelAnswer": "فرضيتي المركزية هي التالية. / المنهجية قائمة على ثلاث خطوات. / هوضّح النقطة دي في مرحلة تانية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العرض» باستخدام: Formulierungen der Verteidigung.",
        "prompt": "Meine zentrale Hypothese lautet wie folgt. Die Methodik basiert auf drei Schritten. Ich werde diesen Punkt an späterer Stelle differenzieren.",
        "modelAnswer": "فرضيتي المركزية هي التالية. / المنهجية قائمة على ثلاث خطوات. / هوضّح النقطة دي في مرحلة تانية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Vortrag، die Verteidigung، die Hypothese",
        "modelAnswer": "عرض تقديمي / مناقشة/دفاع / فرضية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ich werde diesen Punkt an späterer Stelle differenzieren. Diese Forschung liefert eine neue Perspektive. Meine zentrale Hypothese lautet wie folgt.",
        "modelAnswer": "هوضّح النقطة دي في مرحلة تانية. / البحث ده بيضيف إضاءة جديدة. / فرضيتي المركزية هي التالية."
      }
    }
  },
  "de-c2-u05": {
    "unitId": "de-c2-u05",
    "overview": "في وحدة «القضايا المعاصرة المعقدة» (Zeitgenössische Komplexthemen)، الهدف إنك أناقش قضية عالمية مركّبة بعمق واتزان. غطّينا القواعد الأساسية: komplexe Kausalsätze (insofern als...)؛ gehobenes Passiv und unpersönliche Sätze؛ internationale Vergleiche. وركّزنا على المفردات في محاور: القضايا العالمية، التحليل، المقارنات. ومن الجمل اللي اتدربنا عليها «Insofern als die Daten es zeigen ...» و«Das Paradoxon ist: je mehr man produziert, desto mehr man verschwendet.» و«Widerstandskraft wird zur zentralen Herausforderung.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Insofern als die Daten es zeigen ... Das Paradoxon ist: je mehr man produziert, desto mehr man verschwendet. Widerstandskraft wird zur zentralen Herausforderung.",
        "modelAnswer": "في حدود ما البيانات تُظهر... / المفارقة إننا كل ما ننتج أكتر نهدر أكتر. / القدرة على التكيّف بقت محور أساسي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القضايا العالمية» باستخدام: komplexe Kausalsätze (insofern als...).",
        "prompt": "Insofern als die Daten es zeigen ... Das Paradoxon ist: je mehr man produziert, desto mehr man verschwendet. Widerstandskraft wird zur zentralen Herausforderung.",
        "modelAnswer": "في حدود ما البيانات تُظهر... / المفارقة إننا كل ما ننتج أكتر نهدر أكتر. / القدرة على التكيّف بقت محور أساسي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "die Globalisierung، die Zerstörung، die Klimanotlage",
        "modelAnswer": "عولمة / اختلال / الطوارئ المناخية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Widerstandskraft wird zur zentralen Herausforderung. Es gibt einen Hebel: die Bildung. Insofern als die Daten es zeigen ...",
        "modelAnswer": "القدرة على التكيّف بقت محور أساسي. / في حلقة ممكنة: التعليم. / في حدود ما البيانات تُظهر..."
      }
    }
  },
  "de-c2-u06": {
    "unitId": "de-c2-u06",
    "overview": "في وحدة «طلاقة حرة C2» (Gespräch auf höchstem Niveau)، الهدف إنك محادثة بلا حدود: أتفلسف، أستشهد، أُقدّر — بكل راحة ودقّة. غطّينا القواعد الأساسية: volle Beherrschung aller Nebensätze؛ beherrschte Spontaneität؛ Metasprache (um auf deine Idee zurückzukommen...). وركّزنا على المفردات في محاور: الطلاقة، التفلسف، التقويم الذاتي. ومن الجمل اللي اتدربنا عليها «Im Grunde liegt die Frage woanders.» و«Anders ausgedrückt: alles ist relativ.» و«Deine Intuition deckt sich mit meiner.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Im Grunde liegt die Frage woanders. Anders ausgedrückt: alles ist relativ. Deine Intuition deckt sich mit meiner.",
        "modelAnswer": "في الحقيقة السؤال في مكان آخر. / بصياغة تانية: كل حاجة نسبية. / حدسك بيلاقي عنددي موافقة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطلاقة» باستخدام: volle Beherrschung aller Nebensätze.",
        "prompt": "Im Grunde liegt die Frage woanders. Anders ausgedrückt: alles ist relativ. Deine Intuition deckt sich mit meiner.",
        "modelAnswer": "في الحقيقة السؤال في مكان آخر. / بصياغة تانية: كل حاجة نسبية. / حدسك بيلاقي عنددي موافقة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "der Scharfsinn، die Lebhaftigkeit، das Treffende",
        "modelAnswer": "روح/ذكاء / حيوية / ملاءمة في الوقت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Deine Intuition deckt sich mit meiner. Lassen Sie uns vortrefflich diskutieren! Im Grunde liegt die Frage woanders.",
        "modelAnswer": "حدسك بيلاقي عنددي موافقة. / نتناقش بشكل رائع! / في الحقيقة السؤال في مكان آخر."
      }
    }
  }
};
