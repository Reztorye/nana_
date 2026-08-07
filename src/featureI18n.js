/**
 * Translations for Tier A features only.
 * Soft / human copy — no extra personal lore dumps.
 */

const washEn = {
    hint: 'drag over the belly to wash',
    done: 'belly: certified clean',
    aria: 'Wash pibble belly mini-game',
};

const techniquesEn = [
    { num: '01', name: 'side hug', desc: 'safe, soft, always works' },
    { num: '02', name: 'full hug', desc: 'no rush to let go' },
    { num: '03', name: 'sneak hug', desc: 'from behind. day fixed.' },
    { num: '04', name: 'quiet hug', desc: 'when words are extra' },
];

const secretEn = {
    kicker: 'private archive',
    title: 'hug tech',
    subtitle: 'the manual she already knows by heart',
    masteryLabel: 'mastery',
    masteryValue: '100%',
    sectionLabel: 'techniques',
    unlocked: 'known',
    note: 'she doesn’t miss one. never has.',
    close: 'close',
    techniques: techniquesEn,
};

const universeEn = {
    kicker: 'after all that time',
    title: 'still no end date',
    line: 'the clock counts up. this part doesn’t.',
    note: 'some things just keep going.',
    tapHint: '',
};

export const featureExtras = {
    en: {
        intro: { wash: washEn },
        secret: secretEn,
        nanaPage: { universe: universeEn },
    },
    pt: {
        intro: {
            wash: {
                hint: 'arraste na barriga pra lavar',
                done: 'barriga: certificada limpa',
                aria: 'Mini-jogo lavar a barriga do pibble',
            },
        },
        secret: {
            kicker: 'arquivo privado',
            title: 'hug tech',
            subtitle: 'o manual que ela já sabe de cor',
            masteryLabel: 'domínio',
            masteryValue: '100%',
            sectionLabel: 'técnicas',
            unlocked: 'dominada',
            note: 'ela não erra uma. nunca errou.',
            close: 'fechar',
            techniques: [
                { num: '01', name: 'side hug', desc: 'seguro, macio, sempre funciona' },
                { num: '02', name: 'full hug', desc: 'sem pressa de soltar' },
                { num: '03', name: 'sneak hug', desc: 'por trás. dia resolvido.' },
                { num: '04', name: 'quiet hug', desc: 'quando palavra é demais' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'depois de tudo isso',
                title: 'ainda sem data de fim',
                line: 'o relógio sobe. essa parte não.',
                note: 'tem coisa que só continua.',
                tapHint: '',
            },
        },
    },
    es: {
        intro: {
            wash: {
                hint: 'arrastra sobre la panza para lavar',
                done: 'panza: certificada limpia',
                aria: 'Minijuego lavar la panza del pibble',
            },
        },
        secret: {
            kicker: 'archivo privado',
            title: 'hug tech',
            subtitle: 'el manual que ella ya se sabe de memoria',
            masteryLabel: 'dominio',
            masteryValue: '100%',
            sectionLabel: 'técnicas',
            unlocked: 'dominada',
            note: 'no falla ninguna. nunca ha fallado.',
            close: 'cerrar',
            techniques: [
                { num: '01', name: 'side hug', desc: 'seguro, suave, siempre funciona' },
                { num: '02', name: 'full hug', desc: 'sin prisa por soltar' },
                { num: '03', name: 'sneak hug', desc: 'por detrás. día arreglado.' },
                { num: '04', name: 'quiet hug', desc: 'cuando sobran las palabras' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'después de todo esto',
                title: 'aún sin fecha de fin',
                line: 'el reloj sube. esta parte no.',
                note: 'hay cosas que solo siguen.',
                tapHint: '',
            },
        },
    },
    fr: {
        intro: {
            wash: {
                hint: 'glisse sur le ventre pour laver',
                done: 'ventre : certifié propre',
                aria: 'Mini-jeu laver le ventre du pibble',
            },
        },
        secret: {
            kicker: 'archive privée',
            title: 'hug tech',
            subtitle: 'le manuel qu’elle connaît déjà par cœur',
            masteryLabel: 'maîtrise',
            masteryValue: '100%',
            sectionLabel: 'techniques',
            unlocked: 'acquise',
            note: 'elle n’en rate pas une. jamais.',
            close: 'fermer',
            techniques: [
                { num: '01', name: 'side hug', desc: 'sûr, doux, ça marche toujours' },
                { num: '02', name: 'full hug', desc: 'pas pressé de lâcher' },
                { num: '03', name: 'sneak hug', desc: 'par derrière. journée sauvée.' },
                { num: '04', name: 'quiet hug', desc: 'quand les mots sont de trop' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'après tout ça',
                title: 'toujours sans date de fin',
                line: 'l’horloge monte. cette partie non.',
                note: 'certaines choses continuent, tout simplement.',
                tapHint: '',
            },
        },
    },
    it: {
        intro: {
            wash: {
                hint: 'trascina sulla pancia per lavare',
                done: 'pancia: certificata pulita',
                aria: 'Minigioco lava la pancia del pibble',
            },
        },
        secret: {
            kicker: 'archivio privato',
            title: 'hug tech',
            subtitle: 'il manuale che lei sa già a memoria',
            masteryLabel: 'padronanza',
            masteryValue: '100%',
            sectionLabel: 'tecniche',
            unlocked: 'acquisita',
            note: 'non ne sbaglia una. mai.',
            close: 'chiudi',
            techniques: [
                { num: '01', name: 'side hug', desc: 'sicuro, morbido, funziona sempre' },
                { num: '02', name: 'full hug', desc: 'senza fretta di lasciare' },
                { num: '03', name: 'sneak hug', desc: 'da dietro. giornata sistemata.' },
                { num: '04', name: 'quiet hug', desc: 'quando le parole sono di troppo' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'dopo tutto questo',
                title: 'ancora senza data di fine',
                line: 'l’orologio sale. questa parte no.',
                note: 'ci sono cose che continuano e basta.',
                tapHint: '',
            },
        },
    },
    de: {
        intro: {
            wash: {
                hint: 'über den Bauch wischen zum Waschen',
                done: 'Bauch: zertifiziert sauber',
                aria: 'Minispiel pibble-Bauch waschen',
            },
        },
        secret: {
            kicker: 'privates archiv',
            title: 'hug tech',
            subtitle: 'das manual, das sie schon auswendig kann',
            masteryLabel: 'meisterschaft',
            masteryValue: '100%',
            sectionLabel: 'techniken',
            unlocked: 'beherrscht',
            note: 'sie verfehlt keine. nie.',
            close: 'schließen',
            techniques: [
                { num: '01', name: 'side hug', desc: 'sicher, weich, funktioniert immer' },
                { num: '02', name: 'full hug', desc: 'keine eile loszulassen' },
                { num: '03', name: 'sneak hug', desc: 'von hinten. tag gerettet.' },
                { num: '04', name: 'quiet hug', desc: 'wenn worte zu viel sind' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'nach all dem',
                title: 'immer noch ohne enddatum',
                line: 'die uhr zählt hoch. dieser teil nicht.',
                note: 'manche dinge laufen einfach weiter.',
                tapHint: '',
            },
        },
    },
    ja: {
        intro: {
            wash: {
                hint: 'お腹をこすって洗ってね',
                done: 'お腹：きれいに認定',
                aria: 'ピブルのお腹洗いミニゲーム',
            },
        },
        secret: {
            kicker: 'プライベートアーカイブ',
            title: 'hug tech',
            subtitle: '彼女がもう覚えているマニュアル',
            masteryLabel: '習熟度',
            masteryValue: '100%',
            sectionLabel: 'テクニック',
            unlocked: '習得済',
            note: '彼女はひとつも外さない。一度もない。',
            close: '閉じる',
            techniques: [
                { num: '01', name: 'side hug', desc: '安心、やわらか、いつでも効く' },
                { num: '02', name: 'full hug', desc: '離すのを急がない' },
                { num: '03', name: 'sneak hug', desc: '後ろから。一日が直る。' },
                { num: '04', name: 'quiet hug', desc: '言葉がいらないとき' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: '全部のあとで',
                title: '終わりの日はないまま',
                line: '時計は増えていく。ここは増えない。',
                note: 'ただ続いていくものがある。',
                tapHint: '',
            },
        },
    },
    ko: {
        intro: {
            wash: {
                hint: '배를 문질러 씻어 주세요',
                done: '배: 깨끗 인증 완료',
                aria: '피블 배 씻기 미니게임',
            },
        },
        secret: {
            kicker: '프라이빗 아카이브',
            title: 'hug tech',
            subtitle: '그녀가 이미 외운 매뉴얼',
            masteryLabel: '숙련도',
            masteryValue: '100%',
            sectionLabel: '기술',
            unlocked: '습득',
            note: '하나도 놓치지 않아. 한 번도.',
            close: '닫기',
            techniques: [
                { num: '01', name: 'side hug', desc: '안전하고 부드럽고 항상 통함' },
                { num: '02', name: 'full hug', desc: '놓을 필요 없는 포옹' },
                { num: '03', name: 'sneak hug', desc: '뒤에서. 하루가 고쳐짐.' },
                { num: '04', name: 'quiet hug', desc: '말이 필요 없을 때' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: '이 모든 다음에',
                title: '아직 끝나는 날 없음',
                line: '시계는 올라간다. 이 부분은 안 올라간다.',
                note: '그냥 계속되는 것들이 있다.',
                tapHint: '',
            },
        },
    },
    zh: {
        intro: {
            wash: {
                hint: '在肚皮上滑动来洗洗',
                done: '肚皮：认证干净',
                aria: '清洗 pibble 肚皮小游戏',
            },
        },
        secret: {
            kicker: '私人档案',
            title: 'hug tech',
            subtitle: '她早就背下来的手册',
            masteryLabel: '熟练度',
            masteryValue: '100%',
            sectionLabel: '技巧',
            unlocked: '已掌握',
            note: '她一个都不漏。从来没有。',
            close: '关闭',
            techniques: [
                { num: '01', name: 'side hug', desc: '稳、软、永远好用' },
                { num: '02', name: 'full hug', desc: '不急着松手' },
                { num: '03', name: 'sneak hug', desc: '从后面。一天修好了。' },
                { num: '04', name: 'quiet hug', desc: '不需要说话的时候' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: '在这一切之后',
                title: '仍然没有结束日',
                line: '时钟往上走。这部分不会。',
                note: '有些事只是继续着。',
                tapHint: '',
            },
        },
    },
    ar: {
        intro: {
            wash: {
                hint: 'اسحب على البطن للغسل',
                done: 'البطن: نظيفة ومعتمدة',
                aria: 'لعبة صغيرة لغسل بطن البيبل',
            },
        },
        secret: {
            kicker: 'أرشيف خاص',
            title: 'hug tech',
            subtitle: 'الدليل الذي تحفظه عن ظهر قلب',
            masteryLabel: 'الإتقان',
            masteryValue: '100%',
            sectionLabel: 'تقنيات',
            unlocked: 'متقنة',
            note: 'لا تخطئ واحدة. أبداً.',
            close: 'إغلاق',
            techniques: [
                { num: '01', name: 'side hug', desc: 'آمن، ناعم، يعمل دائماً' },
                { num: '02', name: 'full hug', desc: 'بلا عجلة للإفلات' },
                { num: '03', name: 'sneak hug', desc: 'من الخلف. اليوم يصلُح.' },
                { num: '04', name: 'quiet hug', desc: 'حين لا حاجة للكلام' },
            ],
        },
        nanaPage: {
            universe: {
                kicker: 'بعد كل هذا',
                title: 'ما زال بلا تاريخ نهاية',
                line: 'الساعة تصعد. هذا الجزء لا.',
                note: 'هناك أشياء تستمر فقط.',
                tapHint: '',
            },
        },
    },
};

/** Shallow-deep merge for nested translation objects (objects only). */
export function mergeFeatureExtras(baseResources, extras) {
    const out = { ...baseResources };
    for (const lng of Object.keys(extras)) {
        if (!out[lng]) continue;
        const baseT = out[lng].translation || {};
        const extraT = extras[lng];
        out[lng] = {
            ...out[lng],
            translation: {
                ...baseT,
                intro: { ...baseT.intro, ...extraT.intro, wash: { ...(baseT.intro?.wash || {}), ...(extraT.intro?.wash || {}) } },
                secret: { ...(baseT.secret || {}), ...(extraT.secret || {}) },
                nanaPage: {
                    ...baseT.nanaPage,
                    ...extraT.nanaPage,
                    universe: {
                        ...(baseT.nanaPage?.universe || {}),
                        ...(extraT.nanaPage?.universe || {}),
                    },
                },
            },
        };
    }
    return out;
}
