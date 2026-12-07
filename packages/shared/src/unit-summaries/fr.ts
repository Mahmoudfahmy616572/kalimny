// مولّد تلقائياً من الـ syllabus (scripts/generate-unit-summaries.mjs).
// المحتوى الأجنبي كله مأخوذ من جمل/مفردات الـ syllabus الصحيحة؛
// والـ overview بالعربي مبني من عنوان وقواعد ومحاور الوحدة. بيانات ثابتة.
import type { UnitHandAuthored } from "../unit-summary/types";

export const UNIT_SUMMARY_FR: Record<string, UnitHandAuthored> = {
  "fr-a1-u01": {
    "unitId": "fr-a1-u01",
    "overview": "في وحدة «التحيات والتعريف بالنفس» (Bonjour, je m'appelle...)، الهدف إنك أقدر أحيّي حد بأدب (Bonjour/Bonsoir)، أعرّف بنفسي، وأسأل عن الاسم والبلد. غطّينا القواعد الأساسية: verbe être: je suis, tu es, il est, elle est؛ présent simple: je m'appelle, j'habite, je viens؛ pronoms sujets: je, tu, il, elle, nous, vous. وركّزنا على المفردات في محاور: التحيات، الاسم والبلد، الوداع. ومن الجمل اللي اتدربنا عليها «Bonjour, je m'appelle Sara.» و«Comment tu t'appelles ?» و«Je viens d'Égypte.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Bonjour, je m'appelle Sara. Comment tu t'appelles ? Je viens d'Égypte.",
        "modelAnswer": "أهلاً، اسمي سارة. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحيات» باستخدام: verbe être: je suis, tu es, il est, elle est.",
        "prompt": "Bonjour, je m'appelle Sara. Comment tu t'appelles ? Je viens d'Égypte.",
        "modelAnswer": "أهلاً، اسمي سارة. / اسمك إيه؟ (غير رسمية) / أنا من مصر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "bonjour، bonsoir، salut",
        "modelAnswer": "صباح الخير/أهلاً / مساء الخير / هاي (غير رسمية)"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je viens d'Égypte. Enchanté ! Au revoir, à bientôt !",
        "modelAnswer": "أنا من مصر. / تشرّفت! / مع السلامة، أراك قريباً!"
      }
    }
  },
  "fr-a1-u02": {
    "unitId": "fr-a1-u02",
    "overview": "في وحدة «الأرقام والوقت» (Quelle heure est-il ?)، الهدف إنك أقدر أقول الأرقام من 0 لـ100، وأسأل وأقول الوقت، وأسمي أيام الأسبوع. غطّينا القواعد الأساسية: nombres 0–100؛ Quelle heure est-il ? — Il est ... heures / ... heures et demie؛ à + heure, le + jour de la semaine. وركّزنا على المفردات في محاور: الأرقام، الساعة، أيام الأسبوع والتواريخ. ومن الجمل اللي اتدربنا عليها «Quelle heure est-il ?» و«Il est trois heures.» و«Il est huit heures et demie.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Quelle heure est-il ? Il est trois heures. Il est huit heures et demie.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة تمانية ونص."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأرقام» باستخدام: nombres 0–100.",
        "prompt": "Quelle heure est-il ? Il est trois heures. Il est huit heures et demie.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة تمانية ونص."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'heure، la minute، aujourd'hui",
        "modelAnswer": "الساعة/الوقت / دقيقة / النهارده"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il est huit heures et demie. Aujourd'hui, c'est lundi. Mon anniversaire est vendredi.",
        "modelAnswer": "الساعة تمانية ونص. / النهارده يوم الاثنين. / عيد ميلادي يوم الجمعة."
      }
    }
  },
  "fr-a1-u03": {
    "unitId": "fr-a1-u03",
    "overview": "في وحدة «العائلة والأصدقاء» (Voici ma famille)، الهدف إنك أقدر أعرّف أفراد العائلة، وأوصفهم بصفات بسيطة، وأسأل عن السن. غطّينا القواعد الأساسية: verbe avoir: j'ai ... ans؛ possessifs: mon, ma, mes, ton, ta؛ adjectifs: grand, petit, jeune, vieux, drôle. وركّزنا على المفردات في محاور: أفراد العائلة، الأصدقاء، الوصف البسيط. ومن الجمل اللي اتدربنا عليها «Voici ma sœur.» و«J'ai deux frères.» و«Elle est grande et drôle.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Voici ma sœur. J'ai deux frères. Elle est grande et drôle.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أفراد العائلة» باستخدام: verbe avoir: j'ai ... ans.",
        "prompt": "Voici ma sœur. J'ai deux frères. Elle est grande et drôle.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la mère، le père، la sœur",
        "modelAnswer": "أم / أب / أخت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Elle est grande et drôle. Quel âge a-t-elle ? C'est mon meilleur ami.",
        "modelAnswer": "هي طويلة ومضحكة. / عندها كام سنة؟ / ده أعز أصحابي."
      }
    }
  },
  "fr-a1-u04": {
    "unitId": "fr-a1-u04",
    "overview": "في وحدة «الأكل والشرب» (Je voudrais un café)، الهدف إنك أقدر أطلب أكل وشرب بأدب، وأقول بحب إيه ومش بحب إيه. غطّينا القواعد الأساسية: présent: je veux, j'aime, je ne mange pas؛ vouloir / aimer + nom؛ partitifs: un peu de, pas de, du, de la؛ Je voudrais ..., s'il vous plaît. وركّزنا على المفردات في محاور: أكل البيت والمطعم، المشروبات، الإفطار والعشاء. ومن الجمل اللي اتدربنا عليها «Je voudrais un café, s'il vous plaît.» و«Tu manges quoi ?» و«J'aime beaucoup le fromage.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je voudrais un café, s'il vous plaît. Tu manges quoi ? J'aime beaucoup le fromage.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أكل البيت والمطعم» باستخدام: présent: je veux, j'aime, je ne mange pas.",
        "prompt": "Je voudrais un café, s'il vous plaît. Tu manges quoi ? J'aime beaucoup le fromage.",
        "modelAnswer": "أريد قهوة من فضلك. / بتاكل إيه؟ / بحب الجبنة أوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le pain، l'eau، le fromage",
        "modelAnswer": "عيش/خبز / مية / جبنة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "J'aime beaucoup le fromage. Je ne bois pas de thé. Le dîner est prêt !",
        "modelAnswer": "بحب الجبنة أوي. / بشربشاي. / العشا جاهز!"
      }
    }
  },
  "fr-a1-u05": {
    "unitId": "fr-a1-u05",
    "overview": "في وحدة «الطقس والملابس» (Il fait beau)، الهدف إنك أقدر أقول إيه حالة الطقس، وأوصف اللي لابسه دلوقتي. غطّينا القواعد الأساسية: il fait + adjectif: il fait froid / il fait chaud؛ verbe porter: je porte, tu portes؛ adjectifs: beau, mauvais, chaud, froid. وركّزنا على المفردات في محاور: الطقس، الملابس، الوصف. ومن الجمل اللي اتدربنا عليها «Il fait beau aujourd'hui.» و«Il fait froid, je porte mon manteau.» و«Quel temps fait-il à Paris ?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Il fait beau aujourd'hui. Il fait froid, je porte mon manteau. Quel temps fait-il à Paris ?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في باريس؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطقس» باستخدام: il fait + adjectif: il fait froid / il fait chaud.",
        "prompt": "Il fait beau aujourd'hui. Il fait froid, je porte mon manteau. Quel temps fait-il à Paris ?",
        "modelAnswer": "الجو حلو النهارده. / الجو بارد، لابس بالطوي. / الجو عامل إيه في باريس؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le temps، la météo، il fait froid",
        "modelAnswer": "الطقس/الوقت / الطقس (التلفاز) / الجو بارد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Quel temps fait-il à Paris ? Il pleut beaucoup en hiver. J'aime ma nouvelle chemise.",
        "modelAnswer": "الجو عامل إيه في باريس؟ / الشتا بتمطر كتير. / بحب قميصي الجديد."
      }
    }
  },
  "fr-a1-u06": {
    "unitId": "fr-a1-u06",
    "overview": "في وحدة «الأماكن والاتجاهات» (Où est la pharmacie ?)، الهدف إنك أقدر أسأل عن مكان وأفهم وإدي اتجاهات بسيطة في الشارع. غطّينا القواعد الأساسية: articles définis: le, la, l', les؛ il y a + lieu؛ où est ... ? — à gauche, à droite, tout droit؛ prépositions: près de, loin de, en face de. وركّزنا على المفردات في محاور: محلات ومعالم الحي، الاتجاهات، الاماكن. ومن الجمل اللي اتدربنا عليها «Où est la pharmacie, s'il vous plaît ?» و«C'est à gauche, tout droit.» و«Il y a un supermarché ici.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Où est la pharmacie, s'il vous plaît ? C'est à gauche, tout droit. Il y a un supermarché ici.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، كلها قدامك. / في سوبر ماركت هنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «محلات ومعالم الحي» باستخدام: articles définis: le, la, l', les.",
        "prompt": "Où est la pharmacie, s'il vous plaît ? C'est à gauche, tout droit. Il y a un supermarché ici.",
        "modelAnswer": "الصيدلية فين من فضلك؟ / على الشمال، كلها قدامك. / في سوبر ماركت هنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la pharmacie، la boulangerie، le supermarché",
        "modelAnswer": "صيدلية / مخبز / سوبر ماركت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il y a un supermarché ici. C'est près de la gare. Excusez-moi, je cherche la boulangerie.",
        "modelAnswer": "في سوبر ماركت هنا. / قريب من محطة القطار. / لو سمحت، بدور على المخبز."
      }
    }
  },
  "fr-a1-u07": {
    "unitId": "fr-a1-u07",
    "overview": "في وحدة «الأسئلة الأساسية» (Comment dit-on ... ?)، الهدف إنك أقدر أسأل عن معنى كلمة، وأطلب التكرار والبطء، وأفهم رد بسيط. غطّينا القواعد الأساسية: mots interrogatifs: qui, que, où, quand, comment, pourquoi؛ est-ce que ... ?؛ inversion simple: tu es d'où ? / tu viens d'où ?. وركّزنا على المفردات في محاور: السؤال عن المعنى، التعلم، عدم الفهم. ومن الجمل اللي اتدربنا عليها «Comment dit-on « pain » en français ?» و«Pouvez-vous répéter, s'il vous plaît ?» و«Parlez plus lentement, s'il vous plaît.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Comment dit-on « pain » en français ? Pouvez-vous répéter, s'il vous plaît ? Parlez plus lentement, s'il vous plaît.",
        "modelAnswer": "إزاي أقول «pain» بالفرنسية؟ / ممكن تكرر من فضلك؟ / اتكلم ببطء أكتر من فضلك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السؤال عن المعنى» باستخدام: mots interrogatifs: qui, que, où, quand, comment, pourquoi.",
        "prompt": "Comment dit-on « pain » en français ? Pouvez-vous répéter, s'il vous plaît ? Parlez plus lentement, s'il vous plaît.",
        "modelAnswer": "إزاي أقول «pain» بالفرنسية؟ / ممكن تكرر من فضلك؟ / اتكلم ببطء أكتر من فضلك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "comment، pourquoi، quand",
        "modelAnswer": "إزاي / ليه / إمتى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Parlez plus lentement, s'il vous plaît. Qu'est-ce que ça veut dire ? Je ne comprends pas.",
        "modelAnswer": "اتكلم ببطء أكتر من فضلك. / ده معناه إيه؟ / مش فاهم."
      }
    }
  },
  "fr-a1-u08": {
    "unitId": "fr-a1-u08",
    "overview": "في وحدة «الروتين اليومي والشغل» (Ma journée type)، الهدف إنك أقدر أحكي عن روتيني اليومي ويوم شغلي بالمضارع البسيط. غطّينا القواعد الأساسية: présent des verbes réguliers: -er, -ir, -re؛ verbes pronominaux: se lever, se coucher؛ à + heure: je me lève à sept heures. وركّزنا على المفردات في محاور: الصباح والمساء، الشغل والدراسة، العادة. ومن الجمل اللي اتدربنا عليها «Je me lève à sept heures.» و«Habituellement, je vais au travail à huit heures.» و«Tu te couches tard ?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je me lève à sept heures. Habituellement, je vais au travail à huit heures. Tu te couches tard ?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بتروح نام متأخر؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصباح والمساء» باستخدام: présent des verbes réguliers: -er, -ir, -re.",
        "prompt": "Je me lève à sept heures. Habituellement, je vais au travail à huit heures. Tu te couches tard ?",
        "modelAnswer": "بصحى الساعة سبعة. / عادةً بروح الشغل الساعة تمانية. / بتروح نام متأخر؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "se lever، se coucher، le réveil",
        "modelAnswer": "ينهض/يصحى / ينام / منبّه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Tu te couches tard ? Ma journée est longue. Qu'est-ce que tu fais le matin ?",
        "modelAnswer": "بتروح نام متأخر؟ / يومي طويل. / بتعمل إيه الصبح؟"
      }
    }
  },
  "fr-a1-u09": {
    "unitId": "fr-a1-u09",
    "overview": "في وحدة «التسوق والأسعار» (Combien ça coûte ?)، الهدف إنك أقدر أسأل عن السعر، وأشتري، وأسأل عن اللون والمقاس. غطّينا القواعد الأساسية: nombres 100–1000؛ combien + coûter / ça coûte ... euros؛ je voudrais + article: je voudrais une chemise؛ très cher / pas cher. وركّزنا على المفردات في محاور: المحلات، السعر والمال، اللون والمقاس. ومن الجمل اللي اتدربنا عليها «Combien ça coûte ?» و«C'est dix euros.» و«Je voudrais essayer cette chemise.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Combien ça coûte ? C'est dix euros. Je voudrais essayer cette chemise.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المحلات» باستخدام: nombres 100–1000.",
        "prompt": "Combien ça coûte ? C'est dix euros. Je voudrais essayer cette chemise.",
        "modelAnswer": "بكام ده؟ / عشرة يورو. / حابب أجرب القميص ده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le prix، combien، cher",
        "modelAnswer": "سعر / كام/كم / غالي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je voudrais essayer cette chemise. C'est trop cher, merci. Vous avez une autre couleur ?",
        "modelAnswer": "حابب أجرب القميص ده. / غالي أوي، شكراً. / عندك لون تاني؟"
      }
    }
  },
  "fr-a1-u10": {
    "unitId": "fr-a1-u10",
    "overview": "في وحدة «الصحة والجسم» (J'ai mal à la tête)، الهدف إنك أقدر أوصف ألم بسيط، وأنصح بالراحة، وأروح لدكتور. غطّينا القواعد الأساسية: j'ai mal à + partie du corps؛ il faut + verbe: il faut dormir؛ pronoms COD: le, la, les — je le prends. وركّزنا على المفردات في محاور: أجهزة الجسم، عند الطبيب، الدواء والراحة. ومن الجمل اللي اتدربنا عليها «J'ai mal à la tête.» و«Je suis malade, j'ai de la fièvre.» و«Il faut prendre un rendez-vous.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "J'ai mal à la tête. Je suis malade, j'ai de la fièvre. Il faut prendre un rendez-vous.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أجهزة الجسم» باستخدام: j'ai mal à + partie du corps.",
        "prompt": "J'ai mal à la tête. Je suis malade, j'ai de la fièvre. Il faut prendre un rendez-vous.",
        "modelAnswer": "رأسي بتوجعني. / أنا تعبان وليّا حمّى. / لازم تحجز موعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la tête، le ventre، la gorge",
        "modelAnswer": "رأس / معدة/بطن / حلق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il faut prendre un rendez-vous. Je vais à la pharmacie. Vous avez un médicament pour le rhume ?",
        "modelAnswer": "لازم تحجز موعد. / رايح الصيدلية. / عندك دوا للرشح؟"
      }
    }
  },
  "fr-a1-u11": {
    "unitId": "fr-a1-u11",
    "overview": "في وحدة «الهوايات والوقت الحر» (Tu fais quoi le week-end ?)، الهدف إنك أقدر أحكي عن هواياتي وأسأل غيري عنها بالمضارع البسيط. غطّينا القواعد الأساسية: aimer / faire + activité: je fais du sport؛ le / la / les avec activités: jouer au football, écouter de la musique؛ adverbes: souvent, jamais, parfois. وركّزنا على المفردات في محاور: الرياضة، الفن والترفيه، العادات. ومن الجمل اللي اتدربنا عليها «Tu fais quoi le week-end ?» و«J'aime écouter de la musique.» و«Je joue au football le samedi.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Tu fais quoi le week-end ? J'aime écouter de la musique. Je joue au football le samedi.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: aimer / faire + activité: je fais du sport.",
        "prompt": "Tu fais quoi le week-end ? J'aime écouter de la musique. Je joue au football le samedi.",
        "modelAnswer": "بتعمل إيه في العطلة؟ / بحب أسمع موسيقى. / بلعب كورة يوم السبت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le sport، la musique، le cinéma",
        "modelAnswer": "رياضة / موسيقى / سينما"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je joue au football le samedi. Je vais rarement au cinéma. Et toi, tu préfères quoi ?",
        "modelAnswer": "بلعب كورة يوم السبت. / بروح السينما نادرًا. / وإنت، بتفضل إيه؟"
      }
    }
  },
  "fr-a1-u12": {
    "unitId": "fr-a1-u12",
    "overview": "في وحدة «مراجعة ومحادثة حرة A1» (On discute !)، الهدف إنك محادثة حرة: أقدر أقول رأيي بسيط، وأجاوب على أسئلة يومية، وأستخدم كل اللي اتعلمت. غطّينا القواعد الأساسية: révision: être / avoir au présent؛ récapitulatif: présent, questions avec est-ce que, partitifs؛ connecteurs simples: et, mais, parce que. وركّزنا على المفردات في محاور: التقييم والتقدم، الرأي البسيط، الاتفاق. ومن الجمل اللي اتدربنا عليها «Ça va ? — Ça va bien, merci.» و«Qu'est-ce que tu as fait aujourd'hui ?» و«C'était facile ou difficile ?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ça va ? — Ça va bien, merci. Qu'est-ce que tu as fait aujourd'hui ? C'était facile ou difficile ?",
        "modelAnswer": "عامل إيه؟ — الحمد لله، تمام. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التقييم والتقدم» باستخدام: révision: être / avoir au présent.",
        "prompt": "Ça va ? — Ça va bien, merci. Qu'est-ce que tu as fait aujourd'hui ? C'était facile ou difficile ?",
        "modelAnswer": "عامل إيه؟ — الحمد لله، تمام. / عملت إيه النهارده؟ / كان سهل ولا صعب؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le progrès، facile، difficile",
        "modelAnswer": "تقدم / سهل / صعب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "C'était facile ou difficile ? Je suis d'accord avec toi. On se voit la semaine prochaine ?",
        "modelAnswer": "كان سهل ولا صعب؟ / موافقك. / نشوفنا الأسبوع الجاي؟"
      }
    }
  },
  "fr-a2-u01": {
    "unitId": "fr-a2-u01",
    "overview": "في وحدة «حيوات جديدة» (Nouvelles vies)، الهدف إنك أقدر أحكي عن تجربة حد بدأ حياة جديدة، وأستعمل الماضي والنفي بثقة. غطّينا القواعد الأساسية: la négation: ne ... pas, ne ... jamais, ne ... plus؛ passé composé avec avoir et être؛ les participes passés réguliers et irréguliers. وركّزنا على المفردات في محاور: البدايات الجديدة، الماضي، الوصف. ومن الجمل اللي اتدربنا عليها «J'ai déménagé à Lyon l'année dernière.» و«Elle a changé de travail et elle est contente.» و«Je n'ai pas rencontré mes voisins encore.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "J'ai déménagé à Lyon l'année dernière. Elle a changé de travail et elle est contente. Je n'ai pas rencontré mes voisins encore.",
        "modelAnswer": "انتقلت للون السنة اللي فاتت. / هي غيّرت شغلها وبقت مبسوطة. / لسه ما قابلتش جيراني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البدايات الجديدة» باستخدام: la négation: ne ... pas, ne ... jamais, ne ... plus.",
        "prompt": "J'ai déménagé à Lyon l'année dernière. Elle a changé de travail et elle est contente. Je n'ai pas rencontré mes voisins encore.",
        "modelAnswer": "انتقلت للون السنة اللي فاتت. / هي غيّرت شغلها وبقت مبسوطة. / لسه ما قابلتش جيراني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "déménager، s'installer، commencer",
        "modelAnswer": "ينتقل/يغيّر سكنه / يبدأ حياة جديدة / يبدأ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je n'ai pas rencontré mes voisins encore. Nous avons tout laissé pour commencer une nouvelle vie. J'ai déménagé à Lyon l'année dernière.",
        "modelAnswer": "لسه ما قابلتش جيراني. / سبنا كل حاجة عشان نبدأ حياة جديدة. / انتقلت للون السنة اللي فاتت."
      }
    }
  },
  "fr-a2-u02": {
    "unitId": "fr-a2-u02",
    "overview": "في وحدة «بتذكر» (Je me souviens)، الهدف إنك أقدر أفتكر طفولتي وأحكي عن عادات قديمة بالماضي المستمر. غطّينا القواعد الأساسية: l'imparfait: je me souvenais, il faisait, nous habitions؛ différence imparfait / passé composé (rappel)؛ les adverbes d'habitude: d'habitude, toujours, souvent. وركّزنا على المفردات في محاور: الطفولة، الذكريات، العادات القديمة. ومن الجمل اللي اتدربنا عليها «Je me souviens de mes vacances au bord de la mer.» و«Quand j'étais petit, je jouais toujours dans le jardin.» و«D'habitude, ma grand-mère faisait des crêpes le dimanche.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je me souviens de mes vacances au bord de la mer. Quand j'étais petit, je jouais toujours dans le jardin. D'habitude, ma grand-mère faisait des crêpes le dimanche.",
        "modelAnswer": "بتذكر إجازتي على البحر. / وأنا صغير كنت دايمًا بلعب في الجنينة. / كانت جدتي دايمًا تعمل كريب يوم الأحد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطفولة» باستخدام: l'imparfait: je me souvenais, il faisait, nous habitions.",
        "prompt": "Je me souviens de mes vacances au bord de la mer. Quand j'étais petit, je jouais toujours dans le jardin. D'habitude, ma grand-mère faisait des crêpes le dimanche.",
        "modelAnswer": "بتذكر إجازتي على البحر. / وأنا صغير كنت دايمًا بلعب في الجنينة. / كانت جدتي دايمًا تعمل كريب يوم الأحد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le souvenir، l'enfance، se souvenir",
        "modelAnswer": "ذكرى / طفولة / يتذكر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "D'habitude, ma grand-mère faisait des crêpes le dimanche. J'ai gardé une vieille photo de mon école. Je me souviens de mes vacances au bord de la mer.",
        "modelAnswer": "كانت جدتي دايمًا تعمل كريب يوم الأحد. / احتفظت بصورة قديمة لمدرستي. / بتذكر إجازتي على البحر."
      }
    }
  },
  "fr-a2-u03": {
    "unitId": "fr-a2-u03",
    "overview": "في وحدة «زي البيت» (Comme à la maison)، الهدف إنك أقدر أوصّف بيتي وأقارن بين الأماكن بأسئلة الأماكن والصفات. غطّينا القواعد الأساسية: les pronoms relatifs qui, que, où؛ le comparatif: plus ... que, moins ... que, aussi ... que؛ les adjectifs possessifs (rappel). وركّزنا على المفردات في محاور: البيت، الغرف، المقارنة. ومن الجمل اللي اتدربنا عليها «Ma chambre, qui est petite, est confortable.» و«L'immeuble où j'habite est près du marché.» و«Ma cuisine est plus grande que celle de mon frère.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ma chambre, qui est petite, est confortable. L'immeuble où j'habite est près du marché. Ma cuisine est plus grande que celle de mon frère.",
        "modelAnswer": "أوضتي الصغيرة مريحة. / العمارة اللي ساكن فيها قريبة من السوق. / مطبخي أكبر من مطبخ أخويا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البيت» باستخدام: les pronoms relatifs qui, que, où.",
        "prompt": "Ma chambre, qui est petite, est confortable. L'immeuble où j'habite est près du marché. Ma cuisine est plus grande que celle de mon frère.",
        "modelAnswer": "أوضتي الصغيرة مريحة. / العمارة اللي ساكن فيها قريبة من السوق. / مطبخي أكبر من مطبخ أخويا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la chambre، le salon، la cuisine",
        "modelAnswer": "أوضة / صالة / مطبخ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ma cuisine est plus grande que celle de mon frère. Le nouveau quartier est aussi animé que l'ancien. Ma chambre, qui est petite, est confortable.",
        "modelAnswer": "مطبخي أكبر من مطبخ أخويا. / الحي الجديد بنفس حيوية الحي القديم. / أوضتي الصغيرة مريحة."
      }
    }
  },
  "fr-a2-u04": {
    "unitId": "fr-a2-u04",
    "overview": "في وحدة «الكل زيو بعض والكل مختلف» (Tous pareils, tous différents)، الهدف إنك أوصّف شخصيات وأتكلم عن أوجه الاختلاف، وأعبّر عن نواياي للمستقبل. غطّينا القواعد الأساسية: le futur proche: je vais + infinitif؛ le futur simple: je deviendrai, tu rencontreras؛ l'intention: je compte + infinitif. وركّزنا على المفردات في محاور: الشخصيات، الاختلاف، النوايا. ومن الجمل اللي اتدربنا عليها «Elle est sociable, tandis que son frère est timide.» و«Demain, je vais rencontrer mon nouveau collègue.» و«Je compte visiter plusieurs quartiers.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Elle est sociable, tandis que son frère est timide. Demain, je vais rencontrer mon nouveau collègue. Je compte visiter plusieurs quartiers.",
        "modelAnswer": "هي اجتماعية بينما أخوها خجول. / بكرة هقابل زميلي الجديد. / ناوي أزور أكتر من حي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشخصيات» باستخدام: le futur proche: je vais + infinitif.",
        "prompt": "Elle est sociable, tandis que son frère est timide. Demain, je vais rencontrer mon nouveau collègue. Je compte visiter plusieurs quartiers.",
        "modelAnswer": "هي اجتماعية بينما أخوها خجول. / بكرة هقابل زميلي الجديد. / ناوي أزور أكتر من حي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la personnalité، le caractère، sociable",
        "modelAnswer": "شخصية / طبع/مزاج / اجتماعي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je compte visiter plusieurs quartiers. Il est généreux et jamais égoïste. Elle est sociable, tandis que son frère est timide.",
        "modelAnswer": "ناوي أزور أكتر من حي. / هو كريم وعمري ما شفته أناني. / هي اجتماعية بينما أخوها خجول."
      }
    }
  },
  "fr-a2-u05": {
    "unitId": "fr-a2-u05",
    "overview": "في وحدة «قدامنا المستقبل» (En route vers le futur !)، الهدف إنك أخطط لمستقبلي الدراس والمهني وأتكلم عن أهدافي. غطّينا القواعد الأساسية: le futur simple: j'étudierai, nous réussirons؛ vouloir et devoir + infinitif au futur؛ l'organisation: d'abord, ensuite, puis. وركّزنا على المفردات في محاور: المستقبل، الخطط، الأهداف. ومن الجمل اللي اتدربنا عليها «L'année prochaine, j'étudierai la médecine.» و«Je vais d'abord passer mon examen.» و«Tu réussiras, je le sais !». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "L'année prochaine, j'étudierai la médecine. Je vais d'abord passer mon examen. Tu réussiras, je le sais !",
        "modelAnswer": "السنة الجاية هدرس طب. / الأول هقدّم الامتحان. / هتنجح، أنا متأكد!"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المستقبل» باستخدام: le futur simple: j'étudierai, nous réussirons.",
        "prompt": "L'année prochaine, j'étudierai la médecine. Je vais d'abord passer mon examen. Tu réussiras, je le sais !",
        "modelAnswer": "السنة الجاية هدرس طب. / الأول هقدّم الامتحان. / هتنجح، أنا متأكد!"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'avenir، le plan، l'étude",
        "modelAnswer": "المستقبل / خطة / دراسة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Tu réussiras, je le sais ! Plus tard, je voudrais voyager. L'année prochaine, j'étudierai la médecine.",
        "modelAnswer": "هتنجح، أنا متأكد! / بعدين كنت أحب أسافر. / السنة الجاية هدرس طب."
      }
    }
  },
  "fr-a2-u06": {
    "unitId": "fr-a2-u06",
    "overview": "في وحدة «في المطبخ» (En cuisine)، الهدف إنك أقدر أوصّف وصفة بسيطة وأشرح خطوات الطبخ. غطّينا القواعد الأساسية: pour + infinitif pour exprimer le but؛ en + gérondif pour la manière؛ les quantifieurs: un peu de, beaucoup de, trop de. وركّزنا على المفردات في محاور: الوصفة، المكوّنات، الطهي. ومن الجمل اللي اتدربنا عليها «Pour réussir la recette, il faut bien mélanger les œufs.» و«En coupant les oignons, fais attention !» و«J'ai ajouté un peu d'huile et beaucoup de persil.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Pour réussir la recette, il faut bien mélanger les œufs. En coupant les oignons, fais attention ! J'ai ajouté un peu d'huile et beaucoup de persil.",
        "modelAnswer": "عشان الوصفة تنجح، لازم تخلط البيض كويس. / وأنت بتقطع البصل انتبه! / ضفت شوية زيت وكتير بقدونس."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الوصفة» باستخدام: pour + infinitif pour exprimer le but.",
        "prompt": "Pour réussir la recette, il faut bien mélanger les œufs. En coupant les oignons, fais attention ! J'ai ajouté un peu d'huile et beaucoup de persil.",
        "modelAnswer": "عشان الوصفة تنجح، لازم تخلط البيض كويس. / وأنت بتقطع البصل انتبه! / ضفت شوية زيت وكتير بقدونس."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la recette، les ingrédients، mélanger",
        "modelAnswer": "وصفة / مكوّنات / يخلط"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "J'ai ajouté un peu d'huile et beaucoup de persil. Ce gâteau est délicieux ! Pour réussir la recette, il faut bien mélanger les œufs.",
        "modelAnswer": "ضفت شوية زيت وكتير بقدونس. / الكيك ده لذيذ! / عشان الوصفة تنجح، لازم تخلط البيض كويس."
      }
    }
  },
  "fr-a2-u07": {
    "unitId": "fr-a2-u07",
    "overview": "في وحدة «بالصحة والسلامة» (À votre santé !)، الهدف إنك أشرح أعراضي وأسمع نصيحة صحية وأقدّم نصيحة بسيطة. غطّينا القواعد الأساسية: se sentir + adjectif: je me sens fatigué؛ avoir mal à + partie du corps؛ devoir et avoir besoin de + infinitif. وركّزنا على المفردات في محاور: الأعراض، الدواء، الراحة. ومن الجمل اللي اتدربنا عليها «Je me sens fatigué, j'ai mal à la tête.» و«Tu dois prendre ce médicament deux fois par jour.» و«Le médecin a dit de beaucoup se reposer.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je me sens fatigué, j'ai mal à la tête. Tu dois prendre ce médicament deux fois par jour. Le médecin a dit de beaucoup se reposer.",
        "modelAnswer": "حاسس إني تعبان ورأسي بتوجعني. / لازم تاخد الدوا ده مرتين في اليوم. / الدكتور قال يريح كتير."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأعراض» باستخدام: se sentir + adjectif: je me sens fatigué.",
        "prompt": "Je me sens fatigué, j'ai mal à la tête. Tu dois prendre ce médicament deux fois par jour. Le médecin a dit de beaucoup se reposer.",
        "modelAnswer": "حاسس إني تعبان ورأسي بتوجعني. / لازم تاخد الدوا ده مرتين في اليوم. / الدكتور قال يريح كتير."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la santé، se sentir، fatigué",
        "modelAnswer": "صحة / يحس ب / تعبان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Le médecin a dit de beaucoup se reposer. Ma gorge est enflée, je vais à la pharmacie. Je me sens fatigué, j'ai mal à la tête.",
        "modelAnswer": "الدكتور قال يريح كتير. / حلقي منتفخ، رايح الصيدلية. / حاسس إني تعبان ورأسي بتوجعني."
      }
    }
  },
  "fr-a2-u08": {
    "unitId": "fr-a2-u08",
    "overview": "في وحدة «في الإعلام» (Dans les médias)، الهدف إنك أعلّق على خبر وأفرّق بين الحقيقة والكذب، وأطلب الحاجات بتحذير. غطّينا القواعد الأساسية: la cause et la conséquence: parce que, car, à cause de, c'est pourquoi؛ les pronoms COD et COI: le, la, les, lui, leur؛ l'impératif présent: donne, écoutons, aidez. وركّزنا على المفردات في محاور: الأخبار، الصحافة، الصدق. ومن الجمل اللي اتدربنا عليها «Cette information est fausse, on ne peut pas la croire.» و«Le journaliste a diffusé le reportage et les gens l'ont écouté.» و«N'éteins pas la télé, s'il te plaît !». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Cette information est fausse, on ne peut pas la croire. Le journaliste a diffusé le reportage et les gens l'ont écouté. N'éteins pas la télé, s'il te plaît !",
        "modelAnswer": "المعلومة دي غلط، مينفعش تصدقها. / الصحفي بثّ التقرير والناس سمعته. / متطفيش التلفزيون من فضلك!"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأخبار» باستخدام: la cause et la conséquence: parce que, car, à cause de, c'est pourquoi.",
        "prompt": "Cette information est fausse, on ne peut pas la croire. Le journaliste a diffusé le reportage et les gens l'ont écouté. N'éteins pas la télé, s'il te plaît !",
        "modelAnswer": "المعلومة دي غلط، مينفعش تصدقها. / الصحفي بثّ التقرير والناس سمعته. / متطفيش التلفزيون من فضلك!"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'information، la chaîne، le journaliste",
        "modelAnswer": "خبر/معلومات / قناة / صحفي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "N'éteins pas la télé, s'il te plaît ! C'est faux parce que la source n'est pas fiable. Cette information est fausse, on ne peut pas la croire.",
        "modelAnswer": "متطفيش التلفزيون من فضلك! / ده غلط لأن المصدر مش موثوق. / المعلومة دي غلط، مينفعش تصدقها."
      }
    }
  },
  "fr-a2-u09": {
    "unitId": "fr-a2-u09",
    "overview": "في وحدة «استهلاك مسؤول» (Consommer responsable)، الهدف إنك أطلب الحاجات بأدب وأتكلم عن عاداتي في الشراء. غطّينا القواعد الأساسية: le conditionnel présent: je voudrais, je prendrais, ce serait؛ les quantifieurs: trop, assez, suffisamment؛ préférer ... plutôt que. وركّزنا على المفردات في محاور: الشراء، العادات، الاختيار. ومن الجمل اللي اتدربنا عليها «Je voudrais un sac en tissu, s'il vous plaît.» و«Plutôt que d'acheter, tu pourrais réutiliser.» و«Ce serait mieux de réduire les déchets.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je voudrais un sac en tissu, s'il vous plaît. Plutôt que d'acheter, tu pourrais réutiliser. Ce serait mieux de réduire les déchets.",
        "modelAnswer": "كنت أحب كيس قماش من فضلك. / بدل ما تشتري، تقدر تعيد الاستخدام. / الأحسن نقلّل النفايات."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشراء» باستخدام: le conditionnel présent: je voudrais, je prendrais, ce serait.",
        "prompt": "Je voudrais un sac en tissu, s'il vous plaît. Plutôt que d'acheter, tu pourrais réutiliser. Ce serait mieux de réduire les déchets.",
        "modelAnswer": "كنت أحب كيس قماش من فضلك. / بدل ما تشتري، تقدر تعيد الاستخدام. / الأحسن نقلّل النفايات."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "consommer، l'habitude، le sac",
        "modelAnswer": "يستهلك / عادة / كيس/شنطة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ce serait mieux de réduire les déchets. Tu économises si tu ne fais pas d'achats d'impulsion. Je voudrais un sac en tissu, s'il vous plaît.",
        "modelAnswer": "الأحسن نقلّل النفايات. / هتوفر لو ما اشتريتش على طول. / كنت أحب كيس قماش من فضلك."
      }
    }
  },
  "fr-a2-u10": {
    "unitId": "fr-a2-u10",
    "overview": "في وحدة «الشوق للغريب» (Envie d'ailleurs ?)، الهدف إنك أتكلم عن السفر والبلدان اللي زرتها وأستعمل depuis وil y a. غطّينا القواعد الأساسية: depuis, pendant et il y a avec le présent et l'imparfait؛ encore, déjà, toujours, ne ... plus؛ les prépositions de lieu: en, au, à, de. وركّزنا على المفردات في محاور: السفر، البلدان، الانطباعات. ومن الجمل اللي اتدربنا عليها «Je vis au Caire depuis dix ans.» و«Il y a deux ans, j'ai visité le Maroc.» و«Tu as déjà été en France ?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je vis au Caire depuis dix ans. Il y a deux ans, j'ai visité le Maroc. Tu as déjà été en France ?",
        "modelAnswer": "عايز القاهرة من عشر سنين. / من سنتين زرت المغرب. / رحت فرنسا قبل كده؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السفر» باستخدام: depuis, pendant et il y a avec le présent et l'imparfait.",
        "prompt": "Je vis au Caire depuis dix ans. Il y a deux ans, j'ai visité le Maroc. Tu as déjà été en France ?",
        "modelAnswer": "عايز القاهرة من عشر سنين. / من سنتين زرت المغرب. / رحت فرنسا قبل كده؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le pays، la frontière، le passeport",
        "modelAnswer": "دولة / حدود / جواز سفر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Tu as déjà été en France ? Je ne voyage plus, mais j'en rêve. Je vis au Caire depuis dix ans.",
        "modelAnswer": "رحت فرنسا قبل كده؟ / مش بسافر أكتر، بس بحلم بالسفر. / عايز القاهرة من عشر سنين."
      }
    }
  },
  "fr-a2-u11": {
    "unitId": "fr-a2-u11",
    "overview": "في وحدة «مسارات حلوة» (De jolis parcours)، الهدف إنك أحكي عن مسار حد ناجح وأستعمل التوكيد والكلام المنقول. غطّينا القواعد الأساسية: la mise en relief: c'est ... qui, c'est ... que؛ le discours rapporté simple: il a dit que, elle a demandé si؛ les connecteurs: d'abord, ensuite, enfin. وركّزنا على المفردات في محاور: المسارات، النجاح، التوكيد. ومن الجمل اللي اتدربنا عليها «C'est sa famille qui l'a aidé à réussir.» و«Elle a raconté qu'elle avait rencontré beaucoup d'obstacles.» و«C'est le travail qui a changé sa vie.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "C'est sa famille qui l'a aidé à réussir. Elle a raconté qu'elle avait rencontré beaucoup d'obstacles. C'est le travail qui a changé sa vie.",
        "modelAnswer": "عيلته هي اللي ساعدته ينجح. / حكت إنها قابلت عقبات كتير. / الشغل هو اللي غيّر حياته."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المسارات» باستخدام: la mise en relief: c'est ... qui, c'est ... que.",
        "prompt": "C'est sa famille qui l'a aidé à réussir. Elle a raconté qu'elle avait rencontré beaucoup d'obstacles. C'est le travail qui a changé sa vie.",
        "modelAnswer": "عيلته هي اللي ساعدته ينجح. / حكت إنها قابلت عقبات كتير. / الشغل هو اللي غيّر حياته."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le parcours، la réussite، l'obstacle",
        "modelAnswer": "مسار / نجاح / عقبة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "C'est le travail qui a changé sa vie. Il a dit qu'il ne renoncerait jamais. C'est sa famille qui l'a aidé à réussir.",
        "modelAnswer": "الشغل هو اللي غيّر حياته. / قال إنه مستسلمش أبدًا. / عيلته هي اللي ساعدته ينجح."
      }
    }
  },
  "fr-a2-u12": {
    "unitId": "fr-a2-u12",
    "overview": "في وحدة «عطش الطبيعة» (Soif de nature)، الهدف إنك أتكلم عن نشاطات الطبيعة وأنصح بحمايتها. غطّينا القواعد الأساسية: l'expression du but: pour que, afin de, pour + infinitif؛ la voix passive: le sentier est balisé, les arbres sont plantés؛ rappel: futur, conditionnel, impératif. وركّزنا على المفردات في محاور: الطبيعة، المشي في الجبال، حماية البيئة. ومن الجمل اللي اتدربنا عليها «Les randonneurs protègent la nature pour que les forêts restent vertes.» و«Le chemin a été nettoyé par les bénévoles.» و«Emporte tes déchets, s'il te plaît !». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Les randonneurs protègent la nature pour que les forêts restent vertes. Le chemin a été nettoyé par les bénévoles. Emporte tes déchets, s'il te plaît !",
        "modelAnswer": "محبو المشي بيحافظوا على الطبيعة عشان الغابات تفضل خضراء. / الطريق اتنضف من المتطوعين. / خد نفايتك معاك من فضلك!"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطبيعة» باستخدام: l'expression du but: pour que, afin de, pour + infinitif.",
        "prompt": "Les randonneurs protègent la nature pour que les forêts restent vertes. Le chemin a été nettoyé par les bénévoles. Emporte tes déchets, s'il te plaît !",
        "modelAnswer": "محبو المشي بيحافظوا على الطبيعة عشان الغابات تفضل خضراء. / الطريق اتنضف من المتطوعين. / خد نفايتك معاك من فضلك!"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la nature، la randonnée، la montagne",
        "modelAnswer": "طبيعة / مشي في الطبيعة / جبل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Emporte tes déchets, s'il te plaît ! Nous partons en randonnée pour mieux respirer. Les randonneurs protègent la nature pour que les forêts restent vertes.",
        "modelAnswer": "خد نفايتك معاك من فضلك! / هنروح نتمشى عشان نتنفس أحسن. / محبو المشي بيحافظوا على الطبيعة عشان الغابات تفضل خضراء."
      }
    }
  },
  "fr-b1-u01": {
    "unitId": "fr-b1-u01",
    "overview": "في وحدة «كل واحد والتاني» (Les uns et les autres)، الهدف إنك أوصّف ناس وأعبّر عن مشاعري ناحيتهم بجُمل أدق. غطّينا القواعد الأساسية: le subjonctif présent (découverte): je suis content que, il faut que؛ les pronoms relatifs composés: celui qui, celle que, ce dont؛ les émotions et les jugements sur autrui. وركّزنا على المفردات في محاور: الشخصيات، الانطباعات، العلاقات. ومن الجمل اللي اتدربنا عليها «Je suis content que tu aies rencontré des gens bienveillants.» و«Celui qui écoute vraiment est rare.» و«Je n'oublierai pas ce dont tu m'as parlé.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je suis content que tu aies rencontré des gens bienveillants. Celui qui écoute vraiment est rare. Je n'oublierai pas ce dont tu m'as parlé.",
        "modelAnswer": "مبسوط إنك قابلت ناس ودودة. / اللي بيسمع بجد قليل. / مش هنسي اللي حكيتهولي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشخصيات» باستخدام: le subjonctif présent (découverte): je suis content que, il faut que.",
        "prompt": "Je suis content que tu aies rencontré des gens bienveillants. Celui qui écoute vraiment est rare. Je n'oublierai pas ce dont tu m'as parlé.",
        "modelAnswer": "مبسوط إنك قابلت ناس ودودة. / اللي بيسمع بجد قليل. / مش هنسي اللي حكيتهولي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le caractère، la première impression، admirer",
        "modelAnswer": "طبع / انطباع أول / يُعجب ب/يقدّر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je n'oublierai pas ce dont tu m'as parlé. Il faut que nous respections les uns les autres. Je suis content que tu aies rencontré des gens bienveillants.",
        "modelAnswer": "مش هنسي اللي حكيتهولي. / لازم نحترم بعض. / مبسوط إنك قابلت ناس ودودة."
      }
    }
  },
  "fr-b1-u02": {
    "unitId": "fr-b1-u02",
    "overview": "في وحدة «عايشين مع بعض على الأرض» (Vivre ensemble sur la Terre)، الهدف إنك أناقش مشاكل بيئية وأعبّر عن السبب والنتيجة. غطّينا القواعد الأساسية: le gérondif: en réduisant, en recyclant؛ la cause et la conséquence: ce qui fait que, c'est pourquoi, en raison de؛ les circonstancielles de temps: quand, lorsque, dès que. وركّزنا على المفردات في محاور: الكوكب، التلوث، التضامن. ومن الجمل اللي اتدربنا عليها «En triant nos déchets, nous protégeons la planète.» و«La sécheresse fait que les récoltes diminuent.» و«C'est pourquoi il faut économiser l'eau.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "En triant nos déchets, nous protégeons la planète. La sécheresse fait que les récoltes diminuent. C'est pourquoi il faut économiser l'eau.",
        "modelAnswer": "بالفرز بنحمي الكوكب. / الجفاف بينقص المحاصيل. / عشان كده لازم نوفّر المية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الكوكب» باستخدام: le gérondif: en réduisant, en recyclant.",
        "prompt": "En triant nos déchets, nous protégeons la planète. La sécheresse fait que les récoltes diminuent. C'est pourquoi il faut économiser l'eau.",
        "modelAnswer": "بالفرز بنحمي الكوكب. / الجفاف بينقص المحاصيل. / عشان كده لازم نوفّر المية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la planète، l'environnement، le climat",
        "modelAnswer": "كوكب / بيئة / مناخ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "C'est pourquoi il faut économiser l'eau. Dès que la température monte, la vie devient dure. En triant nos déchets, nous protégeons la planète.",
        "modelAnswer": "عشان كده لازم نوفّر المية. / أول ما الحرارة تزيد الحياة بتبقى صعبة. / بالفرز بنحمي الكوكب."
      }
    }
  },
  "fr-b1-u03": {
    "unitId": "fr-b1-u03",
    "overview": "في وحدة «نعزف الفنون» (Cultivons les arts)، الهدف إنك أحكي عن عمل فني وأعبّر عن رأيي وأنقل كلام الآخرين. غطّينا القواعد الأساسية: le discours indirect: il a dit que, elle a demandé pourquoi؛ les verbes de parole: raconter, affirmer, nier؛ les connecteurs temporels: alors, soudain, enfin. وركّزنا على المفردات في محاور: الفنون، الأعمال، التعبير. ومن الجمل اللي اتدربنا عليها «L'artiste a raconté qu'il avait créé l'œuvre en un jour.» و«Le guide a affirmé que le tableau était unique.» و«Elle a demandé si nous aimions l'exposition.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "L'artiste a raconté qu'il avait créé l'œuvre en un jour. Le guide a affirmé que le tableau était unique. Elle a demandé si nous aimions l'exposition.",
        "modelAnswer": "الفنان حكى إنه عمل القطعة في يوم. / المرشد أكد إن اللوحة فريدة. / سألتنا لو عجبنا المعرض."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفنون» باستخدام: le discours indirect: il a dit que, elle a demandé pourquoi.",
        "prompt": "L'artiste a raconté qu'il avait créé l'œuvre en un jour. Le guide a affirmé que le tableau était unique. Elle a demandé si nous aimions l'exposition.",
        "modelAnswer": "الفنان حكى إنه عمل القطعة في يوم. / المرشد أكد إن اللوحة فريدة. / سألتنا لو عجبنا المعرض."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'œuvre، le musée، l'exposition",
        "modelAnswer": "عمل فني / متحف / معرض"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Elle a demandé si nous aimions l'exposition. J'ai trouvé que le style était très moderne. L'artiste a raconté qu'il avait créé l'œuvre en un jour.",
        "modelAnswer": "سألتنا لو عجبنا المعرض. / لقيت إن الأسلوب حديث أوي. / الفنان حكى إنه عمل القطعة في يوم."
      }
    }
  },
  "fr-b1-u04": {
    "unitId": "fr-b1-u04",
    "overview": "في وحدة «الفرنكوفونية في الطبق» (La francophonie jusque dans l'assiette)، الهدف إنك أتذوق أطباقاً فرنكفونية وأقارن أذواقها. غطّينا القواعد الأساسية: le conditionnel présent de politesse et d'hypothèse؛ les comparatifs irréguliers: meilleur, pire, moindre؛ les expressions de la table avec le verbe prendre. وركّزنا على المفردات في محاور: المطبخ، الأطباق، المشاركة. ومن الجمل اللي اتدربنا عليها «Au Sénégal, on prépare le thiéboudienne, qui est meilleur avec du poisson.» و«Je voudrais goûter ce plat, s'il vous plaît.» و«La cuisine marocaine est aussi épicée que la cuisine indienne.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Au Sénégal, on prépare le thiéboudienne, qui est meilleur avec du poisson. Je voudrais goûter ce plat, s'il vous plaît. La cuisine marocaine est aussi épicée que la cuisine indienne.",
        "modelAnswer": "في السنغال بيحضّروا الطياب، وهو أحلى بالسمك. / كنت أحب أتذوّق الطبق ده من فضلك. / المطبخ المغربي حار زي المطبخ الهندي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المطبخ» باستخدام: le conditionnel présent de politesse et d'hypothèse.",
        "prompt": "Au Sénégal, on prépare le thiéboudienne, qui est meilleur avec du poisson. Je voudrais goûter ce plat, s'il vous plaît. La cuisine marocaine est aussi épicée que la cuisine indienne.",
        "modelAnswer": "في السنغال بيحضّروا الطياب، وهو أحلى بالسمك. / كنت أحب أتذوّق الطبق ده من فضلك. / المطبخ المغربي حار زي المطبخ الهندي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la cuisine، l'épice، le plat",
        "modelAnswer": "مطبخ/طبخ / توابل / طبق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "La cuisine marocaine est aussi épicée que la cuisine indienne. Il a dit que le pain frais change tout. Au Sénégal, on prépare le thiéboudienne, qui est meilleur avec du poisson.",
        "modelAnswer": "المطبخ المغربي حار زي المطبخ الهندي. / قال إن العيش الطازة بيغيّر كل حاجة. / في السنغال بيحضّروا الطياب، وهو أحلى بالسمك."
      }
    }
  },
  "fr-b1-u05": {
    "unitId": "fr-b1-u05",
    "overview": "في وحدة «عوالم المدينة» (Mondes urbains)، الهدف إنك أوصّف مدينة وأتكلم عن مشاكلها وحلولها. غطّينا القواعد الأساسية: la voix passive: le métro a été construit en 1900؛ les impersonnels: il est possible de, il y a lieu de, on constate que؛ les quantifieurs de nombre et de proportion. وركّزنا على المفردات في محاور: المدن، النقل، السكن. ومن الجمل اللي اتدربنا عليها «Le nouveau tramway a été inauguré le mois dernier.» و«Il est possible de mieux organiser les transports.» و«On constate que la circulation empire le matin.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Le nouveau tramway a été inauguré le mois dernier. Il est possible de mieux organiser les transports. On constate que la circulation empire le matin.",
        "modelAnswer": "الترام الجديد افتتح الشهر اللي فات. / ممكن ننظّم المواصلات أحسن. / الزحام بيزيد الصبح."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المدن» باستخدام: la voix passive: le métro a été construit en 1900.",
        "prompt": "Le nouveau tramway a été inauguré le mois dernier. Il est possible de mieux organiser les transports. On constate que la circulation empire le matin.",
        "modelAnswer": "الترام الجديد افتتح الشهر اللي فات. / ممكن ننظّم المواصلات أحسن. / الزحام بيزيد الصبح."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la ville، l'urbanisation، la banlieue",
        "modelAnswer": "مدينة / تحضر / ضواحي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "On constate que la circulation empire le matin. La majorité des habitants vit en banlieue. Le nouveau tramway a été inauguré le mois dernier.",
        "modelAnswer": "الزحام بيزيد الصبح. / أغلب الساكنين في الضواحي. / الترام الجديد افتتح الشهر اللي فات."
      }
    }
  },
  "fr-b1-u06": {
    "unitId": "fr-b1-u06",
    "overview": "في وحدة «يوّلا!» (En route !)، الهدف إنك أحكي عن رحلة وأوصّف الطريق والوقت. غطّينا القواعد الأساسية: le plus-que-parfait: j'avais réservé, nous étions partis؛ les compléments circonstanciels: hier, deux jours avant, à la frontière؛ les connecteurs de suite: d'abord, puis, enfin. وركّزنا على المفردات في محاور: السفر، المحطات، المغادرة. ومن الجمل اللي اتدربنا عليها «Quand nous sommes arrivés à la gare, le train était déjà parti.» و«J'avais réservé l'hôtel deux mois avant.» و«D'abord, nous avons visité la vieille ville, puis nous sommes partis.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Quand nous sommes arrivés à la gare, le train était déjà parti. J'avais réservé l'hôtel deux mois avant. D'abord, nous avons visité la vieille ville, puis nous sommes partis.",
        "modelAnswer": "لما وصلنا المحطة القطار كان راح خالص. / كنت حجزت الفندق من شهرين. / الأول زرنا المدينة القديمة وبعدين سافرنا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السفر» باستخدام: le plus-que-parfait: j'avais réservé, nous étions partis.",
        "prompt": "Quand nous sommes arrivés à la gare, le train était déjà parti. J'avais réservé l'hôtel deux mois avant. D'abord, nous avons visité la vieille ville, puis nous sommes partis.",
        "modelAnswer": "لما وصلنا المحطة القطار كان راح خالص. / كنت حجزت الفندق من شهرين. / الأول زرنا المدينة القديمة وبعدين سافرنا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le départ، l'étape، la frontière",
        "modelAnswer": "انطلاق / محطة/وقفة / حدود"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "D'abord, nous avons visité la vieille ville, puis nous sommes partis. Sans billet, tu ne peux pas monter à bord. Quand nous sommes arrivés à la gare, le train était déjà parti.",
        "modelAnswer": "الأول زرنا المدينة القديمة وبعدين سافرنا. / من غير تذكرة مينفعش تركب. / لما وصلنا المحطة القطار كان راح خالص."
      }
    }
  },
  "fr-b1-u07": {
    "unitId": "fr-b1-u07",
    "overview": "في وحدة «نتعلّم… دايمًا!» (Apprendre… encore et toujours !)، الهدف إنك أناقش طرق التعلّم وأنصح بأفضل الطرق. غطّينا القواعد الأساسية: le subjonctif avec pour que et afin que؛ les moyens: en + gérondif, à l'aide de, au moyen de؛ apprendre à, faire apprendre, réapprendre. وركّزنا على المفردات في محاور: التعليم، الطرق، التحفيز. ومن الجمل اللي اتدربنا عليها «Il faut réviser chaque jour pour que la mémoire reste vive.» و«En faisant des fiches, tu apprends plus vite.» و«Le professeur explique la leçon afin que tout le monde comprenne.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Il faut réviser chaque jour pour que la mémoire reste vive. En faisant des fiches, tu apprends plus vite. Le professeur explique la leçon afin que tout le monde comprenne.",
        "modelAnswer": "لازم تراجع كل يوم عشان الذاكرة تفضل نشيطة. / لما تعمل بطاقات بتتعلم أسرع. / المدرس بيشرح الدرس عشان الكل يفهم."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعليم» باستخدام: le subjonctif avec pour que et afin que.",
        "prompt": "Il faut réviser chaque jour pour que la mémoire reste vive. En faisant des fiches, tu apprends plus vite. Le professeur explique la leçon afin que tout le monde comprenne.",
        "modelAnswer": "لازم تراجع كل يوم عشان الذاكرة تفضل نشيطة. / لما تعمل بطاقات بتتعلم أسرع. / المدرس بيشرح الدرس عشان الكل يفهم."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'apprentissage، la méthode، l'entraînement",
        "modelAnswer": "تعلّم / منهج / تمرين"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Le professeur explique la leçon afin que tout le monde comprenne. Elle a pris l'habitude d'apprendre un mot nouveau par jour. Il faut réviser chaque jour pour que la mémoire reste vive.",
        "modelAnswer": "المدرس بيشرح الدرس عشان الكل يفهم. / اتعودت تتعلّم كلمة جديدة كل يوم. / لازم تراجع كل يوم عشان الذاكرة تفضل نشيطة."
      }
    }
  },
  "fr-b1-u08": {
    "unitId": "fr-b1-u08",
    "overview": "في وحدة «نستهلك أحسن» (Mieux consommer !)، الهدف إنك أناقش عادات الاستهلاك وأنصح باختيارات أحسن. غطّينا القواعد الأساسية: les quantifieurs: la plupart de, peu de, la majorité de؛ les conseils: il faudrait, vous devriez, pourquoi ne pas؛ le comparatif des quantités. وركّزنا على المفردات في محاور: الاستهلاك، الميزانية، الاختيار. ومن الجمل اللي اتدربنا عليها «La plupart des gens achètent sans lire l'étiquette.» و«Il faudrait comparer les prix avant d'acheter.» و«Tu devrais acheter moins mais mieux.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "La plupart des gens achètent sans lire l'étiquette. Il faudrait comparer les prix avant d'acheter. Tu devrais acheter moins mais mieux.",
        "modelAnswer": "أغلب الناس بتشتري من غير ما تقرأ الملصق. / الأحسن تقارن الأسعار قبل الشراء. / المفروض تشتري أقل بس أجود."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاستهلاك» باستخدام: les quantifieurs: la plupart de, peu de, la majorité de.",
        "prompt": "La plupart des gens achètent sans lire l'étiquette. Il faudrait comparer les prix avant d'acheter. Tu devrais acheter moins mais mieux.",
        "modelAnswer": "أغلب الناس بتشتري من غير ما تقرأ الملصق. / الأحسن تقارن الأسعار قبل الشراء. / المفروض تشتري أقل بس أجود."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le consommateur، le budget، la qualité",
        "modelAnswer": "مستهلك / ميزانية / جودة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Tu devrais acheter moins mais mieux. Peu de consommateurs savent où le produit a été fabriqué. La plupart des gens achètent sans lire l'étiquette.",
        "modelAnswer": "المفروض تشتري أقل بس أجود. / قلّة المستهلكين يعرفوا المنتج اتعمل فين. / أغلب الناس بتشتري من غير ما تقرأ الملصق."
      }
    }
  },
  "fr-b1-u09": {
    "unitId": "fr-b1-u09",
    "overview": "في وحدة «راحة ورضا في الشغل» (Mieux-être au travail)، الهدف إنك أتكلم عن راحة العامل وأنصح بتحسين أجواء الشغل. غطّينا القواعد الأساسية: l'obligation et la permission: il faut, je dois, je peux؛ le registre courtois: je souhaiterais, pourriez-vous؛ le gérondif de cause: en travaillant à la maison. وركّزنا على المفردات في محاور: الراحة، الزملاء، التوازن. ومن الجمل اللي اتدربنا عليها «En travaillant de chez soi, on gagne du temps.» و«Je souhaiterais prendre une pause, s'il vous plaît.» و«Il faut que l'ambiance reste positive.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "En travaillant de chez soi, on gagne du temps. Je souhaiterais prendre une pause, s'il vous plaît. Il faut que l'ambiance reste positive.",
        "modelAnswer": "بالشغل من البيت بتوفّر وقت. / كنت أحب آخد استراحة من فضلك. / لازم الأجواء تفضل إيجابية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الراحة» باستخدام: l'obligation et la permission: il faut, je dois, je peux.",
        "prompt": "En travaillant de chez soi, on gagne du temps. Je souhaiterais prendre une pause, s'il vous plaît. Il faut que l'ambiance reste positive.",
        "modelAnswer": "بالشغل من البيت بتوفّر وقت. / كنت أحب آخد استراحة من فضلك. / لازم الأجواء تفضل إيجابية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le bien-être، le collègue، la réunion",
        "modelAnswer": "راحة/رفاه / زميل / اجتماع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il faut que l'ambiance reste positive. Pourriez-vous déplacer la réunion à demain ? En travaillant de chez soi, on gagne du temps.",
        "modelAnswer": "لازم الأجواء تفضل إيجابية. / ممكن تؤجّل الاجتماع لبكرة؟ / بالشغل من البيت بتوفّر وقت."
      }
    }
  },
  "fr-b1-u10": {
    "unitId": "fr-b1-u10",
    "overview": "في وحدة «جديد في الترفيه» (Du neuf dans les loisirs)، الهدف إنك أتكلم عن هواية جديدة ابتدأتها وليه. غطّينا القواعد الأساسية: les verbes + infinitif: commencer à, continuer de, arrêter de, se mettre à؛ les habitudes: prendre l'habitude de, avoir l'occasion de؛ le passé récent: venir de, être en train de. وركّزنا على المفردات في محاور: الهوايات، الأنشطة، التطور. ومن الجمل اللي اتدربنا عليها «Je me suis inscrit à un cours de photographie.» و«Elle a arrêté de regarder la télé pour lire plus.» و«On a l'occasion de faire du bénévolat le week-end.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je me suis inscrit à un cours de photographie. Elle a arrêté de regarder la télé pour lire plus. On a l'occasion de faire du bénévolat le week-end.",
        "modelAnswer": "سجّلت في كورس تصوير. / قعدت تقلّل التلفزيون وتقرأ أكتر. / عندنا فرصة نتطوع في الويك إند."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الهوايات» باستخدام: les verbes + infinitif: commencer à, continuer de, arrêter de, se mettre à.",
        "prompt": "Je me suis inscrit à un cours de photographie. Elle a arrêté de regarder la télé pour lire plus. On a l'occasion de faire du bénévolat le week-end.",
        "modelAnswer": "سجّلت في كورس تصوير. / قعدت تقلّل التلفزيون وتقرأ أكتر. / عندنا فرصة نتطوع في الويك إند."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le loisir، l'activité، commencer",
        "modelAnswer": "ترفيه / نشاط / يبدأ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "On a l'occasion de faire du bénévolat le week-end. Je continue de jouer au football depuis dix ans. Je me suis inscrit à un cours de photographie.",
        "modelAnswer": "عندنا فرصة نتطوع في الويك إند. / بلعب كورة من عشر سنين لسه. / سجّلت في كورس تصوير."
      }
    }
  },
  "fr-b1-u11": {
    "unitId": "fr-b1-u11",
    "overview": "في وحدة «نرتّب صورتنا» ((Se) mettre en scène)، الهدف إنك أتكلم عن صورتي في السوشيال ميديا وأفرّق بينها وبين الحقيقة. غطّينا القواعد الأساسية: ce qui, ce que, ce dont (approfondissement)؛ le discours rapporté avec les réactions: il a expliqué que...؛ les connecteurs d'opposition: pourtant, cependant. وركّزنا على المفردات في محاور: الصورة الشخصية، التواصل، الاختلاف. ومن الجمل اللي اتدربنا عليها «Ce qu'on montre en ligne n'est pas toujours la réalité.» و«Il a expliqué qu'il créait son image avec soin.» و«Elle publie beaucoup, pourtant elle est très discrète.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ce qu'on montre en ligne n'est pas toujours la réalité. Il a expliqué qu'il créait son image avec soin. Elle publie beaucoup, pourtant elle est très discrète.",
        "modelAnswer": "اللي بتوريه أونلاين مش دايمًا الحقيقة. / وضّح إنه بيبني صورته بعناية. / كتير بتنشر، مع إنها بتتكلم قليل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصورة الشخصية» باستخدام: ce qui, ce que, ce dont (approfondissement).",
        "prompt": "Ce qu'on montre en ligne n'est pas toujours la réalité. Il a expliqué qu'il créait son image avec soin. Elle publie beaucoup, pourtant elle est très discrète.",
        "modelAnswer": "اللي بتوريه أونلاين مش دايمًا الحقيقة. / وضّح إنه بيبني صورته بعناية. / كتير بتنشر، مع إنها بتتكلم قليل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'image، le réseau social، publier",
        "modelAnswer": "صورة / سوشيال ميديا / ينشر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Elle publie beaucoup, pourtant elle est très discrète. Ce dont je suis fier, c'est d'être moi-même. Ce qu'on montre en ligne n'est pas toujours la réalité.",
        "modelAnswer": "كتير بتنشر، مع إنها بتتكلم قليل. / اللي أنا فخور بيه إني أكون نفسي. / اللي بتوريه أونلاين مش دايمًا الحقيقة."
      }
    }
  },
  "fr-b1-u12": {
    "unitId": "fr-b1-u12",
    "overview": "في وحدة «نكون مواطنين» (Être citoyen(ne))، الهدف إنك أكلم عن المسؤولية المدنية وأؤيد وأعترض بأدب. غطّينا القواعد الأساسية: l'opposition et la concession: pourtant, cependant, bien que, tandis que؛ le passé simple: il devint, elle prit, nous fûmes؛ les structures: non seulement ... mais aussi. وركّزنا على المفردات في محاور: المواطنة، الحقوق، التضامن. ومن الجمل اللي اتدربنا عليها «Bien que ce soit difficile, chaque citoyen peut agir.» و«La loi fut votée après un long débat.» و«Non seulement il a voté, mais il a aussi proposé une idée.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Bien que ce soit difficile, chaque citoyen peut agir. La loi fut votée après un long débat. Non seulement il a voté, mais il a aussi proposé une idée.",
        "modelAnswer": "رغم إنها صعبة، كل مواطن يقدر يتحرك. / القانون اتصوّت عليه بعد نقاش طويل. / مش بس صوّت، كمان اقترح فكرة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المواطنة» باستخدام: l'opposition et la concession: pourtant, cependant, bien que, tandis que.",
        "prompt": "Bien que ce soit difficile, chaque citoyen peut agir. La loi fut votée après un long débat. Non seulement il a voté, mais il a aussi proposé une idée.",
        "modelAnswer": "رغم إنها صعبة، كل مواطن يقدر يتحرك. / القانون اتصوّت عليه بعد نقاش طويل. / مش بس صوّت، كمان اقترح فكرة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le citoyen، le droit، le devoir",
        "modelAnswer": "مواطن / حق / واجب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Non seulement il a voté, mais il a aussi proposé une idée. Tandis que certains hésitaient, d'autres agissaient. Bien que ce soit difficile, chaque citoyen peut agir.",
        "modelAnswer": "مش بس صوّت، كمان اقترح فكرة. / بينما البعض كان متردد، التانيين كانوا بيتحركوا. / رغم إنها صعبة، كل مواطن يقدر يتحرك."
      }
    }
  },
  "fr-b2-u01": {
    "unitId": "fr-b2-u01",
    "overview": "في وحدة «نخضرّ» (Se mettre au vert)، الهدف إنك أناقش العلاقة بين الطبيعة والصحة وأبني حجة متماسكة. غطّينا القواعد الأساسية: les connecteurs de cause et de but: étant donné que, pour que, de sorte que؛ les impersonnels: il s'agit de, il est question de؛ les propositions infinitives: à force de, sans oublier de. وركّزنا على المفردات في محاور: الطبيعة، الاسترخاء، الموازنة. ومن الجمل اللي اتدربنا عليها «Étant donné le stress quotidien, il est utile de se mettre au vert.» و«Il s'agit de ralentir pour mieux respirer.» و«Le week-end, je pars à la campagne afin de me ressourcer.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Étant donné le stress quotidien, il est utile de se mettre au vert. Il s'agit de ralentir pour mieux respirer. Le week-end, je pars à la campagne afin de me ressourcer.",
        "modelAnswer": "بسبب التوتر اليومي، من المفيد تخرج للطبيعة. / الموضوع إننا نبطّأ عشان نتنفس أحسن. / في الويك إند بروح الريف عشان أجدد طاقتي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطبيعة» باستخدام: les connecteurs de cause et de but: étant donné que, pour que, de sorte que.",
        "prompt": "Étant donné le stress quotidien, il est utile de se mettre au vert. Il s'agit de ralentir pour mieux respirer. Le week-end, je pars à la campagne afin de me ressourcer.",
        "modelAnswer": "بسبب التوتر اليومي، من المفيد تخرج للطبيعة. / الموضوع إننا نبطّأ عشان نتنفس أحسن. / في الويك إند بروح الريف عشان أجدد طاقتي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le cadre naturel، s'évader، le bien-être",
        "modelAnswer": "مكان طبيعي / يخرج من الروتين / راحة/رفاه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Le week-end, je pars à la campagne afin de me ressourcer. À force de marcher, on retrouve son équilibre. Étant donné le stress quotidien, il est utile de se mettre au vert.",
        "modelAnswer": "في الويك إند بروح الريف عشان أجدد طاقتي. / لما تمشي كتير بتلاقي توازنك. / بسبب التوتر اليومي، من المفيد تخرج للطبيعة."
      }
    }
  },
  "fr-b2-u02": {
    "unitId": "fr-b2-u02",
    "overview": "في وحدة «تكون ولا تملك؟» (Être ou avoir ?)، الهدف إنك أناقش قيمة الأشياء مقابل القيم والتجارب. غطّينا القواعد الأساسية: le conditionnel présent et passé (rappel approfondi)؛ les structures comparatives: au même titre que, à l'inverse de, contrairement à؛ exprimer l'évaluation: cela vaut la peine de, rien ne vaut. وركّزنا على المفردات في محاور: القيم، الملكية، التجارب. ومن الجمل اللي اتدربنا عليها «Rien ne vaut une expérience bien vécue.» و«À l'inverse du luxe, le calme enrichit vraiment.» و«Cela vaut la peine de posséder moins pour vivre plus.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Rien ne vaut une expérience bien vécue. À l'inverse du luxe, le calme enrichit vraiment. Cela vaut la peine de posséder moins pour vivre plus.",
        "modelAnswer": "مفيش حاجة تعدل تجربة عايشتها كويس. / عكس الفخامة، الهدوء بيثرّينا بجد. / يستاهل تملك أقل عشان تعيش أكتر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القيم» باستخدام: le conditionnel présent et passé (rappel approfondi).",
        "prompt": "Rien ne vaut une expérience bien vécue. À l'inverse du luxe, le calme enrichit vraiment. Cela vaut la peine de posséder moins pour vivre plus.",
        "modelAnswer": "مفيش حاجة تعدل تجربة عايشتها كويس. / عكس الفخامة، الهدوء بيثرّينا بجد. / يستاهل تملك أقل عشان تعيش أكتر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la valeur، la possession، l'expérience",
        "modelAnswer": "قيمة / ملكية / تجربة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Cela vaut la peine de posséder moins pour vivre plus. J'aurais préféré des souvenirs à des objets. Rien ne vaut une expérience bien vécue.",
        "modelAnswer": "يستاهل تملك أقل عشان تعيش أكتر. / كنت أفضّل ذكريات بدل الحاجات. / مفيش حاجة تعدل تجربة عايشتها كويس."
      }
    }
  },
  "fr-b2-u03": {
    "unitId": "fr-b2-u03",
    "overview": "في وحدة «تدور على طريقك» (Chercher sa voie)، الهدف إنك أنصح حدّ يدور على مساره المهني بأسلوب مهني مرن. غطّينا القواعد الأساسية: le subjonctif présent et passé avec les verbes de pensée؛ orienter et conseiller: il convient de, vous pourriez envisager؛ les hypothèses: à condition que, pourvu que. وركّزنا على المفردات في محاور: التوجيه، المهنة، المشروع. ومن الجمل اللي اتدربنا عليها «Il convient de clarifier sa vocation avant de postuler.» و«À condition que tu t'entraînes, tu réussiras l'entretien.» و«Je doute que ce poste corresponde à ton profil.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Il convient de clarifier sa vocation avant de postuler. À condition que tu t'entraînes, tu réussiras l'entretien. Je doute que ce poste corresponde à ton profil.",
        "modelAnswer": "من المناسب توضّح ميّزاتك قبل ما تقدّم. / بشرط إنك تتمرن هتنجح في المقابلة. / بشك إن الوظيفة دي تناسب ملفك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التوجيه» باستخدام: le subjonctif présent et passé avec les verbes de pensée.",
        "prompt": "Il convient de clarifier sa vocation avant de postuler. À condition que tu t'entraînes, tu réussiras l'entretien. Je doute que ce poste corresponde à ton profil.",
        "modelAnswer": "من المناسب توضّح ميّزاتك قبل ما تقدّم. / بشرط إنك تتمرن هتنجح في المقابلة. / بشك إن الوظيفة دي تناسب ملفك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'orientation، le stage، le tuteur",
        "modelAnswer": "توجيه / تدريب/ستاج / مرشد/موجّه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je doute que ce poste corresponde à ton profil. Vous pourriez envisager une orientation en alternance. Il convient de clarifier sa vocation avant de postuler.",
        "modelAnswer": "بشك إن الوظيفة دي تناسب ملفك. / ممكن تفكّروا في توجيه بالتناوب بين الشغل والدراسة. / من المناسب توضّح ميّزاتك قبل ما تقدّم."
      }
    }
  },
  "fr-b2-u04": {
    "unitId": "fr-b2-u04",
    "overview": "في وحدة «متصل ولا غير متصل» (Être connecté ou ne pas être)، الهدف إنك أحلّل أثر الرقمنة في حياتي بأسلوب متوازن. غطّينا القواعد الأساسية: la voix pronominale passive: on dit que, il se raconte que؛ les registres: soutenu, courant, familier؛ les modalisateurs d'atténuation: en quelque sorte, pour ainsi dire. وركّزنا على المفردات في محاور: الرقمنة، المنصات، العلاقات. ومن الجمل اللي اتدربنا عليها «On dit que l'algorithme oriente nos choix.» و«Il se trouve que je suis hyperconnecté depuis deux ans.» و«En quelque sorte, la plateforme nous connaît mieux que nous.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "On dit que l'algorithme oriente nos choix. Il se trouve que je suis hyperconnecté depuis deux ans. En quelque sorte, la plateforme nous connaît mieux que nous.",
        "modelAnswer": "بيقولوا إن الخوارزمية بتوجّه اختياراتنا. / طلع إني فرط الاتصال من سنتين. / شكل ما المنصة بتعرفنا أكتر منّا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرقمنة» باستخدام: la voix pronominale passive: on dit que, il se raconte que.",
        "prompt": "On dit que l'algorithme oriente nos choix. Il se trouve que je suis hyperconnecté depuis deux ans. En quelque sorte, la plateforme nous connaît mieux que nous.",
        "modelAnswer": "بيقولوا إن الخوارزمية بتوجّه اختياراتنا. / طلع إني فرط الاتصال من سنتين. / شكل ما المنصة بتعرفنا أكتر منّا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la connexion، la plateforme، l'algorithme",
        "modelAnswer": "اتصال / منصّة / خوارزمية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "En quelque sorte, la plateforme nous connaît mieux que nous. Dans un registre plus familier, on dirait : c'est addictif. On dit que l'algorithme oriente nos choix.",
        "modelAnswer": "شكل ما المنصة بتعرفنا أكتر منّا. / بتسجيل أقرب ممكن نقول: الموضوع مسبّب إدمان. / بيقولوا إن الخوارزمية بتوجّه اختياراتنا."
      }
    }
  },
  "fr-b2-u05": {
    "unitId": "fr-b2-u05",
    "overview": "في وحدة «الماضي والحاضر» (Histoire au passé et au présent)، الهدف إنك أقارن بين حقبة تاريخية واليوم بسرد سلس. غطّينا القواعد الأساسية: le passé simple narratif: il devint, elles prirent؛ le plus-que-parfait: avait déjà؛ les relations temporelles: lorsque, alors que, depuis que, auparavant. وركّزنا على المفردات في محاور: الماضي، التراث، التغيّر. ومن الجمل اللي اتدربنا عليها «Auparavant, le quartier était un champ ; aujourd'hui, c'est un parc.» و«Lorsque la ville fut fondée, personne n'imaginait ce développement.» و«Les monuments avaient déjà été restaurés avant la visite.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Auparavant, le quartier était un champ ; aujourd'hui, c'est un parc. Lorsque la ville fut fondée, personne n'imaginait ce développement. Les monuments avaient déjà été restaurés avant la visite.",
        "modelAnswer": "قبل كان حقل، دلوقتي بقى حديقة. / لما المدينة اتأسست محدش كان متخيل التطور ده. / الأثار كانت اترمّمت قبل الزيارة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الماضي» باستخدام: le passé simple narratif: il devint, elles prirent.",
        "prompt": "Auparavant, le quartier était un champ ; aujourd'hui, c'est un parc. Lorsque la ville fut fondée, personne n'imaginait ce développement. Les monuments avaient déjà été restaurés avant la visite.",
        "modelAnswer": "قبل كان حقل، دلوقتي بقى حديقة. / لما المدينة اتأسست محدش كان متخيل التطور ده. / الأثار كانت اترمّمت قبل الزيارة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'héritage، le monument، l'époque",
        "modelAnswer": "إرث / معلم/نصب / عصر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Les monuments avaient déjà été restaurés avant la visite. Alors que le passé nous éclaire, le présent se transforme. Auparavant, le quartier était un champ ; aujourd'hui, c'est un parc.",
        "modelAnswer": "الأثار كانت اترمّمت قبل الزيارة. / بينما الماضي بينوّرنا، الحاضر بيتغيّر. / قبل كان حقل، دلوقتي بقى حديقة."
      }
    }
  },
  "fr-b2-u06": {
    "unitId": "fr-b2-u06",
    "overview": "في وحدة «نرفع المرساة» (Lever l'ancre)، الهدف إنك أروي رحلة تغيير في حياتي بتفاصيل مكانية وزمنية. غطّينا القواعد الأساسية: le récit: imparfait, passé simple, plus-que-parfait؛ les compléments de lieu détaillés: au-delà de, à travers, le long de؛ le gérondif de circonstance: en longeant la côte. وركّزنا على المفردات في محاور: الإبحار، الرحلات، التحول. ومن الجمل اللي اتدربنا عليها «En longeant la côte, nous avons aperçu un vieux port.» و«Le navire leva l'ancre alors que le soleil se couchait.» و«Au-delà du cap, la mer devenait agitée.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "En longeant la côte, nous avons aperçu un vieux port. Le navire leva l'ancre alors que le soleil se couchait. Au-delà du cap, la mer devenait agitée.",
        "modelAnswer": "وإحنا ماشيين على الساحل شفنا ميناء قديم. / السفينة رفعت المرساة والشمس كانت بتغرب. / بعد الرأس البحر بيبقى هايج."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإبحار» باستخدام: le récit: imparfait, passé simple, plus-que-parfait.",
        "prompt": "En longeant la côte, nous avons aperçu un vieux port. Le navire leva l'ancre alors que le soleil se couchait. Au-delà du cap, la mer devenait agitée.",
        "modelAnswer": "وإحنا ماشيين على الساحل شفنا ميناء قديم. / السفينة رفعت المرساة والشمس كانت بتغرب. / بعد الرأس البحر بيبقى هايج."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'ancre، la côte، naviguer",
        "modelAnswer": "مرساة / ساحل / يبحر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Au-delà du cap, la mer devenait agitée. Nous avions préparé la traversée depuis des semaines. En longeant la côte, nous avons aperçu un vieux port.",
        "modelAnswer": "بعد الرأس البحر بيبقى هايج. / كنا جهّزنا العبور من أسابيع. / وإحنا ماشيين على الساحل شفنا ميناء قديم."
      }
    }
  },
  "fr-b2-u07": {
    "unitId": "fr-b2-u07",
    "overview": "في وحدة «معنى الخبر» (Le sens de l'actu)، الهدف إنك أحلّل مقالاً إخبارياً وأميّز المعلومة عن التأويل. غطّينا القواعد الأساسية: l'information indirecte: selon, d'après, on affirme que؛ le conditionnel de l'information: serait, pourrait؛ les modalisateurs: sans doute, apparemment, manifestement. وركّزنا على المفردات في محاور: الإعلام، المصادر، التحليل. ومن الجمل اللي اتدربنا عليها «D'après le sondage, la mesure serait impopulaire.» و«On affirme que les chiffres ont été vérifiés.» و«Apparemment, la rédaction a retiré l'article.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "D'après le sondage, la mesure serait impopulaire. On affirme que les chiffres ont été vérifiés. Apparemment, la rédaction a retiré l'article.",
        "modelAnswer": "حسب الاستطلاع المقترح مش رأي شعبي. / بيتأكدوا إن الأرقام اتأكّدت. / على ما يبدو هيئة التحرير سحبت المقال."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإعلام» باستخدام: l'information indirecte: selon, d'après, on affirme que.",
        "prompt": "D'après le sondage, la mesure serait impopulaire. On affirme que les chiffres ont été vérifiés. Apparemment, la rédaction a retiré l'article.",
        "modelAnswer": "حسب الاستطلاع المقترح مش رأي شعبي. / بيتأكدوا إن الأرقام اتأكّدت. / على ما يبدو هيئة التحرير سحبت المقال."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'actualité، le journaliste، la rédaction",
        "modelAnswer": "أخبار / صحفي / هيئة تحرير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Apparemment, la rédaction a retiré l'article. Sans doute, le buzz a influencé l'info. D'après le sondage, la mesure serait impopulaire.",
        "modelAnswer": "على ما يبدو هيئة التحرير سحبت المقال. / من غير شك الضجة أثّرت على الخبر. / حسب الاستطلاع المقترح مش رأي شعبي."
      }
    }
  },
  "fr-b2-u08": {
    "unitId": "fr-b2-u08",
    "overview": "في وحدة «اهتموا بنفسكم!» (Prenez soin de vous !)، الهدف إنك أنصح بنمط حياة صحي بنبرة مقنعة ومرنة. غطّينا القواعد الأساسية: les recommandations nuancées: il serait souhaitable que + subjonctif؛ le gérondif de cause: en dormant mieux؛ les infinitifs de conseil: veiller à, éviter de, essayer de. وركّزنا على المفردات في محاور: الصحة، التوازن، العادات. ومن الجمل اللي اتدربنا عليها «En dormant sept heures, tu gardes ton énergie.» و«Il serait souhaitable que tu réduises ton stress.» و«Veille à bien t'alimenter et à marcher chaque jour.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "En dormant sept heures, tu gardes ton énergie. Il serait souhaitable que tu réduises ton stress. Veille à bien t'alimenter et à marcher chaque jour.",
        "modelAnswer": "بنوم سبع ساعات بتحافظ على طاقتك. / من الأنسب إنك تقلّل توترك. / اهتم بأكلك كويس وامشي كل يوم."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصحة» باستخدام: les recommandations nuancées: il serait souhaitable que + subjonctif.",
        "prompt": "En dormant sept heures, tu gardes ton énergie. Il serait souhaitable que tu réduises ton stress. Veille à bien t'alimenter et à marcher chaque jour.",
        "modelAnswer": "بنوم سبع ساعات بتحافظ على طاقتك. / من الأنسب إنك تقلّل توترك. / اهتم بأكلك كويس وامشي كل يوم."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'équilibre، le bien-être، le stress",
        "modelAnswer": "توازن / راحة/رفاه / توتر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Veille à bien t'alimenter et à marcher chaque jour. Essaie de méditer dix minutes par jour. En dormant sept heures, tu gardes ton énergie.",
        "modelAnswer": "اهتم بأكلك كويس وامشي كل يوم. / جرّب تتأمّل عشر دقايق كل يوم. / بنوم سبع ساعات بتحافظ على طاقتك."
      }
    }
  },
  "fr-b2-u09": {
    "unitId": "fr-b2-u09",
    "overview": "في وحدة «الغنى بالمشاركة» (La richesse en partage)، الهدف إنك ناقش اقتصاد المشاركة وقيم التضامن بأسلوب راقٍ. غطّينا القواعد الأساسية: les impersonnels élevés: il incombe à, il convient de, il est du devoir de؛ les comparaisons économiques: à l'instar de, à l'image de؛ les structures de quantité abstraite: une part de, un sentiment de. وركّزنا على المفردات في محاور: التضامن، الاقتصاد، المشاركة. ومن الجمل اللي اتدربنا عليها «Il incombe aux entreprises de favoriser le partage.» و«À l'instar des coopératives, certaines structures partagent leurs bénéfices.» و«Il convient de repenser la redistribution des richesses.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Il incombe aux entreprises de favoriser le partage. À l'instar des coopératives, certaines structures partagent leurs bénéfices. Il convient de repenser la redistribution des richesses.",
        "modelAnswer": "من واجب الشركات تيسّر المشاركة. / زي التعاونيات، بعض المؤسسات بتشارك أرباحها. / من المناسب نعيد التفكير في إعادة توزيع الثروات."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التضامن» باستخدام: les impersonnels élevés: il incombe à, il convient de, il est du devoir de.",
        "prompt": "Il incombe aux entreprises de favoriser le partage. À l'instar des coopératives, certaines structures partagent leurs bénéfices. Il convient de repenser la redistribution des richesses.",
        "modelAnswer": "من واجب الشركات تيسّر المشاركة. / زي التعاونيات، بعض المؤسسات بتشارك أرباحها. / من المناسب نعيد التفكير في إعادة توزيع الثروات."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la richesse، le partage، la solidarité",
        "modelAnswer": "غنى/ثروة / مشاركة / تضامن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il convient de repenser la redistribution des richesses. Un petit don peut changer une part de la communauté. Il incombe aux entreprises de favoriser le partage.",
        "modelAnswer": "من المناسب نعيد التفكير في إعادة توزيع الثروات. / تبرّع صغير ممكن يغيّر جزء من المجتمع. / من واجب الشركات تيسّر المشاركة."
      }
    }
  },
  "fr-b2-u10": {
    "unitId": "fr-b2-u10",
    "overview": "في وحدة «بتتكلّم فرنسي؟» (Parlez-vous français ?)، الهدف إنك أناقش قيمة تعلّم الفرنسي وأستعمل المصطلحات اللغوية. غطّينا القواعد الأساسية: la problématique: non seulement ... mais encore؛ le métalangage linguistique: le lexique, la syntaxe, la prononciation؛ le discours rapporté avec citation: il a soutenu que.... وركّزنا على المفردات في محاور: اللغات، التعلّم، الفرنكوفونية. ومن الجمل اللي اتدربنا عليها «Non seulement le français élargit l'horizon, mais encore il ouvre des portes.» و«Il a soutenu que l'accent n'était pas un obstacle.» و«Le lexique d'une langue révèle sa culture.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Non seulement le français élargit l'horizon, mais encore il ouvre des portes. Il a soutenu que l'accent n'était pas un obstacle. Le lexique d'une langue révèle sa culture.",
        "modelAnswer": "مش بس يوسّع الأفق، كمان بيفتح أبواب. / أكد إن اللكنة مش عقبة. / معجم اللغة بينكشف ثقافتها."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «اللغات» باستخدام: la problématique: non seulement ... mais encore.",
        "prompt": "Non seulement le français élargit l'horizon, mais encore il ouvre des portes. Il a soutenu que l'accent n'était pas un obstacle. Le lexique d'une langue révèle sa culture.",
        "modelAnswer": "مش بس يوسّع الأفق، كمان بيفتح أبواب. / أكد إن اللكنة مش عقبة. / معجم اللغة بينكشف ثقافتها."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la langue، le bilinguisme، la prononciation",
        "modelAnswer": "لغة / ازدواج لغوي / نطق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Le lexique d'une langue révèle sa culture. On estime que la francophonie compte plus de 300 millions de personnes. Non seulement le français élargit l'horizon, mais encore il ouvre des portes.",
        "modelAnswer": "معجم اللغة بينكشف ثقافتها. / يُقدّر إن الفرانكفونية فيها أكتر من ٣٠٠ مليون شخص. / مش بس يوسّع الأفق، كمان بيفتح أبواب."
      }
    }
  },
  "fr-b2-u11": {
    "unitId": "fr-b2-u11",
    "overview": "في وحدة «هنوصل لفين؟» (Jusqu'où irons-nous ?)، الهدف إنك أناقش تطورات علمية مستقبلية بحذر واحتمالات. غطّينا القواعد الأساسية: les hypothèses lointaines: si jamais, dans l'hypothèse où + subjonctif؛ les probabilités: il se peut que, sans doute que, nul doute que؛ les projets: envisager que, prévoir que. وركّزنا على المفردات في محاور: المستقبل، العلم، الأخلاقيات. ومن الجمل اللي اتدربنا عليها «Si jamais l'intelligence artificielle devient consciente, il faudra légiférer.» و«Il se peut que les métiers changent plus vite qu'on ne le croit.» و«Dans l'hypothèse où la fusion réussirait, l'énergie serait abondante.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Si jamais l'intelligence artificielle devient consciente, il faudra légiférer. Il se peut que les métiers changent plus vite qu'on ne le croit. Dans l'hypothèse où la fusion réussirait, l'énergie serait abondante.",
        "modelAnswer": "لو الذكاء الاصطناعي بقى واعي، هنحتاج نشرّع. / ممكن الشغل يتغيّر أسرع من ما نصدق. / في حالة نجاح الاندماج، الطاقة هتبقى وفيرة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المستقبل» باستخدام: les hypothèses lointaines: si jamais, dans l'hypothèse où + subjonctif.",
        "prompt": "Si jamais l'intelligence artificielle devient consciente, il faudra légiférer. Il se peut que les métiers changent plus vite qu'on ne le croit. Dans l'hypothèse où la fusion réussirait, l'énergie serait abondante.",
        "modelAnswer": "لو الذكاء الاصطناعي بقى واعي، هنحتاج نشرّع. / ممكن الشغل يتغيّر أسرع من ما نصدق. / في حالة نجاح الاندماج، الطاقة هتبقى وفيرة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'avenir، le progrès، la technologie",
        "modelAnswer": "المستقبل / تقدم / تكنولوجيا"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Dans l'hypothèse où la fusion réussirait, l'énergie serait abondante. Nul doute que l'éthique doit accompagner l'innovation. Si jamais l'intelligence artificielle devient consciente, il faudra légiférer.",
        "modelAnswer": "في حالة نجاح الاندماج، الطاقة هتبقى وفيرة. / مفيش شك إن الأخلاقيات لازم ترافق الابتكار. / لو الذكاء الاصطناعي بقى واعي، هنحتاج نشرّع."
      }
    }
  },
  "fr-b2-u12": {
    "unitId": "fr-b2-u12",
    "overview": "في وحدة «قوة الفنون» (La force des arts)، الهدف إنك أقدّر عملاً فنياً بأسلوب راقٍ وأراجع تقدّمي في المستوى. غطّينا القواعد الأساسية: les jugements esthétiques: cela m'a beaucoup touché que + subjonctif؛ les figures de style courantes: métaphore, comparaison, antithèse؛ le registre soutenu et la récapitulation du niveau. وركّزنا على المفردات في محاور: الفنون، التقدير، المستوى. ومن الجمل اللي اتدربنا عليها «Cette œuvre m'a touché qu'elle soit si simple et si forte.» و«La métaphore traverse tout le recueil.» و«Antithèse : le silence y est plus éloquent que les cris.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Cette œuvre m'a touché qu'elle soit si simple et si forte. La métaphore traverse tout le recueil. Antithèse : le silence y est plus éloquent que les cris.",
        "modelAnswer": "القطعة دي أثرت فيّ إنها بسيطة وفيها قوة. / الاستعارة ممتدة في المجموعة كلها. / في مقابلة: الصمت فيها أبلغ من الصراخ."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفنون» باستخدام: les jugements esthétiques: cela m'a beaucoup touché que + subjonctif.",
        "prompt": "Cette œuvre m'a touché qu'elle soit si simple et si forte. La métaphore traverse tout le recueil. Antithèse : le silence y est plus éloquent que les cris.",
        "modelAnswer": "القطعة دي أثرت فيّ إنها بسيطة وفيها قوة. / الاستعارة ممتدة في المجموعة كلها. / في مقابلة: الصمت فيها أبلغ من الصراخ."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'œuvre، l'artiste، la création",
        "modelAnswer": "عمل فني / فنان / إبداع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Antithèse : le silence y est plus éloquent que les cris. En bilan, les arts nous apprennent à regarder autrement. Cette œuvre m'a touché qu'elle soit si simple et si forte.",
        "modelAnswer": "في مقابلة: الصمت فيها أبلغ من الصراخ. / في الحصيلة، الفنون بتتعلّمنا نبص بشكل تاني. / القطعة دي أثرت فيّ إنها بسيطة وفيها قوة."
      }
    }
  },
  "fr-c1-u01": {
    "unitId": "fr-c1-u01",
    "overview": "في وحدة «إتقان الجزم والتنغيم» (Le subjonctif au naturel)، الهدف إنك أستخدم subjonctif بشكل طبيعي في كل السياقات. غطّينا القواعد الأساسية: subjonctif présent complet (que je sois, qu'il ait)؛ locutions: bien que, pour que, avant que؛ les impersonnels: il faut que, il est bon que. وركّزنا على المفردات في محاور: التعبيرات الجملية، التفضيلات، التقدير. ومن الجمل اللي اتدربنا عليها «Bien que ce soit difficile, je continue.» و«Il faut que la réponse soit claire.» و«À moins que tu ne puisses venir.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Bien que ce soit difficile, je continue. Il faut que la réponse soit claire. À moins que tu ne puisses venir.",
        "modelAnswer": "رغم إن ده صعب، بكمل. / لازم الإجابة تبقى واضحة. / إلا إذا قدرت تيجي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعبيرات الجملية» باستخدام: subjonctif présent complet (que je sois, qu'il ait).",
        "prompt": "Bien que ce soit difficile, je continue. Il faut que la réponse soit claire. À moins que tu ne puisses venir.",
        "modelAnswer": "رغم إن ده صعب، بكمل. / لازم الإجابة تبقى واضحة. / إلا إذا قدرت تيجي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "bien que، pour que، avant que",
        "modelAnswer": "رغم أن / علشان / قبل ما"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "À moins que tu ne puisses venir. Je cherche un logement tel que tu l'as décrit. Bien que ce soit difficile, je continue.",
        "modelAnswer": "إلا إذا قدرت تيجي. / بدور على سكن زي ما وصفت. / رغم إن ده صعب، بكمل."
      }
    }
  },
  "fr-c1-u02": {
    "unitId": "fr-c1-u02",
    "overview": "في وحدة «السياقات والسجلات اللغوية» (Selon le registre)، الهدف إنك أبدّل بين الفصحى والعامية (soutenu/courant/familier) حسب الموقف. غطّينا القواعد الأساسية: les registres de langue؛ passif et tournures impersonnelles؛ les formules de politesse élevées. وركّزنا على المفردات في محاور: الرسمية، اللباقة، التباين. ومن الجمل اللي اتدربنا عليها «Dans un contexte formel, j'utilise un registre soutenu.» و«Je me permets de vous signaler...» و«En termes simples, c'est trop compliqué.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Dans un contexte formel, j'utilise un registre soutenu. Je me permets de vous signaler... En termes simples, c'est trop compliqué.",
        "modelAnswer": "في سياق رسمي بستخدم لغة مؤدبة. / اسمح لي أشير لكم... / ببساطة، الموضوع معقّد أوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرسمية» باستخدام: les registres de langue.",
        "prompt": "Dans un contexte formel, j'utilise un registre soutenu. Je me permets de vous signaler... En termes simples, c'est trop compliqué.",
        "modelAnswer": "في سياق رسمي بستخدم لغة مؤدبة. / اسمح لي أشير لكم... / ببساطة، الموضوع معقّد أوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "le registre، soutenu، familier",
        "modelAnswer": "سجل لغوي / فصحى/مؤدب / عامي/ودّي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "En termes simples, c'est trop compliqué. Je vous saurais gré de bien vouloir... Dans un contexte formel, j'utilise un registre soutenu.",
        "modelAnswer": "ببساطة، الموضوع معقّد أوي. / أُقدّر لو تفضّل بـ... / في سياق رسمي بستخدم لغة مؤدبة."
      }
    }
  },
  "fr-c1-u03": {
    "unitId": "fr-c1-u03",
    "overview": "في وحدة «التعبيرات والأمثال» (Les expressions idiomatiques)، الهدف إنك أستخدم تعابير وأمثال فرنسية بشكل مناسب وسليم. غطّينا القواعد الأساسية: les expressions figées؛ les proverbes؛ les figures de style basiques. وركّزنا على المفردات في محاور: التعبيرات، الأمثال، الأغاني الشائعة. ومن الجمل اللي اتدربنا عليها «Ça coûte les yeux de la tête à Paris.» و«On est sur la même longueur d'onde.» و«Il est tombé dans les pommes hier.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ça coûte les yeux de la tête à Paris. On est sur la même longueur d'onde. Il est tombé dans les pommes hier.",
        "modelAnswer": "غالي جداً في باريس. / إحنا متفقين في الرأي. / وقع من طوله إمبارح."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعبيرات» باستخدام: les expressions figées.",
        "prompt": "Ça coûte les yeux de la tête à Paris. On est sur la même longueur d'onde. Il est tombé dans les pommes hier.",
        "modelAnswer": "غالي جداً في باريس. / إحنا متفقين في الرأي. / وقع من طوله إمبارح."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "avoir le cafard، coûter les yeux de la tête، tomber dans les pommes",
        "modelAnswer": "يكون زعلان/كئيب / يكون غالي جداً / يسقط من طوله"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il est tombé dans les pommes hier. C'est du beurre et l'argent du beurre. Ça coûte les yeux de la tête à Paris.",
        "modelAnswer": "وقع من طوله إمبارح. / ده كسب من كل ناحية. / غالي جداً في باريس."
      }
    }
  },
  "fr-c1-u04": {
    "unitId": "fr-c1-u04",
    "overview": "في وحدة «قيادة الاجتماعات» (Réunion de travail)، الهدف إنك أقود أو أشارك في اجتماع مهني: أفكار، اعتراضات، خلاصات. غطّينا القواعد الأساسية: les tours professionnels (je propose que...)؛ les passives: il a été décidé que...؛ récapituler et conclure. وركّزنا على المفردات في محاور: الاجتماع، الإدارة، الخلاصة. ومن الجمل اللي اتدربنا عليها «Je propose que nous passions au point suivant.» و«Il a été décidé de repousser la date.» و«Faisons le point sur les réserves.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Je propose que nous passions au point suivant. Il a été décidé de repousser la date. Faisons le point sur les réserves.",
        "modelAnswer": "أقترح إننا نروح للنقطة اللي بعدها. / اتقرر تأجيل التاريخ. / نراجع التحفظات."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاجتماع» باستخدام: les tours professionnels (je propose que...).",
        "prompt": "Je propose que nous passions au point suivant. Il a été décidé de repousser la date. Faisons le point sur les réserves.",
        "modelAnswer": "أقترح إننا نروح للنقطة اللي بعدها. / اتقرر تأجيل التاريخ. / نراجع التحفظات."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'ordre du jour، le compte rendu، trancher",
        "modelAnswer": "جدول الأعمال / محضر / يُحسم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Faisons le point sur les réserves. La feuille de route est validée. Je propose que nous passions au point suivant.",
        "modelAnswer": "نراجع التحفظات. / خارطة الطريق اتوافق عليها. / أقترح إننا نروح للنقطة اللي بعدها."
      }
    }
  },
  "fr-c1-u05": {
    "unitId": "fr-c1-u05",
    "overview": "في وحدة «الإعلام والنقد النقدي» (Analyser un article)، الهدف إنك أحلّل مقال أو تقرير: مواقف، حجج، منهجية. غطّينا القواعد الأساسية: analyser: l'auteur soutient que...؛ les connecteurs logiques avancés؛ le discours indirect complet. وركّزنا على المفردات في محاور: التحليل، النقض، المنهجية. ومن الجمل اللي اتدربنا عليها «L'auteur soutient que la tendance va s'inverser.» و«Sa démonstration manque de preuves.» و«L'angle pris est original.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "L'auteur soutient que la tendance va s'inverser. Sa démonstration manque de preuves. L'angle pris est original.",
        "modelAnswer": "كاتب بيؤيد إن الترند هيتقلب. / برهانه ناقص أدلة. / الزاوية المختارة أصلية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحليل» باستخدام: analyser: l'auteur soutient que....",
        "prompt": "L'auteur soutient que la tendance va s'inverser. Sa démonstration manque de preuves. L'angle pris est original.",
        "modelAnswer": "كاتب بيؤيد إن الترند هيتقلب. / برهانه ناقص أدلة. / الزاوية المختارة أصلية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'analyse، la démonstration، la thèse",
        "modelAnswer": "تحليل / برهان/عرض / أطروحة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "L'angle pris est original. Les conclusions découlent logiquement. L'auteur soutient que la tendance va s'inverser.",
        "modelAnswer": "الزاوية المختارة أصلية. / الاستنتاجات بتتبع منطقيًا. / كاتب بيؤيد إن الترند هيتقلب."
      }
    }
  },
  "fr-c1-u06": {
    "unitId": "fr-c1-u06",
    "overview": "في وحدة «محادثة حرّة C1» (Débat libre C1)، الهدف إنك محادثة طويلة بثقة: أدافع، أحلّل، وأستمع وأردّ بعمق. غطّينا القواعد الأساسية: révision: tous les subjonctifs, conditionnels؛ les structures emphatiques؛ relancer et synthétiser. وركّزنا على المفردات في محاور: النقاش، التقييم، العمق. ومن الجمل اللي اتدربنا عليها «Pourrais-tu préciser ton propos ?» و«J'y vois deux aspects distincts.» و«Le fond est juste, la forme moins.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Pourrais-tu préciser ton propos ? J'y vois deux aspects distincts. Le fond est juste, la forme moins.",
        "modelAnswer": "ممكن توضّح قصدك؟ / بشوف فيها وجهين مختلفين. / الجوهر صح، الشكل أقل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «النقاش» باستخدام: révision: tous les subjonctifs, conditionnels.",
        "prompt": "Pourrais-tu préciser ton propos ? J'y vois deux aspects distincts. Le fond est juste, la forme moins.",
        "modelAnswer": "ممكن توضّح قصدك؟ / بشوف فيها وجهين مختلفين. / الجوهر صح، الشكل أقل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la profondeur، l'envergure، sous-entendre",
        "modelAnswer": "عمق / حجم/نطاق / يلمّح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Le fond est juste, la forme moins. Revenons au cœur du sujet. Pourrais-tu préciser ton propos ?",
        "modelAnswer": "الجوهر صح، الشكل أقل. / نرجع لجوهر الموضوع. / ممكن توضّح قصدك؟"
      }
    }
  },
  "fr-c2-u01": {
    "unitId": "fr-c2-u01",
    "overview": "في وحدة «الدقة المعجمية» (Les nuances du lexique)، الهدف إنك أفرّق بين مترادفات دقيقة وأستخدمها في سياقها الصحيح. غطّينا القواعد الأساسية: les faux amis et les nuances؛ la précision lexicale؛ les registres et la connotation. وركّزنا على المفردات في محاور: الترادفات، الدقة، التمييز. ومن الجمل اللي اتدربنا عليها «Ce n'est pas exactement ce que je voulais dire.» و«Le terme juste serait « nuance ».» و«Il y a une différence de connotation.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Ce n'est pas exactement ce que je voulais dire. Le terme juste serait « nuance ». Il y a une différence de connotation.",
        "modelAnswer": "مش بالظبط قصدي. / المصطلح الصح هو «فارق دقيق». / في فرق في الدلالة الضمنية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الترادفات» باستخدام: les faux amis et les nuances.",
        "prompt": "Ce n'est pas exactement ce que je voulais dire. Le terme juste serait « nuance ». Il y a une différence de connotation.",
        "modelAnswer": "مش بالظبط قصدي. / المصطلح الصح هو «فارق دقيق». / في فرق في الدلالة الضمنية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "observer / regarder / voir، demander / exiger / supplier، dire / affirmer / prétendre",
        "modelAnswer": "يلاحظ/ينظر/يرى / يطلب/يُلزَم/يتوسل / يقول/يؤكد/يزعم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Il y a une différence de connotation. Précisons les mots avant d'avancer. Ce n'est pas exactement ce que je voulais dire.",
        "modelAnswer": "في فرق في الدلالة الضمنية. / نوضّح الكلمات قبل ما نكمل. / مش بالظبط قصدي."
      }
    }
  },
  "fr-c2-u02": {
    "unitId": "fr-c2-u02",
    "overview": "في وحدة «الإضاءة والسخرية» (Ironie et argumentation fine)، الهدف إنك أستخدم السخرية والتهكم اللطيف وأفكّك الحجج الدقيقة. غطّينا القواعد الأساسية: l'ironie et l'understatement؛ les concessives délicates (certes... mais)؛ les atténuations et renforcements. وركّزنا على المفردات في محاور: السخرية، التلاعب بالأسلوب، النقد. ومن الجمل اللي اتدربنا عليها «Certes, l'idée est séduisante ; pour autant, elle est fragile.» و«C'est une solution... originale.» و«Sous-entendu : personne n'est prêt.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Certes, l'idée est séduisante ; pour autant, elle est fragile. C'est une solution... originale. Sous-entendu : personne n'est prêt.",
        "modelAnswer": "صحيح الفكرة مغرية، ومع ذلك هشّة. / دي حل... أصيل (بمعنى ساخر). / اللي مقصود: محدش مستعد."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السخرية» باستخدام: l'ironie et l'understatement.",
        "prompt": "Certes, l'idée est séduisante ; pour autant, elle est fragile. C'est une solution... originale. Sous-entendu : personne n'est prêt.",
        "modelAnswer": "صحيح الفكرة مغرية، ومع ذلك هشّة. / دي حل... أصيل (بمعنى ساخر). / اللي مقصود: محدش مستعد."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'ironie، le sous-entendu، certes",
        "modelAnswer": "سخرية / إيهام/لمحة / نعم/صحيح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Sous-entendu : personne n'est prêt. Adoucissons le ton. Certes, l'idée est séduisante ; pour autant, elle est fragile.",
        "modelAnswer": "اللي مقصود: محدش مستعد. / نلطّف النبرة. / صحيح الفكرة مغرية، ومع ذلك هشّة."
      }
    }
  },
  "fr-c2-u03": {
    "unitId": "fr-c2-u03",
    "overview": "في وحدة «الأدب والأساليب الرفيعة» (Beaux-arts de la langue)، الهدف إنك أناقش نصًّا أدبيًا أو فنًّا بأسلوب راقٍ ومفردات عميقة. غطّينا القواعد الأساسية: les tournures littéraires؛ la métaphore et la comparaison؛ l'expression abstraite. وركّزنا على المفردات في محاور: الأدب، البلاغة، التذوّق. ومن الجمل اللي اتدربنا عليها «La métaphore traverse toute l'œuvre.» و«Le style est d'une rare élégance.» و«Ce passage m'a profondément touché.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "La métaphore traverse toute l'œuvre. Le style est d'une rare élégance. Ce passage m'a profondément touché.",
        "modelAnswer": "الاستعارة موجودة في كل العمل. / الأسلوب نادر الأناقة. / المقطع ده أثر فيّ بعمق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأدب» باستخدام: les tournures littéraires.",
        "prompt": "La métaphore traverse toute l'œuvre. Le style est d'une rare élégance. Ce passage m'a profondément touché.",
        "modelAnswer": "الاستعارة موجودة في كل العمل. / الأسلوب نادر الأناقة. / المقطع ده أثر فيّ بعمق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la prose، le vers، la métaphore",
        "modelAnswer": "نثر / بيت شعر / استعارة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ce passage m'a profondément touché. L'héritage de cette époque demeure. La métaphore traverse toute l'œuvre.",
        "modelAnswer": "المقطع ده أثر فيّ بعمق. / إرث العصر ده لسه موجود. / الاستعارة موجودة في كل العمل."
      }
    }
  },
  "fr-c2-u04": {
    "unitId": "fr-c2-u04",
    "overview": "في وحدة «المهنية الأكاديمية» (Soutenance et entretien)، الهدف إنك أُقدّم فكرتي بوضوح في سياق أكاديمي أو مهني عالٍ. غطّينا القواعد الأساسية: les formules de soutenance؛ la structure d'un exposé؛ les hypothèses et leurs implications. وركّزنا على المفردات في محاور: العرض، الأكاديمية، المهنة. ومن الجمل اللي اتدربنا عليها «Mon hypothèse centrale est la suivante.» و«La méthodologie repose sur trois étapes.» و«Je nuancerai ce point dans un second temps.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Mon hypothèse centrale est la suivante. La méthodologie repose sur trois étapes. Je nuancerai ce point dans un second temps.",
        "modelAnswer": "فرضيتي المركزية هي التالية. / المنهجية قائمة على ثلاث خطوات. / هوضّح النقطة دي في مرحلة تانية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العرض» باستخدام: les formules de soutenance.",
        "prompt": "Mon hypothèse centrale est la suivante. La méthodologie repose sur trois étapes. Je nuancerai ce point dans un second temps.",
        "modelAnswer": "فرضيتي المركزية هي التالية. / المنهجية قائمة على ثلاث خطوات. / هوضّح النقطة دي في مرحلة تانية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'exposé، la soutenance، l'hypothèse",
        "modelAnswer": "عرض تقديمي / مناقشة/دفاع / فرضية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Je nuancerai ce point dans un second temps. Cette recherche apporte un éclairage nouveau. Mon hypothèse centrale est la suivante.",
        "modelAnswer": "هوضّح النقطة دي في مرحلة تانية. / البحث ده بيضيف إضاءة جديدة. / فرضيتي المركزية هي التالية."
      }
    }
  },
  "fr-c2-u05": {
    "unitId": "fr-c2-u05",
    "overview": "في وحدة «القضايا المعاصرة المعقدة» (Enjeux contemporains)، الهدف إنك أناقش قضية عالمية مركّبة بعمق واتزان. غطّينا القواعد الأساسية: les causales complexes (dans la mesure où...)؛ les passives et impersonnels élevés؛ les comparaisons internationales. وركّزنا على المفردات في محاور: القضايا العالمية، التحليل، المقارنات. ومن الجمل اللي اتدربنا عليها «Dans la mesure où les données le montrent...» و«Le paradoxe est que plus on produit, plus on gaspille.» و«La résilience devient un enjeu central.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Dans la mesure où les données le montrent... Le paradoxe est que plus on produit, plus on gaspille. La résilience devient un enjeu central.",
        "modelAnswer": "في حدود ما البيانات تُظهر... / المفارقة إننا كل ما ننتج أكتر نهدر أكتر. / القدرة على التكيّف بقت محور أساسي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القضايا العالمية» باستخدام: les causales complexes (dans la mesure où...).",
        "prompt": "Dans la mesure où les données le montrent... Le paradoxe est que plus on produit, plus on gaspille. La résilience devient un enjeu central.",
        "modelAnswer": "في حدود ما البيانات تُظهر... / المفارقة إننا كل ما ننتج أكتر نهدر أكتر. / القدرة على التكيّف بقت محور أساسي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "la mondialisation، le dérèglement، l'urgence climatique",
        "modelAnswer": "عولمة / اختلال / الطوارئ المناخية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "La résilience devient un enjeu central. Un levier existe : l'éducation. Dans la mesure où les données le montrent...",
        "modelAnswer": "القدرة على التكيّف بقت محور أساسي. / في حلقة ممكنة: التعليم. / في حدود ما البيانات تُظهر..."
      }
    }
  },
  "fr-c2-u06": {
    "unitId": "fr-c2-u06",
    "overview": "في وحدة «طلاقة حرة C2» (Conversation d'exception)، الهدف إنك محادثة بلا حدود: أتفلسف، أستشهد، أُقدّر — بكل راحة ودقّة. غطّينا القواعد الأساسية: maîtrise totale: toutes les subordonnées؛ la spontanéité maîtrisée؛ le métalangage (pour reprendre ton idée...). وركّزنا على المفردات في محاور: الطلاقة، التفلسف، التقويم الذاتي. ومن الجمل اللي اتدربنا عليها «Au fond, la question est ailleurs.» و«Pour le dire autrement : tout est relatif.» و«Ton intuition rejoint la mienne.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Au fond, la question est ailleurs. Pour le dire autrement : tout est relatif. Ton intuition rejoint la mienne.",
        "modelAnswer": "في الحقيقة السؤال في مكان آخر. / بصياغة تانية: كل حاجة نسبية. / حدسك بيلاقي عنددي موافقة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطلاقة» باستخدام: maîtrise totale: toutes les subordonnées.",
        "prompt": "Au fond, la question est ailleurs. Pour le dire autrement : tout est relatif. Ton intuition rejoint la mienne.",
        "modelAnswer": "في الحقيقة السؤال في مكان آخر. / بصياغة تانية: كل حاجة نسبية. / حدسك بيلاقي عنددي موافقة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "l'esprit، la vivacité، l'à-propos",
        "modelAnswer": "روح/ذكاء / حيوية / ملاءمة في الوقت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Ton intuition rejoint la mienne. Discutons-en à merveille ! Au fond, la question est ailleurs.",
        "modelAnswer": "حدسك بيلاقي عنددي موافقة. / نتناقش بشكل رائع! / في الحقيقة السؤال في مكان آخر."
      }
    }
  }
};
