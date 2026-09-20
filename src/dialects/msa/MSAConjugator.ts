/**
 * OpenArabicConjugation
 * Copyright (C) 2023-2026 Amir Czwink (amir130@hotmail.de)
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
import { Letter, ConjugationParams, Gender, Numerus, Person, AdvancedStemNumber, Tense, Voice, Tashkil, AdjectiveOrNounDeclensionParams, VerbType, AdjectiveOrNounInput } from "../../Definitions";
import { DialectConjugator, TargetAdjectiveNounDerivation } from "../../DialectConjugator";
import { VerbRoot } from "../../VerbRoot";
import { ConjugationVocalized } from "../../Vocalization";
import { AugmentedRoot, AugmentedRootSymbolInput, SymbolName } from "./AugmentedRoot";
import { _Legacy_DeriveSuffix } from "./conjugation/_legacy_suffix";
import { DerivePrefix } from "./conjugation/prefix";
import { AugmentRoot } from "./conjugation/rootAugmentation";
import { ShortenOrAlefizeR2 } from "./conjugation/hollow";
import { GeminateDoubledConsonant } from "./conjugation/doubled";
import { AlterDefectiveEnding, AlterDefectiveSuffix } from "./conjugation/defective";
import { AlterAssimilatedPrefix } from "./conjugation/assimilated";
import { ApplyRootTashkil } from "./conjugation/rootTashkil";
import { GenerateAllPossibleVerbalNounsStem1 } from "./verbal_nouns/stem1";
import { Stem8AssimilateTaVerb } from "./conjugation/stem8";
import { GenerateAllPossibleVerbalNounsStem8 } from "./verbal_nouns/stem8";
import { GenerateAllPossibleVerbalNounsStem5 } from "./verbal_nouns/stem5";
import { GenerateParticipleStem4 } from "./participle/stem4";
import { GenerateAllPossibleVerbalNounsStem10 } from "./verbal_nouns/stem10";
import { GenerateParticipleStem2 } from "./participle/stem2";
import { GenerateParticipleStem1 } from "./participle/stem1";
import { GenerateParticipleStem8 } from "./participle/stem8";
import { AlterSpecialCaseRa2a, AlterSpeciallyIrregularDefective, IsSpeciallyIrregularDefective } from "./conjugation/defective_special_cases";
import { GenerateParticipleStem5 } from "./participle/stem5";
import { GenerateParticipleStem3 } from "./participle/stem3";
import { GenerateAllPossibleVerbalNounsStem3 } from "./verbal_nouns/stem3";
import { GenerateAllPossibleVerbalNounsStem4 } from "./verbal_nouns/stem4";
import { GenerateAllPossibleVerbalNounsStem6 } from "./verbal_nouns/stem6";
import { GenerateAllPossibleVerbalNounsStem2 } from "./verbal_nouns/stem2";
import { GenerateParticipleStem10 } from "./participle/stem10";
import { GenerateParticipleStem6 } from "./participle/stem6";
import { GenerateAllPossibleVerbalNounsStem7 } from "./verbal_nouns/stem7";
import { AlterHamzaOnR1 } from "./conjugation/hamza_on_r1";
import { GenerateParticipleStem9 } from "./participle/stem9";
import { Verb } from "../../Verb";
import { DialectType } from "../../Dialects";
import { ModernStandardArabicStem1ParametersType } from "./conjugation/r2tashkil";
import { SelectTemplate } from "./conjugation_templates/select";
import { ConjugationRuleMatcher } from "../../ConjugationRuleMatcher";
import { TashkilToVowel, _Legacy_ToConjugationVocalized, ConjugatedWord, ConjugationElement, FinalVowel, Vowel } from "../../Conjugation";
import { AdjectiveOrNounToBaseForm, DeclineAdjectiveOrNounImpl } from "./adjectives_nouns/decline";
import { DeriveNounPluralPatternsImpl } from "./adjectives_nouns/plural_patterns";
import { GenerateParticipleStem7 } from "./participle/stem7";
import { GenerateVerbalNounStem9 } from "./verbal_nouns/stem9";
import { TransformableWord } from "../../TransformableWord";

//Source is mostly: https://en.wikipedia.org/wiki/Arabic_verbs

export class MSAConjugator implements DialectConjugator<ModernStandardArabicStem1ParametersType>
{
    //Public methods
    public Conjugate(verb: Verb<ModernStandardArabicStem1ParametersType>, params: ConjugationParams): ConjugationVocalized[]
    {
        this.MissingTestsCheck(verb);

        const result = this.ProcessConjugationPipeline(verb, params);
        const final = DerivePrefix(result.augmentedRoot.symbols[0].tashkil as any, verb.root.type, verb, params).concat(result.augmentedRoot.symbols, result.suffix.suffix);
        this.ResolveDoubleHamzaWithHamzaSakinaMadd(final);
        return final;
    }

    public ConjugateParticiple(verb: Verb<ModernStandardArabicStem1ParametersType>, voice: Voice, requestBaseForm: () => ConjugatedWord): ConjugationVocalized[] | ConjugatedWord
    {
        const voiceOld = voice === Voice.Active ? "active" : "passive";
        const root = verb.root;
        const stem = verb.stem;
        switch(stem)
        {
            case 1:
                return GenerateParticipleStem1(root, voiceOld, verb);
            case 2:
                return GenerateParticipleStem2(voice, verb, requestBaseForm());
            case 3:
                return GenerateParticipleStem3(root, voiceOld);
            case 4:
                return GenerateParticipleStem4(verb, this._LegacyToo_ConjugateBasicForm(verb), voice);
            case 5:
                return GenerateParticipleStem5(verb, this._Legacy_ConjugateBasicForm(root, stem), voice);
            case 6:
                return GenerateParticipleStem6(root, this._LegacyToo_ConjugateBasicForm(verb), voice);
            case 7:
                return GenerateParticipleStem7(verb, requestBaseForm(), voice);
            case 8:
                return GenerateParticipleStem8(verb, requestBaseForm(), this._LegacyToo_ConjugateBasicForm(verb), voice);
            case 9:
                return GenerateParticipleStem9(verb, voice);
            case 10:
                return GenerateParticipleStem10(root, voice, requestBaseForm());
        }
    }

    public DeclineAdjectiveOrNoun(input: AdjectiveOrNounInput, params: AdjectiveOrNounDeclensionParams): TransformableWord
    {
        const transformable = new TransformableWord(input.vocalized, input.numerus, input.gender);
        return DeclineAdjectiveOrNounImpl(transformable, input.isDefinite, params);
    }

    public DeriveCharacteristicNoun(verb: Verb<ModernStandardArabicStem1ParametersType>): ConjugatedWord
    {
        const root = verb.root;

        return {
            elements: [
                { consonant: root.r1, followingVowel: Vowel.ShortA },
                { consonant: root.r2, followingVowel: Vowel.Sukun },
                { consonant: root.r2, followingVowel: Vowel.LongA },
            ],
            ending: {
                consonant: root.r3,
                finalVowel: FinalVowel.None
            }
        };
    }

    public DeriveNounsOfPlace(verb: Verb<ModernStandardArabicStem1ParametersType>): ConjugatedWord[]
    {
        const root = verb.root;

        switch(verb.type)
        {
            case VerbType.Defective:
                return [
                    {
                        elements: [
                            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                            { consonant: root.r1, followingVowel: Vowel.Sukun },
                        ],
                        ending: {
                            consonant: root.r2,
                            finalVowel: FinalVowel.AlefMaksuraWithFathatan
                        }
                    }
                ];

            case VerbType.Geminate:
                return [
                    {
                        elements: [
                            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                            { consonant: root.r1, followingVowel: Vowel.ShortA },
                            { consonant: root.r2, followingVowel: Vowel.Sukun },
                        ],
                        ending: {
                            consonant: root.r3,
                            finalVowel: FinalVowel.None
                        }
                    }
                ];

            case VerbType.Hollow:
                return [
                    {
                        elements: [
                            { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                            { consonant: root.r1, followingVowel: Vowel.LongA },
                        ],
                        ending: {
                            consonant: root.r3,
                            finalVowel: FinalVowel.None
                        }
                    }
                ];
        }

        const maf3al = {
            elements: [
                { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                { consonant: root.r1, followingVowel: Vowel.Sukun },
                { consonant: root.r2, followingVowel: Vowel.ShortA },
            ],
            ending: {
                consonant: root.r3,
                finalVowel: FinalVowel.None
            }
        };

        return [
            maf3al,
            new TransformableWord(maf3al, Numerus.Singular, Gender.Male).WithStandardFemaleEnding().word,
            {
                elements: [
                    { consonant: Letter.Mim, followingVowel: Vowel.ShortA },
                    { consonant: root.r1, followingVowel: Vowel.Sukun },
                    { consonant: root.r2, followingVowel: Vowel.ShortI },
                ],
                ending: {
                    consonant: root.r3,
                    finalVowel: FinalVowel.None
                }
            }
        ];
    }

    public DeriveNounPluralPatterns(singular: ConjugatedWord)
    {
        return DeriveNounPluralPatternsImpl(singular);
    }

    public DeriveToolNouns(verb: Verb<ModernStandardArabicStem1ParametersType>): ConjugatedWord[]
    {
        const root = verb.root;

        if(verb.type === VerbType.Assimilated)
        {
            return [
                {
                    elements: [
                        { consonant: Letter.Mim, followingVowel: Vowel.LongI },
                        { consonant: root.r2, followingVowel: Vowel.LongA },
                    ],
                    ending: {
                        consonant: root.r3,
                        finalVowel: FinalVowel.None
                    }
                }
            ];
        }

        const char = this.DeriveCharacteristicNoun(verb);
        return [
            {
                elements: [
                    { consonant: Letter.Mim, followingVowel: Vowel.ShortI },
                    { consonant: root.r1, followingVowel: Vowel.Sukun },
                    { consonant: root.r2, followingVowel: Vowel.ShortA },
                    { consonant: root.r3, followingVowel: Vowel.ShortA },
                ],
                ending: {
                    consonant: Letter.TaMarbuta,
                    finalVowel: FinalVowel.None
                }
            },
            new TransformableWord(char, Numerus.Singular, Gender.Male).WithStandardFemaleEnding().word
        ];
    }
    
    public DeriveSoundAdjectiveOrNoun(word: TransformableWord, target: TargetAdjectiveNounDerivation): TransformableWord
    {
        const base = AdjectiveOrNounToBaseForm(word);

        switch(target)
        {
            case TargetAdjectiveNounDerivation.DeriveFeminineSingular:
                return base.WithStandardFemaleEnding();

            case TargetAdjectiveNounDerivation.DeriveDualSameGender:
                return base.WithReplacedSilentEnding(Vowel.DiphtongAj, Letter.Nun);

            case TargetAdjectiveNounDerivation.DeriveNisbaSameGender:
                return base.WithReplacedSilentEnding(Vowel.ShortI, Letter.Ya).WithReplacedSilentEnding(Vowel.Sukun, Letter.Ya);
                
            case TargetAdjectiveNounDerivation.DerivePluralSameGender:
            {
                if(word.gender === Gender.Female)
                {
                    const withoutTaMarbuta = (word.word.ending?.consonant === Letter.TaMarbuta) ? word.WithLastTrimmed() : word;
                    return withoutTaMarbuta.WithReplacedSilentEnding(Vowel.LongA, Letter.Ta);
                }

                return word.WithReplacedSilentEnding(Vowel.LongU, Letter.Nun);
            }
        }
    }

    public DeclineStativeActiveParticiple(verb: Verb<ModernStandardArabicStem1ParametersType>)
    {
        const root = verb.root;
        if(verb.stem !== 1)
            throw new Error("Does only work for stem 1 verbs");

        switch(verb.type)
        {
            case VerbType.Assimilated:
            case VerbType.HamzaOnR1:
            case VerbType.Sound:
                return [
                    { letter: root.r1, tashkil: Tashkil.Fatha },
                    { letter: root.r2, tashkil: Tashkil.Kasra },
                    { letter: Letter.Ya, tashkil: Tashkil.LongVowelMarker },
                    { letter: root.r3, tashkil: Tashkil.EndOfWordMarker },
                ];
        }
        throw new Error("Method not implemented.");
    }

    public GenerateAllPossibleVerbalNouns(verb: Verb<ModernStandardArabicStem1ParametersType>): (ConjugationVocalized[][] | ConjugatedWord[])
    {
        const root = verb.root;
        switch(verb.stem)
        {
            case 2:
                return GenerateAllPossibleVerbalNounsStem2(verb);
            case 3:
                return GenerateAllPossibleVerbalNounsStem3(verb);
            case 4:
                return [GenerateAllPossibleVerbalNounsStem4(root)];
            case 5:
                return [GenerateAllPossibleVerbalNounsStem5(root)];
            case 6:
                return [GenerateAllPossibleVerbalNounsStem6(root)];
            case 7:
                return [GenerateAllPossibleVerbalNounsStem7(root)];
            case 8:
                return [GenerateAllPossibleVerbalNounsStem8(verb)];
            case 9:
                return [GenerateVerbalNounStem9(verb)];
            case 10:
                return [GenerateAllPossibleVerbalNounsStem10(root)];
            default:
                return GenerateAllPossibleVerbalNounsStem1(root, verb);
        }
    }

    //Private methods
    private _LegacyToo_ConjugateBasicForm(verb: Verb<ModernStandardArabicStem1ParametersType>)
    {
        return this.ProcessConjugationPipeline(verb, {
            gender: Gender.Male,
            numerus: Numerus.Singular,
            person: Person.Third,
            tense: Tense.Perfect,
            voice: Voice.Active,
        })!.augmentedRoot;
    }

    private _Legacy_ConjugateBasicForm(root: VerbRoot, stem: AdvancedStemNumber)
    {
        return this._LegacyToo_ConjugateBasicForm({
            dialect: DialectType.ModernStandardArabic,
            root,
            stem,
            type: root.DeriveDeducedVerbType()
        });
    }

    private MissingTestsCheck(verb: Verb<ModernStandardArabicStem1ParametersType>)
    {
        if((verb.root.r1 === Letter.Waw) && (verb.root.r3 === Letter.Waw) && (verb.stem === 8))
        {
            //https://en.wikipedia.org/wiki/Arabic_verbs#Doubly_weak_verbs
            throw new Error("IMPLEMENT ME: write test! 3");
        }
        if((verb.root.r1 === Letter.Waw) && (verb.root.r3 === Letter.Ya) && (verb.stem === 8))
        {
            //https://en.wikipedia.org/wiki/Arabic_verbs#Doubly_weak_verbs
            throw new Error("IMPLEMENT ME: write test! 4");
        }

        if(verb.root.r1 === Letter.Waw)
        {
            switch(verb.stem)
            {
                case 7:
                case 9:
                    throw new Error("IMPLEMENT ME: write test: waw " + verb.stem + " " + verb.root.ToString());
            }
        }
        else if(verb.root.r1 === Letter.Ya)
        {
            switch(verb.stem)
            {
                case 1:
                    switch(verb.stemParameterization)
                    {
                        case ModernStandardArabicStem1ParametersType.PastI_PresentA:
                        case ModernStandardArabicStem1ParametersType.PastI_PresentI:
                        case ModernStandardArabicStem1ParametersType.PastU_PresentU:
                            return;
                    }
                case 2:
                case 3:
                case 4:
                case 6:
                case 7:
                case 8:
                case 9:
                    throw new Error("IMPLEMENT ME: write test: ya " + verb.stem + " " + verb.root.ToString());
            }
        }
    }

    private ProcessConjugationPipeline(verb: Verb<ModernStandardArabicStem1ParametersType>, params: ConjugationParams): { augmentedRoot: AugmentedRoot; suffix: { suffix: ConjugationVocalized[] }; }
    {
        const template = SelectTemplate(verb, params.voice);
        if(template !== undefined)
        {
            const suffix = _Legacy_DeriveSuffix(params);
            switch(verb.type)
            {
                case VerbType.Irregular:
                    if((params.tense === Tense.Present) && (verb.stem === 1) && (verb.stemParameterization === ModernStandardArabicStem1ParametersType.IrregularHayiya))
                        AlterDefectiveSuffix(params, verb, suffix.suffix);
                    break;
            }

            const matched = new ConjugationRuleMatcher<ModernStandardArabicStem1ParametersType>(suffix.preSuffixTashkil === Tashkil.Sukun, false).Match(template, verb, params);
            if(matched.base !== undefined)
            {
                return this.ProcessConjugationPipeline({
                    dialect: verb.dialect,
                    root: (matched.base.root === undefined) ? verb.root : new VerbRoot(matched.base.root.join("")),
                    stem: verb.stem as any,
                    stemParameterization: (verb.stem === 1) ? (matched.base.stemParameterization as any ?? verb.stemParameterization) : undefined,
                    type: matched.base.verbType ?? verb.type
                }, params);
            }

            const items: ConjugationElement[] = [];
            const vowels = [...matched.vowels, TashkilToVowel(suffix.preSuffixTashkil)];
            for(let i = 0; i < matched.symbols.length; i++)
            {
                items.push({
                    consonant: matched.symbols[i],
                    followingVowel: vowels[i],
                });
            }

            const word = _Legacy_ToConjugationVocalized({
                elements: items,
            });
            switch(matched.prefixVowel)
            {
                case undefined:
                    break;
                case Vowel.LongI:
                    word.unshift({ letter: Letter.Ya, tashkil: Tashkil.LongVowelMarker });
                    break;
                case Vowel.LongU:
                    word.unshift({ letter: Letter.Waw, tashkil: Tashkil.LongVowelMarker });
                    break;
                default:
                    throw new Error("IMPLEMENT ME!: " + matched.prefixVowel);
            }

            const input: AugmentedRootSymbolInput[] = [];
            for (const element of word)
            {
                input.push({
                    letter: element.letter,
                    symbolName: SymbolName.Infix,
                    tashkil: element.tashkil,
                });
            }
            let rIdx = -1;
            const rSyms = [SymbolName.R1, SymbolName.R2, SymbolName.R3, SymbolName.R4];
            let arrIdx = 0;
            for (const radical of verb.root.radicalsAsSeparateLetters)
            {
                const foundIndex = input.findIndex( (x, i) => (i > rIdx) && (x.symbolName === SymbolName.Infix) && (x.letter === radical));
                if(foundIndex !== -1)
                {
                    rIdx = foundIndex;
                    (input[rIdx] as any).symbolName = rSyms[arrIdx++];
                }
            }

            const augmentedRoot = new AugmentedRoot(input, verb.root);

            return {
                augmentedRoot,
                suffix
            };
        }

        const maybeAugmentedRoot = AugmentRoot(verb, params);
        if(maybeAugmentedRoot === undefined)
            throw new Error("IMPLEMENT ME: can't form augmented root: " + verb.root.ToString() + " stem: " + verb.stem);
        
        const augmentedRoot = new AugmentedRoot(maybeAugmentedRoot, verb.root);

        ApplyRootTashkil(augmentedRoot, verb, params);

        const suffix = _Legacy_DeriveSuffix(params);
        augmentedRoot.ApplyRadicalTashkil(verb.root.radicalsAsSeparateLetters.length as any, suffix.preSuffixTashkil);

        switch(verb.type)
        {
            case VerbType.Assimilated:
                if(verb.stem === 8)
                    AlterAssimilatedPrefix(augmentedRoot, verb, params);
            break;
            case VerbType.AssimilatedAndDefective:
                if(verb.stem === 1)
                    AlterAssimilatedPrefix(augmentedRoot, verb, params);
                AlterDefectiveSuffix(params, verb, suffix.suffix);
                AlterDefectiveEnding(augmentedRoot, verb, params);
            break;
            case VerbType.Defective:
                if(IsSpeciallyIrregularDefective(verb.root, verb.stem))
                    AlterSpeciallyIrregularDefective(verb.root, augmentedRoot, suffix.suffix, verb, params);
                else
                {
                    AlterDefectiveSuffix(params, verb, suffix.suffix);
                    AlterDefectiveEnding(augmentedRoot, verb, params);
                }
            break;
            case VerbType.HamzaOnR1:
                AlterHamzaOnR1(augmentedRoot, verb, params);
                break;
            case VerbType.Hollow:
                ShortenOrAlefizeR2(augmentedRoot, verb, params);
            break;
            case VerbType.Geminate:
                GeminateDoubledConsonant(augmentedRoot, verb, params);
            break;
            case VerbType.Irregular:
                if(verb.stem === 1)
                {
                    switch(verb.stemParameterization)
                    {
                        case ModernStandardArabicStem1ParametersType.IrregularRa2a:
                            AlterSpecialCaseRa2a(augmentedRoot, verb, params, suffix.suffix);
                            break;
                    }
                }
            break;
        }

        if(verb.stem === 8)
            Stem8AssimilateTaVerb(augmentedRoot, params.tense);
        return {
            augmentedRoot,
            suffix
        };
    }

    private ResolveDoubleHamzaWithHamzaSakinaMadd(vocalized: ConjugationVocalized[])
    {
        /*
        special hamza sakina rules. these are hardly documented other than for two alefs which cause the alef madda.

        this happens for example for the passive present singular first person of أكل. See:
        - https://en.wiktionary.org/wiki/%D8%A3%D9%83%D9%84
        - https://conjugator.reverso.net/conjugation-arabic-verb-%D8%A3%D9%83%D9%84.html
        - https://qutrub.arabeyes.org/?verb=%D8%A3%D9%83%D9%84

        The source code at https://en.wiktionary.org/wiki/Module:ar-verb suggests that:
        - hamza + fatha + hamza + sukun => hamza + fatha + alef
        - hamza + kasra + hamza + sukun => hamza + kasra + ya
        - hamza + dhamma + hamza + sukun => hamza + dhamma + waw

        The following source writes the rule very clearly: https://shamela.ws/book/11750/701
        which yields the following rule:
        If two hamzas meet in one word and the second is sakina, the second is replaced with a madd letter of the same quality as the first hamza’s vowel.

        A good example with two consecutive hamzas where this rule does not apply is (see present passive indicate 1st person singular):
        - https://en.wiktionary.org/wiki/%D8%A3%D9%85#Verb
        - https://conjugator.reverso.net/conjugation-arabic-verb-%D8%A3%D9%85%D9%91.html
        Here the both hamzas have a vowel (neither is sakin) so they are both written as ordinary hamzas despite the fact that two hamzas follow in a row.
        */

        for(let i = 1; i < vocalized.length; i++)
        {
            const prev = vocalized[i-1];
            const current = vocalized[i];

            if((prev.letter === Letter.Hamza) && (current.letter === Letter.Hamza) && (current.tashkil === Tashkil.Sukun) && (prev.tashkil !== Tashkil.Fatha))
            {
                switch(prev.tashkil)
                {
                    case Tashkil.Dhamma:
                        current.letter = Letter.Waw;
                        current.tashkil = Tashkil.LongVowelMarker;
                        break;
                }
            }
        }
    }
}