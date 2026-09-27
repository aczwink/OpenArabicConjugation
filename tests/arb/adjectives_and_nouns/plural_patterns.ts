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
        { singular: "جُرَذ", plural: "جُرْذَان" },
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
        { singular: "زَاوِيَة", plural: "زَوَايَا" },
        //siin
        { singular: "سُؤَال", plural: "أَسْئِلَة" },
        { singular: "أُسْبُوع", plural: "أَسَابِيع" },
        { singular: "مَسْجُون", plural: "مَسَاجِين" },
        { singular: "أُسْطُورَة", plural: "أَسَاطِير" },
        { singular: "سَكْرَان", plural: "سُكَارَى" },
        { singular: "سَكْرَان", plural: "سَكَارَى" },
        { singular: "سُلْطَة", plural: "سُلُطَات" },
        { singular: "سِلْعَة", plural: "سِلَع" },
        { singular: "أَسْمَر", plural: "سُمْر" },
        { singular: "أَسْوَد", plural: "سُود" },
        { singular: "سَيِّد", plural: "سَادَة" },
        { singular: "سَائِح", plural: "سُيَّاح" },
        //shiin
        { singular: "شَابّ", plural: "شَبَاب" },
        { singular: "شَتِيت", plural: "شَتَّى" },
        { singular: "مَشْعَر", plural: "مَشَاعِر" },
        { singular: "شَوْق", plural: "أَشْوَاق" },
        //saad
        { singular: "مِصْبَاح", plural: "مَصَابِيح" },
        { singular: "إِصْبَع", plural: "أَصَابِع" },
        { singular: "صَحِيح", plural: "صِحَاح" },
        { singular: "صَدِيق", plural: "أَصْدِقَاء" },
        { singular: "صَدًى", plural: "أَصْدَاء" },
        { singular: "صَارُوخ", plural: "صَوَارِيخ" },
        { singular: "مَصْرِف", plural: "مَصَارِف" },
        { singular: "تَصْمِيم", plural: "تَصَامِيم" },
        { singular: "صُنْبُور", plural: "صَنَابِير" },
        { singular: "صُورَة", plural: "صُوَر" },
        { singular: "صِيغَة", plural: "صِيَغ" },
        { singular: "صِينِيَّة", plural: "صَوَانِي" },
        //daad
        { singular: "مَضَرَّة", plural: "مَضَارّ" },
        { singular: "ضِلْع", plural: "أَضْلُع" },
        //tta
        { singular: "طَبِيب", plural: "أَطِبَّاء" },
        { singular: "طَارِئَة", plural: "طَوَارِئ" },
        { singular: "طَرِيق", plural: "طُرُقَات" },
        { singular: "طَرِيقَة", plural: "طُرُق" },
        { singular: "طَعَام", plural: "أَطْعِمَة" },
        { singular: "مُنْطَاد", plural: "مَنَاطِيد" },
        { singular: "طَيْر", plural: "أَطْيَار" },
        //3ain
        { singular: "تَعْبِير", plural: "تَعَابِير" },
        { singular: "عَبْقَرِيّ", plural: "عَبَاقِرَة" },
        { singular: "عَدُوّ", plural: "أَعْدَاء" },
        { singular: "عُضْو", plural: "أَعْضَاء" },
        { singular: "عِفْرِيت", plural: "عَفَارِيت" },
        { singular: "عَالِم", plural: "عُلَمَاء" },
        { singular: "عَالَم", plural: "عَوَالِم" },
        { singular: "عَمُود", plural: "أَعْمِدَة" },
        { singular: "عُنْصُر", plural: "عَنَاصِر" },
        { singular: "عُود", plural: "عِيدَان" },
        //ghain
        { singular: "غَبِيّ", plural: "أَغْبِيَاء" },
        { singular: "غُرَاب", plural: "غِرْبَان" },
        { singular: "مَغْرِبِيّ", plural: "مَغَارِبَة" },
        { singular: "غَزَال", plural: "غِزْلَان" },
        { singular: "غَمْرَة", plural: "غِمَار" },
        //fa
        { singular: "فَأْر", plural: "فِئْرَان" },
        { singular: "فَتَاة", plural: "فَتَيَات" },
        { singular: "فِيل", plural: "فِيَلَة" },
        //qaf
        { singular: "مَقْبُرَة", plural: "مَقَابِر" },
        { singular: "قُرْبَان", plural: "قَرَابِين" },
        { singular: "قَرْيَة", plural: "قُرًى" },
        { singular: "قَنْطَرَة", plural: "قَنَاطِر" },
        //kaf
        { singular: "كَبِد", plural: "أَكْبَاد" },
        { singular: "كِتَاب", plural: "كُتُب" },
        { singular: "مَكَان", plural: "أَمَاكِن" },
        //lam
        { singular: "مِلْعَقَة", plural: "مَلَاعِق" },
        //mim
        { singular: "تِمْثَال", plural: "تَمَاثِيل" },
        { singular: "اِمْرَأَة", plural: "نِسَاء" },
        { singular: "اِمْرَأَة", plural: "نِسْوَان" },
        { singular: "مَزِيَّة", plural: "مَزَايَا" },
        { singular: "مُنْيَة", plural: "مُنًى" },
        { singular: "مِنْيَة", plural: "مُنًى" },
        { singular: "أُمْنِيَة", plural: "أَمَانٍ" },
        { singular: "أُمْنِيَة", plural: "أَمَانِيّ" },
        { singular: "مَوَّال", plural: "مَوَاوِيل" },
        //nun
        { singular: "نَجْم", plural: "أَنْجُم" },
        { singular: "نَحْو", plural: "أَنْحَاء" },
        { singular: "نَاعُورَة", plural: "نَوَاعِير" },
        { singular: "نُقْطَة", plural: "نِقَاط" },
        { singular: "نَمِر", plural: "نُمُور" },
        { singular: "نَار", plural: "نِيرَان" },
        //ha
        { singular: "هَوًى", plural: "هَوَايَا" },
        //waw
        { singular: "وُجْهَة", plural: "وِجْهَات" },
        { singular: "أَوْسَط", plural: "أَوَاسِط" },
        { singular: "مِيعَاد", plural: "مَوَاعِيد" },
        { singular: "مَوْقِع", plural: "مَوَاقِع" },
        //ya
        { singular: "يَوْم", plural: "أَيَّام" },
        //foreign
        { singular: "كُولِيس", plural: "كَوَالِيس" },
        { singular: "أُسْتَاذ", plural: "أَسَاتِذَة" },
        { singular: "جَوّ", plural: "أَجْوَاء" },
        { singular: "مِلْيُون", plural: "مَلَايِين" },
        { singular: "شَفَة", plural: "شِفَاه" },
    ];

    for (const pattern of patterns)
    {
        RunPluralTest(pattern.singular, pattern.plural);
    }
});