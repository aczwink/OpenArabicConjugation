/**
 * OpenArabicConjugation
 * Copyright (C) 2026 Amir Czwink (amir130@hotmail.de)
 * 
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 * 
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 * */
import { ConjugatedWord, FinalVowel, Vowel } from "../../../Conjugation";
import { Letter } from "../../../Definitions";
import { ApplyPattern, MatchPatternAgainstWord, PartiallyApplyPattern, PatternMatchResult, PatternSymbol, WordPattern } from "../../../Pattern";
import { RootType, VerbRoot } from "../../../VerbRoot";

interface PluralPatterns
{
    r1?: Letter;
    r2?: Letter;
    root?: RootType;
    singular: WordPattern;
    plurals: WordPattern[];
}

const plural_af3aal = {
    elements: [
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_af3ila = {
    elements: [
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
    ],
    ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
};

const plural_af3iyaal = {
    elements: [
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        { consonant: Letter.Ya, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_afaa3iil = {
    elements: [
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_afi3la = {
    elements: [
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
    ],
    ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
};

const plural_fa3aa2il = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        { consonant: Letter.Hamza, followingVowel: Vowel.ShortI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fa3aala = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
    ],
    ending: { consonant: Letter.AlefMaksura, finalVowel: FinalVowel.None }
};

const plural_fa3aaliiq = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongI },
    ],
    ending: { consonant: PatternSymbol.R4, finalVowel: FinalVowel.None }
};

const plural_fa3aaliq = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortI },
    ],
    ending: { consonant: PatternSymbol.R4, finalVowel: FinalVowel.None }
};

const plural_fa3aayaa = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        { consonant: Letter.Ya, followingVowel: Vowel.LongA },
    ]
};

const plural_fawaa3iil = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: Letter.Waw, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fawaa3il = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: Letter.Waw, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fawaa3in = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        { consonant: Letter.Waw, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.Kasratan }
};

const plural_fi3aal = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fi3al = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fi3laan = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
};

const plural_fiilaan = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.LongI },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
};

const plural_fu3alaa2 = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
};

const plural_fu3an = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
    ],
    ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.AlefMaksuraWithFathatan }
};

const plural_fu3laan = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
};

const plural_fu3ul = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fu3ulaat = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
    ],
    ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
};

const plural_fu3uul = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_fuwal = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: Letter.Waw, followingVowel: Vowel.ShortA },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_mafaa3il = {
    elements: [
        { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_mafaa3iil = {
    elements: [
        { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const plural_tafaa3iil = {
    elements: [
        { consonant: Letter.Ta, followingVowel: Vowel.ShortA },
        { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
    ],
    ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
};

const fa3a: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fi3aal, { r3: Letter.Ha })
    ]
};

const faww: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAw },
        ],
        ending: { consonant: Letter.Waw, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r2: Letter.Waw, r3: Letter.Hamza })
    ]
};

const _2aw3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.DiphtongAw },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const maw3il: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.DiphtongAw },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const mii3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.LongI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const wu3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Waw, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Waw, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
        }
    ]
};

const yawl: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Ya, followingVowel: Vowel.DiphtongAw },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2a3al: PluralPatterns = {
    r1: Letter.Hamza,
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: {
            consonant: PatternSymbol.R3,
            finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        plural_fu3uul
    ]
};

const _2a3l: PluralPatterns = {
    r1: Letter.Hamza,
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: {
            consonant: PatternSymbol.R3,
            finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.Kasratan }
        },
        plural_fu3uul,
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const _2i3a3: PluralPatterns = {
    r1: Letter.Hamza,
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: Letter.AlefHamzaBelow, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_afi3la, { r1: Letter.Hamza })
    ]
};

const _2i3aa2: PluralPatterns = {
    r1: Letter.Hamza,
    singular: {
        elements: [
            { consonant: Letter.AlefHamzaBelow, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3in
    ]
};

const _2u3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2u33: PluralPatterns = { //geminate and hamza on r1
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: {
            consonant: PatternSymbol.R3,
            finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
                { consonant: Letter.Ha, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
        }
    ]
};

const _2u3ul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
        ],
        ending: {
            consonant: PatternSymbol.R3,
            finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2a3: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
        ],
        ending: {
            consonant: PatternSymbol.R2,
            finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
        }
    ]
};

const ma23ala: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: Letter.YaHamza, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_mafaa3il, { r1: Letter.Hamza }),
    ]
};

const _2afwal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: Letter.Waw, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongU },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2uftaal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ta, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: Letter.Ta, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        }
    ]
};

const faa2il: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: Letter.YaHamza, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fawaa3il, { r2: Letter.Hamza }),
        plural_fiilaan,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const faa2ila: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: Letter.YaHamza, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fawaa3il, { r2: Letter.Hamza }),
    ]
};

const faal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        plural_fiilaan
    ]
};

const fawl: PluralPatterns = {
    r2: Letter.Ya,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAw },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r2: Letter.Waw }),
        plural_fi3aal,
        plural_fiilaan,
    ]
};

