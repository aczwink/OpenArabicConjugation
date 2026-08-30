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
import { ApplyPattern, MatchPatternAgainstWord, PatternMatchResult, PatternSymbol, WordPattern } from "../../../Pattern";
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

const plural_fawaadin = {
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

const plural_fu3uul = {
    elements: [
        { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
        { consonant: PatternSymbol.R2, followingVowel: Vowel.LongU },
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
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortI },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
            ],
            ending: { consonant: Letter.TaMarbuta, finalVowel: FinalVowel.None }
        },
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
        plural_fawaadin
    ]
};

const _2u3la: PluralPatterns = {
    singular: {
        elements: [
            { consonant: Letter.AlefHamza, followingVowel: Vowel.ShortU },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
            { consonant: PatternSymbol.R3, followingVowel: Vowel.ShortA },
        ],
        ending: {
            consonant: Letter.TaMarbuta,
            finalVowel: FinalVowel.None
        }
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
        {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: Letter.Hamza, followingVowel: Vowel.LongA },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        }//plural_mafaa3il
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
        plural_fu3uul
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
        {
            elements: [
                { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortU },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R3, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: Letter.Nun, finalVowel: FinalVowel.None }
        }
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
        plural_fu3uul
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

const fa3iil: PluralPatterns = {
    singular: {
        elements: [
            { consonant: PatternSymbol.R1, followingVowel: Vowel.ShortA },
            { consonant: PatternSymbol.R2, followingVowel: Vowel.LongI },
        ],
        ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
    },
    plurals: [
        {
            elements: [
                { consonant: Letter.Hamza, followingVowel: Vowel.ShortA },
                { consonant: PatternSymbol.R1, followingVowel: Vowel.Sukun },
                { consonant: PatternSymbol.R2, followingVowel: Vowel.ShortI },
                { consonant: Letter.Ya, followingVowel: Vowel.LongA },
            ],
            ending: { consonant: PatternSymbol.R3, finalVowel: FinalVowel.None }
        },
        plural_fi3aal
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
        plural_af3aal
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
        plural_fawaadin,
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

const allPatterns = [
    //hamza on r1
    _2a3al, _2a3l, _2u3la, _2u3ul, _2a3, ma23ala,
    //hamza on r1 and r2doubled
    _2i3a3,
    _2u33,
    //hamza on r1 and final weak
    _2i3aa2,
    //final weak
    if3, faa3iya, fi3aa2, maf3an,
    //middle weak
    faal, fayl,
    //regular
    fa3al, fa3l, fa3la, fa3iil, fu3l, maf3al,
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