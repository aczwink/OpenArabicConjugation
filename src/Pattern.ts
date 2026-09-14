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

import { ConjugatedWord, ConjugationElement, FinalVowel, Vowel } from "./Conjugation";
import { Letter } from "./Definitions";

export enum PatternSymbol
{
    R1 = -1,
    R2 = -2,
    R3 = -3,
    R4 = -4,
}

interface PatternElement
{
    consonant: Letter | PatternSymbol;
    followingVowel: Vowel;
}

export interface WordPattern
{
    elements: PatternElement[];
    ending?: {
        consonant: Letter | PatternSymbol;
        finalVowel: FinalVowel;
    };
}

export interface PatternMatchResult
{
    r1?: Letter;
    r2?: Letter;
    r3?: Letter;
    r4?: Letter;
}

export function ApplyPattern(pattern: WordPattern, matched: PatternMatchResult): ConjugatedWord
{
    function MapConsonant(consonant: Letter | PatternSymbol)
    {
        switch(consonant)
        {
            case PatternSymbol.R1:
                if(matched.r1 === undefined)
                    throw new Error("R1 is not defined");
                return matched.r1;
            case PatternSymbol.R2:
                if(matched.r2 === undefined)
                    throw new Error("R2 is not defined");
                return matched.r2;
            case PatternSymbol.R3:
                if(matched.r3 === undefined)
                    throw new Error("R3 is not defined");
                return matched.r3;
            case PatternSymbol.R4:
                if(matched.r4 === undefined)
                    throw new Error("R4 is not defined");
                return matched.r4;
        }
        return consonant;
    }

    function MapElement(element: PatternElement): ConjugationElement
    {
        return {
            consonant: MapConsonant(element.consonant),
            followingVowel: element.followingVowel,
        };
    }

    return {
        elements: pattern.elements.map(MapElement),
        ending: (pattern.ending === undefined) ? undefined : {
            consonant: MapConsonant(pattern.ending.consonant),
            finalVowel: pattern.ending.finalVowel
        }
    };
}

function MapToRootLetter(letter: Letter)
{
    switch(letter)
    {
        case Letter.AlefHamza:
        case Letter.WawHamza:
        case Letter.YaHamza:
            return Letter.Hamza;
    }

    return letter;
}

export function MatchPatternAgainstWord(pattern: WordPattern, word: ConjugatedWord): PatternMatchResult | null
{
    if((pattern.ending === undefined) && (word.ending !== undefined))
        return null;
    if((pattern.ending !== undefined) && (word.ending === undefined))
        return null;
    if(pattern.elements.length !== word.elements.length)
        return null;

    let r1: Letter | undefined, r2: Letter | undefined, r3: Letter | undefined, r4: Letter | undefined;
    function MatchSymbol(symbol: PatternSymbol, value: Letter)
    {
        const rootLetter = MapToRootLetter(value);
        switch(symbol)
        {
            case PatternSymbol.R1:
                if((r1 === undefined) || (r1 === value))
                {
                    r1 = rootLetter;
                    return true;
                }
                break;
            case PatternSymbol.R2:
                if((r2 === undefined) || (r2 === value))
                {
                    r2 = rootLetter;
                    return true;
                }
                break;
            case PatternSymbol.R3:
                if((r3 === undefined) || (r3 === value))
                {
                    r3 = rootLetter;
                    return true;
                }
                break;
            case PatternSymbol.R4:
                if((r4 === undefined) || (r4 === value))
                {
                    r4 = rootLetter;
                    return true;
                }
                break;
        }

        return false;
    }

    for(let i = 0; i < pattern.elements.length; i++)
    {
        const a = pattern.elements[i];
        const b = word.elements[i];

        switch(a.consonant)
        {
            case PatternSymbol.R1:
            case PatternSymbol.R2:
            case PatternSymbol.R3:
            case PatternSymbol.R4:
                if(!MatchSymbol(a.consonant, b.consonant))
                    return null;
                break;
            default:
                if(a.consonant !== b.consonant)
                    return null;
        }

        if(a.followingVowel !== b.followingVowel)
            return null;
    }

    if(pattern.ending !== undefined)
    {
        const b = word.ending!;
        switch(pattern.ending.consonant)
        {
            case PatternSymbol.R2:
            case PatternSymbol.R3:
            case PatternSymbol.R4:
                if(!MatchSymbol(pattern.ending.consonant, b.consonant))
                    return null;
                break;
            default:
                if(pattern.ending.consonant !== b.consonant)
                    return null;
        }

        if(pattern.ending.finalVowel !== b.finalVowel)
            return null;
    }

    return {
        r1,
        r2,
        r3,
        r4
    };
}

export function PartiallyApplyPattern(pattern: WordPattern, substitutions: PatternMatchResult): WordPattern
{
    function ReplacedLetter(l: Letter | PatternSymbol)
    {
        switch(l)
        {
            case PatternSymbol.R1:
                if(substitutions.r1 !== undefined)
                    return substitutions.r1;
                break;
            case PatternSymbol.R2:
                if(substitutions.r2 !== undefined)
                    return substitutions.r2;
                break;
            case PatternSymbol.R3:
                if(substitutions.r3 !== undefined)
                    return substitutions.r3;
                break;
        }
        return l;
    }

    return {
        elements: pattern.elements.map(x => ({
            consonant: ReplacedLetter(x.consonant),
            followingVowel: x.followingVowel
        })),
        ending: (pattern.ending === undefined) ? undefined : { consonant: ReplacedLetter(pattern.ending.consonant), finalVowel: pattern.ending.finalVowel }
    };
}