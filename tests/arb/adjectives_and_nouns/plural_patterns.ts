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
import { It } from "@aczwink/acts-util-test";
import { RunPluralTest } from "./shared";

It("Plural patterns", () => {
    const patterns = [
        //hamza
        { singular: "أَب", plural: "آبَاء" },
        { singular: "اِبْن", plural: "أَبْنَاء" },
        { singular: "أَثَر", plural: "آثَار" },
        { singular: "أَجْر", plural: "أُجُور" },
        { singular: "أُذُن", plural: "آذَان" },
        { singular: "أَرْض", plural: "أَرَاضٍ" },
        { singular: "مَئْذَنَة", plural: "مَآذِن" },
        { singular: "أَسَد", plural: "أُسُود" },
        { singular: "أُسْرَة", plural: "أُسَر" },
        { singular: "أَلْف", plural: "آلَاف" },
        { singular: "أَمْر", plural: "أَوَامِر" },
        { singular: "أُمّ", plural: "أُمَّهَات" },
        { singular: "إِمَام", plural: "أَئِمَّة" },
        { singular: "إِنَاء", plural: "أَوَانٍ" },
        //ba
        { singular: "بَاب", plural: "أَبْوَاب" },
        { singular: "بَحْر", plural: "بُحُور" },
        { singular: "بَادِيَة", plural: "بَوَادٍ" },
        { singular: "بَرِيء", plural: "أَبْرِيَاء" },
        { singular: "بُرْج", plural: "أَبْرَاج" },
        { singular: "بَسْمَة", plural: "بَسَمَات" },
        { singular: "بَطَل", plural: "أَبْطَال" },
        { singular: "بَعِيد", plural: "بِعَاد" },
        { singular: "بَلَد", plural: "بِلَاد" },
        { singular: "بَلَد", plural: "بُلْدَان" },
        { singular: "بِنَاء", plural: "أَبْنِيَة" },
        { singular: "مَبْنًى", plural: "مَبَانٍ" },
        { singular: "بَيْت", plural: "بُيُوت" },
        //ta
        { singular: "تَابِع", plural: "أَتْبَاع" },
        { singular: "تَعِيس", plural: "تُعَسَاء" },
        //tha
        { singular: "ثُرَيَّا", plural: "ثُرَيَّات" },
        { singular: "ثَوْب", plural: "ثِيَاب" },
        { singular: "ثَوْر", plural: "ثِيرَان" },
        //jiim
        { singular: "جَدّ", plural: "أَجْدَاد" },
        { singular: "جِدَار", plural: "جُدْرَان" },
        { singular: "جِذْر", plural: "جُذُور" },
        { singular: "تَجْرِبَة", plural: "تَجَارِب" },
        { singular: "جُرْف", plural: "جُرُوف" },
        { singular: "جَرِيمَة", plural: "جَرَائِم" },
        { singular: "مَجْزَرَة", plural: "مَجَازِر" },
        { singular: "جَفْن", plural: "أَجْفَان" },
        { singular: "جُمْلَة", plural: "جُمَل" },
        { singular: "جِنْس", plural: "أَجْنَاس" },
        { singular: "جَنَّة", plural: "جِنَان" },
        { singular: "جِهَاز", plural: "أَجْهِزَة" },
        { singular: "جَائِزَة", plural: "جَوَائِز" },
        { singular: "جِيل", plural: "أَجْيَال" },
        //7a
        { singular: "حَبِيب", plural: "أَحْبَاب" },
        { singular: "حَاجّ", plural: "حُجَّاج" },
        { singular: "حَجَر", plural: "حِجَارَة" },
        { singular: "حَاجِز", plural: "حَوَاجِز" },
        { singular: "حَدِيث", plural: "أَحَادِيث" },
        { singular: "حَدّ", plural: "حُدُود" },
        { singular: "حَارِس", plural: "حُرَّاس" },
        { singular: "حَرِيق", plural: "حَرَائِق" },
        { singular: "حَاسَّة", plural: "حَوَاسّ" },
        { singular: "حِمَار", plural: "حَمِير" },
        { singular: "حَنِيَّة", plural: "حَنَايَا" },
        { singular: "حَائِط", plural: "حِيطَان" },
        { singular: "حَيْرَان", plural: "حَيَارَى" },
        //kha
        { singular: "خَطَأ", plural: "أَخْطَاء" },
        { singular: "خُطْوَة", plural: "خُطُوَات" },
        { singular: "خُطْوَة", plural: "خُطًى" },
        { singular: "خَلِيفَة", plural: "خُلَفَاء" },
        { singular: "خَائِن", plural: "خَوَنَة" },
        { singular: "خَيَّال", plural: "خَيَّالَة" },
        //dal
        { singular: "دَلِيل", plural: "أَدِلَّة" },
        { singular: "دَار", plural: "دِيَار" },
        { singular: "دَوْلَة", plural: "دُوَل" },
        { singular: "دَوَاء", plural: "أَدْوِيَة" },
        //ra
        { singular: "رَأْي", plural: "آرَاء" },
        { singular: "رَجُل", plural: "رِجَال" },
        { singular: "رِسَالَة", plural: "رَسَائِل" },
        { singular: "رَاكِب", plural: "رُكْبَان" },
        { singular: "رَمْل", plural: "رِمَال" },
        { singular: "رِيح", plural: "رِيَاح" },
        { singular: "رُوح", plural: "أَرْوَاح" },
        { singular: "رَوْضَة", plural: "رَوْض" },
        { singular: "رَائِع", plural: "رَوَائِع" },
        //shiin
        { singular: "مَشْعَر", plural: "مَشَاعِر" },
    ];

    for (const pattern of patterns)
    {
        RunPluralTest(pattern.singular, pattern.plural);
    }
});