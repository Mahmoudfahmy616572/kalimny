// مولّد تلقائياً من الـ syllabus (scripts/generate-unit-summaries.mjs).
// المحتوى الأجنبي كله مأخوذ من جمل/مفردات الـ syllabus الصحيحة؛
// والـ overview بالعربي مبني من عنوان وقواعد ومحاور الوحدة. بيانات ثابتة.
import type { UnitHandAuthored } from "../unit-summary/types";

export const UNIT_SUMMARY_EN: Record<string, UnitHandAuthored> = {
  "en-a1-u01": {
    "unitId": "en-a1-u01",
    "overview": "في وحدة «التحيات والتعريف بالنفس» (Hi, I'm...)، الهدف إنك أقدر أحيّي حد، أعرّف بنفسي (اسمي/منين/ساكن فين)، وأسأله نفس الأسئلة. غطّينا القواعد الأساسية: verb be: I am / you are / he is / she is؛ subject pronouns: I, you, he, she, it, we, they؛ possessive adjectives: my, your, his, her. وركّزنا على المفردات في محاور: التحيات، الاسم والبلد، الوداع. ومن الجمل اللي اتدربنا عليها «Hi, I'm Ahmed.» و«What's your name?» و«Where are you from?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Hi, I'm Ahmed. What's your name? Where are you from?",
        "modelAnswer": "أهلاً، أنا أحمد. / اسمك إيه؟ / أنت منين؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التحيات» باستخدام: verb be: I am / you are / he is / she is.",
        "prompt": "Hi, I'm Ahmed. What's your name? Where are you from?",
        "modelAnswer": "أهلاً، أنا أحمد. / اسمك إيه؟ / أنت منين؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hello، hi، good morning",
        "modelAnswer": "أهلاً / هاي/أهلاً / صباح الخير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Where are you from? I'm from Egypt. Nice to meet you.",
        "modelAnswer": "أنت منين؟ / أنا من مصر. / تشرفنا."
      }
    }
  },
  "en-a1-u02": {
    "unitId": "en-a1-u02",
    "overview": "في وحدة «الأرقام والوقت» (What time is it?)، الهدف إنك أقدر أقول وأفهم الأرقام من 1 لـ100، وأسأل عن الوقت واليوم والتاريخ. غطّينا القواعد الأساسية: numbers 1–100؛ What time is it? + It's ... o'clock / half past ...؛ at + time, on + day/date. وركّزنا على المفردات في محاور: الأرقام، الساعة، أيام الأسبوع والتواريخ. ومن الجمل اللي اتدربنا عليها «What time is it?» و«It's three o'clock.» و«It's half past seven.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "What time is it? It's three o'clock. It's half past seven.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة سبعة ونص."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأرقام» باستخدام: numbers 1–100.",
        "prompt": "What time is it? It's three o'clock. It's half past seven.",
        "modelAnswer": "الساعة كام؟ / الساعة تلاتة. / الساعة سبعة ونص."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "number، time، hour",
        "modelAnswer": "رقم / وقت / ساعة (مدة)"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "It's half past seven. What day is it today? My birthday is on Friday.",
        "modelAnswer": "الساعة سبعة ونص. / النهارده إيه يوم؟ / عيد ميلادي يوم الجمعة."
      }
    }
  },
  "en-a1-u03": {
    "unitId": "en-a1-u03",
    "overview": "في وحدة «العائلة والأصدقاء» (This is my family)، الهدف إنك أقدر أعرّف الناس اللي حواليا وأوصفهم بصفات بسيطة وأسأل عن سنهم. غطّينا القواعد الأساسية: possessive 's: my sister's name؛ have got / has got؛ adjectives: tall, short, old, young, funny. وركّزنا على المفردات في محاور: أفراد العائلة، الأصدقاء، الوصف البسيط. ومن الجمل اللي اتدربنا عليها «This is my sister.» و«I've got two brothers.» و«She's tall and funny.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "This is my sister. I've got two brothers. She's tall and funny.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أفراد العائلة» باستخدام: possessive 's: my sister's name.",
        "prompt": "This is my sister. I've got two brothers. She's tall and funny.",
        "modelAnswer": "دي أختي. / عندي أخين. / هي طويلة ومضحكة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "mother، father، sister",
        "modelAnswer": "أم / أب / أخت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "She's tall and funny. How old is she? He's my best friend.",
        "modelAnswer": "هي طويلة ومضحكة. / عندها كام سنة؟ / ده أعز أصحابي."
      }
    }
  },
  "en-a1-u04": {
    "unitId": "en-a1-u04",
    "overview": "في وحدة «الأكل والشرب» (I'd like some water)، الهدف إنك أقدر أطلب أكل وشرب بأدب، وأقول بحب إيه ومش بحب إيه. غطّينا القواعد الأساسية: present simple: I like / I want / I don't eat؛ some / any with food and drinks؛ countable and uncountable nouns؛ I'd like ... , please. وركّزنا على المفردات في محاور: أكل البيت والمطعم، المشروبات، الطلب والفاتورة. ومن الجمل اللي اتدربنا عليها «I'd like some water, please.» و«Do you like coffee?» و«I don't eat meat.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I'd like some water, please. Do you like coffee? I don't eat meat.",
        "modelAnswer": "عايز مية لو سمحت. / بتحب القهوة؟ / أنا مش باكل لحمة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أكل البيت والمطعم» باستخدام: present simple: I like / I want / I don't eat.",
        "prompt": "I'd like some water, please. Do you like coffee? I don't eat meat.",
        "modelAnswer": "عايز مية لو سمحت. / بتحب القهوة؟ / أنا مش باكل لحمة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "water، bread، rice",
        "modelAnswer": "مية / عيش / رز"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I don't eat meat. Can I have the bill, please? I'm really hungry.",
        "modelAnswer": "أنا مش باكل لحمة. / الحساب لو سمحت. / أنا جعان قوي."
      }
    }
  },
  "en-a1-u05": {
    "unitId": "en-a1-u05",
    "overview": "في وحدة «الطقس والملابس» (What's the weather like?)، الهدف إنك أقدر أتكلم عن الجو وأقول لابس إيه، وأفهم جُمل عن الطقس والملابس. غطّينا القواعد الأساسية: It's + adjective: It's hot / cold / sunny؛ present continuous for now: I'm wearing ...؛ this / these with clothes. وركّزنا على المفردات في محاور: الطقس، الملابس، اختيار اللبس. ومن الجمل اللي اتدربنا عليها «It's really hot today.» و«I'm wearing a jacket.» و«Take an umbrella.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "It's really hot today. I'm wearing a jacket. Take an umbrella.",
        "modelAnswer": "الجو حر قوي النهارده. / أنا لابس جاكيت. / خد شمسية معاك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الطقس» باستخدام: It's + adjective: It's hot / cold / sunny.",
        "prompt": "It's really hot today. I'm wearing a jacket. Take an umbrella.",
        "modelAnswer": "الجو حر قوي النهارده. / أنا لابس جاكيت. / خد شمسية معاك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hot، cold، sunny",
        "modelAnswer": "حر / برد / مشمس"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Take an umbrella. What's the weather like? It's raining outside.",
        "modelAnswer": "خد شمسية معاك. / الجو عامل إيه؟ / بره بتمطر."
      }
    }
  },
  "en-a1-u06": {
    "unitId": "en-a1-u06",
    "overview": "في وحدة «الأماكن والاتجاهات» (Where is the pharmacy?)، الهدف إنك أقدر أسأل عن مكان وأفهم الاتجاهات، وأسمّي الأماكن المشهورة في المدينة. غطّينا القواعد الأساسية: there is / there are؛ prepositions of place: next to, near, opposite, between؛ imperatives for directions: go, turn, take. وركّزنا على المفردات في محاور: أماكن في المدينة، الاتجاهات، المواصلات. ومن الجمل اللي اتدربنا عليها «Is there a pharmacy near here?» و«Go straight and turn left.» و«It's next to the bank.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Is there a pharmacy near here? Go straight and turn left. It's next to the bank.",
        "modelAnswer": "في صيدلية قريبة من هنا؟ / امشي على طول وبعدين خد شمال. / دي جنب البنك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أماكن في المدينة» باستخدام: there is / there are.",
        "prompt": "Is there a pharmacy near here? Go straight and turn left. It's next to the bank.",
        "modelAnswer": "في صيدلية قريبة من هنا؟ / امشي على طول وبعدين خد شمال. / دي جنب البنك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "bank، pharmacy، supermarket",
        "modelAnswer": "بنك / صيدلية / سوبرماركت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "It's next to the bank. How do I get to the station? It's not far from here.",
        "modelAnswer": "دي جنب البنك. / أروح المحطة إزاي؟ / مش بعيد من هنا."
      }
    }
  },
  "en-a1-u07": {
    "unitId": "en-a1-u07",
    "overview": "في وحدة «الأسئلة الأساسية» (How do you say...?)، الهدف إنك أقدر أسأل أسئلة بسيطة وأطلب توضيح أو إعادة بأدب. غطّينا القواعد الأساسية: question words: what, where, when, who, why, how؛ present simple questions: Do you ...? Does she ...?؛ short answers: Yes, I do / No, I don't. وركّزنا على المفردات في محاور: الأسئلة اليومية، طلب التوضيح، الإجابة القصيرة. ومن الجمل اللي اتدربنا عليها «What does this mean?» و«How do you say ... in English?» و«Can you repeat that, please?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "What does this mean? How do you say ... in English? Can you repeat that, please?",
        "modelAnswer": "ده معناه إيه؟ / بتقول ... بالإنجليزي إزاي؟ / تقدر تعيد تاني لو سمحت؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأسئلة اليومية» باستخدام: question words: what, where, when, who, why, how.",
        "prompt": "What does this mean? How do you say ... in English? Can you repeat that, please?",
        "modelAnswer": "ده معناه إيه؟ / بتقول ... بالإنجليزي إزاي؟ / تقدر تعيد تاني لو سمحت؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "what، where، when",
        "modelAnswer": "إيه / فين / امتى"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Can you repeat that, please? Where do you work? Why are you learning English?",
        "modelAnswer": "تقدر تعيد تاني لو سمحت؟ / بتشتغل فين؟ / بتتعلم إنجليزي ليه؟"
      }
    }
  },
  "en-a1-u08": {
    "unitId": "en-a1-u08",
    "overview": "في وحدة «الروتين اليومي والشغل» (My typical day)، الهدف إنك أقدر أحكي عن يومي وشغلي وأقول بحب أعمل إيه كل يوم. غطّينا القواعد الأساسية: present simple: he works / she goes؛ adverbs of frequency: always, usually, sometimes, never؛ time expressions: in the morning, at night, on Fridays. وركّزنا على المفردات في محاور: الروتين اليومي، الشغل والدراسة، النوم والاستيقاظ. ومن الجمل اللي اتدربنا عليها «I usually get up at seven.» و«She works in a hospital.» و«I'm never late.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I usually get up at seven. She works in a hospital. I'm never late.",
        "modelAnswer": "عادةً بصحى الساعة سبعة. / هي بتشتغل في مستشفى. / أنا عمري ما بتأخر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الروتين اليومي» باستخدام: present simple: he works / she goes.",
        "prompt": "I usually get up at seven. She works in a hospital. I'm never late.",
        "modelAnswer": "عادةً بصحى الساعة سبعة. / هي بتشتغل في مستشفى. / أنا عمري ما بتأخر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "wake up، get up، breakfast",
        "modelAnswer": "أصحى / أقوم من السرير / فطار"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'm never late. What do you do? I finish work at six.",
        "modelAnswer": "أنا عمري ما بتأخر. / بتشتغل إيه؟ / بخلص شغل الساعة ستة."
      }
    }
  },
  "en-a1-u09": {
    "unitId": "en-a1-u09",
    "overview": "في وحدة «التسوق والأسعار» (How much is this?)، الهدف إنك أقدر أسأل عن السعر، أجرّب حاجة، وأقارن بين حاجتين بسيط. غطّينا القواعد الأساسية: How much is ...? / How much are ...?؛ this / that / these / those؛ comparative adjectives: cheaper, bigger, nicer. وركّزنا على المفردات في محاور: الملابس، السوبرماركت، السعر والمقاس. ومن الجمل اللي اتدربنا عليها «How much is this?» و«Can I try it on?» و«Do you have it in a bigger size?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "How much is this? Can I try it on? Do you have it in a bigger size?",
        "modelAnswer": "ده بكام؟ / أقدر أقيسه؟ / عندك منه مقاس أكبر؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الملابس» باستخدام: How much is ...? / How much are ...?.",
        "prompt": "How much is this? Can I try it on? Do you have it in a bigger size?",
        "modelAnswer": "ده بكام؟ / أقدر أقيسه؟ / عندك منه مقاس أكبر؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "price، cheap، expensive",
        "modelAnswer": "سعر / رخيص / غالي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Do you have it in a bigger size? That's too expensive. I'll pay by card.",
        "modelAnswer": "عندك منه مقاس أكبر؟ / ده غالي أوي. / هأدفع بالكارت."
      }
    }
  },
  "en-a1-u10": {
    "unitId": "en-a1-u10",
    "overview": "في وحدة «الصحة والجسم» (I've got a headache)، الهدف إنك أقدر أقول إيه اللي وجعني وأدي نصيحة بسيطة لحد. غطّينا القواعد الأساسية: have got: I've got a headache / She's got a cold؛ should / shouldn't for advice؛ imperatives: rest, drink water, see a doctor. وركّزنا على المفردات في محاور: أجزاء الجسم، الأعراض، النصيحة الصحية. ومن الجمل اللي اتدربنا عليها «I've got a headache.» و«You should rest.» و«You shouldn't drink coffee.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I've got a headache. You should rest. You shouldn't drink coffee.",
        "modelAnswer": "عندي صداع. / لازم ترتاح. / ماينفعش تشرب قهوة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أجزاء الجسم» باستخدام: have got: I've got a headache / She's got a cold.",
        "prompt": "I've got a headache. You should rest. You shouldn't drink coffee.",
        "modelAnswer": "عندي صداع. / لازم ترتاح. / ماينفعش تشرب قهوة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "head، tooth، stomach",
        "modelAnswer": "راس / سنة / معدة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "You shouldn't drink coffee. I need to see a doctor. I feel much better now.",
        "modelAnswer": "ماينفعش تشرب قهوة. / محتاج أشوف دكتور. / حاسس إني أحسن بكتير دلوقتي."
      }
    }
  },
  "en-a1-u11": {
    "unitId": "en-a1-u11",
    "overview": "في وحدة «الهوايات والوقت الحر» (What do you do in your free time?)، الهدف إنك أقدر أتكلم عن هواياتي وأقول بعرف أعمل إيه ومش بعرف. غطّينا القواعد الأساسية: like / love / hate + -ing؛ can / can't for ability؛ object pronouns: me, you, him, her, it, us, them. وركّزنا على المفردات في محاور: الرياضة، الأفلام والموسيقى، القراءة والطبخ. ومن الجمل اللي اتدربنا عليها «I love playing football.» و«Can you swim?» و«I'm not good at cooking.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I love playing football. Can you swim? I'm not good at cooking.",
        "modelAnswer": "أنا بحب ألعب كورة. / بتعرف تعوم؟ / أنا مش شاطر في الطبخ."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: like / love / hate + -ing.",
        "prompt": "I love playing football. Can you swim? I'm not good at cooking.",
        "modelAnswer": "أنا بحب ألعب كورة. / بتعرف تعوم؟ / أنا مش شاطر في الطبخ."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hobby، football، swimming",
        "modelAnswer": "هواية / كورة / سباحة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'm not good at cooking. What do you do in your free time? I listen to music every day.",
        "modelAnswer": "أنا مش شاطر في الطبخ. / بتعمل إيه في وقت فراغك؟ / بسمع موسيقى كل يوم."
      }
    }
  },
  "en-a1-u12": {
    "unitId": "en-a1-u12",
    "overview": "في وحدة «مراجعة ومحادثة حرة A1» (Let's just talk)، الهدف إنك أقدر أستخدم كل حاجة اتعلمتها في محادثة طبيعية من غير سكريبت. غطّينا القواعد الأساسية: review: verb be, present simple, present continuous؛ review: questions, short answers, frequency adverbs؛ review: there is/are, can, should. وركّزنا على المفردات في محاور: مراجعة مفردات A1، مواضيع مختلطة، التعريف بالنفس. ومن الجمل اللي اتدربنا عليها «Let me introduce myself.» و«I usually ... but today I'm ...» و«Can you say that again?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Let me introduce myself. I usually ... but today I'm ... Can you say that again?",
        "modelAnswer": "خليني أعرّفك بنفسي. / عادةً ... بس النهارده ... / تقولها تاني؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «مراجعة مفردات A1» باستخدام: review: verb be, present simple, present continuous.",
        "prompt": "Let me introduce myself. I usually ... but today I'm ... Can you say that again?",
        "modelAnswer": "خليني أعرّفك بنفسي. / عادةً ... بس النهارده ... / تقولها تاني؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "remember، forget، practise",
        "modelAnswer": "يفتكر / ينسى / يتدرب"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Can you say that again? I'm learning English because ... What about you?",
        "modelAnswer": "تقولها تاني؟ / بتعلم إنجليزي عشان ... / وأنت إيه حكايتك؟"
      }
    }
  },
  "en-a2-u01": {
    "unitId": "en-a2-u01",
    "overview": "في وحدة «التعارف وعنّي وعنك» (Who's who?)، الهدف إنك أقدر أسأل عن الناس وأعرّف نفسي وأوصف شخصيات بالمضارع البسيط والمستمر. غطّينا القواعد الأساسية: word order in questions: Where do you live? / Do you have any brothers?؛ present simple: I work, she works (third person -s)؛ present continuous: I'm studying, they're waiting؛ defining relative clauses: a person who..., a thing which.... وركّزنا على المفردات في محاور: العيلة والأصدقاء، صفات الشخصية، الشغل والدراسة. ومن الجمل اللي اتدربنا عليها «Where do you work?» و«She's a friend who always makes me laugh.» و«What are you doing right now?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Where do you work? She's a friend who always makes me laugh. What are you doing right now?",
        "modelAnswer": "بتشتغل فين؟ / دي صاحبة بتخليني أضحك دايماً. / بتعمل إيه دلوقتي؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العيلة والأصدقاء» باستخدام: word order in questions: Where do you live? / Do you have any brothers?.",
        "prompt": "Where do you work? She's a friend who always makes me laugh. What are you doing right now?",
        "modelAnswer": "بتشتغل فين؟ / دي صاحبة بتخليني أضحك دايماً. / بتعمل إيه دلوقتي؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "relative، cousin، generous",
        "modelAnswer": "قريب / ابن/بنت عم أو خال / كريم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "What are you doing right now? He's very generous, like his brother. Where do you work?",
        "modelAnswer": "بتعمل إيه دلوقتي؟ / هو كريم جداً، زي أخوه. / بتشتغل فين؟"
      }
    }
  },
  "en-a2-u02": {
    "unitId": "en-a2-u02",
    "overview": "في وحدة «المكان الصح والوقت الغلط» (Right place, wrong time)، الهدف إنك أحكي عن إجازة أو حدث فات بالماضي البسيط والمستمر. غطّينا القواعد الأساسية: past simple: regular (-ed) and irregular verbs (went, saw, had)؛ past continuous: I was walking when...؛ prepositions of time and place: at, in, on. وركّزنا على المفردات في محاور: الإجازات، الأماكن، حكايات الماضي. ومن الجمل اللي اتدربنا عليها «We were waiting at the gate when the flight was cancelled.» و«I missed the bus, so I walked home.» و«Did you enjoy the holiday?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "We were waiting at the gate when the flight was cancelled. I missed the bus, so I walked home. Did you enjoy the holiday?",
        "modelAnswer": "كنا مستنيين عند البوابة لما الرحلة اتلغت. / فاتني الأتوبيس، فمشيت للبيت. / استمتعت بالإجازة؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإجازات» باستخدام: past simple: regular (-ed) and irregular verbs (went, saw, had).",
        "prompt": "We were waiting at the gate when the flight was cancelled. I missed the bus, so I walked home. Did you enjoy the holiday?",
        "modelAnswer": "كنا مستنيين عند البوابة لما الرحلة اتلغت. / فاتني الأتوبيس، فمشيت للبيت. / استمتعت بالإجازة؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "holiday، trip، delay",
        "modelAnswer": "إجازة / رحلة / تأخير"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Did you enjoy the holiday? We arrived on Monday at six o'clock. We were waiting at the gate when the flight was cancelled.",
        "modelAnswer": "استمتعت بالإجازة؟ / وصلنا يوم الاتنين الساعة ستة. / كنا مستنيين عند البوابة لما الرحلة اتلغت."
      }
    }
  },
  "en-a2-u03": {
    "unitId": "en-a2-u03",
    "overview": "في وحدة «أسئلة وروابط» (Fifty years of pop / One October evening)، الهدف إنك أسأل أسئلة عن الماضي والحاضر وأربط الجمل بمنطقية. غطّينا القواعد الأساسية: questions with and without auxiliaries: Did you...? / Who won?؛ linkers: so, because, but, although. وركّزنا على المفردات في محاور: الأسئلة، الموسيقى، الأفعال المركّبة. ومن الجمل اللي اتدربنا عليها «Who sang that song at the concert?» و«Did you know that band in the nineties?» و«I didn't go out because I was tired.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Who sang that song at the concert? Did you know that band in the nineties? I didn't go out because I was tired.",
        "modelAnswer": "مين غنى الأغنية دي في الحفلة؟ / كنت تعرف الفرقة دي في التسعينات؟ / ما خرجتش عشان كنت تعبان."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأسئلة» باستخدام: questions with and without auxiliaries: Did you...? / Who won?.",
        "prompt": "Who sang that song at the concert? Did you know that band in the nineties? I didn't go out because I was tired.",
        "modelAnswer": "مين غنى الأغنية دي في الحفلة؟ / كنت تعرف الفرقة دي في التسعينات؟ / ما خرجتش عشان كنت تعبان."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "question word، who، what",
        "modelAnswer": "أداة استفهام / مين / إيه"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I didn't go out because I was tired. It was raining, but we went for a walk. Who sang that song at the concert?",
        "modelAnswer": "ما خرجتش عشان كنت تعبان. / كان بيمطر، بس خرجنا نتمشى. / مين غنى الأغنية دي في الحفلة؟"
      }
    }
  },
  "en-a2-u04": {
    "unitId": "en-a2-u04",
    "overview": "في وحدة «خطط ووعود» (Where are you going?)، الهدف إنك أتكلم عن خططي ومواعيدي وأوعد وأعرض مساعدة وأقرر بسرعة. غطّينا القواعد الأساسية: going to for plans and predictions؛ present continuous for fixed arrangements: I'm meeting Sara at 8؛ will / won't for predictions, promises, offers and decisions. وركّزنا على المفردات في محاور: الخطط، المواعيد، الوعود والعروض. ومن الجمل اللي اتدربنا عليها «I'm meeting my friends after work.» و«It's going to rain this afternoon.» و«I'll call you when I get home.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I'm meeting my friends after work. It's going to rain this afternoon. I'll call you when I get home.",
        "modelAnswer": "هقابل أصحابي بعد الشغل. / هتمطر بعد الظهر. / هكلمك لما أوصل البيت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الخطط» باستخدام: going to for plans and predictions.",
        "prompt": "I'm meeting my friends after work. It's going to rain this afternoon. I'll call you when I get home.",
        "modelAnswer": "هقابل أصحابي بعد الشغل. / هتمطر بعد الظهر. / هكلمك لما أوصل البيت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "look after، look for، pick up",
        "modelAnswer": "يهتم بـ / يدوّر على / يجيب (حد)"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'll call you when I get home. Don't worry, I won't forget. I'm meeting my friends after work.",
        "modelAnswer": "هكلمك لما أوصل البيت. / متقلقش، مش هنسى. / هقابل أصحابي بعد الشغل."
      }
    }
  },
  "en-a2-u05": {
    "unitId": "en-a2-u05",
    "overview": "في وحدة «من الصفر للنجاح» (From rags to riches / Family conflicts)، الهدف إنك أتكلم عن تجاربي وإنجازاتي وأحكي عن اللي عملته من غير ما أحدد وقته. غطّينا القواعد الأساسية: present perfect for experience: I've been to Paris; ever and never؛ present perfect vs past simple: I've lost my keys / I lost my keys yesterday؛ yet, just, already with present perfect. وركّزنا على المفردات في محاور: الملابس، التجارب، الخلافات العائلية. ومن الجمل اللي اتدربنا عليها «Have you ever been to Alexandria?» و«I've never tried sushi.» و«I've just finished my homework.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Have you ever been to Alexandria? I've never tried sushi. I've just finished my homework.",
        "modelAnswer": "إنت جيت الإسكندرية قبل كده؟ / أنا عمري ما جربت سوشي. / خلصت الواجب لتوي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الملابس» باستخدام: present perfect for experience: I've been to Paris; ever and never.",
        "prompt": "Have you ever been to Alexandria? I've never tried sushi. I've just finished my homework.",
        "modelAnswer": "إنت جيت الإسكندرية قبل كده؟ / أنا عمري ما جربت سوشي. / خلصت الواجب لتوي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "clothes، jacket، expensive",
        "modelAnswer": "هدوم / جاكيت / غالي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I've just finished my homework. Have you called your brother yet? Have you ever been to Alexandria?",
        "modelAnswer": "خلصت الواجب لتوي. / كلمت أخوك لسه؟ / إنت جيت الإسكندرية قبل كده؟"
      }
    }
  },
  "en-a2-u06": {
    "unitId": "en-a2-u06",
    "overview": "في وحدة «أسرع وأحسن» (Faster, faster! / The world's friendliest city)، الهدف إنك أقارن بين الأشياء وأوصف الأفضل والأسوأ وأتكلم عن الوقت والفلوس. غطّينا القواعد الأساسية: comparatives: bigger than, more expensive than؛ as...as and less...than؛ superlatives: the best, the friendliest (+ ever + present perfect). وركّزنا على المفردات في محاور: المدن، المقارنات، الوقت. ومن الجمل اللي اتدربنا عليها «This city is more crowded than Cairo.» و«The train is as fast as the metro.» و«It's less expensive than I thought.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "This city is more crowded than Cairo. The train is as fast as the metro. It's less expensive than I thought.",
        "modelAnswer": "المدينة دي أزحم من القاهرة. / القطر سريع زي المترو. / هو أرخص من ما كنت فاكر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المدن» باستخدام: comparatives: bigger than, more expensive than.",
        "prompt": "This city is more crowded than Cairo. The train is as fast as the metro. It's less expensive than I thought.",
        "modelAnswer": "المدينة دي أزحم من القاهرة. / القطر سريع زي المترو. / هو أرخص من ما كنت فاكر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "crowded، spend time، waste time",
        "modelAnswer": "زحمة / يقضي وقت / يضيّع وقت"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "It's less expensive than I thought. It's the friendliest place I've ever visited. This city is more crowded than Cairo.",
        "modelAnswer": "هو أرخص من ما كنت فاكر. / دي أكتر مكان لطيف زرته في حياتي. / المدينة دي أزحم من القاهرة."
      }
    }
  },
  "en-a2-u07": {
    "unitId": "en-a2-u07",
    "overview": "في وحدة «حفلات وأهداف» (Are you a party animal?)، الهدف إنك أعبّر عن اللي بحبه وبكرهه، وأتكلم عن الواجبات والقوانين، وأوصف الحركة. غطّينا القواعد الأساسية: uses of the infinitive with to: I want to, It's easy to؛ verb + -ing: I enjoy dancing; verbs describing emotions؛ have to, don't have to, must, mustn't؛ prepositions of movement: across, through, into, out of. وركّزنا على المفردات في محاور: الحفلات والخروجات، المشاعر، الحركة. ومن الجمل اللي اتدربنا عليها «I love going out with friends on Friday.» و«You mustn't use your phone in the exam.» و«You don't have to come if you're tired.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I love going out with friends on Friday. You mustn't use your phone in the exam. You don't have to come if you're tired.",
        "modelAnswer": "بحب أخرج مع أصحابي يوم الجمعة. / ممنوع تستخدم الموبايل في الامتحان. / مش لازم تيجي لو تعبان."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الحفلات والخروجات» باستخدام: uses of the infinitive with to: I want to, It's easy to.",
        "prompt": "I love going out with friends on Friday. You mustn't use your phone in the exam. You don't have to come if you're tired.",
        "modelAnswer": "بحب أخرج مع أصحابي يوم الجمعة. / ممنوع تستخدم الموبايل في الامتحان. / مش لازم تيجي لو تعبان."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "party animal، enjoy، bored",
        "modelAnswer": "بيحب السهر والحفلات / يستمتع بـ / زهقان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "You don't have to come if you're tired. We walked across the bridge and into the park. I love going out with friends on Friday.",
        "modelAnswer": "مش لازم تيجي لو تعبان. / عدينا الكوبري ودخلنا الحديقة. / بحب أخرج مع أصحابي يوم الجمعة."
      }
    }
  },
  "en-a2-u08": {
    "unitId": "en-a2-u08",
    "overview": "في وحدة «لو حصل كذا» (If something bad can happen, it will)، الهدف إنك أتكلم عن احتمالات المستقبل والمواقف المتخيلة. غطّينا القواعد الأساسية: first conditional: If it rains, we'll stay home؛ second conditional: If I had more money, I would travel. وركّزنا على المفردات في محاور: الحيوانات، الاحتمالات، المواقف. ومن الجمل اللي اتدربنا عليها «If you study hard, you'll pass the exam.» و«If I were rich, I would buy a big house.» و«If you don't feed a dog, it will get angry.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "If you study hard, you'll pass the exam. If I were rich, I would buy a big house. If you don't feed a dog, it will get angry.",
        "modelAnswer": "لو ذاكرت كويس، هتنجح في الامتحان. / لو كنت غني، كنت هشتري بيت كبير. / لو ما اكلتش الكلب، هيزعل."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الحيوانات» باستخدام: first conditional: If it rains, we'll stay home.",
        "prompt": "If you study hard, you'll pass the exam. If I were rich, I would buy a big house. If you don't feed a dog, it will get angry.",
        "modelAnswer": "لو ذاكرت كويس، هتنجح في الامتحان. / لو كنت غني، كنت هشتري بيت كبير. / لو ما اكلتش الكلب، هيزعل."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "confuse، get lost، get better",
        "modelAnswer": "يلخبط / يتوه / يتحسن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "If you don't feed a dog, it will get angry. If I had more time, I'd learn to swim. If you study hard, you'll pass the exam.",
        "modelAnswer": "لو ما اكلتش الكلب، هيزعل. / لو كان عندي وقت أكتر، كنت هتعلم أعوم. / لو ذاكرت كويس، هتنجح في الامتحان."
      }
    }
  },
  "en-a2-u09": {
    "unitId": "en-a2-u09",
    "overview": "في وحدة «قرارات ونصايح» (Decisions, decisions / What should I do?)، الهدف إنك أدي نصايح وأتكلم عن الاحتمالات والقرارات. غطّينا القواعد الأساسية: may / might for possibility: I might go later؛ should / shouldn't for advice؛ get (become, receive, arrive). وركّزنا على المفردات في محاور: القرارات، النصايح، بناء الكلمات. ومن الجمل اللي اتدربنا عليها «I might go to the gym later.» و«You should see a doctor.» و«You shouldn't eat so much sugar.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I might go to the gym later. You should see a doctor. You shouldn't eat so much sugar.",
        "modelAnswer": "ممكن أروح الجيم بعدين. / المفروض تروح للدكتور. / ما ينفعش تاكل سكر كتير كده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «القرارات» باستخدام: may / might for possibility: I might go later.",
        "prompt": "I might go to the gym later. You should see a doctor. You shouldn't eat so much sugar.",
        "modelAnswer": "ممكن أروح الجيم بعدين. / المفروض تروح للدكتور. / ما ينفعش تاكل سكر كتير كده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "decision، advice، possibly",
        "modelAnswer": "قرار / نصيحة / ممكن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "You shouldn't eat so much sugar. I'm getting tired of this work. I might go to the gym later.",
        "modelAnswer": "ما ينفعش تاكل سكر كتير كده. / أنا بقيت زهقان من الشغل ده. / ممكن أروح الجيم بعدين."
      }
    }
  },
  "en-a2-u10": {
    "unitId": "en-a2-u10",
    "overview": "في وحدة «حكايات ومخترعين» (Famous fears and phobias)، الهدف إنك أتكلم عن مخاوف وعادات قديمة وأحكي سيرة شخص بالمضارع التام والماضي. غطّينا القواعد الأساسية: present perfect with for and since: I've lived here since 2019؛ used to for past habits: I used to hate maths؛ passive (simple): it was invented in..., the phone was discovered by.... وركّزنا على المفردات في محاور: المخاوف، السير الذاتية، الاختراعات. ومن الجمل اللي اتدربنا عليها «I've been afraid of dogs since I was a child.» و«She used to hate school, but now she loves it.» و«The printing press was invented in the 15th century.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I've been afraid of dogs since I was a child. She used to hate school, but now she loves it. The printing press was invented in the 15th century.",
        "modelAnswer": "خايف من الكلاب من وأنا طفل. / كانت بتكره المدرسة، بس دلوقتي بتحبها. / المطبعة اتخترعت في القرن الخامس عشر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المخاوف» باستخدام: present perfect with for and since: I've lived here since 2019.",
        "prompt": "I've been afraid of dogs since I was a child. She used to hate school, but now she loves it. The printing press was invented in the 15th century.",
        "modelAnswer": "خايف من الكلاب من وأنا طفل. / كانت بتكره المدرسة، بس دلوقتي بتحبها. / المطبعة اتخترعت في القرن الخامس عشر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "fear، spider، height",
        "modelAnswer": "خوف / عنكبوت / الارتفاع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The printing press was invented in the 15th century. He has written three books since 2015. I've been afraid of dogs since I was a child.",
        "modelAnswer": "المطبعة اتخترعت في القرن الخامس عشر. / كتب تلات كتب من سنة 2015. / خايف من الكلاب من وأنا طفل."
      }
    }
  },
  "en-a2-u11": {
    "unitId": "en-a2-u11",
    "overview": "في وحدة «عادات وتشابه» (I hate weekends!)، الهدف إنك أعبّر عن رأيي في الأيام والعادات وأقول إني موافق أو لأ، وأتكلم عن الكميات. غطّينا القواعد الأساسية: something, anything, nothing, everything and their compounds؛ adjectives ending in -ed and -ing: bored / boring؛ quantifiers: too much, too many, not enough؛ phrasal verbs and their word order: wake up / wake her up؛ so and neither + auxiliary: So am I. / Neither do I.. وركّزنا على المفردات في محاور: الويكند والروتين، الصحة ونمط الحياة، الاتفاق والاختلاف. ومن الجمل اللي اتدربنا عليها «I don't like anything on TV on Sunday.» و«Waking up early is hard for me.» و«I'm exhausted. So am I.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I don't like anything on TV on Sunday. Waking up early is hard for me. I'm exhausted. So am I.",
        "modelAnswer": "مش بيعجبني أي حاجة في التلفزيون يوم الحد. / الصحيان بدري صعب عليا. / أنا تعبان جداً. أنا كمان."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الويكند والروتين» باستخدام: something, anything, nothing, everything and their compounds.",
        "prompt": "I don't like anything on TV on Sunday. Waking up early is hard for me. I'm exhausted. So am I.",
        "modelAnswer": "مش بيعجبني أي حاجة في التلفزيون يوم الحد. / الصحيان بدري صعب عليا. / أنا تعبان جداً. أنا كمان."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "weekend، boring، bored",
        "modelAnswer": "الويكند / ممل / زهقان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'm exhausted. So am I. I don't drink coffee. Neither do I. I don't like anything on TV on Sunday.",
        "modelAnswer": "أنا تعبان جداً. أنا كمان. / أنا مش بشرب قهوة. أنا كمان لأ. / مش بيعجبني أي حاجة في التلفزيون يوم الحد."
      }
    }
  },
  "en-a2-u12": {
    "unitId": "en-a2-u12",
    "overview": "في وحدة «أسبوع فيه كل حاجة» (What a week!)، الهدف إنك أحكي عن أسبوع صعب وأنقل كلام الناس بعد كده. غطّينا القواعد الأساسية: past perfect for an earlier past: I had finished before he arrived؛ reported speech: He said he was tired; She told me she would come؛ say, tell and ask in reported speech. وركّزنا على المفردات في محاور: أحداث مفاجئة، نقل الكلام. ومن الجمل اللي اتدربنا عليها «By the time I got to work, the meeting had started.» و«She told me she had lost her phone.» و«He asked me where I had been.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "By the time I got to work, the meeting had started. She told me she had lost her phone. He asked me where I had been.",
        "modelAnswer": "لما وصلت الشغل، الاجتماع كان بدأ. / قالتلي إنها ضاعت موبايلها. / سألني كنت فين."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «أحداث مفاجئة» باستخدام: past perfect for an earlier past: I had finished before he arrived.",
        "prompt": "By the time I got to work, the meeting had started. She told me she had lost her phone. He asked me where I had been.",
        "modelAnswer": "لما وصلت الشغل، الاجتماع كان بدأ. / قالتلي إنها ضاعت موبايلها. / سألني كنت فين."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "suddenly، immediately، afterwards",
        "modelAnswer": "فجأة / على طول / بعد كده"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "He asked me where I had been. Suddenly, the lights went out. By the time I got to work, the meeting had started.",
        "modelAnswer": "سألني كنت فين. / فجأة النور قطع. / لما وصلت الشغل، الاجتماع كان بدأ."
      }
    }
  },
  "en-b1-u01": {
    "unitId": "en-b1-u01",
    "overview": "في وحدة «أكل برّه وجوّه» (Eating in...and out)، الهدف إنك أتكلم عن عادات الأكل والعيلة، وأتكلم عن خططي ووعودي بالمستقبل. غطّينا القواعد الأساسية: present simple vs present continuous; action and non-action verbs (I know, I want)؛ future forms: present continuous, be going to, will / won't. وركّزنا على المفردات في محاور: الأكل والطبخ، العيلة الحديثة، صفات الشخصية. ومن الجمل اللي اتدربنا عليها «We don't need tinned tomatoes, we need fresh ones.» و«I'm meeting my cousin at the restaurant tonight.» و«I'll cook dinner, and you're going to wash up.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "We don't need tinned tomatoes, we need fresh ones. I'm meeting my cousin at the restaurant tonight. I'll cook dinner, and you're going to wash up.",
        "modelAnswer": "مش محتاجين طماطم معلّبة، محتاجين طازة. / هقابل ابن عمي في المطعم بالليل. / أنا هطبخ العشا، وإنت هتغسل المواعين."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأكل والطبخ» باستخدام: present simple vs present continuous; action and non-action verbs (I know, I want).",
        "prompt": "We don't need tinned tomatoes, we need fresh ones. I'm meeting my cousin at the restaurant tonight. I'll cook dinner, and you're going to wash up.",
        "modelAnswer": "مش محتاجين طماطم معلّبة، محتاجين طازة. / هقابل ابن عمي في المطعم بالليل. / أنا هطبخ العشا، وإنت هتغسل المواعين."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "grilled، raw، frozen",
        "modelAnswer": "متشوي / نيّ / متجمّد"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'll cook dinner, and you're going to wash up. She's always so generous with her time. We don't need tinned tomatoes, we need fresh ones.",
        "modelAnswer": "أنا هطبخ العشا، وإنت هتغسل المواعين. / هي دايماً كريمة بوقتها. / مش محتاجين طماطم معلّبة، محتاجين طازة."
      }
    }
  },
  "en-b1-u02": {
    "unitId": "en-b1-u02",
    "overview": "في وحدة «حياة بتتغير» (Spending money / Changing lives)، الهدف إنك أتكلم عن فلوسي وعن تغييرات حصلت في حياتي، وأوصف مشاعري بقوة. غطّينا القواعد الأساسية: present perfect vs past simple: I've bought a car / I bought it last year؛ present perfect with for and since; present perfect continuous (I've been waiting)؛ strong adjectives: exhausted, amazed, delighted. وركّزنا على المفردات في محاور: الفلوس والمصروف، التغييرات في الحياة، المشاعر القوية. ومن الجمل اللي اتدربنا عليها «I've saved enough money for a new laptop.» و«I've been working here since 2020.» و«I was amazed when I saw the results.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I've saved enough money for a new laptop. I've been working here since 2020. I was amazed when I saw the results.",
        "modelAnswer": "جمعت فلوس كفاية للاب توب جديد. / أنا شغال هنا من سنة 2020. / اتفاجئت لما شفت النتايج."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفلوس والمصروف» باستخدام: present perfect vs past simple: I've bought a car / I bought it last year.",
        "prompt": "I've saved enough money for a new laptop. I've been working here since 2020. I was amazed when I saw the results.",
        "modelAnswer": "جمعت فلوس كفاية للاب توب جديد. / أنا شغال هنا من سنة 2020. / اتفاجئت لما شفت النتايج."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "spend، save، afford",
        "modelAnswer": "يصرف / يوفّر / يقدر يتحمّل تمن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I was amazed when I saw the results. She's exhausted because she's been studying all day. I've saved enough money for a new laptop.",
        "modelAnswer": "اتفاجئت لما شفت النتايج. / هي تعبانة جداً عشان بتذاكر من الصبح. / جمعت فلوس كفاية للاب توب جديد."
      }
    }
  },
  "en-b1-u03": {
    "unitId": "en-b1-u03",
    "overview": "في وحدة «المواصلات والمقارنات» (Survive the drive / Men, women, and children)، الهدف إنك أقارن بين وسائل المواصلات والناس، وأستخدم أدوات التعريف والتحديد بشكل صح. غطّينا القواعد الأساسية: choosing between comparatives and superlatives (the most, the best, than)؛ articles: a / an, the, and no article؛ collocations: verbs and adjectives + prepositions (good at, depend on). وركّزنا على المفردات في محاور: المواصلات، الزحمة والسواقة، العلاقات بين الجنسين. ومن الجمل اللي اتدربنا عليها «The metro is faster than the bus during rush hour.» و«It's the most crowded road in the city.» و«I'm not good at driving in traffic.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The metro is faster than the bus during rush hour. It's the most crowded road in the city. I'm not good at driving in traffic.",
        "modelAnswer": "المترو أسرع من الأتوبيس وقت الزحمة. / دي أكتر طريق زحمة في المدينة. / أنا مش شاطر في السواقة وسط الزحمة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المواصلات» باستخدام: choosing between comparatives and superlatives (the most, the best, than).",
        "prompt": "The metro is faster than the bus during rush hour. It's the most crowded road in the city. I'm not good at driving in traffic.",
        "modelAnswer": "المترو أسرع من الأتوبيس وقت الزحمة. / دي أكتر طريق زحمة في المدينة. / أنا مش شاطر في السواقة وسط الزحمة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "traffic jam، commute، bus stop",
        "modelAnswer": "زحمة مرور / مشوار الشغل اليومي / محطة أتوبيس"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'm not good at driving in traffic. The journey depends on the weather. The metro is faster than the bus during rush hour.",
        "modelAnswer": "أنا مش شاطر في السواقة وسط الزحمة. / الرحلة بتعتمد على الجو. / المترو أسرع من الأتوبيس وقت الزحمة."
      }
    }
  },
  "en-b1-u04": {
    "unitId": "en-b1-u04",
    "overview": "في وحدة «الأدب في الكلام والتليفون» (Bad manners? / Yes, I can!)، الهدف إنك أتكلم عن القوانين والواجبات، وأعبّر عن القدرة والإمكانية، وأتكلم في التليفون بأدب. غطّينا القواعد الأساسية: obligation and prohibition: have to, must, should؛ ability and possibility: can, could, be able to؛ reflexive pronouns: myself, yourself, themselves. وركّزنا على المفردات في محاور: الأدب والسلوك، الكلام في التليفون، الثقة بالنفس. ومن الجمل اللي اتدربنا عليها «You mustn't use your phone in the cinema.» و«I can't come, but I could call you later.» و«Could you hold on, please?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "You mustn't use your phone in the cinema. I can't come, but I could call you later. Could you hold on, please?",
        "modelAnswer": "ممنوع تستخدم الموبايل في السينما. / مش هقدر أجي، بس ممكن أكلمك بعدين. / ممكن تستنى ثانية من فضلك؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأدب والسلوك» باستخدام: obligation and prohibition: have to, must, should.",
        "prompt": "You mustn't use your phone in the cinema. I can't come, but I could call you later. Could you hold on, please?",
        "modelAnswer": "ممنوع تستخدم الموبايل في السينما. / مش هقدر أجي، بس ممكن أكلمك بعدين. / ممكن تستنى ثانية من فضلك؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "rude، polite، call back",
        "modelAnswer": "قليل أدب / مؤدب / يكلم تاني"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Could you hold on, please? She was able to fix it herself. You mustn't use your phone in the cinema.",
        "modelAnswer": "ممكن تستنى ثانية من فضلك؟ / قدرت تصلحه بنفسها. / ممنوع تستخدم الموبايل في السينما."
      }
    }
  },
  "en-b1-u05": {
    "unitId": "en-b1-u05",
    "overview": "في وحدة «خرافات الرياضة» (Sporting superstitions)، الهدف إنك أحكي عن أحداث في الماضي بالتفصيل وأربط بين الأحداث بالوقت الصح. غطّينا القواعد الأساسية: past simple vs past continuous: I was watching the match when the lights went out؛ past perfect vs past simple: By the time we arrived, the game had started. وركّزنا على المفردات في محاور: الرياضة، الخرافات، المنافسات. ومن الجمل اللي اتدربنا عليها «He was wearing his lucky socks when they won the final.» و«We had already left when the match finished.» و«The coach was shouting while the players were running.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "He was wearing his lucky socks when they won the final. We had already left when the match finished. The coach was shouting while the players were running.",
        "modelAnswer": "كان لابس شراب الحظ بتاعه لما كسبوا النهائي. / كنا مشينا خلاص لما الماتش خلص. / المدرب كان بيزعق واللاعبين بيجروا."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: past simple vs past continuous: I was watching the match when the lights went out.",
        "prompt": "He was wearing his lucky socks when they won the final. We had already left when the match finished. The coach was shouting while the players were running.",
        "modelAnswer": "كان لابس شراب الحظ بتاعه لما كسبوا النهائي. / كنا مشينا خلاص لما الماتش خلص. / المدرب كان بيزعق واللاعبين بيجروا."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "superstition، lucky، match",
        "modelAnswer": "خرافة / محظوظ / ماتش"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The coach was shouting while the players were running. I didn't believe in luck until I scored that goal. He was wearing his lucky socks when they won the final.",
        "modelAnswer": "المدرب كان بيزعق واللاعبين بيجروا. / ما كنتش مؤمن بالحظ لحد ما سجلت الهدف ده. / كان لابس شراب الحظ بتاعه لما كسبوا النهائي."
      }
    }
  },
  "en-b1-u06": {
    "unitId": "en-b1-u06",
    "overview": "في وحدة «زمان وكنت» (#thewaywemet)، الهدف إنك أتكلم عن عادات كانت عندي وعلاقات اتغيرت، وأوصف حالات كانت موجودة. غطّينا القواعد الأساسية: past habits: used to, would (for repeated actions in the past)؛ states in the past vs present: I used to live in Alex, now I live in Cairo. وركّزنا على المفردات في محاور: العلاقات، التعارف، الذكريات. ومن الجمل اللي اتدربنا عليها «I used to play football every Friday.» و«We would meet every summer at my uncle's house.» و«I didn't use to like coffee, but now I love it.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I used to play football every Friday. We would meet every summer at my uncle's house. I didn't use to like coffee, but now I love it.",
        "modelAnswer": "كنت بلعب كورة كل يوم جمعة. / كنا بنتقابل كل صيف في بيت عمي. / كنت مش بحب القهوة، بس دلوقتي بحبها."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العلاقات» باستخدام: past habits: used to, would (for repeated actions in the past).",
        "prompt": "I used to play football every Friday. We would meet every summer at my uncle's house. I didn't use to like coffee, but now I love it.",
        "modelAnswer": "كنت بلعب كورة كل يوم جمعة. / كنا بنتقابل كل صيف في بيت عمي. / كنت مش بحب القهوة، بس دلوقتي بحبها."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "relationship، break up، meet",
        "modelAnswer": "علاقة / يفترق/يسيب / يتقابل/يتعرّف"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I didn't use to like coffee, but now I love it. We met in college, and we've been together ever since. I used to play football every Friday.",
        "modelAnswer": "كنت مش بحب القهوة، بس دلوقتي بحبها. / اتقابلنا في الكلية، ومن يومها واحنا مع بعض. / كنت بلعب كورة كل يوم جمعة."
      }
    }
  },
  "en-b1-u07": {
    "unitId": "en-b1-u07",
    "overview": "في وحدة «وراء الكواليس» (Behind the scenes / Every picture tells a story)، الهدف إنك أوصف عملية أو حدث بالمبني للمجهول، وأستنتج وأخمّن بثقة معقولة عن المواقف. غطّينا القواعد الأساسية: passive (all tenses): The film was shot in Cairo; The scene has been cut؛ modals of deduction: must be, might be, can't be. وركّزنا على المفردات في محاور: السينما والإنتاج، الجسم والصحة، التخمين والاستنتاج. ومن الجمل اللي اتدربنا عليها «The movie was filmed entirely in Egypt.» و«The scene has been cut from the final version.» و«He must be tired after that long flight.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The movie was filmed entirely in Egypt. The scene has been cut from the final version. He must be tired after that long flight.",
        "modelAnswer": "الفيلم اتصوّر في مصر بالكامل. / المشهد اتشال من النسخة النهائية. / لازم يكون تعبان بعد الرحلة الطويلة دي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السينما والإنتاج» باستخدام: passive (all tenses): The film was shot in Cairo; The scene has been cut.",
        "prompt": "The movie was filmed entirely in Egypt. The scene has been cut from the final version. He must be tired after that long flight.",
        "modelAnswer": "الفيلم اتصوّر في مصر بالكامل. / المشهد اتشال من النسخة النهائية. / لازم يكون تعبان بعد الرحلة الطويلة دي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "director، scene، script",
        "modelAnswer": "مخرج / مشهد / سيناريو"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "He must be tired after that long flight. That can't be true, she was in London yesterday. The movie was filmed entirely in Egypt.",
        "modelAnswer": "لازم يكون تعبان بعد الرحلة الطويلة دي. / مستحيل يكون ده صح، هي كانت في لندن امبارح. / الفيلم اتصوّر في مصر بالكامل."
      }
    }
  },
  "en-b1-u08": {
    "unitId": "en-b1-u08",
    "overview": "في وحدة «التعليم والمستقبل» (Live and learn)، الهدف إنك أتكلم عن خطط بعد وقت معيّن وأربط الأحداث بالوقت الصح. غطّينا القواعد الأساسية: first conditional: If I study hard, I'll pass؛ future time clauses with when, until, as soon as, after. وركّزنا على المفردات في محاور: التعليم، الجامعة والكورسات، الخطط. ومن الجمل اللي اتدربنا عليها «I'll call you as soon as I finish work.» و«We won't leave until the rain stops.» و«If you study hard, you'll pass the exam.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I'll call you as soon as I finish work. We won't leave until the rain stops. If you study hard, you'll pass the exam.",
        "modelAnswer": "هكلمك أول ما أخلص الشغل. / مش هنمشي لحد ما المطر يقف. / لو ذاكرت كويس، هتنجح في الامتحان."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعليم» باستخدام: first conditional: If I study hard, I'll pass.",
        "prompt": "I'll call you as soon as I finish work. We won't leave until the rain stops. If you study hard, you'll pass the exam.",
        "modelAnswer": "هكلمك أول ما أخلص الشغل. / مش هنمشي لحد ما المطر يقف. / لو ذاكرت كويس، هتنجح في الامتحان."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "graduate، degree، course",
        "modelAnswer": "يتخرّج / شهادة جامعية / كورس/دورة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "If you study hard, you'll pass the exam. When I graduate, I'll look for a job. I'll call you as soon as I finish work.",
        "modelAnswer": "لو ذاكرت كويس، هتنجح في الامتحان. / لما أتخرج، هدوّر على شغل. / هكلمك أول ما أخلص الشغل."
      }
    }
  },
  "en-b1-u09": {
    "unitId": "en-b1-u09",
    "overview": "في وحدة «البيت الحلم» (The hotel of Mum and Dad)، الهدف إنك أتخيل مواقف مختلفة عن الحاضر وأوصف البيوت والأماكن اللي عايش فيها. غطّينا القواعد الأساسية: second conditional: If I had more money, I'd buy a flat؛ choosing between first and second conditional. وركّزنا على المفردات في محاور: البيوت والأماكن، التخيّل والأحلام. ومن الجمل اللي اتدربنا عليها «If I had more money, I'd buy a flat by the sea.» و«If I were you, I'd move out of my parents' house.» و«We have a small balcony with a nice view.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "If I had more money, I'd buy a flat by the sea. If I were you, I'd move out of my parents' house. We have a small balcony with a nice view.",
        "modelAnswer": "لو كان معايا فلوس أكتر، كنت هشتري شقة على البحر. / لو كنت مكانك، كنت هطلع من بيت أهلي. / عندنا بلكونة صغيرة بمنظر حلو."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البيوت والأماكن» باستخدام: second conditional: If I had more money, I'd buy a flat.",
        "prompt": "If I had more money, I'd buy a flat by the sea. If I were you, I'd move out of my parents' house. We have a small balcony with a nice view.",
        "modelAnswer": "لو كان معايا فلوس أكتر، كنت هشتري شقة على البحر. / لو كنت مكانك، كنت هطلع من بيت أهلي. / عندنا بلكونة صغيرة بمنظر حلو."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "apartment، attic، basement",
        "modelAnswer": "شقة / دور تحت السطح / بدروم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "We have a small balcony with a nice view. If it rains tomorrow, we'll stay at home. If I had more money, I'd buy a flat by the sea.",
        "modelAnswer": "عندنا بلكونة صغيرة بمنظر حلو. / لو المطر نزل بكرة، هنفضل في البيت. / لو كان معايا فلوس أكتر، كنت هشتري شقة على البحر."
      }
    }
  },
  "en-b1-u10": {
    "unitId": "en-b1-u10",
    "overview": "في وحدة «شغلانة مناسبة» (The right job for you / Have a nice day!)، الهدف إنك أتكلم عن الشغل والتسوّق، وأنقل كلام الناس بالـ reported speech، وأختار بين gerund والـ infinitive. غطّينا القواعد الأساسية: choosing between gerunds and infinitives: enjoy doing, decide to do؛ reported speech: sentences and questions (He said he was tired; She asked where I lived). وركّزنا على المفردات في محاور: الشغل والوظايف، التسوّق، تكوين الأسماء من الأفعال. ومن الجمل اللي اتدربنا عليها «I enjoy working in a team.» و«She decided to change jobs last year.» و«He said he would call me back.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I enjoy working in a team. She decided to change jobs last year. He said he would call me back.",
        "modelAnswer": "بستمتع إني أشتغل في فريق. / قررت تغيّر شغلها السنة اللي فاتت. / قال إنه هيكلمني تاني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشغل والوظايف» باستخدام: choosing between gerunds and infinitives: enjoy doing, decide to do.",
        "prompt": "I enjoy working in a team. She decided to change jobs last year. He said he would call me back.",
        "modelAnswer": "بستمتع إني أشتغل في فريق. / قررت تغيّر شغلها السنة اللي فاتت. / قال إنه هيكلمني تاني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "employer، salary، promotion",
        "modelAnswer": "صاحب الشغل / مرتب / ترقية"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "He said he would call me back. She asked me where I had bought the bag. I enjoy working in a team.",
        "modelAnswer": "قال إنه هيكلمني تاني. / سألتني اشتريت الشنطة منين. / بستمتع إني أشتغل في فريق."
      }
    }
  },
  "en-b1-u11": {
    "unitId": "en-b1-u11",
    "overview": "في وحدة «صدفة حلوة وإنترنت» (Lucky encounters / Digital detox)، الهدف إنك أحكي عن موقف كان ممكن يحصل بشكل مختلف، وأتكلم عن الكميات والأجهزة. غطّينا القواعد الأساسية: third conditional: If I had seen him, I would have said hello؛ quantifiers: a lot of, a few, a little, enough, not any. وركّزنا على المفردات في محاور: المصادفات، الأجهزة الإلكترونية، الفصل من الموبايل. ومن الجمل اللي اتدربنا عليها «If I had seen the bus, I would have run for it.» و«If she hadn't lost her phone, she wouldn't have missed the call.» و«I don't have a lot of free time these days.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "If I had seen the bus, I would have run for it. If she hadn't lost her phone, she wouldn't have missed the call. I don't have a lot of free time these days.",
        "modelAnswer": "لو كنت شفت الأتوبيس، كنت جريت وراه. / لو ما كانتش ضيعت موبايلها، ما كانتش فاتتها المكالمة. / مش عندي وقت فاضي كتير الأيام دي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المصادفات» باستخدام: third conditional: If I had seen him, I would have said hello.",
        "prompt": "If I had seen the bus, I would have run for it. If she hadn't lost her phone, she wouldn't have missed the call. I don't have a lot of free time these days.",
        "modelAnswer": "لو كنت شفت الأتوبيس، كنت جريت وراه. / لو ما كانتش ضيعت موبايلها، ما كانتش فاتتها المكالمة. / مش عندي وقت فاضي كتير الأيام دي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "encounter، luck، unlucky",
        "modelAnswer": "مقابلة/صدفة / حظ / مش محظوظ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I don't have a lot of free time these days. My battery is almost dead, so I'll log out. If I had seen the bus, I would have run for it.",
        "modelAnswer": "مش عندي وقت فاضي كتير الأيام دي. / البطارية قربت تخلص، فهسجّل خروج. / لو كنت شفت الأتوبيس، كنت جريت وراه."
      }
    }
  },
  "en-b1-u12": {
    "unitId": "en-b1-u12",
    "overview": "في وحدة «الناس الكبار وقصص الجريمة» (Idols and icons / And the murderer is...)، الهدف إنك أوصف الناس والأشياء بجمل الوصف، وأتأكد من المعلومة بسؤال تأكيد في آخر الجملة. غطّينا القواعد الأساسية: relative clauses: defining (the man who...) and non-defining (My sister, who lives in Cairo...)؛ question tags: It's cold, isn't it? You don't like it, do you?. وركّزنا على المفردات في محاور: المشاهير، الجريمة والقضايا، الأسماء المركّبة. ومن الجمل اللي اتدربنا عليها «The actor who starred in that film is my idol.» و«My brother, who lives in Berlin, is a doctor.» و«You don't know who did it, do you?». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The actor who starred in that film is my idol. My brother, who lives in Berlin, is a doctor. You don't know who did it, do you?",
        "modelAnswer": "الممثل اللي عمل الفيلم ده هو القدوة بتاعتي. / أخويا، اللي عايش في برلين، دكتور. / إنت مش عارف مين عمل كده، صح؟"
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المشاهير» باستخدام: relative clauses: defining (the man who...) and non-defining (My sister, who lives in Cairo...).",
        "prompt": "The actor who starred in that film is my idol. My brother, who lives in Berlin, is a doctor. You don't know who did it, do you?",
        "modelAnswer": "الممثل اللي عمل الفيلم ده هو القدوة بتاعتي. / أخويا، اللي عايش في برلين، دكتور. / إنت مش عارف مين عمل كده، صح؟"
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "celebrity، fan، role model",
        "modelAnswer": "مشهور / معجب / قدوة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "You don't know who did it, do you? That's a great film, isn't it? The actor who starred in that film is my idol.",
        "modelAnswer": "إنت مش عارف مين عمل كده، صح؟ / ده فيلم حلو، صح؟ / الممثل اللي عمل الفيلم ده هو القدوة بتاعتي."
      }
    }
  },
  "en-b2-u01": {
    "unitId": "en-b2-u01",
    "overview": "في وحدة «أسئلة وألغاز» (Questions and answers / It's a mystery)، الهدف إنك أسأل أسئلة معقّدة، وأستنتج معنى الكلمة من السياق، وأقارن بـ the more... the more. غطّينا القواعد الأساسية: question formation with auxiliary verbs and indirect questions؛ the more... the more..., comparatives with the same meaning. وركّزنا على المفردات في محاور: الأسئلة والإجابات، الألغاز، الصفات المركّبة. ومن الجمل اللي اتدربنا عليها «Could you tell me where the station is?» و«The more you practise, the better you get.» و«I wonder if he knows what happened.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Could you tell me where the station is? The more you practise, the better you get. I wonder if he knows what happened.",
        "modelAnswer": "ممكن تقولي المحطة فين؟ / كل ما تتدرّب أكتر، هتبقى أحسن. / نفسي أعرف هو عارف اللي حصل ولا لأ."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأسئلة والإجابات» باستخدام: question formation with auxiliary verbs and indirect questions.",
        "prompt": "Could you tell me where the station is? The more you practise, the better you get. I wonder if he knows what happened.",
        "modelAnswer": "ممكن تقولي المحطة فين؟ / كل ما تتدرّب أكتر، هتبقى أحسن. / نفسي أعرف هو عارف اللي حصل ولا لأ."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "context، mystery، clue",
        "modelAnswer": "السياق / لغز / دليل/تلميح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I wonder if he knows what happened. It's a well-known fact that sleep matters. Could you tell me where the station is?",
        "modelAnswer": "نفسي أعرف هو عارف اللي حصل ولا لأ. / معروف إن النوم مهم. / ممكن تقولي المحطة فين؟"
      }
    }
  },
  "en-b2-u02": {
    "unitId": "en-b2-u02",
    "overview": "في وحدة «الدكتور وعمر الطلعة» (Doctor, doctor! / Act your age)، الهدف إنك أوصف المرض والإصابة وأتكلم عن اللبس والموضة، وأتكلم عن حالة مستمرة من الماضي للحاضر. غطّينا القواعد الأساسية: present perfect simple vs continuous: I've been feeling tired all week؛ using adjectives as nouns: the rich, the young؛ adjective order: a small old Italian car. وركّزنا على المفردات في محاور: الأمراض والإصابات، الملابس والموضة، الأعمار. ومن الجمل اللي اتدربنا عليها «I've been coughing since Monday.» و«She's been working here for ten years.» و«He's wearing a smart grey suit.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I've been coughing since Monday. She's been working here for ten years. He's wearing a smart grey suit.",
        "modelAnswer": "بقالي من الاتنين بكح. / هي شغالة هنا من عشر سنين. / لابس بدلة رمادي شيك."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الأمراض والإصابات» باستخدام: present perfect simple vs continuous: I've been feeling tired all week.",
        "prompt": "I've been coughing since Monday. She's been working here for ten years. He's wearing a smart grey suit.",
        "modelAnswer": "بقالي من الاتنين بكح. / هي شغالة هنا من عشر سنين. / لابس بدلة رمادي شيك."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "injury، sore throat، bruise",
        "modelAnswer": "إصابة / التهاب في الحلق / كدمة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "He's wearing a smart grey suit. The young are often more open to new ideas. I've been coughing since Monday.",
        "modelAnswer": "لابس بدلة رمادي شيك. / الصغيرين غالباً أكتر انفتاحاً على الأفكار الجديدة. / بقالي من الاتنين بكح."
      }
    }
  },
  "en-b2-u03": {
    "unitId": "en-b2-u03",
    "overview": "في وحدة «ربط الأحداث في الحكاية» (Fasten your seat belts)، الهدف إنك أحكي قصة سفر بالترتيب الزمني وأوضح تسلسل الأحداث وأستخدم so و such that. غطّينا القواعد الأساسية: narrative tenses: past simple, past continuous, past perfect, past perfect continuous؛ so / such... that for result. وركّزنا على المفردات في محاور: السفر بالطيارة، أحداث الرحلة، الترتيب الزمني. ومن الجمل اللي اتدربنا عليها «The plane had been waiting on the runway for an hour.» و«It was such a bumpy flight that I couldn't sleep.» و«We were flying over the mountains when the lights went off.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The plane had been waiting on the runway for an hour. It was such a bumpy flight that I couldn't sleep. We were flying over the mountains when the lights went off.",
        "modelAnswer": "الطيارة كانت مستنية على المدرج ساعة. / كانت رحلة مهزوزة لدرجة إني ما نمتش. / كنا بنطير فوق الجبال لما النور قطع."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «السفر بالطيارة» باستخدام: narrative tenses: past simple, past continuous, past perfect, past perfect continuous.",
        "prompt": "The plane had been waiting on the runway for an hour. It was such a bumpy flight that I couldn't sleep. We were flying over the mountains when the lights went off.",
        "modelAnswer": "الطيارة كانت مستنية على المدرج ساعة. / كانت رحلة مهزوزة لدرجة إني ما نمتش. / كنا بنطير فوق الجبال لما النور قطع."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "boarding pass، delay، cancel",
        "modelAnswer": "بورد باس / تأخير / يلغي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "We were flying over the mountains when the lights went off. The flight was so delayed that we missed the connection. The plane had been waiting on the runway for an hour.",
        "modelAnswer": "كنا بنطير فوق الجبال لما النور قطع. / الرحلة اتأخرت لدرجة إننا فوّتنا الرحلة التانية. / الطيارة كانت مستنية على المدرج ساعة."
      }
    }
  },
  "en-b2-u04": {
    "unitId": "en-b2-u04",
    "overview": "في وحدة «مكان الكلمة الصح» (A really good ending?)، الهدف إنك أحط الـ adverbs والعبارات الظرفية في مكانها الصح وأحكي عن كتب وأفلام بنهاية حلوة. غطّينا القواعد الأساسية: position of adverbs: always, never, just, still with the verb؛ position of adverbial phrases: at the end, in the morning. وركّزنا على المفردات في محاور: الكتب والروايات، الأفلام، النهايات. ومن الجمل اللي اتدربنا عليها «I have never read a better ending.» و«The story eventually makes sense in the last chapter.» و«I hardly ever watch films at the cinema.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I have never read a better ending. The story eventually makes sense in the last chapter. I hardly ever watch films at the cinema.",
        "modelAnswer": "عمري ما قريت نهاية أحسن من كده. / القصة في الآخر بتتفهم في الفصل الأخير. / بالكاد بتفرج على أفلام في السينما."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الكتب والروايات» باستخدام: position of adverbs: always, never, just, still with the verb.",
        "prompt": "I have never read a better ending. The story eventually makes sense in the last chapter. I hardly ever watch films at the cinema.",
        "modelAnswer": "عمري ما قريت نهاية أحسن من كده. / القصة في الآخر بتتفهم في الفصل الأخير. / بالكاد بتفرج على أفلام في السينما."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "plot، ending، twist",
        "modelAnswer": "حبكة / نهاية / مفاجأة في الحبكة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I hardly ever watch films at the cinema. The book ends in the middle of the night. I have never read a better ending.",
        "modelAnswer": "بالكاد بتفرج على أفلام في السينما. / الكتاب بيخلص نص الليل. / عمري ما قريت نهاية أحسن من كده."
      }
    }
  },
  "en-b2-u05": {
    "unitId": "en-b2-u05",
    "overview": "في وحدة «الجو والمستقبل المتوقع» (Stormy weather / A risky business)، الهدف إنك أتكلم عن المستقبل وأتوقع اللي هيحصل، وأتكلم عن الشروط اللي بتحصل بشكل متكرر وعن المخاطرة. غطّينا القواعد الأساسية: future perfect and future continuous: I'll have finished by 6; I'll be working at 9؛ zero and first conditionals, future time clauses (when, as soon as, until). وركّزنا على المفردات في محاور: البيئة والطقس، المخاطرة والقرارات، تعبيرات بـ take. ومن الجمل اللي اتدربنا عليها «By next year, I'll have finished my degree.» و«At this time tomorrow, I'll be flying to Dubai.» و«If you take a risk, you might lose everything.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "By next year, I'll have finished my degree. At this time tomorrow, I'll be flying to Dubai. If you take a risk, you might lose everything.",
        "modelAnswer": "لحد السنة الجاية، هكون خلصت الجامعة. / الساعة كده بكرة، هكون طاير لدبي. / لو خاطرت، ممكن تخسر كل حاجة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «البيئة والطقس» باستخدام: future perfect and future continuous: I'll have finished by 6; I'll be working at 9.",
        "prompt": "By next year, I'll have finished my degree. At this time tomorrow, I'll be flying to Dubai. If you take a risk, you might lose everything.",
        "modelAnswer": "لحد السنة الجاية، هكون خلصت الجامعة. / الساعة كده بكرة، هكون طاير لدبي. / لو خاطرت، ممكن تخسر كل حاجة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "climate، pollution، flood",
        "modelAnswer": "مناخ / تلوث / فيضان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "If you take a risk, you might lose everything. When the weather improves, we'll go to the beach. By next year, I'll have finished my degree.",
        "modelAnswer": "لو خاطرت، ممكن تخسر كل حاجة. / لما الجو يتحسن، هنروح البحر. / لحد السنة الجاية، هكون خلصت الجامعة."
      }
    }
  },
  "en-b2-u06": {
    "unitId": "en-b2-u06",
    "overview": "في وحدة «لو كنت مكانه» (I'm a survivor / Wish you were here)، الهدف إنك أتكلم عن مواقف متخيلة، وأعبّر عن أمنيات وندم على الماضي، ومشاعري بالصفات الصح. غطّينا القواعد الأساسية: unreal conditionals (second): If I were you, I'd...؛ wish for present / future and wish for past regrets: I wish I had studied. وركّزنا على المفردات في محاور: المشاعر، الصفات المرتبطة بالمشاعر، الأسفار والذكريات. ومن الجمل اللي اتدربنا عليها «If I were you, I'd apologise.» و«I wish I could speak French fluently.» و«I wish I had listened to my parents.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "If I were you, I'd apologise. I wish I could speak French fluently. I wish I had listened to my parents.",
        "modelAnswer": "لو كنت مكانك، كنت هعتذر. / نفسي أتكلم فرنساوي بطلاقة. / نفسي كنت سمعت كلام أهلي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المشاعر» باستخدام: unreal conditionals (second): If I were you, I'd....",
        "prompt": "If I were you, I'd apologise. I wish I could speak French fluently. I wish I had listened to my parents.",
        "modelAnswer": "لو كنت مكانك، كنت هعتذر. / نفسي أتكلم فرنساوي بطلاقة. / نفسي كنت سمعت كلام أهلي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "survivor، terrified، relieved",
        "modelAnswer": "ناجي / مرعوب / مرتاح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I wish I had listened to my parents. I'm really disappointed with the result. If I were you, I'd apologise.",
        "modelAnswer": "نفسي كنت سمعت كلام أهلي. / أنا زعلان جداً من النتيجة. / لو كنت مكانك، كنت هعتذر."
      }
    }
  },
  "en-b2-u07": {
    "unitId": "en-b2-u07",
    "overview": "في وحدة «عادات النوم والموسيقى» (Night night / Music to my ears)، الهدف إنك أتكلم عن عادات قديمة وتغيّرها، وأختار بين gerund و infinitive، وأتكلم عن الموسيقى. غطّينا القواعد الأساسية: used to, be used to, get used to؛ gerunds and infinitives: stop doing vs stop to do, remember + -ing / to. وركّزنا على المفردات في محاور: النوم والعادات، الموسيقى، كلمات من لغات تانية. ومن الجمل اللي اتدربنا عليها «I used to sleep with the TV on.» و«I'm not used to waking up so early.» و«I stopped to buy some water on the way.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I used to sleep with the TV on. I'm not used to waking up so early. I stopped to buy some water on the way.",
        "modelAnswer": "كنت بنام والتلفزيون شغال. / مش متعود أصحى بدري كده. / وقفت أشتري مية في الطريق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «النوم والعادات» باستخدام: used to, be used to, get used to.",
        "prompt": "I used to sleep with the TV on. I'm not used to waking up so early. I stopped to buy some water on the way.",
        "modelAnswer": "كنت بنام والتلفزيون شغال. / مش متعود أصحى بدري كده. / وقفت أشتري مية في الطريق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "insomnia، snore، nap",
        "modelAnswer": "أرق / شخير / قيلولة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I stopped to buy some water on the way. I can't stop thinking about that song. I used to sleep with the TV on.",
        "modelAnswer": "وقفت أشتري مية في الطريق. / مش قادر أبطّل أفكر في الأغنية دي. / كنت بنام والتلفزيون شغال."
      }
    }
  },
  "en-b2-u08": {
    "unitId": "en-b2-u08",
    "overview": "في وحدة «أعذار وأفعال متلخبطة» (Let's not argue / It's all an act)، الهدف إنك أتكلم عن الماضي المحتمل والندم، وأفرّق بين الأفعال المتشابهة، وأوصف الإحساس بالحواس. غطّينا القواعد الأساسية: past modals: must have, might have, can't have, should have؛ would rather; verbs of the senses: look, sound, feel, smell + adjective. وركّزنا على المفردات في محاور: الخلافات، الأفعال المتلخبطة، الجسم والحواس. ومن الجمل اللي اتدربنا عليها «She must have forgotten the meeting.» و«I should have called you earlier.» و«I'd rather stay at home tonight.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "She must have forgotten the meeting. I should have called you earlier. I'd rather stay at home tonight.",
        "modelAnswer": "لازم تكون نسيت الاجتماع. / كان المفروض أكلمك بدري. / أفضّل أقعد في البيت النهارده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الخلافات» باستخدام: past modals: must have, might have, can't have, should have.",
        "prompt": "She must have forgotten the meeting. I should have called you earlier. I'd rather stay at home tonight.",
        "modelAnswer": "لازم تكون نسيت الاجتماع. / كان المفروض أكلمك بدري. / أفضّل أقعد في البيت النهارده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "argue، lend / borrow، raise / rise",
        "modelAnswer": "يتخانق / يسلّف / يستلف / يرفع / يطلع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I'd rather stay at home tonight. That soup smells amazing. She must have forgotten the meeting.",
        "modelAnswer": "أفضّل أقعد في البيت النهارده. / الشوربة ريحتها حلوة أوي. / لازم تكون نسيت الاجتماع."
      }
    }
  },
  "en-b2-u09": {
    "unitId": "en-b2-u09",
    "overview": "في وحدة «الجريمة والقانون» (Cutting crime)، الهدف إنك أحكي عن الجريمة والعقاب بالمبني للمجهول، وأتكلم عن الأخبار المنقولة. غطّينا القواعد الأساسية: the passive in all forms, including have something done؛ it is said that..., he is thought to.... وركّزنا على المفردات في محاور: الجريمة والعقاب، القانون، الشرطة والمحاكم. ومن الجمل اللي اتدربنا عليها «The thief was arrested last night.» و«We're having the car repaired tomorrow.» و«It is said that the house is haunted.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The thief was arrested last night. We're having the car repaired tomorrow. It is said that the house is haunted.",
        "modelAnswer": "الحرامي اتقبض عليه امبارح بالليل. / هنخلي العربية تتصلّح بكرة. / بيقولوا إن البيت ده فيه عفاريت."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الجريمة والعقاب» باستخدام: the passive in all forms, including have something done.",
        "prompt": "The thief was arrested last night. We're having the car repaired tomorrow. It is said that the house is haunted.",
        "modelAnswer": "الحرامي اتقبض عليه امبارح بالليل. / هنخلي العربية تتصلّح بكرة. / بيقولوا إن البيت ده فيه عفاريت."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "theft، burglary، sentence",
        "modelAnswer": "سرقة / سطو / حكم (قضائي)"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "It is said that the house is haunted. He is thought to have left the country. The thief was arrested last night.",
        "modelAnswer": "بيقولوا إن البيت ده فيه عفاريت. / فاكرينه سافر بره البلد. / الحرامي اتقبض عليه امبارح بالليل."
      }
    }
  },
  "en-b2-u10": {
    "unitId": "en-b2-u10",
    "overview": "في وحدة «الأخبار ومن قال إيه» (Fake news)، الهدف إنك أنقل كلام الناس بأفعال الإبلاغ الصح، وأتعرف على الأخبار المزيفة والإعلام. غطّينا القواعد الأساسية: reporting verbs + pattern: admit doing, deny doing, suggest doing / suggest that؛ reporting verbs: promise to, refuse to, agree to. وركّزنا على المفردات في محاور: الإعلام، الأخبار المزيفة، نقل الكلام. ومن الجمل اللي اتدربنا عليها «He admitted lying about the report.» و«She denied making the decision alone.» و«They suggested meeting at the cafe.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "He admitted lying about the report. She denied making the decision alone. They suggested meeting at the cafe.",
        "modelAnswer": "هو اعترف إنه كدب في التقرير. / هي نفت إنها اتخذت القرار لوحدها. / اقترحوا نتقابل في الكافيه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإعلام» باستخدام: reporting verbs + pattern: admit doing, deny doing, suggest doing / suggest that.",
        "prompt": "He admitted lying about the report. She denied making the decision alone. They suggested meeting at the cafe.",
        "modelAnswer": "هو اعترف إنه كدب في التقرير. / هي نفت إنها اتخذت القرار لوحدها. / اقترحوا نتقابل في الكافيه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "headline، journalist، source",
        "modelAnswer": "عنوان الخبر / صحفي / مصدر"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "They suggested meeting at the cafe. The journalist promised to check the source. He admitted lying about the report.",
        "modelAnswer": "اقترحوا نتقابل في الكافيه. / الصحفي وعد إنه هيتأكد من المصدر. / هو اعترف إنه كدب في التقرير."
      }
    }
  },
  "en-b2-u11": {
    "unitId": "en-b2-u11",
    "overview": "في وحدة «الإعلانات والشركات» (Good business? / Super cities)، الهدف إنك أتكلم عن الإعلانات والشغل، وأستخدم clauses of contrast و purpose، وأتكلم عن المدن. غطّينا القواعد الأساسية: clauses of contrast (although, despite, however) and purpose (to, so that, in order to)؛ uncountable and plural nouns: information, advice, furniture; the police. وركّزنا على المفردات في محاور: الإعلانات، الشغل والشركات، المدن الكبيرة. ومن الجمل اللي اتدربنا عليها «Although the ad was short, it was very effective.» و«We saved money in order to buy a flat.» و«I need some advice about the furniture.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Although the ad was short, it was very effective. We saved money in order to buy a flat. I need some advice about the furniture.",
        "modelAnswer": "رغم إن الإعلان كان قصير، كان مؤثر جداً. / وفّرنا فلوس عشان نشتري شقة. / محتاج نصيحة عن الفرش."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الإعلانات» باستخدام: clauses of contrast (although, despite, however) and purpose (to, so that, in order to).",
        "prompt": "Although the ad was short, it was very effective. We saved money in order to buy a flat. I need some advice about the furniture.",
        "modelAnswer": "رغم إن الإعلان كان قصير، كان مؤثر جداً. / وفّرنا فلوس عشان نشتري شقة. / محتاج نصيحة عن الفرش."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "advertising، brand، customer",
        "modelAnswer": "إعلانات / ماركة / عميل"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I need some advice about the furniture. Despite the traffic, we arrived on time. Although the ad was short, it was very effective.",
        "modelAnswer": "محتاج نصيحة عن الفرش. / رغم الزحمة، وصلنا في معاد. / رغم إن الإعلان كان قصير، كان مؤثر جداً."
      }
    }
  },
  "en-b2-u12": {
    "unitId": "en-b2-u12",
    "overview": "في وحدة «علم ولا خيال علمي» (Science fact, science-fiction / Free speech)، الهدف إنك أتكلم عن العلم والخيال العلمي باستخدام الـ quantifiers والـ articles، وأتكلم عن حرية التعبير. غطّينا القواعد الأساسية: quantifiers: all, every, both, either, neither, none؛ articles: a, an, the, zero article with general nouns. وركّزنا على المفردات في محاور: العلم، الخيال العلمي، حرية التعبير. ومن الجمل اللي اتدربنا عليها «Both films are about time travel.» و«Neither of the experiments worked.» و«Every scientist should respect the facts.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Both films are about time travel. Neither of the experiments worked. Every scientist should respect the facts.",
        "modelAnswer": "الفيلمين الاتنين عن السفر عبر الزمن. / ولا واحدة من التجربتين نجحت. / كل عالم لازم يحترم الحقايق."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العلم» باستخدام: quantifiers: all, every, both, either, neither, none.",
        "prompt": "Both films are about time travel. Neither of the experiments worked. Every scientist should respect the facts.",
        "modelAnswer": "الفيلمين الاتنين عن السفر عبر الزمن. / ولا واحدة من التجربتين نجحت. / كل عالم لازم يحترم الحقايق."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "experiment، discovery، invention",
        "modelAnswer": "تجربة علمية / اكتشاف / اختراع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Every scientist should respect the facts. Freedom of speech matters to everyone. Both films are about time travel.",
        "modelAnswer": "كل عالم لازم يحترم الحقايق. / حرية التعبير مهمة لكل الناس. / الفيلمين الاتنين عن السفر عبر الزمن."
      }
    }
  },
  "en-c1-u01": {
    "unitId": "en-c1-u01",
    "overview": "في وحدة «احنا عيلة» (We are family / A job for life?)، الهدف إنك أتكلم عن الشخصية والعيلة والشغل بشكل دقيق، وأستخدم الـ linkers بثقة. غطّينا القواعد الأساسية: have: lexical and grammatical uses (have a shower, have got, have to)؛ discourse markers (1): linkers such as however, although, moreover. وركّزنا على المفردات في محاور: الشخصية، العيلة، الشغل. ومن الجمل اللي اتدربنا عليها «I have a lot of respect for my parents.» و«However hard the job is, I'll stay.» و«She has a strong personality, moreover she's very organised.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I have a lot of respect for my parents. However hard the job is, I'll stay. She has a strong personality, moreover she's very organised.",
        "modelAnswer": "عندي احترام كبير لأهلي. / مهما كان الشغل صعب، هفضل. / عندها شخصية قوية، وعلاوة على كده منظمة جداً."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الشخصية» باستخدام: have: lexical and grammatical uses (have a shower, have got, have to).",
        "prompt": "I have a lot of respect for my parents. However hard the job is, I'll stay. She has a strong personality, moreover she's very organised.",
        "modelAnswer": "عندي احترام كبير لأهلي. / مهما كان الشغل صعب، هفضل. / عندها شخصية قوية، وعلاوة على كده منظمة جداً."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "personality، sensitive، ambitious",
        "modelAnswer": "شخصية / حساس / طموح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "She has a strong personality, moreover she's very organised. I'd like a job that I can keep for life. I have a lot of respect for my parents.",
        "modelAnswer": "عندها شخصية قوية، وعلاوة على كده منظمة جداً. / نفسي في شغلانة أقدر أفضل فيها طول العمر. / عندي احترام كبير لأهلي."
      }
    }
  },
  "en-c1-u02": {
    "unitId": "en-c1-u02",
    "overview": "في وحدة «ذكريات وكلمات على طرف اللسان» (Do you remember...? / On the tip of my tongue)، الهدف إنك أحكي عن عادات وذكريات في الماضي، وأستخدم الضمائر والمفردات الدقيقة بتعبيرات الكلام. غطّينا القواعد الأساسية: the past: habitual events and specific incidents (would, used to vs past simple)؛ pronouns: indefinite and reflexive uses (someone, nobody, each other). وركّزنا على المفردات في محاور: الذكريات، الكلمات المنسية، الاسماء المجردة. ومن الجمل اللي اتدربنا عليها «When I was a child, I would spend hours at my grandmother's house.» و«I used to hate school, but I loved my friends.» و«I can't recall his name, it's on the tip of my tongue.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "When I was a child, I would spend hours at my grandmother's house. I used to hate school, but I loved my friends. I can't recall his name, it's on the tip of my tongue.",
        "modelAnswer": "لما كنت طفل، كنت بقضي ساعات في بيت جدتي. / كنت بكره المدرسة، بس كنت بحب أصحابي. / مش فاكر اسمه، على طرف لساني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الذكريات» باستخدام: the past: habitual events and specific incidents (would, used to vs past simple).",
        "prompt": "When I was a child, I would spend hours at my grandmother's house. I used to hate school, but I loved my friends. I can't recall his name, it's on the tip of my tongue.",
        "modelAnswer": "لما كنت طفل، كنت بقضي ساعات في بيت جدتي. / كنت بكره المدرسة، بس كنت بحب أصحابي. / مش فاكر اسمه، على طرف لساني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "memory، nostalgia، childhood",
        "modelAnswer": "ذاكرة/ذكرى / حنين / طفولة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I can't recall his name, it's on the tip of my tongue. Nobody remembers the exact date. When I was a child, I would spend hours at my grandmother's house.",
        "modelAnswer": "مش فاكر اسمه، على طرف لساني. / محدش فاكر التاريخ بالظبط. / لما كنت طفل، كنت بقضي ساعات في بيت جدتي."
      }
    }
  },
  "en-c1-u03": {
    "unitId": "en-c1-u03",
    "overview": "في وحدة «علاقة حب وكره» (A love-hate relationship / Dramatic licence)، الهدف إنك أعبّر عن المواقف والمشاعر بـ get، وأستخدم المحددات المتقدمة للربط والتعبير عن التوقعات. غطّينا القواعد الأساسية: get: passive (get hurt), change of state (get tired), get + to + infinitive؛ discourse markers (2): adverbs and adverbial expressions (in fact, actually, frankly). وركّزنا على المفردات في محاور: العلاقات والمشاعر، الصراع والحرب، التاريخ. ومن الجمل اللي اتدربنا عليها «I got hurt when I fell off my bike.» و«We don't really get on with our neighbours.» و«Frankly, I think the film was exaggerated.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I got hurt when I fell off my bike. We don't really get on with our neighbours. Frankly, I think the film was exaggerated.",
        "modelAnswer": "اتوجعت لما وقعت من على العجلة. / إحنا فعلاً مش متعايشين مع الجيران. / بصراحة، أنا شايف إن الفيلم كان مبالغ فيه."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «العلاقات والمشاعر» باستخدام: get: passive (get hurt), change of state (get tired), get + to + infinitive.",
        "prompt": "I got hurt when I fell off my bike. We don't really get on with our neighbours. Frankly, I think the film was exaggerated.",
        "modelAnswer": "اتوجعت لما وقعت من على العجلة. / إحنا فعلاً مش متعايشين مع الجيران. / بصراحة، أنا شايف إن الفيلم كان مبالغ فيه."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "attitude، get over، get on with",
        "modelAnswer": "موقف/تصرف / يتخطى / يتعايش مع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Frankly, I think the film was exaggerated. In fact, the conflict lasted for years. I got hurt when I fell off my bike.",
        "modelAnswer": "بصراحة، أنا شايف إن الفيلم كان مبالغ فيه. / في الحقيقة الصراع استمر سنين. / اتوجعت لما وقعت من على العجلة."
      }
    }
  },
  "en-c1-u04": {
    "unitId": "en-c1-u04",
    "overview": "في وحدة «كتاب مفتوح وصوت الصمت» (An open book / The sound of silence)، الهدف إنك أعلّق على الكتب والأفلام بتراكيب تأكيد، وأتكلم عن الأصوات والاستنتاج. غطّينا القواعد الأساسية: adding emphasis (1): inversion (Never have I..., Rarely does he...)؛ speculation and deduction: must, might, can't, could have + past participle. وركّزنا على المفردات في محاور: الكتب والأفلام، الأصوات، الاستنتاج. ومن الجمل اللي اتدربنا عليها «Never have I read such a gripping book.» و«Rarely does a film surprise me like this one.» و«That noise must have come from the kitchen.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Never have I read such a gripping book. Rarely does a film surprise me like this one. That noise must have come from the kitchen.",
        "modelAnswer": "عمري ما قريت كتاب مشوّق كده. / نادراً ما فيلم يفاجئني زي ده. / الصوت ده لازم يكون جاي من المطبخ."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الكتب والأفلام» باستخدام: adding emphasis (1): inversion (Never have I..., Rarely does he...).",
        "prompt": "Never have I read such a gripping book. Rarely does a film surprise me like this one. That noise must have come from the kitchen.",
        "modelAnswer": "عمري ما قريت كتاب مشوّق كده. / نادراً ما فيلم يفاجئني زي ده. / الصوت ده لازم يكون جاي من المطبخ."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "plot، review، gripping",
        "modelAnswer": "حبكة / مراجعة/نقد / مشوّق"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "That noise must have come from the kitchen. She can't have heard us from the next room. Never have I read such a gripping book.",
        "modelAnswer": "الصوت ده لازم يكون جاي من المطبخ. / مستحيل تكون سمعتنا من الأوضة اللي جنبها. / عمري ما قريت كتاب مشوّق كده."
      }
    }
  },
  "en-c1-u05": {
    "unitId": "en-c1-u05",
    "overview": "في وحدة «مفيش وقت لأي حاجة» (No time for anything / Not for profit?)، الهدف إنك أتكلم عن الوقت والفلوس وأعبّر عن الأسف والافتراضات بالماضي غير الحقيقي. غطّينا القواعد الأساسية: distancing: it's possible that, it is unlikely that, I would prefer it if؛ unreal uses of past tenses: It's time we left; I'd rather you didn't; if only. وركّزنا على المفردات في محاور: الوقت، الفلوس، الاستقرار والضغط. ومن الجمل اللي اتدربنا عليها «It's time we talked about the budget.» و«I'd rather you didn't come late again.» و«If only I had more time for myself.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "It's time we talked about the budget. I'd rather you didn't come late again. If only I had more time for myself.",
        "modelAnswer": "حان الوقت نتكلم في الميزانية. / أفضّل إنك ما تتأخرش تاني. / ياريت كان عندي وقت أكتر لنفسي."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الوقت» باستخدام: distancing: it's possible that, it is unlikely that, I would prefer it if.",
        "prompt": "It's time we talked about the budget. I'd rather you didn't come late again. If only I had more time for myself.",
        "modelAnswer": "حان الوقت نتكلم في الميزانية. / أفضّل إنك ما تتأخرش تاني. / ياريت كان عندي وقت أكتر لنفسي."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "deadline، run out of time، in the nick of time",
        "modelAnswer": "ميعاد أخير / الوقت يخلص / في آخر لحظة"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "If only I had more time for myself. It's unlikely that the charity will run out of money. It's time we talked about the budget.",
        "modelAnswer": "ياريت كان عندي وقت أكتر لنفسي. / مستبعد إن الجمعية الخيرية تخلص فلوسها. / حان الوقت نتكلم في الميزانية."
      }
    }
  },
  "en-c1-u06": {
    "unitId": "en-c1-u06",
    "overview": "في وحدة «ساعدوني، أنا محتاج حد» (Help, I need somebody! / Can't give it up)، الهدف إنك أطلب مساعدة وأتكلم عن العادات والإدمان بشرط وكلام مصوغ بدقة. غطّينا القواعد الأساسية: verb + object + infinitive or gerund: help someone (to) do; let me do / letting me do؛ conditional sentences: mixed and advanced forms (If I hadn't..., I'd be...). وركّزنا على المفردات في محاور: المساعدة، التكنولوجيا، الإدمان والعادات. ومن الجمل اللي اتدربنا عليها «Could you help me (to) move this table?» و«If I hadn't checked my phone, I'd have finished the work.» و«I can't give up coffee, even though I know it's bad.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Could you help me (to) move this table? If I hadn't checked my phone, I'd have finished the work. I can't give up coffee, even though I know it's bad.",
        "modelAnswer": "ممكن تساعدني أحرّك الترابيزة دي؟ / لو ما كنتش بصيت على الموبايل، كنت خلصت الشغل. / مش قادر أبطّل قهوة، رغم إني عارف إنها وحشة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «المساعدة» باستخدام: verb + object + infinitive or gerund: help someone (to) do; let me do / letting me do.",
        "prompt": "Could you help me (to) move this table? If I hadn't checked my phone, I'd have finished the work. I can't give up coffee, even though I know it's bad.",
        "modelAnswer": "ممكن تساعدني أحرّك الترابيزة دي؟ / لو ما كنتش بصيت على الموبايل، كنت خلصت الشغل. / مش قادر أبطّل قهوة، رغم إني عارف إنها وحشة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "assist، rely on، addiction",
        "modelAnswer": "يساعد / يعتمد على / إدمان"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I can't give up coffee, even though I know it's bad. Let me help you with the phone settings. Could you help me (to) move this table?",
        "modelAnswer": "مش قادر أبطّل قهوة، رغم إني عارف إنها وحشة. / خليني أساعدك في إعدادات الموبايل. / ممكن تساعدني أحرّك الترابيزة دي؟"
      }
    }
  },
  "en-c1-u07": {
    "unitId": "en-c1-u07",
    "overview": "في وحدة «بالحق كده» (As a matter of fact... / A masterpiece?)، الهدف إنك أعبّر عن الإذن والالتزام والضرورة، وأوصف الفن والإحساس بدقة. غطّينا القواعد الأساسية: permission, obligation and necessity: be allowed to, be supposed to, needn't, mustn't؛ perception and sensation: see / watch / notice + object + verb (base or -ing). وركّزنا على المفردات في محاور: الفن، الألوان، الإنتاج الفني. ومن الجمل اللي اتدربنا عليها «You're not allowed to take photos in this room.» و«We needn't hurry, the exhibition is open all day.» و«I watched the painter add the final colour.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "You're not allowed to take photos in this room. We needn't hurry, the exhibition is open all day. I watched the painter add the final colour.",
        "modelAnswer": "مش مسموح تصوّر في الأوضة دي. / مش لازم نستعجل، المعرض مفتوح طول اليوم. / تفرّجت على الرسام وهو بيحط اللون الأخير."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الفن» باستخدام: permission, obligation and necessity: be allowed to, be supposed to, needn't, mustn't.",
        "prompt": "You're not allowed to take photos in this room. We needn't hurry, the exhibition is open all day. I watched the painter add the final colour.",
        "modelAnswer": "مش مسموح تصوّر في الأوضة دي. / مش لازم نستعجل، المعرض مفتوح طول اليوم. / تفرّجت على الرسام وهو بيحط اللون الأخير."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "prefix، undo، unhappy",
        "modelAnswer": "بادئة / يفك / مش مبسوط"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "I watched the painter add the final colour. As a matter of fact, I've never seen a masterpiece like this. You're not allowed to take photos in this room.",
        "modelAnswer": "تفرّجت على الرسام وهو بيحط اللون الأخير. / في الحقيقة، عمري ما شفت تحفة زي دي. / مش مسموح تصوّر في الأوضة دي."
      }
    }
  },
  "en-c1-u08": {
    "unitId": "en-c1-u08",
    "overview": "في وحدة «صحة وسفر» (The best medicine? / A 'must see' attraction)، الهدف إنك أتكلم عن الصحة والطب بالمصادر، وأعبّر عن الخطط المستقبلية والترتيبات. غطّينا القواعد الأساسية: advanced gerunds and infinitives: after prepositions, as subjects, with it + adjective؛ expressing future plans and arrangements: be due to, be about to, be to + infinitive. وركّزنا على المفردات في محاور: الصحة والطب، السفر والسياحة، التشبيهات. ومن الجمل اللي اتدربنا عليها «Laughing is the best medicine for stress.» و«We're about to start the tour.» و«The train is due to leave at seven.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Laughing is the best medicine for stress. We're about to start the tour. The train is due to leave at seven.",
        "modelAnswer": "الضحك أحسن دوا للتوتر. / إحنا على وشك نبدأ الجولة. / القطر من المفروض يمشي الساعة سبعة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الصحة والطب» باستخدام: advanced gerunds and infinitives: after prepositions, as subjects, with it + adjective.",
        "prompt": "Laughing is the best medicine for stress. We're about to start the tour. The train is due to leave at seven.",
        "modelAnswer": "الضحك أحسن دوا للتوتر. / إحنا على وشك نبدأ الجولة. / القطر من المفروض يمشي الساعة سبعة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "remedy، recovery، symptom",
        "modelAnswer": "علاج / شفاء / عرض مرضي"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The train is due to leave at seven. Walking after a meal helps with digestion. Laughing is the best medicine for stress.",
        "modelAnswer": "القطر من المفروض يمشي الساعة سبعة. / المشي بعد الأكل بيساعد في الهضم. / الضحك أحسن دوا للتوتر."
      }
    }
  },
  "en-c1-u09": {
    "unitId": "en-c1-u09",
    "overview": "في وحدة «حيوانات وأكل» (Pet hates / How to cook, how to eat)، الهدف إنك أتكلم عن الحيوانات الأليفة والأكل، وأختصر الكلام بالـ ellipsis والـ compound nouns. غطّينا القواعد الأساسية: ellipsis: leaving out repeated words (I can, and so can she; Want some tea? Yes)؛ nouns: compound nouns and possessive forms (a dog's bowl, a cookbook). وركّزنا على المفردات في محاور: الحيوانات الأليفة، الطبخ، الأكل. ومن الجمل اللي اتدربنا عليها «Do you want some soup? Yes, please.» و«I can cook, and so can my sister.» و«The cat's bowl is empty again.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Do you want some soup? Yes, please. I can cook, and so can my sister. The cat's bowl is empty again.",
        "modelAnswer": "عايز شوربة؟ أيوه من فضلك. / أنا بعرف أطبخ، وأختي كمان بتعرف. / طبق القطة فاضي تاني."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الحيوانات الأليفة» باستخدام: ellipsis: leaving out repeated words (I can, and so can she; Want some tea? Yes).",
        "prompt": "Do you want some soup? Yes, please. I can cook, and so can my sister. The cat's bowl is empty again.",
        "modelAnswer": "عايز شوربة؟ أيوه من فضلك. / أنا بعرف أطبخ، وأختي كمان بتعرف. / طبق القطة فاضي تاني."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "pet، dislike، cookbook",
        "modelAnswer": "حيوان أليف / ما بيحبوش / كتاب طبخ"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The cat's bowl is empty again. Chop the onion and boil the water. Do you want some soup? Yes, please.",
        "modelAnswer": "طبق القطة فاضي تاني. / قطّع البصلة واغلّي المية. / عايز شوربة؟ أيوه من فضلك."
      }
    }
  },
  "en-c1-u10": {
    "unitId": "en-c1-u10",
    "overview": "في وحدة «على علامتكم جاهزين، ابدأوا» (On your marks, set, go! / No direction home)، الهدف إنك أوصف الرياضة والناس بجمل الوصف، وأركّز على الكلام بالـ cleft sentences للتأكيد. غطّينا القواعد الأساسية: relative clauses (defining, non-defining, with prepositions)؛ adding emphasis (2): cleft sentences (It was Ali who..., What I need is...). وركّزنا على المفردات في محاور: الرياضة، الكلمات المتشابهة، الأماكن والاتجاهات. ومن الجمل اللي اتدربنا عليها «The athlete who won the race lives in Cairo.» و«It was my brother who fixed the car.» و«What I really need is a holiday.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The athlete who won the race lives in Cairo. It was my brother who fixed the car. What I really need is a holiday.",
        "modelAnswer": "الرياضي اللي كسب السباق عايش في القاهرة. / أخويا هو اللي صلّح العربية. / اللي أنا محتاجه فعلاً إجازة."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرياضة» باستخدام: relative clauses (defining, non-defining, with prepositions).",
        "prompt": "The athlete who won the race lives in Cairo. It was my brother who fixed the car. What I really need is a holiday.",
        "modelAnswer": "الرياضي اللي كسب السباق عايش في القاهرة. / أخويا هو اللي صلّح العربية. / اللي أنا محتاجه فعلاً إجازة."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "race، athlete، referee",
        "modelAnswer": "سباق / رياضي / حكم"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "What I really need is a holiday. I lost my way, so I asked for directions. The athlete who won the race lives in Cairo.",
        "modelAnswer": "اللي أنا محتاجه فعلاً إجازة. / تهت، فسألت على الاتجاهات. / الرياضي اللي كسب السباق عايش في القاهرة."
      }
    }
  },
  "en-c2-u01": {
    "unitId": "en-c2-u01",
    "overview": "في وحدة «كلمة في مكانها بالظبط» (Precision in words)، الهدف إنك أختار الكلمة والتعبير الأدق من بين بدائل قريبة من بعض، وأستخدم الـ idioms والـ collocations في سياقها. غطّينا القواعد الأساسية: complementation: verb + -ing / to-infinitive with change of meaning (regret to say vs regret saying)؛ word formation: negative and reversive prefixes (dis-, de-, un-, mis-) and suffixes (-ify, -ise, -ness). وركّزنا على المفردات في محاور: التعبيرات الاصطلاحية، الكلمات المتقاربة في المعنى، الفعل والمصطلح. ومن الجمل اللي اتدربنا عليها «I regret to inform you that the position has been filled.» و«I regret saying that; I didn't mean it.» و«The delay was inadvertently caused by a clerical error.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I regret to inform you that the position has been filled. I regret saying that; I didn't mean it. The delay was inadvertently caused by a clerical error.",
        "modelAnswer": "للأسف أبلغك إن الوظيفة اتملّت. / ندمان إني قلت كده، ما كنتش قاصد. / التأخير حصل من غير قصد بسبب غلطة إدارية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التعبيرات الاصطلاحية» باستخدام: complementation: verb + -ing / to-infinitive with change of meaning (regret to say vs regret saying).",
        "prompt": "I regret to inform you that the position has been filled. I regret saying that; I didn't mean it. The delay was inadvertently caused by a clerical error.",
        "modelAnswer": "للأسف أبلغك إن الوظيفة اتملّت. / ندمان إني قلت كده، ما كنتش قاصد. / التأخير حصل من غير قصد بسبب غلطة إدارية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "meticulous، inadvertently، deteriorate",
        "modelAnswer": "دقيق جداً / من غير قصد / يتدهور"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The delay was inadvertently caused by a clerical error. Her early success did much to undermine her confidence later. I regret to inform you that the position has been filled.",
        "modelAnswer": "التأخير حصل من غير قصد بسبب غلطة إدارية. / نجاحها المبكر ساهم كتير في إضعاف ثقتها بعدين. / للأسف أبلغك إن الوظيفة اتملّت."
      }
    }
  },
  "en-c2-u02": {
    "unitId": "en-c2-u02",
    "overview": "في وحدة «القواعد في الجملة الدقيقة» (Grammar under pressure)، الهدف إنك أكمّل الجمل بالقواعد الصح بدون غلط، وأعيد صياغة الجمل بنفس المعنى بالتراكيب المتقدمة. غطّينا القواعد الأساسية: inversion after negative and restrictive adverbials: Hardly had I arrived when...; Not only did she...؛ mixed conditionals and the subjunctive: It is essential that he be informed; If I had taken the job, I'd be living abroad now. وركّزنا على المفردات في محاور: التراكيب المعقدة، الشرط والافتراض، الرسمية. ومن الجمل اللي اتدربنا عليها «Hardly had we sat down when the lights went out.» و«Had it not been for your help, we would have failed.» و«It is imperative that the report be submitted on time.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Hardly had we sat down when the lights went out. Had it not been for your help, we would have failed. It is imperative that the report be submitted on time.",
        "modelAnswer": "ما كنا قعدنا خالص لما النور قطع. / لولا مساعدتك، كنا هنفشل. / من الضروري جداً إن التقرير يتسلّم في معاده."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التراكيب المعقدة» باستخدام: inversion after negative and restrictive adverbials: Hardly had I arrived when...; Not only did she....",
        "prompt": "Hardly had we sat down when the lights went out. Had it not been for your help, we would have failed. It is imperative that the report be submitted on time.",
        "modelAnswer": "ما كنا قعدنا خالص لما النور قطع. / لولا مساعدتك، كنا هنفشل. / من الضروري جداً إن التقرير يتسلّم في معاده."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "hardly، scarcely، no sooner",
        "modelAnswer": "بالكاد / بالكاد / ما إن"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "It is imperative that the report be submitted on time. If she had studied law, she would be a judge by now. Hardly had we sat down when the lights went out.",
        "modelAnswer": "من الضروري جداً إن التقرير يتسلّم في معاده. / لو كانت درست قانون، كانت هتبقى قاضية دلوقتي. / ما كنا قعدنا خالص لما النور قطع."
      }
    }
  },
  "en-c2-u03": {
    "unitId": "en-c2-u03",
    "overview": "في وحدة «القراءة بين السطور» (Reading between the lines)، الهدف إنك أستنتج الرأي والنبرة والنية في النص، وأفرّق بين المعلومة الصريحة والمقصودة ضمنياً. غطّينا القواعد الأساسية: hedging and stance: arguably, presumably, it could be argued that؛ reference and emphasis that signal attitude: such, the very, nothing short of. وركّزنا على المفردات في محاور: الرأي والنبرة، النقد، الاستنتاج من النص. ومن الجمل اللي اتدربنا عليها «The review was scathing, though arguably a little unfair.» و«His tone was tongue-in-cheek, presumably to soften the criticism.» و«The result was nothing short of a triumph.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "The review was scathing, though arguably a little unfair. His tone was tongue-in-cheek, presumably to soften the criticism. The result was nothing short of a triumph.",
        "modelAnswer": "المراجعة كانت لاذعة، وممكن نقول إنها شوية ظالمة. / نبرته كانت ساخرة بخفة، غالباً عشان يخفف النقد. / النتيجة ماكانتش أقل من انتصار."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الرأي والنبرة» باستخدام: hedging and stance: arguably, presumably, it could be argued that.",
        "prompt": "The review was scathing, though arguably a little unfair. His tone was tongue-in-cheek, presumably to soften the criticism. The result was nothing short of a triumph.",
        "modelAnswer": "المراجعة كانت لاذعة، وممكن نقول إنها شوية ظالمة. / نبرته كانت ساخرة بخفة، غالباً عشان يخفف النقد. / النتيجة ماكانتش أقل من انتصار."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "ambivalent، sceptical، candid",
        "modelAnswer": "متردد بين رأيين / متشكك / صريح"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The result was nothing short of a triumph. She remained sceptical about the claims made in the report. The review was scathing, though arguably a little unfair.",
        "modelAnswer": "النتيجة ماكانتش أقل من انتصار. / فضلت متشككة في الادعاءات اللي في التقرير. / المراجعة كانت لاذعة، وممكن نقول إنها شوية ظالمة."
      }
    }
  },
  "en-c2-u04": {
    "unitId": "en-c2-u04",
    "overview": "في وحدة «النص متماسك ومترابط» (Holding a text together)، الهدف إنك أرتّب الأفكار في نص طويل بحيث كل فكرة تتصل بالتي قبلها، وأستخدم روابط ومراجع دقيقة. غطّينا القواعد الأساسية: cohesion: reference (this, such, the former / the latter) and substitution (do so, one)؛ linking adverbials of result, contrast and concession: consequently, nevertheless, by contrast. وركّزنا على المفردات في محاور: الترابط النصي، تنظيم الأفكار، الانتقال بين الأفكار. ومن الجمل اللي اتدربنا عليها «Prices rose sharply; consequently, many families cut back.» و«The first plan was cheap, whereas the second was far more reliable.» و«Some argue for reform; the latter view, however, is more popular.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Prices rose sharply; consequently, many families cut back. The first plan was cheap, whereas the second was far more reliable. Some argue for reform; the latter view, however, is more popular.",
        "modelAnswer": "الأسعار طلعت جامد؛ ونتيجة لكده، عيلات كتير قللت مصاريفها. / الخطة الأولى كانت رخيصة، في حين إن التانية كانت أكتر موثوقية. / فيه ناس بتنادي بالإصلاح؛ بس الرأي التاني أشهر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الترابط النصي» باستخدام: cohesion: reference (this, such, the former / the latter) and substitution (do so, one).",
        "prompt": "Prices rose sharply; consequently, many families cut back. The first plan was cheap, whereas the second was far more reliable. Some argue for reform; the latter view, however, is more popular.",
        "modelAnswer": "الأسعار طلعت جامد؛ ونتيجة لكده، عيلات كتير قللت مصاريفها. / الخطة الأولى كانت رخيصة، في حين إن التانية كانت أكتر موثوقية. / فيه ناس بتنادي بالإصلاح؛ بس الرأي التاني أشهر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "consequently، nevertheless، by contrast",
        "modelAnswer": "ونتيجة لكده / ومع ذلك / بالعكس"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Some argue for reform; the latter view, however, is more popular. The project failed. To that end, the team has been restructured. Prices rose sharply; consequently, many families cut back.",
        "modelAnswer": "فيه ناس بتنادي بالإصلاح؛ بس الرأي التاني أشهر. / المشروع فشل. عشان كده، الفريق اتعاد تنظيمه. / الأسعار طلعت جامد؛ ونتيجة لكده، عيلات كتير قللت مصاريفها."
      }
    }
  },
  "en-c2-u05": {
    "unitId": "en-c2-u05",
    "overview": "في وحدة «أكتب زي المحترفين» (Writing with authority)، الهدف إنك أكتب مقال أو تقرير أو مراجعة بتلخّص وجهتين وأقيّمهم وأدي رأيي بشكل مقنع. غطّينا القواعد الأساسية: nominalisation for formal register: the implementation of, the improvement in؛ hedging and evaluation: it is widely argued that, on balance, the strongest case for. وركّزنا على المفردات في محاور: التلخيص، التقييم، الكتابة الرسمية. ومن الجمل اللي اتدربنا عليها «Both writers agree on the problem, but they differ sharply on its causes.» و«On balance, the first argument is more credible than the second.» و«The implementation of the policy was flawed from the start.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "Both writers agree on the problem, but they differ sharply on its causes. On balance, the first argument is more credible than the second. The implementation of the policy was flawed from the start.",
        "modelAnswer": "الكاتبين الاتنين متفقين على المشكلة، بس مختلفين جداً في أسبابها. / بعد ما نوازن، الحجة الأولى أكتر موثوقية من التانية. / تنفيذ السياسة كان فيه عيوب من البداية."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «التلخيص» باستخدام: nominalisation for formal register: the implementation of, the improvement in.",
        "prompt": "Both writers agree on the problem, but they differ sharply on its causes. On balance, the first argument is more credible than the second. The implementation of the policy was flawed from the start.",
        "modelAnswer": "الكاتبين الاتنين متفقين على المشكلة، بس مختلفين جداً في أسبابها. / بعد ما نوازن، الحجة الأولى أكتر موثوقية من التانية. / تنفيذ السياسة كان فيه عيوب من البداية."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "summarise، evaluate، compelling",
        "modelAnswer": "يلخّص / يقيّم / مقنع"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "The implementation of the policy was flawed from the start. It is widely argued that the reform would benefit small businesses. Both writers agree on the problem, but they differ sharply on its causes.",
        "modelAnswer": "تنفيذ السياسة كان فيه عيوب من البداية. / بيتقال على نطاق واسع إن الإصلاح ده هيفيد الشركات الصغيرة. / الكاتبين الاتنين متفقين على المشكلة، بس مختلفين جداً في أسبابها."
      }
    }
  },
  "en-c2-u06": {
    "unitId": "en-c2-u06",
    "overview": "في وحدة «نتكلم ونسمع بدقة» (Listening and discussing)، الهدف إنك أفهم الكلام المسموع بسرعة وأستنتج المقصود، وأتناقش مع حد وأختلف بأدب وأوصل لقرار مشترك. غطّينا القواعد الأساسية: speculation and deduction: might have been, must have had, can't possibly be؛ agreeing, disagreeing and proposing: I see your point, but..., Let's go with.... وركّزنا على المفردات في محاور: الاستماع والفهم، المناقشة واتخاذ القرار، التخمين والتوقع. ومن الجمل اللي اتدربنا عليها «I see your point, but I'm not convinced it's the best option.» و«The speaker must have been under pressure when she said that.» و«Let's weigh up the cost against the benefits before we decide.». ليّن تخلص الوحدة دي، لازم تكون قادر تستخدم الكلام ده في محادثة حقيقية مع المدرّس.",
    "skills": {
      "reading": {
        "instruction": "اقرأ النص وجاوب: إيه اللي بيقوله الكاتب، وإيه معنى الجملة؟",
        "prompt": "I see your point, but I'm not convinced it's the best option. The speaker must have been under pressure when she said that. Let's weigh up the cost against the benefits before we decide.",
        "modelAnswer": "فاهم وجهة نظرك، بس مش مقتنع إنها أحسن اختيار. / المتكلمة لازم كانت تحت ضغط لما قالت كده. / خلينا نوازن التكلفة مع الفوايد قبل ما نقرر."
      },
      "writing": {
        "instruction": "اكتب ٣ جمل قصيرة عن «الاستماع والفهم» باستخدام: speculation and deduction: might have been, must have had, can't possibly be.",
        "prompt": "I see your point, but I'm not convinced it's the best option. The speaker must have been under pressure when she said that. Let's weigh up the cost against the benefits before we decide.",
        "modelAnswer": "فاهم وجهة نظرك، بس مش مقتنع إنها أحسن اختيار. / المتكلمة لازم كانت تحت ضغط لما قالت كده. / خلينا نوازن التكلفة مع الفوايد قبل ما نقرر."
      },
      "listening": {
        "instruction": "اسمع الكلمات وقل معناها بالعربي:",
        "prompt": "gist، inference، conclude",
        "modelAnswer": "الفكرة الأساسية / استنتاج / يستنتج"
      },
      "speaking": {
        "instruction": "قول بالصوت: اقرأ الجمل بصوت عالي وجرّب نطقها.",
        "prompt": "Let's weigh up the cost against the benefits before we decide. Given the evidence, a compromise seems the most sensible outcome. I see your point, but I'm not convinced it's the best option.",
        "modelAnswer": "خلينا نوازن التكلفة مع الفوايد قبل ما نقرر. / بالنظر للدليل، حل وسط يبان أنسب نتيجة. / فاهم وجهة نظرك، بس مش مقتنع إنها أحسن اختيار."
      }
    }
  }
};