const fawla: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAw },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fuwal,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAw },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const fawwaal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAw },
            { consonant: Letter.Waw, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const fayl: PluralPatterns = {
    r2: Letter.Ya,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAj },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r2: Letter.Ya }),
        plural_fu3uul,
    ]
};

const faylaan: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAj },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fa3aala, { r2: Letter.Ya })
    ]
};

const fayyaal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAj },
            { consonant: Letter.Ya, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAj },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
    ]
};

const fayyil: PluralPatterns = {
    r2: Letter.Ya,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.DiphtongAj },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
    ]
};

const fiil: PluralPatterns = {
    r2: Letter.Ya,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        }
    ]
};

const fiila: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fi3al, { r2: Letter.Ya })
    ]
};

const fiiliyya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongI },
            ],
        },
    ]
};

const fuul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r2: Letter.Waw }),
        plural_fiilaan
    ]
};

const fuula: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongU },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fuwal
    ]
};

const mafaal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: Letter.Mim, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const munfaal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortU },
            { consonant: Letter.Nun, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: Letter.Nun, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const fa3laqa: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R4, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fa3aaliq
    ]
};

const fa3laqiyy: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R4, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Ya, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R4, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
    ]
};

const fi3liiq: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R4, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_fa3aaliiq
    ]
};

const fu3luq: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortU },
        ],
        ending: { consonant: PatternSymbol.R4, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_fa3aaliq
    ]
};

const fu3luuq: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R4, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_fa3aaliiq
    ]
};

const fa33: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_af3aal,
        plural_fu3uul,
    ]
};

const fa33a: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_fi3aal,
    ]
};

const fa3ii3: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        plural_af3aal,
        plural_afi3la,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.AlefMaksura, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
        }
    ]
};

const faa33: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const faa33a: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None
        }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: Letter.Waw, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const mafa33a: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const taf3ii3: PluralPatterns = {
    root: RootType.SecondConsonantDoubled,
    singular: {
        elements: [
            { consonant: Letter.Ta, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_tafaa3iil
    ]
};

const _2af3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2if3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamzaBelow, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const _2uf3uul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_afaa3iil
    ]
};

const _2uf3uula: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_afaa3iil
    ]
};

const taf3iil: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Ta, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_tafaa3iil
    ]
};

const taf3ila: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Ta, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Ta, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const tif3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Ta, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_tafaa3iil
    ]
};

const fa3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3ila,
        plural_fi3laan
    ]
};

const fa3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        plural_fi3aal,
        plural_fu3laan,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
    ]
};

const fa3l: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        plural_fi3aal,
        plural_fi3laan,
        plural_fu3uul,
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }
    ]
};

const fa3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fi3aal,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
        }
    ]
};

const fa3laan: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.AlefMaksura, finalVowel: FinalVowel.None }
        },
        plural_fa3aala
    ]
};

const fa3iil: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3iyaal,
        plural_afaa3iil,
        plural_fa3aa2il,
        plural_fi3aal,
        plural_fu3alaa2,
        plural_fu3ulaat,
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
        },
    ]
};

const fa3iila: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fa3aa2il,
        plural_fu3alaa2,
        plural_fu3ul
    ]
};

const fa3il: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        plural_fu3uul
    ]
};

const fa3ul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fi3aal
    ]
};

const fa3uul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3ila
    ]
};

const faa3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3il
    ]
};

const faa3il: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        plural_fawaa3il,
        plural_fu3alaa2,
        plural_fu3laan,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const faa3ila: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3il
    ]
};

const faa3uul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3iil
    ]
};

const faa3uula: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3iil
    ]
};

const fi3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3ila,
        plural_fu3laan,
        plural_fu3ul,
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
    ]
};

const fi3aala: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fa3aa2il
    ]
};

const fi3l: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        plural_fu3uul
    ]
};

const fi3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fi3al
    ]
};

const fu3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3ila,
        plural_fi3laan
    ]
};

const fu3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fu3laan
    ]
};

const fuu3iil: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fawaa3iil
    ]
};

const fu3l: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_af3aal,
        plural_fu3uul
    ]
};

const fu3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        plural_fi3aal,
        plural_fu3ulaat,
    ]
};

const if3: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Alef, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
        },
    ]
};

const fawaa2: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: Letter.Waw, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: Letter.Waw, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
    ]
};

const _2uf3iya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.Kasratan }
        },
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
            ],
            ending: { consonant: Letter.Ya, finalVowel: FinalVowel.None }
        },
    ]
};

const fa3an: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.AlefMaksuraWithFathatan }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r3: Letter.Hamza }),
        plural_fa3aayaa
    ]
};

const fa3aat: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
        },
    ]
};

const fa3uww: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
            { consonant: Letter.Waw, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Waw, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r3: Letter.Hamza }),
    ]
};

const fa3w: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Waw, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r3: Letter.Hamza }),
    ]
};

const fa3iyy: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Ya, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3iyaal, { r3: Letter.Hamza })
    ]
};

const fa3iyya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fa3aayaa
    ]
};

const fa3ya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fu3an
    ]
};

