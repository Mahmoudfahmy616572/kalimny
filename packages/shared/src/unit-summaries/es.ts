// مولّد تلقائياً من الـ syllabus (scripts/generate-unit-summaries.mjs).
// المحتوى الأجنبي كله مأخوذ من جمل/مفردات الـ syllabus الصحيحة؛
// والـ overview بالعربي مبني من عنوان وقواعد ومحاور الوحدة. بيانات ثابتة.
import type { UnitHandAuthored } from "../unit-summary/types";

export const UNIT_SUMMARY_ES: Record<string, UnitHandAuthored> = {
  "es-a1-u01": {
    "unitId": "es-a1-u01",
    "overview": "في وحدة «التحيات والتعريف بالنفس» (¡Hola! Me llamo...)، الهدف إنك أقدر أحيّي حد، أعرّف بنفسي (اسمي/منين)، وأسأل غيري بنفس الأسئلة. غطّينا القواعد الأساسية: verbo ser: soy, eres, es, somos؛ presente: me llamo, vivo, vengo؛ sujetos: yo, tú, él, ella, nosotros, ustedes. وركّزنا على المفردات في محاور: التحيات، الاسم والبلد، الوداع. ومن الجمل اللي اتدربنا عليها «¡Hola! Me llamo Ahmed.» و«¿Cómo te llamas?» و«Soy de Egipto.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¡Hola! Me llamo Ahmed. ¿Cómo te llamas? Soy de Egipto.",
        "modelAnswer": "أهلاً! اسمي أحمد. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحيات» باستخدام: verbo ser: soy, eres, es, somos.",
        "prompt": "¡Hola! Me llamo Ahmed. ¿Cómo te llamas? Soy de Egipto.",
        "modelAnswer": "أهلاً! اسمي أحمد. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hola، buenos días، buenas tardes",
        "modelAnswer": "أهلاً/هاي / صباح الخير / مساء الخير (بعد الظهر)"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Soy de Egipto. Mucho gusto. ¡Adiós, hasta luego!",
        "modelAnswer": "أنا من مصر. / تشرّفت. / مع السلامة، أشوفك بعدين!"
      }
    }
  },
  "es-a1-u02": {
    "unitId": "es-a1-u02",
    "overview": "في وحدة «الأرقام والوقت» (¿Qué hora es?)، الهدف إنك أقدر أقول الأرقام من 0 لـ100، وأسأل وأقول الوقت، وأسمي أيام الأسبوع. غطّينا القواعد الأساسية: números 0–100؛ ¿Qué hora es? — Son las ... / Es la ...؛ a + hora, el + día de la semana. وركّزنا على المفردات في محاور: الأرقام، الساعة، أيام الأسبوع والتواريخ. ومن الجمل اللي اتدربنا عليها «¿Qué hora es?» و«Son las tres.» و«Son las ocho y media.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Qué hora es? Son las tres. Son las ocho y media.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة تمانية ونص."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأرقام» باستخدام: números 0–100.",
        "prompt": "¿Qué hora es? Son las tres. Son las ocho y media.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة تمانية ونص."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la hora، el minuto، hoy",
        "modelAnswer": "الساعة/الوقت / دقيقة / النهارده"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Son las ocho y media. Hoy es lunes. Mi cumpleaños es el viernes.",
        "modelAnswer": "الساعة تمانية ونص. / النهارده يوم الاثنين. / عيد ميلادي يوم الجمعة."
      }
    }
  },
  "es-a1-u03": {
    "unitId": "es-a1-u03",
    "overview": "في وحدة «العائلة والأصدقاء» (Esta es mi familia)، الهدف إنك أقدر أعرّف أفراد العائلة، وأوصفهم بصفات بسيطة، وأسأل عن السن. غطّينا القواعد الأساسية: verbo tener: tengo ... años؛ posesivos: mi, tu, su؛ adjetivos: alto, bajo, joven, mayor, gracioso. وركّزنا على المفردات في محاور: أفراد العائلة، الأصدقاء، الوصف البسيط. ومن الجمل اللي اتدربنا عليها «Esta es mi hermana.» و«Tengo dos hermanos.» و«Ella es alta y graciosa.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Esta es mi hermana. Tengo dos hermanos. Ella es alta y graciosa.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أفراد العائلة» باستخدام: verbo tener: tengo ... años.",
        "prompt": "Esta es mi hermana. Tengo dos hermanos. Ella es alta y graciosa.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la madre، el padre، la hermana",
        "modelAnswer": "أم / أب / أخت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ella es alta y graciosa. ¿Cuántos años tiene? Es mi mejor amigo.",
        "modelAnswer": "هي طويلة ومضحكة. / عندها كام سنة؟ / ده أعز أصحابي."
      }
    }
  },
  "es-a1-u04": {
    "unitId": "es-a1-u04",
    "overview": "في وحدة «الأكل والشرب» (Quiero un café)، الهدف إنك أقدر أطلب أكل وشرب بأدب، وأقول بحب إيه ومش بحب إيه. غطّينا القواعد الأساسية: presente: quiero, me gusta, como؛ gustar: me gusta / no me gusta؛ algo de / nada de؛ Quiero ..., por favor. وركّزنا على المفردات في محاور: أكل البيت والمطعم، المشروبات، الإفطار والعشاء. ومن الجمل اللي اتدربنا عليها «Quiero un café, por favor.» و«¿Qué comes?» و«Me gusta mucho el queso.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Quiero un café, por favor. ¿Qué comes? Me gusta mucho el queso.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أكل البيت والمطعم» باستخدام: presente: quiero, me gusta, como.",
        "prompt": "Quiero un café, por favor. ¿Qué comes? Me gusta mucho el queso.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el pan، el agua، el queso",
        "modelAnswer": "عيش/خبز / مية / جبنة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Me gusta mucho el queso. No bebo té. ¡La cena está lista!",
        "modelAnswer": "بحب الجبنة أوي. / مش بشرب شاي. / العشا جاهز!"
      }
    }
  },
  "es-a1-u05": {
    "unitId": "es-a1-u05",
    "overview": "في وحدة «الطقس والملابس» (Hace buen tiempo)، الهدف إنك أقدر أقول إيه حالة الطقس، وأوصف اللي لابسه دلوقتي. غطّينا القواعد الأساسية: hace + adjectivo: hace frío / hace calor؛ verbo llevar: llevo, llevas؛ adjetivos: bueno, malo, chaud → caluroso, frío. وركّزنا على المفردات في محاور: الطقس، الملابس، الوصف. ومن الجمل اللي اتدربنا عليها «Hace buen tiempo hoy.» و«Hace frío, llevo mi abrigo.» و«¿Qué tiempo hace en Madrid?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Hace buen tiempo hoy. Hace frío, llevo mi abrigo. ¿Qué tiempo hace en Madrid?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في مدريد؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطقس» باستخدام: hace + adjectivo: hace frío / hace calor.",
        "prompt": "Hace buen tiempo hoy. Hace frío, llevo mi abrigo. ¿Qué tiempo hace en Madrid?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في مدريد؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el tiempo، el clima، hace frío",
        "modelAnswer": "الطقس / المناخ / الجو بارد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Qué tiempo hace en Madrid? En invierno llueve mucho. Me gusta mi camisa nueva.",
        "modelAnswer": "الجو عامل إيه في مدريد؟ / الشتا بتمطر كتير. / بحب قميصي الجديد."
      }
    }
  },
  "es-a1-u06": {
    "unitId": "es-a1-u06",
    "overview": "في وحدة «الأماكن والاتجاهات» (¿Dónde está la farmacia?)، الهدف إنك أقدر أسأل عن مكان وأفهم وإدي اتجاهات بسيطة في الشارع. غطّينا القواعد الأساسية: artículos definidos: el, la, los, las؛ hay + lugar؛ ¿Dónde está ...? — a la izquierda, a la derecha, todo recto؛ preposiciones: cerca de, lejos de, enfrente de. وركّزنا على المفردات في محاور: محلات ومعالم الحي، الاتجاهات، اماكن. ومن الجمل اللي اتدربنا عليها «¿Dónde está la farmacia, por favor?» و«Está a la izquierda, todo recto.» و«Hay un supermercado aquí.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Dónde está la farmacia, por favor? Está a la izquierda, todo recto. Hay un supermercado aquí.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، كلها قدامك. / في سوبر ماركت هنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «محلات ومعالم الحي» باستخدام: artículos definidos: el, la, los, las.",
        "prompt": "¿Dónde está la farmacia, por favor? Está a la izquierda, todo recto. Hay un supermercado aquí.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، كلها قدامك. / في سوبر ماركت هنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la farmacia، la panadería، el supermercado",
        "modelAnswer": "صيدلية / مخبز / سوبر ماركت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hay un supermercado aquí. Está cerca de la estación. Perdone, busco la panadería.",
        "modelAnswer": "في سوبر ماركت هنا. / قريب من المحطة. / لو سمحت، بدور على المخبز."
      }
    }
  },
  "es-a1-u07": {
    "unitId": "es-a1-u07",
    "overview": "في وحدة «الأسئلة الأساسية» (¿Cómo se dice...?)، الهدف إنك أقدر أسأل عن معنى كلمة، وأطلب التكرار والبطء، وأفهم رد بسيط. غطّينا القواعد الأساسية: interrogativos: quién, qué, dónde, cuándo, cómo, por qué؛ ¿... ? con ¿Cómo se dice ...?؛ ¿Puede repetir, por favor?. وركّزنا على المفردات في محاور: السؤال عن المعنى، التعلم، عدم الفهم. ومن الجمل اللي اتدربنا عليها «¿Cómo se dice «bread» en español?» و«¿Puede repetir, por favor?» و«Hable más despacio, por favor.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Cómo se dice «bread» en español? ¿Puede repetir, por favor? Hable más despacio, por favor.",
        "modelAnswer": "إزاي أقول «bread» بالإسبانية؟ / ممكن تكرر من فضلك؟ / اتكلم ببطء أكتر من فضلك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السؤال عن المعنى» باستخدام: interrogativos: quién, qué, dónde, cuándo, cómo, por qué.",
        "prompt": "¿Cómo se dice «bread» en español? ¿Puede repetir, por favor? Hable más despacio, por favor.",
        "modelAnswer": "إزاي أقول «bread» بالإسبانية؟ / ممكن تكرر من فضلك؟ / اتكلم ببطء أكتر من فضلك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "cómo، por qué، cuándo",
        "modelAnswer": "إزاي / ليه / إمتى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hable más despacio, por favor. ¿Qué significa esto? No entiendo.",
        "modelAnswer": "اتكلم ببطء أكتر من فضلك. / ده معناه إيه؟ / مش فاهم."
      }
    }
  },
  "es-a1-u08": {
    "unitId": "es-a1-u08",
    "overview": "في وحدة «الروتين اليومي والشغل» (Mi día típico)، الهدف إنك أقدر أحكي عن روتيني اليومي ويوم شغلي بالمضارع البسيط. غطّينا القواعد الأساسية: presente de verbos regulares: -ar, -er, -ir؛ reflexivos: levantarse, acostarse؛ a + hora: me levanto a las siete. وركّزنا على المفردات في محاور: الصباح والمساء، الشغل والدراسة، العادة. ومن الجمل اللي اتدربنا عليها «Me levanto a las siete.» و«Normalmente voy al trabajo a las ocho.» و«¿Te acuestas tarde?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me levanto a las siete. Normalmente voy al trabajo a las ocho. ¿Te acuestas tarde?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بتروح نام متأخر؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصباح والمساء» باستخدام: presente de verbos regulares: -ar, -er, -ir.",
        "prompt": "Me levanto a las siete. Normalmente voy al trabajo a las ocho. ¿Te acuestas tarde?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بتروح نام متأخر؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "levantarse، acostarse، el despertador",
        "modelAnswer": "ينهض/يصحى / ينام / منبّه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Te acuestas tarde? Mi día es largo. ¿Qué haces por la mañana?",
        "modelAnswer": "بتروح نام متأخر؟ / يومي طويل. / بتعمل إيه الصبح؟"
      }
    }
  },
  "es-a1-u09": {
    "unitId": "es-a1-u09",
    "overview": "في وحدة «التسوق والأسعار» (¿Cuánto cuesta?)، الهدف إنك أقدر أسأل عن السعر، وأشتري، وأسأل عن اللون والمقاس. غطّينا القواعد الأساسية: números 100–1000؛ ¿Cuánto cuesta? — Cuesta ... euros؛ quiero + artículo: quiero una camisa؛ muy caro / barato. وركّزنا على المفردات في محاور: المحلات، السعر والمال، اللون والمقاس. ومن الجمل اللي اتدربنا عليها «¿Cuánto cuesta?» و«Cuesta diez euros.» و«Quiero probarme esta camisa.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Cuánto cuesta? Cuesta diez euros. Quiero probarme esta camisa.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المحلات» باستخدام: números 100–1000.",
        "prompt": "¿Cuánto cuesta? Cuesta diez euros. Quiero probarme esta camisa.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el precio، cuánto، caro",
        "modelAnswer": "سعر / كام/كم / غالي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Quiero probarme esta camisa. Es muy caro, gracias. ¿Tiene otro color?",
        "modelAnswer": "حابب أجرب القميص ده. / غالي أوي، شكراً. / عندك لون تاني؟"
      }
    }
  },
  "es-a1-u10": {
    "unitId": "es-a1-u10",
    "overview": "في وحدة «الصحة والجسم» (Me duele la cabeza)، الهدف إنك أقدر أوصف ألم بسيط، وأنصح بالراحة، وأروح لدكتور. غطّينا القواعد الأساسية: doler: me duele la cabeza / me duele el estómago؛ hay que + verbo: hay que descansar؛ pronombres de objeto: lo, la, les — lo tomo. وركّزنا على المفردات في محاور: أجهزة الجسم، عند الطبيب، الدواء والراحة. ومن الجمل اللي اتدربنا عليها «Me duele la cabeza.» و«Estoy enfermo, tengo fiebre.» و«Hay que pedir cita.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me duele la cabeza. Estoy enfermo, tengo fiebre. Hay que pedir cita.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أجهزة الجسم» باستخدام: doler: me duele la cabeza / me duele el estómago.",
        "prompt": "Me duele la cabeza. Estoy enfermo, tengo fiebre. Hay que pedir cita.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la cabeza، el estómago، la garganta",
        "modelAnswer": "رأس / معدة / حلق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hay que pedir cita. Voy a la farmacia. ¿Tiene algo para el resfriado?",
        "modelAnswer": "لازم تحجز موعد. / رايح الصيدلية. / عندك حاجة للرشح؟"
      }
    }
  },
  "es-a1-u11": {
    "unitId": "es-a1-u11",
    "overview": "في وحدة «الهوايات والوقت الحر» (¿Qué haces el fin de semana?)، الهدف إنك أقدر أحكي عن هواياتي وأسأل غيري عنها بالمضارع البسيط. غطّينا القواعد الأساسية: gustar / hacer + actividad: hago deporte؛ artículos con actividades: jugar al fútbol, escuchar música؛ adverbios: siempre, a veces, nunca. وركّزنا على المفردات في محاور: الرياضة، الفن والترفيه، العادات. ومن الجمل اللي اتدربنا عليها «¿Qué haces el fin de semana?» و«Me gusta escuchar música.» و«Juego al fútbol el sábado.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Qué haces el fin de semana? Me gusta escuchar música. Juego al fútbol el sábado.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: gustar / hacer + actividad: hago deporte.",
        "prompt": "¿Qué haces el fin de semana? Me gusta escuchar música. Juego al fútbol el sábado.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el deporte، la música، el cine",
        "modelAnswer": "رياضة / موسيقى / سينما"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Juego al fútbol el sábado. Nunca voy al cine. ¿Y tú, qué prefieres?",
        "modelAnswer": "بلعب كورة يوم السبت. / مبيروحش السينما أبدًا. / وإنت، بتفضل إيه؟"
      }
    }
  },
  "es-a1-u12": {
    "unitId": "es-a1-u12",
    "overview": "في وحدة «مراجعة ومحادثة حرة A1» (¡Hablamos!)، الهدف إنك محادثة حرة: أقدر أقول رأيي بسيط، وأجاوب على أسئلة يومية، وأستخدم كل اللي اتعلمت. غطّينا القواعد الأساسية: revisión: ser / estar en presente؛ recap: presente, preguntas con ¿...?, gustar؛ conectores simples: y, pero, porque. وركّزنا على المفردات في محاور: التقييم والتقدم، الرأي البسيط، الاتفاق. ومن الجمل اللي اتدربنا عليها «¿Cómo estás? — Bien, gracias.» و«¿Qué hiciste hoy?» و«¿Fue fácil o difícil?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Cómo estás? — Bien, gracias. ¿Qué hiciste hoy? ¿Fue fácil o difícil?",
        "modelAnswer": "عامل إيه؟ — تمام، شكراً. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التقييم والتقدم» باستخدام: revisión: ser / estar en presente.",
        "prompt": "¿Cómo estás? — Bien, gracias. ¿Qué hiciste hoy? ¿Fue fácil o difícil?",
        "modelAnswer": "عامل إيه؟ — تمام، شكراً. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el progreso، fácil، difícil",
        "modelAnswer": "تقدم / سهل / صعب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Fue fácil o difícil? Estoy de acuerdo contigo. ¿Nos vemos la semana que viene?",
        "modelAnswer": "كان سهل ولا صعب؟ / موافقك. / نشوفنا الأسبوع الجاي؟"
      }
    }
  },
  "es-a2-u01": {
    "unitId": "es-a2-u01",
    "overview": "في وحدة «الإسبانية وأنت» (El español y tú)، الهدف إنك أوصف نفسي وروتيني اليومي وأسأل الآخرين عن لغاتهم بثقة. غطّينا القواعد الأساسية: Presente de indicativo (repaso de irregularidades)؛ Pronombres reflexivos: me levanto, se ducha؛ desde hace... que / hace... que؛ para + infinitivo vs porque + verbo. وركّزنا على المفردات في محاور: الذات والروتين، اللغات، التعلّم. ومن الجمل اللي اتدربنا عليها «Llevo dos años estudiando español.» و«Me levanto a las siete de la mañana.» و«¿Desde cuándo hablas chino?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Llevo dos años estudiando español. Me levanto a las siete de la mañana. ¿Desde cuándo hablas chino?",
        "modelAnswer": "بقالي سنتين بدرس إسباني. / بستيقظ سبعة الصبح. / بتتكلم صيني من إمتى؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الذات والروتين» باستخدام: Presente de indicativo (repaso de irregularidades).",
        "prompt": "Llevo dos años estudiando español. Me levanto a las siete de la mañana. ¿Desde cuándo hablas chino?",
        "modelAnswer": "بقالي سنتين بدرس إسباني. / بستيقظ سبعة الصبح. / بتتكلم صيني من إمتى؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "aprender، la rutina، despertarse",
        "modelAnswer": "يتعلّم / الروتين / يستيقظ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Desde cuándo hablas chino? Estudio para aprobar el examen. Llevo dos años estudiando español.",
        "modelAnswer": "بتتكلم صيني من إمتى؟ / بدرس عشان أعدي الامتحان. / بقالي سنتين بدرس إسباني."
      }
    }
  },
  "es-a2-u02": {
    "unitId": "es-a2-u02",
    "overview": "في وحدة «فيلم من حياتي» (Una vida de película)، الهدف إنك أحكي أحداث الماضي بالتسلسل وأصف أفلام ومسلسلات أعجبتني. غطّينا القواعد الأساسية: Pretérito indefinido: regulares e irregulares؛ empezar a / terminar de + infinitivo؛ Adverbios de tiempo: ayer, anoche, el año pasado. وركّزنا على المفردات في محاور: الأفلام، القصص، الأحداث. ومن الجمل اللي اتدربنا عليها «Ayer vi una película francesa increíble.» و«La película empezó a las nueve.» و«¿Terminaste el libro?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ayer vi una película francesa increíble. La película empezó a las nueve. ¿Terminaste el libro?",
        "modelAnswer": "امس شفت فرنسي جامد. / الفيلم بدأ الساعة تسع. / خلّصت الكتاب؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأفلام» باستخدام: Pretérito indefinido: regulares e irregulares.",
        "prompt": "Ayer vi una película francesa increíble. La película empezó a las nueve. ¿Terminaste el libro?",
        "modelAnswer": "امس شفت فرنسي جامد. / الفيلم بدأ الساعة تسع. / خلّصت الكتاب؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la película، el guion، actuar",
        "modelAnswer": "الفيلم / السيناريو / يلعب دورًا"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Terminaste el libro? No recuerdo el final. Ayer vi una película francesa increíble.",
        "modelAnswer": "خلّصت الكتاب؟ / مش فاكر النهاية. / امس شفت فرنسي جامد."
      }
    }
  },
  "es-a2-u03": {
    "unitId": "es-a2-u03",
    "overview": "في وحدة «البيت الحلو» (Hogar, dulce hogar)، الهدف إنك أوصف بيتي وأقارن بين الأماكن وأعبّر عن تفضيلاتي في السكن. غطّينا القواعد الأساسية: Comparativos: más... que, menos... que, tan... como؛ Pronombres posesivos: el mío, la tuya؛ ser vs estar con características y estados؛ gustar / encantar / interesar. وركّزنا على المفردات في محاور: البيت، الأثاث، التفضيلات. ومن الجمل اللي اتدربنا عليها «Mi piso es más pequeño que el tuyo.» و«El salón es muy luminoso.» و«Vivo en un barrio tranquilo.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Mi piso es más pequeño que el tuyo. El salón es muy luminoso. Vivo en un barrio tranquilo.",
        "modelAnswer": "شقتي أصغر من بتاعتك. / الصالة مضيئة قوي. / ساكن في حي هادي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البيت» باستخدام: Comparativos: más... que, menos... que, tan... como.",
        "prompt": "Mi piso es más pequeño que el tuyo. El salón es muy luminoso. Vivo en un barrio tranquilo.",
        "modelAnswer": "شقتي أصغر من بتاعتك. / الصالة مضيئة قوي. / ساكن في حي هادي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el piso، amueblado، el sofá",
        "modelAnswer": "الشقة / مفروش / الكنبة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Vivo en un barrio tranquilo. La mesa del comedor es mía. Mi piso es más pequeño que el tuyo.",
        "modelAnswer": "ساكن في حي هادي. / تاولة الأكل بتاعتي. / شقتي أصغر من بتاعتك."
      }
    }
  },
  "es-a2-u04": {
    "unitId": "es-a2-u04",
    "overview": "في وحدة «عامل إيه؟» (¿Cómo va todo?)، الهدف إنك أصف اللي بيحصل دلوقتي وأعبّر عن خطط وآراء بسيطة. غطّينا القواعد الأساسية: Estar + gerundio (acción en curso)؛ Condicional de cortesía: querría, me gustaría؛ Conectores: pero, y, luego. وركّزنا على المفردات في محاور: اللحظة الحاضرة، الحركة، الخطط. ومن الجمل اللي اتدربنا عليها «Ahora mismo estoy trabajando en un proyecto.» و«Mientras espero, leo el periódico.» و«¿Qué harías este fin de semana?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ahora mismo estoy trabajando en un proyecto. Mientras espero, leo el periódico. ¿Qué harías este fin de semana?",
        "modelAnswer": "دلوقتي بشتغل على مشروع. / وأنا مستني بقرأ الجورنال. / هتعمل إيه آخر الأسبوع؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «اللحظة الحاضرة» باستخدام: Estar + gerundio (acción en curso).",
        "prompt": "Ahora mismo estoy trabajando en un proyecto. Mientras espero, leo el periódico. ¿Qué harías este fin de semana?",
        "modelAnswer": "دلوقتي بشتغل على مشروع. / وأنا مستني بقرأ الجورنال. / هتعمل إيه آخر الأسبوع؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "de repente، en este momento، esperar",
        "modelAnswer": "فجأة / في دلوقتي / يستنى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Qué harías este fin de semana? Está lloviendo, mejor nos quedamos aquí. Ahora mismo estoy trabajando en un proyecto.",
        "modelAnswer": "هتعمل إيه آخر الأسبوع؟ / مطران، أحسن نقعد هنا. / دلوقتي بشتغل على مشروع."
      }
    }
  },
  "es-a2-u05": {
    "unitId": "es-a2-u05",
    "overview": "في وحدة «دليل الترفيه» (Guía del ocio)، الهدف إنك أرتب أوقات فراغي وأنوي أروح أماكن وأنشطة بثقة. غطّينا القواعد الأساسية: Pretérito perfecto: he visto, hemos ido؛ ir a + infinitivo (planes futuros)؛ ya / todavía / aún no. وركّزنا على المفردات في محاور: الترفيه، الخروجات، الخطط. ومن الجمل اللي اتدربنا عليها «Este sábado he ido a un concierto.» و«Vamos a ir al museo mañana.» و«Todavía no he comprado las entradas.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Este sábado he ido a un concierto. Vamos a ir al museo mañana. Todavía no he comprado las entradas.",
        "modelAnswer": "السبت ده رحت حفلة. / هنروح المتحف بكرة. / لسه مخلصتش شراء التذاكر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الترفيه» باستخدام: Pretérito perfecto: he visto, hemos ido.",
        "prompt": "Este sábado he ido a un concierto. Vamos a ir al museo mañana. Todavía no he comprado las entradas.",
        "modelAnswer": "السبت ده رحت حفلة. / هنروح المتحف بكرة. / لسه مخلصتش شراء التذاكر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el concierto، la exposición، la entrada",
        "modelAnswer": "الحفلة / المعرض / التذكرة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Todavía no he comprado las entradas. ¿Ya has estado en esa exposición? Este sábado he ido a un concierto.",
        "modelAnswer": "لسه مخلصتش شراء التذاكر. / روت المعرض ده قبل كده؟ / السبت ده رحت حفلة."
      }
    }
  },
  "es-a2-u06": {
    "unitId": "es-a2-u06",
    "overview": "في وحدة «بلا لحمة» (No como carne)، الهدف إنك أعبّر عن عاداتي في الأكل وأصف أطعمة وأفضّل أنواعًا بعينها. غطّينا القواعد الأساسية: Pronombres de objeto directo: lo, la, los, las؛ Se impersonal: se come, se vive؛ ser vs estar con estados. وركّزنا على المفردات في محاور: الطعام، التنويع، العادات. ومن الجمل اللي اتدربنا عليها «No como carne, soy vegetariano.» و«Se come mucho pescado en el norte.» و«La sopa está muy salada.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "No como carne, soy vegetariano. Se come mucho pescado en el norte. La sopa está muy salada.",
        "modelAnswer": "بآكلش لحمة، أنا نباتي. / بيتآكل سمك كتير في الشمال. / الشوربة مالحة قوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطعام» باستخدام: Pronombres de objeto directo: lo, la, los, las.",
        "prompt": "No como carne, soy vegetariano. Se come mucho pescado en el norte. La sopa está muy salada.",
        "modelAnswer": "بآكلش لحمة، أنا نباتي. / بيتآكل سمك كتير في الشمال. / الشوربة مالحة قوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la receta، el ingrediente، freír",
        "modelAnswer": "الوصفة / المكوّن / يقلي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "La sopa está muy salada. ¿Pruebas el picante? No como carne, soy vegetariano.",
        "modelAnswer": "الشوربة مالحة قوي. / بتجرب الحاجات الحارة؟ / بآكلش لحمة، أنا نباتي."
      }
    }
  },
  "es-a2-u07": {
    "unitId": "es-a2-u07",
    "overview": "في وحدة «عجبنا أوي» (Nos gustó mucho)، الهدف إنك أحكي تجارب من الماضي وأعبّر عن انطباعي وأتمنّى أكرّر التجربة. غطّينا القواعد الأساسية: indefinido vs pretérito perfecto؛ me gustaría + infinitivo؛ Exclamativas: ¡qué + adjetivo!, ¡cuánto!. وركّزنا على المفردات في محاور: التجارب، المشاعر، التقييم. ومن الجمل اللي اتدربنا عليها «Nos gustó mucho la visita al castillo.» و«Me gustaría volver el año que viene.» و«¡Qué viaje tan bonito!». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Nos gustó mucho la visita al castillo. Me gustaría volver el año que viene. ¡Qué viaje tan bonito!",
        "modelAnswer": "عجبنى جدًا جولة القلعة. / أتمنى أرجع السنة الجاية. / يا إيه الرحلة الجميلة دي!"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التجارب» باستخدام: indefinido vs pretérito perfecto.",
        "prompt": "Nos gustó mucho la visita al castillo. Me gustaría volver el año que viene. ¡Qué viaje tan bonito!",
        "modelAnswer": "عجبنى جدًا جولة القلعة. / أتمنى أرجع السنة الجاية. / يا إيه الرحلة الجميلة دي!"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "encantar، decepcionar، la visita",
        "modelAnswer": "يعجب جدًا / يخيب الأمل / الزيارة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¡Qué viaje tan bonito! El hotel fue una decepción. Nos gustó mucho la visita al castillo.",
        "modelAnswer": "يا إيه الرحلة الجميلة دي! / الفندق كان خيبة أمل. / عجبنى جدًا جولة القلعة."
      }
    }
  },
  "es-a2-u08": {
    "unitId": "es-a2-u08",
    "overview": "في وحدة «احسنلك» (Estamos muy bien)، الهدف إنك أصف حالتي الصحية وأطلب وأوصي بنصائح بسيطة. غطّينا القواعد الأساسية: doler: me duele la cabeza (objeto indirecto)؛ Imperativo afirmativo (tú): come, bebe, sal؛ estar + adjetivo de estado. وركّزنا على المفردات في محاور: الصحة، الصيدلية، النصائح. ومن الجمل اللي اتدربنا عليها «Me duele la cabeza desde ayer.» و«Tómate esta pastilla después de comer.» و«Deberías descansar más.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me duele la cabeza desde ayer. Tómate esta pastilla después de comer. Deberías descansar más.",
        "modelAnswer": "راجعني من الامس. / خد الحبوب دي بعد الأكل. / لازم تستريح أكتر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصحة» باستخدام: doler: me duele la cabeza (objeto indirecto).",
        "prompt": "Me duele la cabeza desde ayer. Tómate esta pastilla después de comer. Deberías descansar más.",
        "modelAnswer": "راجعني من الامس. / خد الحبوب دي بعد الأكل. / لازم تستريح أكتر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el médico، la cita، el resfriado",
        "modelAnswer": "الطبيب / الموعد / الرشح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Deberías descansar más. Estamos muy bien, gracias. Me duele la cabeza desde ayer.",
        "modelAnswer": "لازم تستريح أكتر. / احنا كويسين، الحمد لله. / راجعني من الامس."
      }
    }
  },
  "es-a2-u09": {
    "unitId": "es-a2-u09",
    "overview": "في وحدة «قبل ودلوقتي» (Antes y ahora)، الهدف إنك أقارن بين حياتي في الماضي ودلوقتي وأصف عاداتي القديمة. غطّينا القواعد الأساسية: Pretérito imperfecto: era, tenía, iba؛ Marcadores: antes, antes de, en el pasado؛ Contraste habitual vs puntual. وركّزنا على المفردات في محاور: الماضي، التحوّلات، العادات. ومن الجمل اللي اتدربنا عليها «Antes vivía en un pueblo pequeño.» و«Ahora trabajo en el centro.» و«De pequeño iba al cole andando.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Antes vivía en un pueblo pequeño. Ahora trabajo en el centro. De pequeño iba al cole andando.",
        "modelAnswer": "قبل كنت ساكن في قرية صغيرة. / دلوقتي بشتغل في وسط البلد. / وأنا صغير كنت بروح المدرسة مشي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الماضي» باستخدام: Pretérito imperfecto: era, tenía, iba.",
        "prompt": "Antes vivía en un pueblo pequeño. Ahora trabajo en el centro. De pequeño iba al cole andando.",
        "modelAnswer": "قبل كنت ساكن في قرية صغيرة. / دلوقتي بشتغل في وسط البلد. / وأنا صغير كنت بروح المدرسة مشي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "de niño، antes، ahora",
        "modelAnswer": "وهو طفل / قبل / دلوقتي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "De pequeño iba al cole andando. Hace diez años no había estos móviles. Antes vivía en un pueblo pequeño.",
        "modelAnswer": "وأنا صغير كنت بروح المدرسة مشي. / من عشر سنين الموبايلات مكنش زي دلوقتي. / قبل كنت ساكن في قرية صغيرة."
      }
    }
  },
  "es-a2-u10": {
    "unitId": "es-a2-u10",
    "overview": "في وحدة «لحظات مميزة» (Momentos especiales)، الهدف إنك أحكي ذكريات مناسبات مميزة وأرتّب أحداثها بزمن الماضي. غطّينا القواعد الأساسية: indefinido irregular: tuve, pude, hice؛ indefinido vs imperfecto en narración؛ estar + gerundio en el pasado. وركّزنا على المفردات في محاور: الذكريات، المناسبات، السرد. ومن الجمل اللي اتدربنا عليها «El año pasado celebramos su boda.» و«Estábamos preparando la sorpresa cuando llegó.» و«Hice un regalo hecho a mano.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "El año pasado celebramos su boda. Estábamos preparando la sorpresa cuando llegó. Hice un regalo hecho a mano.",
        "modelAnswer": "السنة اللي فاتت احتفلنا بعرسته. / كنا بنجهّز المفاجأة لما جه. / عملت هدية مصنوعة بإيدي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الذكريات» باستخدام: indefinido irregular: tuve, pude, hice.",
        "prompt": "El año pasado celebramos su boda. Estábamos preparando la sorpresa cuando llegó. Hice un regalo hecho a mano.",
        "modelAnswer": "السنة اللي فاتت احتفلنا بعرسته. / كنا بنجهّز المفاجأة لما جه. / عملت هدية مصنوعة بإيدي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la boda، el cumpleaños، el regalo",
        "modelAnswer": "العرس / عيد الميلاد / الهدية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hice un regalo hecho a mano. ¡Qué noche tan inolvidable! El año pasado celebramos su boda.",
        "modelAnswer": "عملت هدية مصنوعة بإيدي. / يا ليلة مش هتنسي! / السنة اللي فاتت احتفلنا بعرسته."
      }
    }
  },
  "es-a2-u11": {
    "unitId": "es-a2-u11",
    "overview": "في وحدة «نلتقي إمتى؟» (¿Quedamos?)، الهدف إنك أتفق مع أصدقائي على لقاءات وأنشطة وأأكّد أو أجّل بثقة. غطّينا القواعد الأساسية: quedar / quedar con (citas)؛ ¿Y si...? y Debería + infinitivo (sugerencias)؛ Opinión: parece que, opino que. وركّزنا على المفردات في محاور: المواعيد، الأصدقاء، الاتفاقات. ومن الجمل اللي اتدربنا عليها «¿Quedamos el jueves a las ocho?» و«Propongo ir a una cafetería cerca.» و«Te confirmo esta noche.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "¿Quedamos el jueves a las ocho? Propongo ir a una cafetería cerca. Te confirmo esta noche.",
        "modelAnswer": "نتقابل الخميس الساعة تمانية؟ / بقترح نروح كافيه قريب. / بأكّدلك الليلة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المواعيد» باستخدام: quedar / quedar con (citas).",
        "prompt": "¿Quedamos el jueves a las ocho? Propongo ir a una cafetería cerca. Te confirmo esta noche.",
        "modelAnswer": "نتقابل الخميس الساعة تمانية؟ / بقترح نروح كافيه قريب. / بأكّدلك الليلة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "quedar، la cita، confirmar",
        "modelAnswer": "يتفق على لقاء / موعد / يأكّد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Te confirmo esta noche. Si no puedes, lo posponemos. ¿Quedamos el jueves a las ocho?",
        "modelAnswer": "بأكّدلك الليلة. / لو مش قادر، نأجّلها. / نتقابل الخميس الساعة تمانية؟"
      }
    }
  },
  "es-a2-u12": {
    "unitId": "es-a2-u12",
    "overview": "في وحدة «مراجعة المستوى A2» (Repaso A2)، الهدف إنك أراجع أهم ما تعلّمته في A2 وأستعد للانتقال إلى B1. غطّينا القواعد الأساسية: Contraste: indefinido, imperfecto, perfecto؛ Imperativo y condicional en situaciones diarias؛ Conectores temporales y causales. وركّزنا على المفردات في محاور: المراجعة، التقدّم، التواصل. ومن الجمل اللي اتدربنا عليها «He mejorado mucho este año.» و«Repasa los tiempos pasados antes del examen.» و«¿Qué incluye el nivel B1?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "He mejorado mucho este año. Repasa los tiempos pasados antes del examen. ¿Qué incluye el nivel B1?",
        "modelAnswer": "تحسّنت كتير السنة دي. / راجع الأزمنة الماضية قبل الامتحان. / مستوى B1 بيضم إيه؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المراجعة» باستخدام: Contraste: indefinido, imperfecto, perfecto.",
        "prompt": "He mejorado mucho este año. Repasa los tiempos pasados antes del examen. ¿Qué incluye el nivel B1?",
        "modelAnswer": "تحسّنت كتير السنة دي. / راجع الأزمنة الماضية قبل الامتحان. / مستوى B1 بيضم إيه؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "repasar، el nivel، el progreso",
        "modelAnswer": "يراجع / المستوى / التقدم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Qué incluye el nivel B1? Confío en que ya puedo hablar. He mejorado mucho este año.",
        "modelAnswer": "مستوى B1 بيضم إيه؟ / واثق إني أقدر أتكلم دلوقتي. / تحسّنت كتير السنة دي."
      }
    }
  },
  "es-b1-u01": {
    "unitId": "es-b1-u01",
    "overview": "في وحدة «البداية من جديد» (Volver a empezar)، الهدف إنك أتكلم عن محاولاتي في البدايات الجديدة وأستنتج من تجاربي السابقة. غطّينا القواعد الأساسية: Perífrasis: volver a, acabar de, llevar + gerundio؛ Pretérito perfecto vs indefinido (repaso)؛ Marcadores de duración: desde, durante, hace... que. وركّزنا على المفردات في محاور: البدايات، المحاولة، الزمن. ومن الجمل اللي اتدربنا عليها «Acabo de empezar un curso nuevo.» و«Llevo seis meses sin fumar.» و«Vuelvo a intentarlo el año que viene.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Acabo de empezar un curso nuevo. Llevo seis meses sin fumar. Vuelvo a intentarlo el año que viene.",
        "modelAnswer": "مبديت دورة جديدة حالا. / بقالي ست شهور مبقتش أشرب. / هرجع أحاول السنة الجاية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البدايات» باستخدام: Perífrasis: volver a, acabar de, llevar + gerundio.",
        "prompt": "Acabo de empezar un curso nuevo. Llevo seis meses sin fumar. Vuelvo a intentarlo el año que viene.",
        "modelAnswer": "مبديت دورة جديدة حالا. / بقالي ست شهور مبقتش أشرب. / هرجع أحاول السنة الجاية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "reintentar، el logro، el obstáculo",
        "modelAnswer": "يعاود المحاولة / الإنجاز / العقبة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Vuelvo a intentarlo el año que viene. No he terminado el proyecto todavía. Acabo de empezar un curso nuevo.",
        "modelAnswer": "هرجع أحاول السنة الجاية. / لسه مخلصتش المشروع. / مبديت دورة جديدة حالا."
      }
    }
  },
  "es-b1-u02": {
    "unitId": "es-b1-u02",
    "overview": "في وحدة «قبل ودلوقتي بالتفصيل» (Antes y ahora)، الهدف إنك أقارن بين الماضي والحاضر بتفصيل وأشرح أسباب التغييرات. غطّينا القواعد الأساسية: Imperfecto vs presente (hábitos y circunstancias)؛ Marcadores: de pequeño, en aquella época, actualmente؛ Mientras / cuando + imperfecto. وركّزنا على المفردات في محاور: التحوّلات، المقارنة، الأسباب. ومن الجمل اللي اتدربنا عليها «De pequeño pasaba los veranos en el campo.» و«Actualmente todo va más rápido.» و«Mientras mis padres trabajaban, yo jugaba.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "De pequeño pasaba los veranos en el campo. Actualmente todo va más rápido. Mientras mis padres trabajaban, yo jugaba.",
        "modelAnswer": "وأنا صغير كنت بأقضي الصيف في الريف. / حاليًا كل حاجة ماشية أسرع. / أهلي كانوا بيشتغلوا وأنا بلعب."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحوّلات» باستخدام: Imperfecto vs presente (hábitos y circunstancias).",
        "prompt": "De pequeño pasaba los veranos en el campo. Actualmente todo va más rápido. Mientras mis padres trabajaban, yo jugaba.",
        "modelAnswer": "وأنا صغير كنت بأقضي الصيف في الريف. / حاليًا كل حاجة ماشية أسرع. / أهلي كانوا بيشتغلوا وأنا بلعب."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "antiguamente، actualmente، la tendencia",
        "modelAnswer": "قديمًا / حاليًا / الاتجاه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Mientras mis padres trabajaban, yo jugaba. La mentalidad ha cambiado mucho. De pequeño pasaba los veranos en el campo.",
        "modelAnswer": "أهلي كانوا بيشتغلوا وأنا بلعب. / العقلية اتغيرت كتير. / وأنا صغير كنت بأقضي الصيف في الريف."
      }
    }
  },
  "es-b1-u03": {
    "unitId": "es-b1-u03",
    "overview": "في وحدة «المنع والإلزام» (Prohibido prohibir)، الهدف إنك أعبّر عن القواعد والمنع والأماكن المعتادة بثقة. غطّينا القواعد الأساسية: soler + infinitivo؛ Se impersonal: aquí se habla, se prohíbe؛ Cuantificadores: mucho, poco, demasiado, bastante؛ prohibido / obligatorio + infinitivo. وركّزنا على المفردات في محاور: القواعد، القوانين، العادات. ومن الجمل اللي اتدربنا عليها «Aquí se prohíbe fumar en interior.» و«Suelo ir al gimnasio tres veces por semana.» و«Es obligatorio llevar casco.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Aquí se prohíbe fumar en interior. Suelo ir al gimnasio tres veces por semana. Es obligatorio llevar casco.",
        "modelAnswer": "ممنوع التدخين جوه هنا. / عادي بروح الجيم تلات مرات في الأسبوع. / لازم تلبس خوذة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القواعد» باستخدام: soler + infinitivo.",
        "prompt": "Aquí se prohíbe fumar en interior. Suelo ir al gimnasio tres veces por semana. Es obligatorio llevar casco.",
        "modelAnswer": "ممنوع التدخين جوه هنا. / عادي بروح الجيم تلات مرات في الأسبوع. / لازم تلبس خوذة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "prohibir، obligatorio، la norma",
        "modelAnswer": "يمنع / إلزامي / القاعدة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es obligatorio llevar casco. No se puede aparcar en la acera. Aquí se prohíbe fumar en interior.",
        "modelAnswer": "لازم تلبس خوذة. / ممنوع تركن على الرصيف. / ممنوع التدخين جوه هنا."
      }
    }
  },
  "es-b1-u04": {
    "unitId": "es-b1-u04",
    "overview": "في وحدة «حكاية بتحكي» (Va y le dice…)، الهدف إنك أروي قصة بأسلوب حيّ وأربط أحداثها وأستخدم ضمائر الكائنات بانسيابية. غطّينا القواعد الأساسية: Relato en presente con conectores؛ Pronombres de objeto directo e indirecto: se lo doy؛ Conectores: entonces, después, por eso. وركّزنا على المفردات في محاور: السرد، المشاهد، التسلسل. ومن الجمل اللي اتدربنا عليها «Le llamó por teléfono y le contó la noticia.» و«Se lo daré mañana sin falta.» و«Entonces el jefe reaccionó con calma.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Le llamó por teléfono y le contó la noticia. Se lo daré mañana sin falta. Entonces el jefe reaccionó con calma.",
        "modelAnswer": "اتصل بيه وحكاله الخبر. / هديهولك بكرة من غير نسيان. / بعدها المدير رد بهدوء."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السرد» باستخدام: Relato en presente con conectores.",
        "prompt": "Le llamó por teléfono y le contó la noticia. Se lo daré mañana sin falta. Entonces el jefe reaccionó con calma.",
        "modelAnswer": "اتصل بيه وحكاله الخبر. / هديهولك بكرة من غير نسيان. / بعدها المدير رد بهدوء."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la anécdota، el personaje، el encontronazo",
        "modelAnswer": "القصة الصغيرة / الشخصية / المشادة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Entonces el jefe reaccionó con calma. Al final, todo salió bien. Le llamó por teléfono y le contó la noticia.",
        "modelAnswer": "بعدها المدير رد بهدوء. / في الآخر كل حاجة عدّت تمام. / اتصل بيه وحكاله الخبر."
      }
    }
  },
  "es-b1-u05": {
    "unitId": "es-b1-u05",
    "overview": "في وحدة «ابحث وقارن» (Busque y compare)، الهدف إنك أصدر أحكام وأوامر وأقارن بين البدائل بأدب وحزم. غطّينا القواعد الأساسية: Imperativo afirmativo y negativo (tú/usted)؛ Colocación de pronombres: dámelo, no me lo des؛ Comparativos y superlativos (repaso). وركّزنا على المفردات في محاور: الاختيار، المقارنة، الخدمة. ومن الجمل اللي اتدربنا عليها «Búsqueme una opción más barata.» و«No me lo devuelvas antes del viernes.» و«Esta marca es mejor que la otra.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Búsqueme una opción más barata. No me lo devuelvas antes del viernes. Esta marca es mejor que la otra.",
        "modelAnswer": "دوّرلي على خيار أرخص. / ترجعلهوش قبل الجمعة. / الماركة دي أحسن من التانية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاختيار» باستخدام: Imperativo afirmativo y negativo (tú/usted).",
        "prompt": "Búsqueme una opción más barata. No me lo devuelvas antes del viernes. Esta marca es mejor que la otra.",
        "modelAnswer": "دوّرلي على خيار أرخص. / ترجعلهوش قبل الجمعة. / الماركة دي أحسن من التانية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "comparar، la oferta، el presupuesto",
        "modelAnswer": "يقارن / العرض / الميزانية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Esta marca es mejor que la otra. Compare los precios antes de comprar. Búsqueme una opción más barata.",
        "modelAnswer": "الماركة دي أحسن من التانية. / قارن الأسعار قبل الشراء. / دوّرلي على خيار أرخص."
      }
    }
  },
  "es-b1-u06": {
    "unitId": "es-b1-u06",
    "overview": "في وحدة «كفاية بقى» (¡Basta ya!)، الهدف إنك أعبّر عن الانزعاج وأقترح حلولًا وأصف الحالات المستمرة. غطّينا القواعد الأساسية: Presente de subjuntivo: quiero que, es necesario que؛ cuando + subjuntivo (futuro)؛ Propuestas: deberían, habría que. وركّزنا على المفردات في محاور: الشكوى، الاقتراحات، الاستمرار. ومن الجمل اللي اتدربنا عليها «Quiero que esto acabe ya.» و«Deberíamos hablar con el vecino.» و«Cuando llegue el verano, nos iremos.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Quiero que esto acabe ya. Deberíamos hablar con el vecino. Cuando llegue el verano, nos iremos.",
        "modelAnswer": "عايز ده يخلص حالا. / لازم نتكلم مع الجار. / لما الصيف ييجي، هنسافر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشكوى» باستخدام: Presente de subjuntivo: quiero que, es necesario que.",
        "prompt": "Quiero que esto acabe ya. Deberíamos hablar con el vecino. Cuando llegue el verano, nos iremos.",
        "modelAnswer": "عايز ده يخلص حالا. / لازم نتكلم مع الجار. / لما الصيف ييجي، هنسافر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el abuso، exagerar، el conflicto",
        "modelAnswer": "الإساءة / يبالغ / الصراع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Cuando llegue el verano, nos iremos. Habría que cambiar esta ley. Quiero que esto acabe ya.",
        "modelAnswer": "لما الصيف ييجي، هنسافر. / لازم نغيّر القانون ده. / عايز ده يخلص حالا."
      }
    }
  },
  "es-b1-u07": {
    "unitId": "es-b1-u07",
    "overview": "في وحدة «رسائل وكلام مسموع» (Mensajes)، الهدف إنك أروي كلام الناس على نحو غير مباشر وأربط الأسباب بنتائجها. غطّينا القواعد الأساسية: Estilo indirecto: me dijo que...؛ Conectores causa-consecuencia: por eso, así que, debido a؛ Estar + gerundio (repaso). وركّزنا على المفردات في محاور: التواصل، الإشاعة، السبب والنتيجة. ومن الجمل اللي اتدربنا عليها «Me dijo que no estaba de acuerdo.» و«Debido a la lluvia, la fiesta se aplazó.» و«Según ella, la noticia no es cierta.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me dijo que no estaba de acuerdo. Debido a la lluvia, la fiesta se aplazó. Según ella, la noticia no es cierta.",
        "modelAnswer": "قالّي إنه مش موافق. / بسبب المطر، الحفلة اتأجّلت. / حسب كلامها، الخبر مش حقيقي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التواصل» باستخدام: Estilo indirecto: me dijo que....",
        "prompt": "Me dijo que no estaba de acuerdo. Debido a la lluvia, la fiesta se aplazó. Según ella, la noticia no es cierta.",
        "modelAnswer": "قالّي إنه مش موافق. / بسبب المطر، الحفلة اتأجّلت. / حسب كلامها، الخبر مش حقيقي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el rumor، transmitir، el titular",
        "modelAnswer": "الإشاعة / ينقل / العنوان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Según ella, la noticia no es cierta. Así que decidimos esperar. Me dijo que no estaba de acuerdo.",
        "modelAnswer": "حسب كلامها، الخبر مش حقيقي. / خلاص قررنا نستنى. / قالّي إنه مش موافق."
      }
    }
  },
  "es-b1-u08": {
    "unitId": "es-b1-u08",
    "overview": "في وحدة «السائح بالصدفة» (El turista accidental)، الهدف إنك أحكي حكاية غريبة بالأزمنة الماضية المركّبة وأربط أحداثها زمنيًا. غطّينا القواعد الأساسية: Pretérito pluscuamperfecto: había llegado...؛ Combinación de tiempos pasados en narración؛ Aunque / mientras que en relato. وركّزنا على المفردات في محاور: السفر، المغامرة، الأخطاء. ومن الجمل اللي اتدربنا عليها «Cuando llegué a la estación, el tren ya había salido.» و«Habíamos reservado el hotel dos semanas antes.» و«Aunque perdí el vuelo, conocí a alguien interesante.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Cuando llegué a la estación, el tren ya había salido. Habíamos reservado el hotel dos semanas antes. Aunque perdí el vuelo, conocí a alguien interesante.",
        "modelAnswer": "لما وصلت المحطة، القطار كان راح. / كنا حجزنا الفندق من تمنين. / رغم إني فوتت الرحلة، اتعرفت على حد حلو."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السفر» باستخدام: Pretérito pluscuamperfecto: había llegado....",
        "prompt": "Cuando llegué a la estación, el tren ya había salido. Habíamos reservado el hotel dos semanas antes. Aunque perdí el vuelo, conocí a alguien interesante.",
        "modelAnswer": "لما وصلت المحطة، القطار كان راح. / كنا حجزنا الفندق من تمنين. / رغم إني فوتت الرحلة، اتعرفت على حد حلو."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la maleta، perderse، el billete",
        "modelAnswer": "الشنطة / يتوه / التذكرة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Aunque perdí el vuelo, conocí a alguien interesante. Mientras esperaba, comí en la cafetería. Cuando llegué a la estación, el tren ya había salido.",
        "modelAnswer": "رغم إني فوتت الرحلة، اتعرفت على حد حلو. / وأنا مستني أكلت في الكافيه. / لما وصلت المحطة، القطار كان راح."
      }
    }
  },
  "es-b1-u09": {
    "unitId": "es-b1-u09",
    "overview": "في وحدة «لازم نتكلم» (Tenemos que hablar)، الهدف إنك أعبّر عن المشاعر تجاه الأشخاص وأخفّف نبرة الخلاف بلباقة. غطّينا القواعد الأساسية: me encanta/odio + infinitivo o que + subjuntivo؛ Suavizar el desacuerdo: no estoy seguro de que...؛ Es + adjetivo + que + subjuntivo. وركّزنا على المفردات في محاور: المشاعر، الآراء، اللباقة. ومن الجمل اللي اتدربنا عليها «Me encanta trabajar con el equipo.» و«No estoy seguro de que tenga razón.» و«Odio que me interrumpan.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me encanta trabajar con el equipo. No estoy seguro de que tenga razón. Odio que me interrumpan.",
        "modelAnswer": "بموت في الشغل مع الفريق. / مش متأكد إنه عنده حق. / بكره إن حد يقاطعني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المشاعر» باستخدام: me encanta/odio + infinitivo o que + subjuntivo.",
        "prompt": "Me encanta trabajar con el equipo. No estoy seguro de que tenga razón. Odio que me interrumpan.",
        "modelAnswer": "بموت في الشغل مع الفريق. / مش متأكد إنه عنده حق. / بكره إن حد يقاطعني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el desacuerdo، la discusión، evitar",
        "modelAnswer": "الخلاف / الجدال / يتجنّب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Odio que me interrumpan. Es importante que lo hagamos juntos. Me encanta trabajar con el equipo.",
        "modelAnswer": "بكره إن حد يقاطعني. / مهم إننا نعمله مع بعض. / بموت في الشغل مع الفريق."
      }
    }
  },
  "es-b1-u10": {
    "unitId": "es-b1-u10",
    "overview": "في وحدة «أزياء وذوق» (De diseño)، الهدف إنك أوصف الأشياء بتفصيل وأبالغ في المدح والذم وأحكّم على الجودة. غطّينا القواعد الأساسية: Superlativos: -ísimo, el más... de؛ Exclamativas: ¡qué...!؛ Oraciones de relativo con preposición: para el que.... وركّزنا على المفردات في محاور: الذوق، الجودة، الوصف. ومن الجمل اللي اتدربنا عليها «Es el traje más caro de la tienda.» و«¡Qué diseño tan elegante!» و«Es un modelo para el que tiene buen gusto.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Es el traje más caro de la tienda. ¡Qué diseño tan elegante! Es un modelo para el que tiene buen gusto.",
        "modelAnswer": "غالية تاجرتي في المحل. / يا إيه الديزاين الأنيق ده! / موديل للي ذوقه حلو."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الذوق» باستخدام: Superlativos: -ísimo, el más... de.",
        "prompt": "Es el traje más caro de la tienda. ¡Qué diseño tan elegante! Es un modelo para el que tiene buen gusto.",
        "modelAnswer": "غالية تاجرتي في المحل. / يا إيه الديزاين الأنيق ده! / موديل للي ذوقه حلو."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el tejido، el corte، elegante",
        "modelAnswer": "القماش / القصّة / أنيق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es un modelo para el que tiene buen gusto. La tela es de mala calidad. Es el traje más caro de la tienda.",
        "modelAnswer": "موديل للي ذوقه حلو. / القماش وحش الجودة. / غالية تاجرتي في المحل."
      }
    }
  },
  "es-b1-u11": {
    "unitId": "es-b1-u11",
    "overview": "في وحدة «عالم أحسن» (Un mundo mejor)، الهدف إنك أقيّم القضايا بأدب وأعبّر عن الآفاق المستقبلية بأسلوب واعٍ. غطّينا القواعد الأساسية: Evaluación impersonal: es injusto que... + subjuntivo؛ Condicional de resultado: ayudaría a...؛ Hay que + infinitivo (repaso). وركّزنا على المفردات في محاور: المجتمع، البيئة، المسؤولية. ومن الجمل اللي اتدربنا عليها «Es injusto que se desperdicie comida.» و«Reciclar ayudaría a reducir la basura.» و«Hay que actuar ya.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Es injusto que se desperdicie comida. Reciclar ayudaría a reducir la basura. Hay que actuar ya.",
        "modelAnswer": "ظلم إن الأكل يترمي. / إعادة التدوير هتقلل الزبالة. / لازم نتحرك حالا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المجتمع» باستخدام: Evaluación impersonal: es injusto que... + subjuntivo.",
        "prompt": "Es injusto que se desperdicie comida. Reciclar ayudaría a reducir la basura. Hay que actuar ya.",
        "modelAnswer": "ظلم إن الأكل يترمي. / إعادة التدوير هتقلل الزبالة. / لازم نتحرك حالا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el medio ambiente، contaminar، reciclar",
        "modelAnswer": "البيئة / يُلوّث / يعيد التدوير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hay que actuar ya. Cada pequeño gesto cuenta. Es injusto que se desperdicie comida.",
        "modelAnswer": "لازم نتحرك حالا. / كل صغيرة بتساوي. / ظلم إن الأكل يترمي."
      }
    }
  },
  "es-b1-u12": {
    "unitId": "es-b1-u12",
    "overview": "في وحدة «أسرار وألغاز» (Misterios y enigmas)، الهدف إنك أتمهّل للاحتمالات وأطرح فرضيات وأعبّر عن الاحتمال بلباقة. غطّينا القواعد الأساسية: Futuro simple para hipótesis: será, llegarán؛ Construcciones de hipótesis: puede que, tal vez؛ subjuntivo tras expresiones de duda. وركّزنا على المفردات في محاور: الاحتمالات، الغموض، التنبؤ. ومن الجمل اللي اتدربنا عليها «Tal vez tenga la respuesta.» و«¿Quién habrá dejado esto aquí?» و«Puede que el tesoro esté en el jardín.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Tal vez tenga la respuesta. ¿Quién habrá dejado esto aquí? Puede que el tesoro esté en el jardín.",
        "modelAnswer": "يمكن تكون عندي الإجابة. / مين اللي فاكل حاجة هنا؟ / يمكن الكنز موجود في الحديقة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاحتمالات» باستخدام: Futuro simple para hipótesis: será, llegarán.",
        "prompt": "Tal vez tenga la respuesta. ¿Quién habrá dejado esto aquí? Puede que el tesoro esté en el jardín.",
        "modelAnswer": "يمكن تكون عندي الإجابة. / مين اللي فاكل حاجة هنا؟ / يمكن الكنز موجود في الحديقة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el misterio، acertar، la hipótesis",
        "modelAnswer": "السرّ / يخمّن صح / الفرضية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Puede que el tesoro esté en el jardín. Nadie sabrá la verdad todavía. Tal vez tenga la respuesta.",
        "modelAnswer": "يمكن الكنز موجود في الحديقة. / حدش هيفهم الحقيقة لسه. / يمكن تكون عندي الإجابة."
      }
    }
  },
  "es-b2-u01": {
    "unitId": "es-b2-u01",
    "overview": "في وحدة «أخبار حلوة» (Buenas noticias)، الهدف إنك أنقل أخبارًا وأحداثًا بأسلوب مبسط ومهني مع الحفاظ على وضوح الفاعل. غطّينا القواعد الأساسية: Voz pasiva con ser + participio؛ Se impersonal: se informa, se anunció؛ Repaso de tiempos pasados en narración؛ Anticipación del OD: lo construyeron. وركّزنا على المفردات في محاور: الأخبار، التقارير، الأحداث. ومن الجمل اللي اتدربنا عليها «Se anunció un nuevo plan de movilidad.» و«Las obras fueron terminadas en mayo.» و«Según el informe, la cifra subió un 10%.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Se anunció un nuevo plan de movilidad. Las obras fueron terminadas en mayo. Según el informe, la cifra subió un 10%.",
        "modelAnswer": "اتعلن عن خطة جديدة للتنقّل. / الأشغال خلصت في مايو. / حسب التقرير، الرقم زاد 10%."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأخبار» باستخدام: Voz pasiva con ser + participio.",
        "prompt": "Se anunció un nuevo plan de movilidad. Las obras fueron terminadas en mayo. Según el informe, la cifra subió un 10%.",
        "modelAnswer": "اتعلن عن خطة جديدة للتنقّل. / الأشغال خلصت في مايو. / حسب التقرير، الرقم زاد 10%."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el comunicado، anunciar، la cifra",
        "modelAnswer": "البيان / يعلن / الرقم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Según el informe, la cifra subió un 10%. Se habla mucho de esta decisión. Se anunció un nuevo plan de movilidad.",
        "modelAnswer": "حسب التقرير، الرقم زاد 10%. / كل كتير عن القرار ده. / اتعلن عن خطة جديدة للتنقّل."
      }
    }
  },
  "es-b2-u02": {
    "unitId": "es-b2-u02",
    "overview": "في وحدة «إيه رأيك؟» (¿Y tú qué opinas?)، الهدف إنك أعرض رأيي وأعبّر عن الشروط والاحتمالات بأسلوب مقنع. غطّينا القواعد الأساسية: creo que + indicativo / no creo que + subjuntivo؛ Condiciones: solo si, siempre que, siempre y cuando؛ no es posible que + subjuntivo. وركّزنا على المفردات في محاور: الرأي، الشرط، الإقناع. ومن الجمل اللي اتدربنا عليها «No creo que sea tan difícil.» و«Solo si todos colaboramos saldrá bien.» و«Siempre que haya tiempo, lo haremos.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "No creo que sea tan difícil. Solo si todos colaboramos saldrá bien. Siempre que haya tiempo, lo haremos.",
        "modelAnswer": "مش معتقد إنها صعبة أوي. / بس لو كلنا تعاوننا هتنجح. / طول ما في وقت، هنعمله."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرأي» باستخدام: creo que + indicativo / no creo que + subjuntivo.",
        "prompt": "No creo que sea tan difícil. Solo si todos colaboramos saldrá bien. Siempre que haya tiempo, lo haremos.",
        "modelAnswer": "مش معتقد إنها صعبة أوي. / بس لو كلنا تعاوننا هتنجح. / طول ما في وقت، هنعمله."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el criterio، la postura، la condición",
        "modelAnswer": "المعيار / الموقف / الشرط"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Siempre que haya tiempo, lo haremos. Desde mi punto de vista, es viable. No creo que sea tan difícil.",
        "modelAnswer": "طول ما في وقت، هنعمله. / من وجهة نظري، دي واقعية. / مش معتقد إنها صعبة أوي."
      }
    }
  },
  "es-b2-u03": {
    "unitId": "es-b2-u03",
    "overview": "في وحدة «أنا ما كنتش أعملها» (Yo nunca lo haría)، الهدف إنك أعبّر عن الاحتمالات والنصائح وأصف ما يُرجّح حدوثه. غطّينا القواعد الأساسية: Usos del condicional: sería, podría؛ recomiendo que + subjuntivo؛ Imperfecto de subjuntivo: fuera, tuviera. وركّزنا على المفردات في محاور: النصيحة، التوقّع، التفضيل. ومن الجمل اللي اتدربنا عليها «Yo nunca aceptaría esa oferta.» و«Te recomiendo que lo pienses bien.» و«Si fuera yo, evitaría el riesgo.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Yo nunca aceptaría esa oferta. Te recomiendo que lo pienses bien. Si fuera yo, evitaría el riesgo.",
        "modelAnswer": "أنا عمري ما أوافق على العرض ده. / بنصحك تفكر كويس. / لو كان مكاني، كنت أتفادى المخاطرة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «النصيحة» باستخدام: Usos del condicional: sería, podría.",
        "prompt": "Yo nunca aceptaría esa oferta. Te recomiendo que lo pienses bien. Si fuera yo, evitaría el riesgo.",
        "modelAnswer": "أنا عمري ما أوافق على العرض ده. / بنصحك تفكر كويس. / لو كان مكاني، كنت أتفادى المخاطرة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "aconsejar، el riesgo، recomendar",
        "modelAnswer": "ينصح / المخاطرة / يوصي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Si fuera yo, evitaría el riesgo. Podría salir mejor de lo esperado. Yo nunca aceptaría esa oferta.",
        "modelAnswer": "لو كان مكاني، كنت أتفادى المخاطرة. / يمكن يطلع أحسن من المتوقع. / أنا عمري ما أوافق على العرض ده."
      }
    }
  },
  "es-b2-u04": {
    "unitId": "es-b2-u04",
    "overview": "في وحدة «أساليب حياة» (Maneras de vivir)، الهدف إنك أقارن أنماط حياة مختلفة وأربط الأفكار بسلسلة منطقية. غطّينا القواعد الأساسية: Imperfecto de subjuntivo (repaso y contraste)؛ por vs para (repaso fino)؛ Oraciones de relativo con preposición؛ Conectores: en cambio, sin embargo, no obstante. وركّزنا على المفردات في محاور: أنماط الحياة، الاختيار، التخطيط. ومن الجمل اللي اتدربنا عليها «Aunque quisiera, no podría mudarme.» و«Trabajo para mantener el equilibrio.» و«En cambio, su vida es más tranquila.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Aunque quisiera, no podría mudarme. Trabajo para mantener el equilibrio. En cambio, su vida es más tranquila.",
        "modelAnswer": "رغم إني ممكن، مش هقدر أنتقل. / بشتغل عشان أافظ على التوازن. / عكس كده، حياته أهدى."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أنماط الحياة» باستخدام: Imperfecto de subjuntivo (repaso y contraste).",
        "prompt": "Aunque quisiera, no podría mudarme. Trabajo para mantener el equilibrio. En cambio, su vida es más tranquila.",
        "modelAnswer": "رغم إني ممكن، مش هقدر أنتقل. / بشتغل عشان أافظ على التوازن. / عكس كده، حياته أهدى."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el estilo، la estabilidad، el compromiso",
        "modelAnswer": "الأسلوب / الاستقرار / الالتزام"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "En cambio, su vida es más tranquila. Es alguien con quien vale la pena hablar. Aunque quisiera, no podría mudarme.",
        "modelAnswer": "عكس كده، حياته أهدى. / إنسان يستاهل الكلام معاه. / رغم إني ممكن، مش هقدر أنتقل."
      }
    }
  },
  "es-b2-u05": {
    "unitId": "es-b2-u05",
    "overview": "في وحدة «أماكن ساحرة» (Lugares con encanto)، الهدف إنك أصف الأماكن بأسلوب أدبي وأستعمل أفعال الإدراك والوصف بدقة. غطّينا القواعد الأساسية: Oraciones de relativo: que, quien, cuyo؛ Participio pasivo como adjetivo: la casa construida؛ Verbos de percepción: ver que, oír que + indicativo/subjuntivo. وركّزنا على المفردات في محاور: الأماكن، الوصف، الانطباع. ومن الجمل اللي اتدربنا عليها «Es un pueblo que conserva su encanto original.» و«La plaza, construida en el siglo XV, es única.» و«Vi a alguien que parecía perdido.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Es un pueblo que conserva su encanto original. La plaza, construida en el siglo XV, es única. Vi a alguien que parecía perdido.",
        "modelAnswer": "قرية بتحافظ على جمالها القديم. / الساحة المبنية في القرن ال15 فريدة. / شفت حد كان تايه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأماكن» باستخدام: Oraciones de relativo: que, quien, cuyo.",
        "prompt": "Es un pueblo que conserva su encanto original. La plaza, construida en el siglo XV, es única. Vi a alguien que parecía perdido.",
        "modelAnswer": "قرية بتحافظ على جمالها القديم. / الساحة المبنية في القرن ال15 فريدة. / شفت حد كان تايه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el encanto، el paraje، acantilado",
        "modelAnswer": "السحر / الموقع / الجرف"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Vi a alguien que parecía perdido. El lugar que visitamos fue inolvidable. Es un pueblo que conserva su encanto original.",
        "modelAnswer": "شفت حد كان تايه. / المكان اللي زرناه كان مش هينسى. / قرية بتحافظ على جمالها القديم."
      }
    }
  },
  "es-b2-u06": {
    "unitId": "es-b2-u06",
    "overview": "في وحدة «الخبرة هي اللي تهم» (Se valorará la experiencia)، الهدف إنك أكتب لغة إدارية موجزة وأصف العمليات والإجراءات بوضوح. غطّينا القواعد الأساسية: Voz pasiva y se impersonal en texto formal؛ Infinitivo compuesto: al haber terminado؛ Subjuntivo perfecto: es necesario que haya.... وركّزنا على المفردات في محاور: التوظيف، الإجراءات، اللغة الإدارية. ومن الجمل اللي اتدربنا عليها «Se valorará la experiencia previa.» و«Es necesario que hayas enviado la solicitud.» و«Al haber completado el trámite, recibirá respuesta.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Se valorará la experiencia previa. Es necesario que hayas enviado la solicitud. Al haber completado el trámite, recibirá respuesta.",
        "modelAnswer": "هتُقيَّم الخبرة السابقة. / لازم تكون أرسلت الطلب. / لما يخلص الإجراء، هيوصله رد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التوظيف» باستخدام: Voz pasiva y se impersonal en texto formal.",
        "prompt": "Se valorará la experiencia previa. Es necesario que hayas enviado la solicitud. Al haber completado el trámite, recibirá respuesta.",
        "modelAnswer": "هتُقيَّم الخبرة السابقة. / لازم تكون أرسلت الطلب. / لما يخلص الإجراء، هيوصله رد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el requisito، el currículum، la vacante",
        "modelAnswer": "الاشتراك / السيرة الذاتية / الوظيفة الشاغرة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Al haber completado el trámite, recibirá respuesta. Los requisitos aparecen en la convocatoria. Se valorará la experiencia previa.",
        "modelAnswer": "لما يخلص الإجراء، هيوصله رد. / الاشتراكات مكتوبة في الإعلان. / هتُقيَّم الخبرة السابقة."
      }
    }
  },
  "es-b2-u07": {
    "unitId": "es-b2-u07",
    "overview": "في وحدة «الجسم في حركة» (El cuerpo en movimiento)، الهدف إنك أصف الأفعال الجارية والمتزامنة بانسيابية وأربطها بالزمن. غطّينا القواعد الأساسية: Gerundio y adverbios de modo: diciendo, corriendo؛ mientras / al + infinitivo؛ Verbos pronominales: quejarse, fijarse. وركّزنا على المفردات في محاور: الحركة، الرياضة، الصحة. ومن الجمل اللي اتدربنا عليها «Mientras corro, escucho música.» و«Al calentar, evitas lesiones.» و«Me fijo mucho en mi postura.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Mientras corro, escucho música. Al calentar, evitas lesiones. Me fijo mucho en mi postura.",
        "modelAnswer": "وأنا بجري بسمع أغاني. / بالإحماء بتتجنب الإصابات. / بنتبه لوضعيتي جدًا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الحركة» باستخدام: Gerundio y adverbios de modo: diciendo, corriendo.",
        "prompt": "Mientras corro, escucho música. Al calentar, evitas lesiones. Me fijo mucho en mi postura.",
        "modelAnswer": "وأنا بجري بسمع أغاني. / بالإحماء بتتجنب الإصابات. / بنتبه لوضعيتي جدًا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el estiramiento، el esfuerzo، la respiración",
        "modelAnswer": "الإطالة / الجهد / التنفّس"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Me fijo mucho en mi postura. Sigue avanzando sin perder el ritmo. Mientras corro, escucho música.",
        "modelAnswer": "بنتبه لوضعيتي جدًا. / كمّل من غير ما تفقد الإيقاع. / وأنا بجري بسمع أغاني."
      }
    }
  },
  "es-b2-u08": {
    "unitId": "es-b2-u08",
    "overview": "في وحدة «قال إنه هيعملها» (Dijo que lo haría)، الهدف إنك أروي كلام منقول وأربط الجمل الزمنية والشرطية بدقة. غطّينا القواعد الأساسية: para + infinitivo o subjuntivo (finalidad)؛ Oraciones temporales: hasta que, tan pronto como؛ Se involuntario: se me olvidó. وركّزنا على المفردات في محاور: النقل، الوعد، الشرط الزمني. ومن الجمل اللي اتدربنا عليها «Dijo que lo haría la semana pasada.» و«Se me olvidó avisarles.» و«Hasta que no termine, no saldré.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Dijo que lo haría la semana pasada. Se me olvidó avisarles. Hasta que no termine, no saldré.",
        "modelAnswer": "قال إنه هيعملها الأسبوع اللي فات. / نسيت أبلغكم من غير قصد. / لما مخلصش، مش هخرج."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «النقل» باستخدام: para + infinitivo o subjuntivo (finalidad).",
        "prompt": "Dijo que lo haría la semana pasada. Se me olvidó avisarles. Hasta que no termine, no saldré.",
        "modelAnswer": "قال إنه هيعملها الأسبوع اللي فات. / نسيت أبلغكم من غير قصد. / لما مخلصش، مش هخرج."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "prometer، el plazo، olvidársele",
        "modelAnswer": "يعد / المهلة / يُنسى من غير قصد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Hasta que no termine, no saldré. Tan pronto como llegue, te llamo. Dijo que lo haría la semana pasada.",
        "modelAnswer": "لما مخلصش، مش هخرج. / أول ما أوصل، أكلّمك. / قال إنه هيعملها الأسبوع اللي فات."
      }
    }
  },
  "es-b2-u09": {
    "unitId": "es-b2-u09",
    "overview": "في وحدة «كده حصل» (Así pasó)، الهدف إنك أروي الماضي بتفاصيل مع التمييز بين الحالات والوقائع وأصف بدقة. غطّينا القواعد الأساسية: Imperfecto de subjuntivo vs indicativo en relato؛ Gerundio de causa: aburrido, se marchó؛ Posición del adjetivo y matices de significado؛ Marcadores de tiempo pasado. وركّزنا على المفردات في محاور: السرد، التفسير، التفاصيل. ومن الجمل اللي اتدربنا عليها «Si yo lo supiera, te lo contaría.» و«Aburrido, decidió marcharse.» و«Aquella noche pasó algo extraño.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Si yo lo supiera, te lo contaría. Aburrido, decidió marcharse. Aquella noche pasó algo extraño.",
        "modelAnswer": "لو كنت عارف، كنت حكيتهالك. / متضايق، قرر يمشي. / في الليلة دي حصل حاجة غريبة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السرد» باستخدام: Imperfecto de subjuntivo vs indicativo en relato.",
        "prompt": "Si yo lo supiera, te lo contaría. Aburrido, decidió marcharse. Aquella noche pasó algo extraño.",
        "modelAnswer": "لو كنت عارف، كنت حكيتهالك. / متضايق، قرر يمشي. / في الليلة دي حصل حاجة غريبة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el episodio، de repente، el trasfondo",
        "modelAnswer": "الحلقة/الواقعة / فجأة / الخلفية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Aquella noche pasó algo extraño. Mientras tanto, nadie se enteró. Si yo lo supiera, te lo contaría.",
        "modelAnswer": "في الليلة دي حصل حاجة غريبة. / في الوقت ده، حدش عرف. / لو كنت عارف، كنت حكيتهالك."
      }
    }
  },
  "es-b2-u10": {
    "unitId": "es-b2-u10",
    "overview": "في وحدة «قبل ما يفوت الأوان» (Antes de que sea tarde)، الهدف إنك أخطط لوقت محدد وأربط الشروط بنتائجها وأنسّق نصوصًا طويلة. غطّينا القواعد الأساسية: Subjuntivo perfecto: antes de que hayas...؛ Conectores temporales: antes de que, en cuanto, mientras tanto؛ Cohesión textual: por un lado, en definitiva. وركّزنا على المفردات في محاور: الاستعجال، التنسيق، التخطيط. ومن الجمل اللي اتدربنا عليها «Antes de que se acabe el plazo, envía el informe.» و«En cuanto tenga noticias, te aviso.» و«Por un lado es arriesgado; en definitiva, vale la pena.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Antes de que se acabe el plazo, envía el informe. En cuanto tenga noticias, te aviso. Por un lado es arriesgado; en definitiva, vale la pena.",
        "modelAnswer": "قبل ما تخلص المهلة، أرسل التقرير. / أول ما أعرف حاجة، أبلّغك. / من ناحية مخاطرة، بس في الآخر تستاهل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاستعجال» باستخدام: Subjuntivo perfecto: antes de que hayas....",
        "prompt": "Antes de que se acabe el plazo, envía el informe. En cuanto tenga noticias, te aviso. Por un lado es arriesgado; en definitiva, vale la pena.",
        "modelAnswer": "قبل ما تخلص المهلة، أرسل التقرير. / أول ما أعرف حاجة، أبلّغك. / من ناحية مخاطرة، بس في الآخر تستاهل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la urgencia، el retraso، el recordatorio",
        "modelAnswer": "الاستعجال / التأخير / التذكير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Por un lado es arriesgado; en definitiva, vale la pena. Mientras tanto, sigue preparando todo. Antes de que se acabe el plazo, envía el informe.",
        "modelAnswer": "من ناحية مخاطرة، بس في الآخر تستاهل. / في الوقت ده، كمّل جاهز كل حاجة. / قبل ما تخلص المهلة، أرسل التقرير."
      }
    }
  },
  "es-b2-u11": {
    "unitId": "es-b2-u11",
    "overview": "في وحدة «الشغل والحياة» (Vivir para trabajarse)، الهدف إنك أناقش معنى العمل وأعبّر عن التنازل والإعتراف بأسلوب ناضج. غطّينا القواعد الأساسية: Concesivos: a pesar de, por mucho que؛ Reformulación y ejemplificación: es decir, a modo de ejemplo؛ Infinitivo con sujeto: es difícil vivir así. وركّزنا على المفردات في محاور: العمل، التنازل، المعنى. ومن الجمل اللي اتدربنا عليها «A pesar de las dificultades, siguió adelante.» و«Por mucho que trabaje, nunca alcanza.» و«Es decir, buscamos más sentido.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "A pesar de las dificultades, siguió adelante. Por mucho que trabaje, nunca alcanza. Es decir, buscamos más sentido.",
        "modelAnswer": "رغم الصعوبات، كمّل. / مهما اشتغل، دايمًا مش واصل. / يعني، بندور على معنى أكتر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العمل» باستخدام: Concesivos: a pesar de, por mucho que.",
        "prompt": "A pesar de las dificultades, siguió adelante. Por mucho que trabaje, nunca alcanza. Es decir, buscamos más sentido.",
        "modelAnswer": "رغم الصعوبات، كمّل. / مهما اشتغل، دايمًا مش واصل. / يعني، بندور على معنى أكتر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el jornal، la productividad، el propósito",
        "modelAnswer": "أجر اليوم / الإنتاجية / الغاية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Es decir, buscamos más sentido. Vive para trabajar, no al revés. A pesar de las dificultades, siguió adelante.",
        "modelAnswer": "يعني، بندور على معنى أكتر. / عايش عشان يشتغل، مش العكس. / رغم الصعوبات، كمّل."
      }
    }
  },
  "es-b2-u12": {
    "unitId": "es-b2-u12",
    "overview": "في وحدة «لو كنتش أعرف» (Como no lo sabía…)، الهدف إنك أربط الأسباب بنتائجها وأستعمل التراكيب المركّبة في مواقف يومية. غطّينا القواعد الأساسية: Subjuntivo perfecto y condicional compuesto؛ Doble pronombre: se lo dije؛ Causa-consecuencia: dado que, por lo tanto. وركّزنا على المفردات في محاور: السبب والنتيجة، التراكيب المركّبة، المفاجأة. ومن الجمل اللي اتدربنا عليها «Si lo hubiera sabido, te lo habría dicho.» و«Se lo explicó todo de una vez.» و«Dado que nadie avisó, fallamos.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Si lo hubiera sabido, te lo habría dicho. Se lo explicó todo de una vez. Dado que nadie avisó, fallamos.",
        "modelAnswer": "لو كنت عارف، كنت قلتلك. / شرحهاله كله مرة واحدة. / محدش بلّغ، فالبنجح."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السبب والنتيجة» باستخدام: Subjuntivo perfecto y condicional compuesto.",
        "prompt": "Si lo hubiera sabido, te lo habría dicho. Se lo explicó todo de una vez. Dado que nadie avisó, fallamos.",
        "modelAnswer": "لو كنت عارف، كنت قلتلك. / شرحهاله كله مرة واحدة. / محدش بلّغ، فالبنجح."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el descuido، la consecuencia، darse cuenta",
        "modelAnswer": "الإهمال / النتيجة / يدرك"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Dado que nadie avisó, fallamos. Por lo tanto, hay que revisar todo. Si lo hubiera sabido, te lo habría dicho.",
        "modelAnswer": "محدش بلّغ، فالبنجح. / علشان كده، لازم نراجع كل حاجة. / لو كنت عارف، كنت قلتلك."
      }
    }
  },
  "es-c1-u01": {
    "unitId": "es-c1-u01",
    "overview": "في وحدة «الابتسامة والأداء» (¡Qué gracia! Comienza el espectáculo)، الهدف إنك أميّز بين ser وestar بدقّة وأروي الماضي وأستعمل الماضي في السرد بأسلوب طبيعي. غطّينا القواعد الأساسية: Contraste ser/estar en descripciones؛ Voz pasiva: se considera que... / es considerado por...؛ Presente histórico en relato y crónica؛ Pasado compuesto del sistema temporal: condicional como pasado. وركّزنا على المفردات في محاور: التمييز، السرد، التقييم. ومن الجمل اللي اتدربنا عليها «La película fue considerada un éxito.» و«El público estalla en aplausos cuando ella entra.» و«Si lo hubiera sabido, habría actuado de otro modo.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "La película fue considerada un éxito. El público estalla en aplausos cuando ella entra. Si lo hubiera sabido, habría actuado de otro modo.",
        "modelAnswer": "الفيلم اتعدّ نجاح. / الجمهور يصفّق بجنون أول ما تدخل. / لو كنت عارف، كنت اتصرفت بشكل تاني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التمييز» باستخدام: Contraste ser/estar en descripciones.",
        "prompt": "La película fue considerada un éxito. El público estalla en aplausos cuando ella entra. Si lo hubiera sabido, habría actuado de otro modo.",
        "modelAnswer": "الفيلم اتعدّ نجاح. / الجمهور يصفّق بجنون أول ما تدخل. / لو كنت عارف، كنت اتصرفت بشكل تاني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el matiz، el gesto، el registro",
        "modelAnswer": "التلوين الدقيق / الإيماءة / السجل/النبرة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Si lo hubiera sabido, habría actuado de otro modo. Hay una diferencia sutil entre estar harto y ser hartado. La película fue considerada un éxito.",
        "modelAnswer": "لو كنت عارف، كنت اتصرفت بشكل تاني. / في فرق دقيق بين إنك زهقت ومحدش بيستنزفك. / الفيلم اتعدّ نجاح."
      }
    }
  },
  "es-c1-u02": {
    "unitId": "es-c1-u02",
    "overview": "في وحدة «السعادة بأرخص سعر» (Felicidad a buen precio)، الهدف إنك أعبّر عن المشاعر العميقة وأُصدر أوامر لبقة وأستعمل ضمائر المفعول المزدوجة بانسيابية. غطّينا القواعد الأساسية: Oraciones sustantivas: me alegra que... + subjuntivo؛ ojalá + subjuntivo (imposible/deseo)؛ Imperativo con doble pronombre: dímelo, démelo؛ Contraste gustar/encantar/caer bien a nivel fino. وركّزنا على المفردات في محاور: المشاعر، القيم، التقييم. ومن الجمل اللي اتدربنا عليها «Me alegra mucho que hayas venido.» و«Ojalá pudiera quedarme más tiempo.» و«Pásame el periódico, por favor.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Me alegra mucho que hayas venido. Ojalá pudiera quedarme más tiempo. Pásame el periódico, por favor.",
        "modelAnswer": "فرحت جدًا إنك جيت. / يا ريتني أقدر أفضل أكتر. / ممّعاي الجورنال لو سمحت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المشاعر» باستخدام: Oraciones sustantivas: me alegra que... + subjuntivo.",
        "prompt": "Me alegra mucho que hayas venido. Ojalá pudiera quedarme más tiempo. Pásame el periódico, por favor.",
        "modelAnswer": "فرحت جدًا إنك جيت. / يا ريتني أقدر أفضل أكتر. / ممّعاي الجورنال لو سمحت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la bienaventuranza، el contento، el atractivo",
        "modelAnswer": "السعادة الغامرة / السرور / الجاذبية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Pásame el periódico, por favor. La felicidad no tiene precio, pero tiene condiciones. Me alegra mucho que hayas venido.",
        "modelAnswer": "ممّعاي الجورنال لو سمحت. / السعادة ملهاش سعر، بس ليها شروط. / فرحت جدًا إنك جيت."
      }
    }
  },
  "es-c1-u03": {
    "unitId": "es-c1-u03",
    "overview": "في وحدة «الخيال والذاكرة» (Imaginar y recordar)، الهدف إنك أُنَوّع بين أسلوب السرد والوصف وأستعمل أدوات الربط ونبرات الخطاب المختلفة. غطّينا القواعد الأساسية: Conectores temporales y modales: en cuanto a, a medida de que؛ Comparaciones no reales: como si... fuera؛ Registro formal vs informal: sería preciso / habría que؛ Concesivos: pese a lo cual, no obstante. وركّزنا على المفردات في محاور: الخيال، الذاكرة، أسلوب الخطاب. ومن الجمل اللي اتدربنا عليها «A medida de que envejecemos, la memoria cambia.» و«Hablaba como si lo hubiera vivido él mismo.» و«Sería preciso revisar el archivo antes de opinar.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "A medida de que envejecemos, la memoria cambia. Hablaba como si lo hubiera vivido él mismo. Sería preciso revisar el archivo antes de opinar.",
        "modelAnswer": "كل ما بيكبر سنّنا، الذاكرة بيتغيّر. / بيتكلم كأنه عاش الحكاية بنفسه. / من الأهم رجوع الأرشيف قبل التقييم."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الخيال» باستخدام: Conectores temporales y modales: en cuanto a, a medida de que.",
        "prompt": "A medida de que envejecemos, la memoria cambia. Hablaba como si lo hubiera vivido él mismo. Sería preciso revisar el archivo antes de opinar.",
        "modelAnswer": "كل ما بيكبر سنّنا، الذاكرة بيتغيّر. / بيتكلم كأنه عاش الحكاية بنفسه. / من الأهم رجوع الأرشيف قبل التقييم."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la ensoñación، el recuerdo، el espejismo",
        "modelAnswer": "الحُلم اليقظ / الذكرى / السراب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sería preciso revisar el archivo antes de opinar. Pese a lo cual, mantuvo su postura. A medida de que envejecemos, la memoria cambia.",
        "modelAnswer": "من الأهم رجوع الأرشيف قبل التقييم. / ومع ذلك، ثبّت موقفه. / كل ما بيكبر سنّنا، الذاكرة بيتغيّر."
      }
    }
  },
  "es-c1-u04": {
    "unitId": "es-c1-u04",
    "overview": "في وحدة «أعد صياغة الكلام» (Reducir, reutilizar, repetir)، الهدف إنك أُعيد صياغة كلام الآخرين بدقّة وأستعمل جمل الوصف الموصولي في سياقات معقّدة. غطّينا القواعد الأساسية: Oraciones de relativo con indicativo y subjuntivo: el que / quienquiera que؛ Estilo indirecto y transformaciones: aseguró que...؛ Consecutivos: tanto... que, tan... como para que. وركّزنا على المفردات في محاور: إعادة الصياغة، الوصف، الإقناع. ومن الجمل اللي اتدربنا عليها «Quienquiera que haya redactado esto, no entiende el tema.» و«Aseguró que el dato era verificable.» و«El informe es tan denso que pocos lo terminan.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Quienquiera que haya redactado esto, no entiende el tema. Aseguró que el dato era verificable. El informe es tan denso que pocos lo terminan.",
        "modelAnswer": "مين ما كان كتب ده، مش فاهم الموضوع. / أكّد إن المعلومة قابلة للتحقّق. / التقرير طويل لدرجة إن قليلين بيخلّصوه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «إعادة الصياغة» باستخدام: Oraciones de relativo con indicativo y subjuntivo: el que / quienquiera que.",
        "prompt": "Quienquiera que haya redactado esto, no entiende el tema. Aseguró que el dato era verificable. El informe es tan denso que pocos lo terminan.",
        "modelAnswer": "مين ما كان كتب ده، مش فاهم الموضوع. / أكّد إن المعلومة قابلة للتحقّق. / التقرير طويل لدرجة إن قليلين بيخلّصوه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el residuo، el reciclaje، el refrán",
        "modelAnswer": "المخلّف / إعادة التدوير / المثل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "El informe es tan denso que pocos lo terminan. Es una idea que merece la pena defender. Quienquiera que haya redactado esto, no entiende el tema.",
        "modelAnswer": "التقرير طويل لدرجة إن قليلين بيخلّصوه. / فكرة تستاهل الدفاع عنها. / مين ما كان كتب ده، مش فاهم الموضوع."
      }
    }
  },
  "es-c1-u05": {
    "unitId": "es-c1-u05",
    "overview": "في وحدة «أحلام وواقع» (Sueños y realidades)، الهدف إنك أُناقش قضايا أخلاقية ومالية بأسلوب استدلالي وأربط الأسباب بنتائجها بدقّة. غطّينا القواعد الأساسية: Futuro y condicional de probabilidad: habrá / sería؛ Condicionales complejas: siempre que, solo si, con tal de que؛ Clausulas de finalidad: para que + subjuntivo؛ Por vs para en nivel avanzado: por lo que respecta a. وركّزنا على المفردات في محاور: الأخلاق، المال، الاستدلال. ومن الجمل اللي اتدربنا عليها «Habrá un debate sobre los límites del capital.» و«Solo si hay transparencia, el proyecto funciona.» و«Lo hice para que el equipo entendiera el riesgo.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Habrá un debate sobre los límites del capital. Solo si hay transparencia, el proyecto funciona. Lo hice para que el equipo entendiera el riesgo.",
        "modelAnswer": "هيبقى فيه نقاش عن حدود رأس المال. / بس لو في شفافية، المشروع بينجح. / عملتها عشان الفريق يفهم المخاطرة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأخلاق» باستخدام: Futuro y condicional de probabilidad: habrá / sería.",
        "prompt": "Habrá un debate sobre los límites del capital. Solo si hay transparencia, el proyecto funciona. Lo hice para que el equipo entendiera el riesgo.",
        "modelAnswer": "هيبقى فيه نقاش عن حدود رأس المال. / بس لو في شفافية، المشروع بينجح. / عملتها عشان الفريق يفهم المخاطرة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la ética، el beneficio، el capital",
        "modelAnswer": "الأخلاق / الربح / رأس المال"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Lo hice para que el equipo entendiera el riesgo. Por lo que respecta al dinero, soy cauto. Habrá un debate sobre los límites del capital.",
        "modelAnswer": "عملتها عشان الفريق يفهم المخاطرة. / بالنسبة للفلس، أنا محترس. / هيبقى فيه نقاش عن حدود رأس المال."
      }
    }
  },
  "es-c1-u06": {
    "unitId": "es-c1-u06",
    "overview": "في وحدة «نقاش حرّ C1» (Debate libre C1)، الهدف إنك أُدير نقاشًا حرًّا بأسلوب متمكّن: أوصل لأفكاري بدقّة وأستمع وأستأنس وأستدير بلباقة. غطّينا القواعد الأساسية: Estructuras de apertura y cierre en debate: en primer lugar, cabe señalar؛ Atenuación: en cierto modo, hasta cierto punto؛ Discurso enlazado: encadenar ideas sin marcadores blandos. وركّزنا على المفردات في محاور: الإقناع، التسيير، الاستماع. ومن الجمل اللي اتدربنا عليها «Cabe señalar que el dato no es concluyente.» و«Hasta cierto punto estoy de acuerdo contigo.» و«¿Me permites replicar un instante?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Cabe señalar que el dato no es concluyente. Hasta cierto punto estoy de acuerdo contigo. ¿Me permites replicar un instante?",
        "modelAnswer": "ينفع نقول إن المعلومة مش حاسمة. / لحد درجة معينة متفق معاك. / تسمحلي أردّ لحظة؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإقناع» باستخدام: Estructuras de apertura y cierre en debate: en primer lugar, cabe señalar.",
        "prompt": "Cabe señalar que el dato no es concluyente. Hasta cierto punto estoy de acuerdo contigo. ¿Me permites replicar un instante?",
        "modelAnswer": "ينفع نقول إن المعلومة مش حاسمة. / لحد درجة معينة متفق معاك. / تسمحلي أردّ لحظة؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el argumento، la réplica، el consenso",
        "modelAnswer": "الحجة / الردّ / التوافق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Me permites replicar un instante? En síntesis, la propuesta es viable. Cabe señalar que el dato no es concluyente.",
        "modelAnswer": "تسمحلي أردّ لحظة؟ / باختصار، الاقتراح واقعي. / ينفع نقول إن المعلومة مش حاسمة."
      }
    }
  },
  "es-c2-u01": {
    "unitId": "es-c2-u01",
    "overview": "في وحدة «التعليم والإحساس» (Enseñar y sentir)، الهدف إنك أُميّز دلالات se وlo بدقّة وأستعمل صيغة المستقبل في النصوص التنظيمية وأضبط إيقاع الجملة. غطّينا القواعد الأساسية: Valores de se y lo: se dice lo mismo / lo que se dice؛ Futuro en textos normativos: se requerirá, se informará؛ Posición del adjetivo y su efecto de sentido؛ Marcadores intensificadores y atenuadores + colocaciones. وركّزنا على المفردات في محاور: التعليم، التنظيم، الدلالة. ومن الجمل اللي اتدربنا عليها «Se requerirá una validación previa del documento.» و«Lo que se dice aquí no siempre es lo que se piensa.» و«El problema, grave por cierto, tiene solución.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Se requerirá una validación previa del documento. Lo que se dice aquí no siempre es lo que se piensa. El problema, grave por cierto, tiene solución.",
        "modelAnswer": "هيتم طلب توثيق مسبق للمستند. / اللي اتقال هنا مش دايمًا اللي في البال. / المشكلة، خطيرة على فكرة، ليها حل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعليم» باستخدام: Valores de se y lo: se dice lo mismo / lo que se dice.",
        "prompt": "Se requerirá una validación previa del documento. Lo que se dice aquí no siempre es lo que se piensa. El problema, grave por cierto, tiene solución.",
        "modelAnswer": "هيتم طلب توثيق مسبق للمستند. / اللي اتقال هنا مش دايمًا اللي في البال. / المشكلة، خطيرة على فكرة، ليها حل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la enseñanza، el contenido، el efecto",
        "modelAnswer": "التعليم / المحتوى / الأثر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "El problema, grave por cierto, tiene solución. Es una idea muy difundida, aunque poco contrastada. Se requerirá una validación previa del documento.",
        "modelAnswer": "المشكلة، خطيرة على فكرة، ليها حل. / فكرة شائعة جدًا، رغم إنها قليلة التحقّق. / هيتم طلب توثيق مسبق للمستند."
      }
    }
  },
  "es-c2-u02": {
    "unitId": "es-c2-u02",
    "overview": "في وحدة «كلمات ناجحة» (Palabras con éxito)، الهدف إنك أكتب بنبرة مقنعة وأربط الأفكار بأدوات ربط عالية المستوى وأستعمل الزمن الماضي بظلاله المختلفة. غطّينا القواعد الأساسية: Adverbios cortos y enfáticos: ya, aún, apenas؛ Conectores argumentativos: en virtud de, en aras de؛ Preposiciones regidas por verbo/ sustantivo: insistir en, a pesar de؛ Pretérito imperfecto narrativo vs semántica verbal + metáfora. وركّزنا على المفردات في محاور: الإقناع، الزمن، الأسلوب. ومن الجمل اللي اتدربنا عليها «Apenas si se percibe el cambio.» و«En virtud de los acuerdos, se aplazó la sesión.» و«Insistió en que el relato era fiel a los hechos.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Apenas si se percibe el cambio. En virtud de los acuerdos, se aplazó la sesión. Insistió en que el relato era fiel a los hechos.",
        "modelAnswer": "بالكاد تحس بالتغيير. / بناءً على الاتفاقات، اتأجّلت الجلسة. / اصرّ إن الرواية وفيقة للحقائق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإقناع» باستخدام: Adverbios cortos y enfáticos: ya, aún, apenas.",
        "prompt": "Apenas si se percibe el cambio. En virtud de los acuerdos, se aplazó la sesión. Insistió en que el relato era fiel a los hechos.",
        "modelAnswer": "بالكاد تحس بالتغيير. / بناءً على الاتفاقات، اتأجّلت الجلسة. / اصرّ إن الرواية وفيقة للحقائق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el adverbio، la contundencia، el matiz temporal",
        "modelAnswer": "ظرف / الحسم / الفارق الزمني"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Insistió en que el relato era fiel a los hechos. El tiempo, cuando se narra, se deforma. Apenas si se percibe el cambio.",
        "modelAnswer": "اصرّ إن الرواية وفيقة للحقائق. / الوقت، لما يتحكى، بيتلوّى. / بالكاد تحس بالتغيير."
      }
    }
  },
  "es-c2-u03": {
    "unitId": "es-c2-u03",
    "overview": "في وحدة «تصدّق ولا تصدّق» (Creer o no creer)، الهدف إنك أُعبّر عن درجات اليقين والشكّ بأسلوب مرن وأستعمل الاستفهام البلاغي وأبني الحجاج بذكاء. غطّينا القواعد الأساسية: Marcadores de certeza: sin duda, desde luego, es probable que؛ Contraste indicativo/subjuntivo tras epistémicos؛ Estructuras coloquiales cultas y comparativas con subjuntivo؛ Preguntas retóricas en argumentación. وركّزنا على المفردات في محاور: اليقين، الشكّ، البلاغة. ومن الجمل اللي اتدربنا عليها «Sin duda, el dato confirma la hipótesis.» و«Es probable que la versión oficial cambie.» و«¿Acaso alguien esperaba otro resultado?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Sin duda, el dato confirma la hipótesis. Es probable que la versión oficial cambie. ¿Acaso alguien esperaba otro resultado?",
        "modelAnswer": "من غير شك، المعلومة بتؤكّد الفرضية. / من المحتمل النسخة الرسمية تتغيّر. / في حد كان متوقع نتيجة تانية؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «اليقين» باستخدام: Marcadores de certeza: sin duda, desde luego, es probable que.",
        "prompt": "Sin duda, el dato confirma la hipótesis. Es probable que la versión oficial cambie. ¿Acaso alguien esperaba otro resultado?",
        "modelAnswer": "من غير شك، المعلومة بتؤكّد الفرضية. / من المحتمل النسخة الرسمية تتغيّر. / في حد كان متوقع نتيجة تانية؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la certeza، la duda، el escepticismo",
        "modelAnswer": "القاطع / الشك / التشكّك"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "¿Acaso alguien esperaba otro resultado? A buen seguro no lo diría en público. Sin duda, el dato confirma la hipótesis.",
        "modelAnswer": "في حد كان متوقع نتيجة تانية؟ / مقطوع مش هيقوله قدام الناس. / من غير شك، المعلومة بتؤكّد الفرضية."
      }
    }
  },
  "es-c2-u04": {
    "unitId": "es-c2-u04",
    "overview": "في وحدة «علم وقانون» (Ciencia y ley)، الهدف إنك أكتب بنبرة رسمية دقيقة وأستعمل التراكيب التفسيرية وأضبط استعمال المضارع التام في السياقات القانونية. غطّينا القواعد الأساسية: Prefijos y reformuladores explicativos: esto es, en otros términos؛ Consecutivos con subjuntivo: con lo cual, de ahí que + subj؛ Usos del gerundio en lenguaje jurídico: consta adjuntando؛ Lenguaje administrativo: conviene, procede, queda constancia. وركّزنا على المفردات في محاور: العلم، القانون، اللغة الرسمية. ومن الجمل اللي اتدربنا عليها «De ahí que el tribunal haya estimado el recurso.» و«Con lo cual, queda descartada la hipótesis inicial.» و«Consta adjuntando la documentación requerida.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "De ahí que el tribunal haya estimado el recurso. Con lo cual, queda descartada la hipótesis inicial. Consta adjuntando la documentación requerida.",
        "modelAnswer": "علشان كده المحكمة قبّلت الطعن. / وبكده، اتسحبت الفرضية الأولية. / مذكور بضمّ المستندات المطلوبة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العلم» باستخدام: Prefijos y reformuladores explicativos: esto es, en otros términos.",
        "prompt": "De ahí que el tribunal haya estimado el recurso. Con lo cual, queda descartada la hipótesis inicial. Consta adjuntando la documentación requerida.",
        "modelAnswer": "علشان كده المحكمة قبّلت الطعن. / وبكده، اتسحبت الفرضية الأولية. / مذكور بضمّ المستندات المطلوبة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "el expediente، el precepto، la evidencia",
        "modelAnswer": "الملف القضائي / النصّ التنظيمي / الدليل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Consta adjuntando la documentación requerida. Procede iniciar el trámite antes del plazo. De ahí que el tribunal haya estimado el recurso.",
        "modelAnswer": "مذكور بضمّ المستندات المطلوبة. / لازم نبدأ الإجراء قبل المهلة. / علشان كده المحكمة قبّلت الطعن."
      }
    }
  },
  "es-c2-u05": {
    "unitId": "es-c2-u05",
    "overview": "في وحدة «اللسان ولغته» (Darle a la lengua)، الهدف إنك أُعبّر عن التلطيف والتشديد وأنوع بين التسجيلات اللغوية وأستعمل صيغ التوكيد النادرة. غطّينا القواعد الأساسية: Cortesía y atenuación: si no es mucha molestia, cabe destacar؛ Estructuras de énfasis: lo que más... es que..., en lo que va؛ Masculino genérico no sexista y sustantivación؛ Pretérito anterior y negación enfática: ni siquiera. وركّزنا على المفردات في محاور: اللباقة، التسجيلات، التشديد. ومن الجمل اللي اتدربنا عليها «Si no es mucha molestia, podría repetirlo.» و«Lo que más llama la atención es el silencio.» و«Ni siquiera se mencionó el coste.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Si no es mucha molestia, podría repetirlo. Lo que más llama la atención es el silencio. Ni siquiera se mencionó el coste.",
        "modelAnswer": "لو مش كتير إزعاج، تقدر تعيد. / أكتر حاجة بتلفت النظر هو الصمت. / ولا حتى اتكلموا عن التكلفة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «اللباقة» باستخدام: Cortesía y atenuación: si no es mucha molestia, cabe destacar.",
        "prompt": "Si no es mucha molestia, podría repetirlo. Lo que más llama la atención es el silencio. Ni siquiera se mencionó el coste.",
        "modelAnswer": "لو مش كتير إزعاج، تقدر تعيد. / أكتر حاجة بتلفت النظر هو الصمت. / ولا حتى اتكلموا عن التكلفة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la cortesía، la fórmula، el ademán",
        "modelAnswer": "اللباقة / الصيغة / الإيماءة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ni siquiera se mencionó el coste. Cabe destacar que el estudio es pionero. Si no es mucha molestia, podría repetirlo.",
        "modelAnswer": "ولا حتى اتكلموا عن التكلفة. / ملاحظة مهمة إن الدراسة رائدة. / لو مش كتير إزعاج، تقدر تعيد."
      }
    }
  },
  "es-c2-u06": {
    "unitId": "es-c2-u06",
    "overview": "في وحدة «كلام عالي المستوى» (Conversación de alto niveau)، الهدف إنك أُدير حوارًا متمكّنًا في مواضيع متشابكة: ألخّص، أنقل، وأستأنس بلغة تُحسَب لأعلى مستوى. غطّينا القواعد الأساسية: Síntesis oral y reencuadre del discurso del otro؛ Matices de evidencialidad: según parece, por lo que se ve؛ Imperfecto de cortesía en narración y matización final. وركّزنا على المفردات في محاور: التسيير، التركيب، الثقة. ومن الجمل اللي اتدربنا عليها «Según parece, la tendencia se mantiene.» و«Si me permites, voy a reencuadrar la pregunta.» و«Por lo que se ve, aún hay margen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Según parece, la tendencia se mantiene. Si me permites, voy a reencuadrar la pregunta. Por lo que se ve, aún hay margen.",
        "modelAnswer": "على ما يبدو، الاتجاه مستمر. / إذا سمحت، هعيد تأطير السؤال. / من اللي باين، لسه في هامش."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التسيير» باستخدام: Síntesis oral y reencuadre del discurso del otro.",
        "prompt": "Según parece, la tendencia se mantiene. Si me permites, voy a reencuadrar la pregunta. Por lo que se ve, aún hay margen.",
        "modelAnswer": "على ما يبدو، الاتجاه مستمر. / إذا سمحت، هعيد تأطير السؤال. / من اللي باين، لسه في هامش."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la síntesis، el encuadre، la cordialidad",
        "modelAnswer": "التركيب / التأطير / الودّ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Por lo que se ve, aún hay margen. Dicho esto, creo que cerramos bien. Según parece, la tendencia se mantiene.",
        "modelAnswer": "من اللي باين، لسه في هامش. / اللي اتقال، أعتقد خلّصنا حلو. / على ما يبدو، الاتجاه مستمر."
      }
    }
  }
};