const fa3yy: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Ya, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
        },
    ]
};

const faa3iya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fa3aayaa,
        plural_fawaa3in,
    ]
};

const fi3aa2: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Hamza, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        }
    ]
};

const fi3ya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fu3an
    ]
};

const fu3ayyaa: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.DiphtongAj },
            { consonant: Letter.Ya, followingVowel: Vowel.LongA }
        ],
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.DiphtongAj },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Ta, finalVowel: FinalVowel.None }
        }
    ]
};

const fu3laan: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongI },
            ],
            ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
        }
    ]
};

const fu3w: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Waw, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_af3aal, { r3: Letter.Hamza }),
    ]
};

const fu3wa: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: Letter.Waw, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fu3ulaat, { r3: Letter.Waw }),
        plural_fu3an
    ]
};

const fu3ya: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_fu3an
    ]
};

const maf3an: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.AlefMaksuraWithFathatan }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R2, finalVowel: FinalVowel.Kasratan }
        }
    ]
};

const maf3al: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3il
    ]
};

const maf3ala: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3il
    ]
};
const maf3il: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3il
    ]
};

const maf3iliyy: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortI },
            { consonant: Letter.Ya, followingVowel: Vowel.Sukun },
        ],
        ending: { consonant: Letter.Ya, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        }
    ]
};

const maf3ula: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3il
    ]
};

const maf3uul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3iil
    ]
};

const mif3aal: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongA },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3iil
    ]
};

const mif3ala: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        plural_mafaa3il
    ]
};

const imra2a: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Alef, followingVowel: Vowel.ShortI },
            { consonant: Letter.Mim, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ra, followingVowel: Vowel.ShortA },
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortA },
        ],
        ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_fi3aal, { r1: Letter.Nun, r2: Letter.Siin, r3: Letter.Hamza }),
        PartiallyApplyPattern(plural_fi3laan, { r1: Letter.Nun, r2: Letter.Siin, r3: Letter.Waw })
    ]
};

const mifyuul: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.Mim, followingVowel: Vowel.ShortI },
            { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
            { consonant: Letter.Ya, followingVowel: Vowel.LongU },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        PartiallyApplyPattern(plural_mafaa3iil, { r2: Letter.Ya })
    ]
};

const allPatterns = [
    //non-root related
    _2uftaal,
    fa3a, faww, fuu3iil,
    mifyuul,
    //irregular
    imra2a,

    //initial weak
    _2aw3al,
    maw3il, mii3aal,
    wu3la,
    yawl,
    //hamza on r1
    _2a3al, _2a3l, _2u3la, _2u3ul, _2a3, ma23ala,
    //hamza on r1 and r2doubled
    _2i3a3, _2u33,
    //hamza on r1 and final weak
    _2i3aa2,
    //final weak
    _2uf3iya,
    fa3an, fa3aat, fa3uww, fa3w, fa3iyy, fa3iyya, fa3ya, fa3yy, faa3iya, fawaa2,
    fi3aa2, fi3ya,
    fu3ayyaa, fu3w, fu3wa, fu3ya,
    if3,
    maf3an,
    //middle weak
    _2afwal,
    faa2il, faa2ila, faal, fawl, fawla, fawwaal, fayl, faylaan, fayyaal, fayyil,
    fiil, fiila, fiiliyya,
    fuul, fuula,
    mafaal, munfaal,
    //quadriliteral
    fa3laqa, fa3laqiyy, fi3liiq, fu3luq, fu3luuq,
    //r2doubled
    fa33, fa33a, fa3ii3, faa33, faa33a,
    mafa33a,
    taf3ii3,
    //regular
    _2af3al, _2if3al, _2uf3uul, _2uf3uula,
    fa3aal, fa3al, fa3l, fa3la, fa3laan, fa3iil, fa3iila, fa3il, fa3ul, fa3uul, faa3al, faa3il, faa3ila, faa3uul, faa3uula,
    fi3aal, fi3aala, fi3l, fi3la,
    fu3aal, fu3al, fu3l, fu3la, fu3laan,
    maf3al, maf3ala, maf3il, maf3iliyy, maf3ula, maf3uul,
    mif3aal, mif3ala,
    taf3iil, taf3ila, tif3aal,
];

function MatchRootCondition(rootType: RootType, result: PatternMatchResult)
{
    if(result.r1 === undefined)
        return false;

    const root = new VerbRoot(result.r1 + result.r2 + result.r3);
    return root.type === rootType;
}

export function DeriveNounPluralPatternsImpl(singular: ConjugatedWord)
{
    for (const patterns of allPatterns)
    {
        const result = MatchPatternAgainstWord(patterns.singular, singular);
        if(result !== null)
        {
            if(patterns.r1 !== undefined)
                result.r1 = patterns.r1;
            if(patterns.r2 !== undefined)
                result.r2 = patterns.r2;

            if((patterns.root !== undefined) && !MatchRootCondition(patterns.root, result))
                continue;
            return patterns.plurals.map(x => ApplyPattern(x, result));
        }
    }
    
    return [];
}