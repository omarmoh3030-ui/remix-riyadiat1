/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from '../types';

export const questions: Question[] = [
  // ==========================================
  // UNIT 1 - LESSON 1: الفترات والعمليات عليها (Pages 1 & 5)
  // ==========================================
  {
    id: 1,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "إذا كانت [math]a \\in ]2, 5[[/math] فإن [math]a[/math] يمكن أن تساوي أياً مما يلي؟",
    options: [
      "[math]1[/math]",
      "[math]2[/math]",
      "[math]4[/math]",
      "[math]5[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "الفترة المفتوحة [math]]2, 5[[/math] تحتوي على جميع الأعداد الحقيقية المحصورة بين 2 و 5، ولكنها لا تشمل الأطراف (2 و 5). العدد الصحيح الوحيد بين الخيارات المتاح هو 4."
  },
  {
    id: 2,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "إذا كانت [math]a \\notin [-1, 3[[/math] فإن [math]a[/math] يمكن أن تساوي أياً مما يلي؟",
    options: [
      "[math]-1[/math]",
      "[math]0[/math]",
      "[math]2[/math]",
      "[math]3[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "الفترة نصف المغلقة [math][-1, 3[[/math] تشمل الأعداد من -1 (مغلق) حتى أقل من 3 (مفتوح). وبالتالي فإن 3 لا تنتمي للفترة، أي [math]3 \\notin [-1, 3[[/math]."
  },
  {
    id: 3,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "إذا كانت [math]X = [-5, 7[[/math]، فأي مما يلي صحيح؟",
    options: [
      "[math]7 \\in X[/math]",
      "[math]-5 \\notin X[/math]",
      "[math]0 \\notin X[/math]",
      "[math]-2 \\in X[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "العدد -2 يقع في الفراغ بين -5 و 7، لذلك [math]-2 \\in X[/math] هي العبارة الصحيحة الوحيدة."
  },
  {
    id: 4,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "مستعيناً بخط الأعداد، إذا كانت [math]X = [3, 5[[/math] و [math]Y = [5, 7[[/math]، فأي مما يلي يمثل تقاطعهما [math]X \\cap Y[/math]؟",
    options: [
      "[math]\\varnothing[/math]",
      "[math]\\{5\\}[/math]",
      "[math]]3, 7[[/math]",
      "[math][3, 5[[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "بما أن 5 مفتوحة في الفترة الأولى ومغلقة في الفترة الثانية، فلا يوجد أي عنصر مشترك بين الفترتين، لذا التقاطع هو المجموعة الخالية [math]\\varnothing[/math]."
  },
  {
    id: 5,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "ما الفترة الناتجة عن فرق المجموعة [math]\\{2\\}[/math] من الفترة المغلقة [math][2, 5][/math]؟",
    options: [
      "[math]]2, 5[[/math]",
      "[math][2, 5[[/math]",
      "[math]]2, 5][/math]",
      "[math][2, 5][/math]"
    ],
    correctAnswerIndex: 2,
    hint: "عند استبعاد العنصر 2 من الفترة المغلقة [math][2, 5][/math] تصبح الفترة مفتوحة من عند الطرف 2، لتنتج الفترة نصف المفتوحة [math]]2, 5][/math]."
  },
  {
    id: 6,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "أي الفترات الآتية ينتمي إليها العدد غير النسبي [math]-\\sqrt{7}[/math]؟",
    options: [
      "[math][-2, -1][/math]",
      "[math][-3, -2[[/math]",
      "[math][-4, -3][/math]",
      "[math][-7, -6[[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "بما أن [math]\\sqrt{7} \\approx 2.65[/math]، فإن [math]-\\sqrt{7} \\approx -2.65[/math]. هذا العدد يقع بين -3 و -2، وبالتالي ينتمي للفترة [math][-3, -2[[/math]."
  },
  {
    id: 7,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "ما الفترة التي تمثل تقاطع الفترة المفتوحة مع مجموعة الأعداد الحقيقية السالبة: [math]]-2, 3[ \\cap \\mathbb{R}^-[/math]؟",
    options: [
      "[math]]-2, 0[[/math]",
      "[math]]-2, 0][/math]",
      "[math]]-2, 1][/math]",
      "[math]]0, 3]$[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "مجموعة الأعداد الحقيقية السالبة [math]\\mathbb{R}^-[/math] هي الفترة [math]]-\\infty, 0[[/math]. تقاطعها مع [math]]-2, 3[[/math] يعطي الأعداد السالبة المشتركة وهي [math]]-2, 0[[/math]."
  },
  {
    id: 8,
    unit: 1,
    topic: "الفترات والعمليات عليها",
    questionText: "إذا كانت [math]X = ]-\\infty, 1][/math]، فإن الفترة التي تعبر عن مكملة المجموعة [math]X[/math] هي:",
    options: [
      "[math]]1, \\infty[[/math]",
      "[math][1, \\infty[[/math]",
      "[math]]-\\infty, 1[[/math]",
      "[math]\\varnothing[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "مكملة الفترة التي تنتهي عند 1 (مغلق) هي الفترة التي تبدأ من بعد الـ 1 (مفتوح) وتتجه نحو الموجب ما لا نهاية [math]]1, \\infty[[/math]."
  },

  // ==========================================
  // UNIT 1 - LESSON 2: العمليات على الأعداد الحقيقية (Page 2)
  // ==========================================
  {
    id: 9,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "إذا كان [math]a + \\sqrt{5} = 0[/math] فما قيمة الثابت [math]a[/math]؟",
    options: [
      "[math]0[/math]",
      "[math]\\sqrt{5}[/math]",
      "[math]-\\sqrt{5}[/math]",
      "[math][frac]1|\\sqrt{5}[/frac][/math]"
    ],
    correctAnswerIndex: 2,
    hint: "لحل المعادلة [math]a + \\sqrt{5} = 0[/math]، ننقل [math]\\sqrt{5}[/math] للطرف الآخر بعكس الإشارة فتكون قيمة [math]a = -\\sqrt{5}[/math] (المعكوس الجمعي)."
  },
  {
    id: 10,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "إذا كان [math]a \\times \\sqrt{2} = 1[/math] فما قيمة الثابت [math]a[/math]؟",
    options: [
      "[math]1[/math]",
      "[math]\\sqrt{2}[/math]",
      "[math]-\\sqrt{2}[/math]",
      "[math][frac]\\sqrt{2}|2[/frac][/math]"
    ],
    correctAnswerIndex: 3,
    hint: "قيمة [math]a = [frac]1|\\sqrt{2}[/frac][/math]. بضرب البسط والمقام في [math]\\sqrt{2}[/math] لتبسيط المقام، نحصل على [math][frac]\\sqrt{2}|2[/frac][/math] (المعكوس الضربي)."
  },
  {
    id: 11,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "ما قيمة المقدار التالي في أبسط صورة: [math]\\sqrt{3} + \\sqrt{3}[/math]؟",
    options: [
      "[math]\\sqrt{3}[/math]",
      "[math]2\\sqrt{3}[/math]",
      "[math]\\sqrt{6}[/math]",
      "[math]3[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "جمع الجذور المتشابهة يتم بجمع المعاملات الخارجية: [math]1\\sqrt{3} + 1\\sqrt{3} = 2\\sqrt{3}[/math]."
  },
  {
    id: 12,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "ما المعكوس الجمعي للعدد [math][frac]7|\\sqrt{7}[/frac][/math] في أبسط صورة؟",
    options: [
      "[math][frac]\\sqrt{7}|7[/frac][/math]",
      "[math]7[/math]",
      "[math]-\\sqrt{7}[/math]",
      "[math]-7[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "أولاً نبسط العدد: [math][frac]7|\\sqrt{7}[/frac] = \\sqrt{7}[/math]. المعكوس الجمعي للعدد [math]\\sqrt{7}[/math] هو [math]-\\sqrt{7}[/math]."
  },
  {
    id: 13,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "ما المعكوس الضربي للعدد الحقيقي التالي: [math]2 - \\sqrt{3}[/math]؟",
    options: [
      "[math]2 - \\sqrt{3}[/math]",
      "[math]\\sqrt{3} + 2[/math]",
      "[math]-\\sqrt{3} - 2[/math]",
      "[math]\\sqrt{3} - 2[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "المعكوس الضربي هو [math][frac]1|2 - \\sqrt{3}[/frac][/math]. بضرب البسط والمقام في المرافق [math]2 + \\sqrt{3}[/math] نحصل على: [math][frac]2 + \\sqrt{3}|(2)^2 - (\\sqrt{3})^2[/frac] = [frac]2 + \\sqrt{3}|4 - 3[/frac] = 2 + \\sqrt{3}[/math]."
  },
  {
    id: 14,
    unit: 1,
    topic: "العمليات على الأعداد الحقيقية",
    questionText: "إذا كان [math]12 = (2\\sqrt{3})^n[/math] فما قيمة الأس الصحيح [math]n[/math]؟",
    options: [
      "[math]n = 2[/math]",
      "[math]n = 3[/math]",
      "[math]n = 4[/math]",
      "[math]n = 6[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "نحسب القوة الثانية للأساس: [math](2\\sqrt{3})^2 = 2^2 \\times (\\sqrt{3})^2 = 4 \\times 3 = 12[/math]. بالتالي فإن [math]n = 2[/math]."
  },

  // ==========================================
  // UNIT 1 - LESSON 3: قوانين الجذور التربيعية والتكعيبية (Page 3)
  // ==========================================
  {
    id: 15,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "أي من العلاقات الرياضية التالية تعتبر صحيحة؟",
    options: [
      "[math]\\sqrt{40} = 4\\sqrt{10}[/math]",
      "[math]\\sqrt{32} = 8\\sqrt{2}[/math]",
      "[math]\\sqrt{12} = 2\\sqrt{3}[/math]",
      "[math]\\sqrt{48} = 3\\sqrt{6}[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "التبسيط الصحيح للجذور: [math]\\sqrt{12} = \\sqrt{4 \\times 3} = \\sqrt{4} \\times \\sqrt{3} = 2\\sqrt{3}[/math]. بقية الخيارات تحتوي على تبسيط خاطئ."
  },
  {
    id: 16,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "ما قيمة المقدار التالي في أبسط صورة: [math]\\sqrt{32} + \\sqrt{18}[/math]؟",
    options: [
      "[math]\\sqrt{50}[/math]",
      "[math]7\\sqrt{2}[/math]",
      "[math]7\\sqrt{4}[/math]",
      "[math]5\\sqrt{4}[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نبسط كل جذر على حدة: [math]\\sqrt{32} = \\sqrt{16 \\times 2} = 4\\sqrt{2}[/math]، و [math]\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}[/math]. المجموع: [math]4\\sqrt{2} + 3\\sqrt{2} = 7\\sqrt{2}[/math]."
  },
  {
    id: 17,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "أي القيم التالية يكافئ ناتج عملية الضرب: [math]^3\\sqrt{25} \\times ^3\\sqrt{5}[/math]؟",
    options: [
      "[math]^3\\sqrt{30}[/math]",
      "[math]5[/math]",
      "[math]5^3\\sqrt{5}[/math]",
      "[math]125[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "باستخدام قانون ضرب الجذور التكعيبية: [math]^3\\sqrt{25} \\times ^3\\sqrt{5} = ^3\\sqrt{25 \\times 5} = ^3\\sqrt{125} = 5[/math]."
  },
  {
    id: 18,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "أي القيم التالية يكافئ خارج قسمة الجذور التالية: [math][frac]\\sqrt{72}|\\sqrt{2}[/frac][/math]؟",
    options: [
      "[math]2\\sqrt{6}[/math]",
      "[math]6\\sqrt{2}[/math]",
      "[math]6[/math]",
      "[math]\\sqrt{70}[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "باستخدام قانون قسمة الجذور التربيعية: [math][frac]\\sqrt{72}|\\sqrt{2}[/frac] = \\sqrt{[frac]72|2[/frac]} = \\sqrt{36} = 6[/math]."
  },
  {
    id: 19,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "أي مما يلي يكافئ المقدار الكسري التالي: [math][frac]\\sqrt{25}|\\sqrt{15}[/frac][/math]؟",
    options: [
      "[math][frac]5|15[/frac][/math]",
      "[math][frac]5|3[/frac][/math]",
      "[math][frac]\\sqrt{5}|3[/frac][/math]",
      "[math][frac]\\sqrt{15}|3[/frac][/math]"
    ],
    correctAnswerIndex: 3,
    hint: "[math][frac]\\sqrt{25}|\\sqrt{15}[/frac] = [frac]5|\\sqrt{15}[/frac][/math]. بضرب البسط والمقام في [math]\\sqrt{15}[/math] للتبسيط، نحصل على [math][frac]5\\sqrt{15}|15[/frac] = [frac]\\sqrt{15}|3[/frac][/math]."
  },
  {
    id: 20,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كان [math]x = \\sqrt{10} \\times \\sqrt{160}[/math] فما قيمة المتغير [math]x[/math]؟",
    options: [
      "[math]80[/math]",
      "[math]4[/math]",
      "[math]40[/math]",
      "[math]16[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "نضرب الجذور أولاً: [math]x = \\sqrt{10 \\times 160} = \\sqrt{1600}[/math]. وبما أن [math]40 \\times 40 = 1600[/math]، فإن قيمة [math]x = 40[/math]."
  },
  {
    id: 21,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كان [math]\\sqrt{10} \\times x = \\sqrt{160}[/math] فما قيمة المتغير [math]x[/math]؟",
    options: [
      "[math]8[/math]",
      "[math]6[/math]",
      "[math]4[/math]",
      "[math]3[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "بقسمة الطرفين على [math]\\sqrt{10}[/math]، نحصل على: [math]x = [frac]\\sqrt{160}|\\sqrt{10}[/frac] = \\sqrt{16} = 4[/math]."
  },
  {
    id: 22,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كان [math]^3\\sqrt{10} \\times ^3\\sqrt{3} = a[/math] فما قيمة الثابت [math]a[/math]؟",
    options: [
      "[math]30[/math]",
      "[math]^3\\sqrt{30}[/math]",
      "[math]15[/math]",
      "[math]^3\\sqrt{15}[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نضرب مداخل الجذور التكعيبية مباشرة: [math]a = ^3\\sqrt{10 \\times 3} = ^3\\sqrt{30}[/math]."
  },
  {
    id: 23,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كانت المعادلة كالتالي: [math]2\\sqrt{3} \\times 4a = 8\\sqrt{6}[/math] فما قيمة الثابت [math]a[/math]؟",
    options: [
      "[math]\\sqrt{2}[/math]",
      "[math]\\sqrt{3}[/math]",
      "[math]2[/math]",
      "[math]\\sqrt{6}[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "نبسط الطرف الأيسر: [math]8a\\sqrt{3} = 8\\sqrt{6}[/math]. بقسمة الطرفين على [math]8\\sqrt{3}[/math] نحصل على [math]a = [frac]\\sqrt{6}|\\sqrt{3}[/frac] = \\sqrt{2}[/math]."
  },
  {
    id: 24,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كان [math][frac]\\sqrt{3}|\\sqrt{a}[/frac] = [frac]\\sqrt{2}|\\sqrt{6}[/frac][/math] فما قيمة الثابت الحقيقي [math]a[/math]؟",
    options: [
      "[math]\\sqrt{3}[/math]",
      "[math]\\sqrt{6}[/math]",
      "[math]3[/math]",
      "[math]9[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "بتبسيط الطرف الأيمن: [math][frac]\\sqrt{2}|\\sqrt{6}[/frac] = \\sqrt{[frac]2|6[/frac]} = \\sqrt{[frac]1|3[/frac]} = [frac]1|\\sqrt{3}[/frac][/math]. بالتالي [math][frac]\\sqrt{3}|\\sqrt{a}[/frac] = [frac]1|\\sqrt{3}[/frac] \\implies \\sqrt{a} = 3 \\implies a = 9[/math]."
  },
  {
    id: 25,
    unit: 1,
    topic: "قوانين الجذور التربيعية والتكعيبية",
    questionText: "إذا كانت المعادلة كالتالي: [math]x + \\sqrt{7} = \\sqrt{28}[/math] فما قيمة المتغير [math]x[/math]؟",
    options: [
      "[math]\\sqrt{21}[/math]",
      "[math]-\\sqrt{21}[/math]",
      "[math]\\sqrt{7}[/math]",
      "[math]-\\sqrt{7}[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "بتبسيط [math]\\sqrt{28}[/math]: [math]\\sqrt{28} = \\sqrt{4 \\times 7} = 2\\sqrt{7}[/math]. تصبح المعادلة [math]x + \\sqrt{7} = 2\\sqrt{7} \\implies x = 2\\sqrt{7} - \\sqrt{7} = \\sqrt{7}[/math]."
  },

  // ==========================================
  // UNIT 1 - LESSON 4: قوانين الأسس في الأعداد الحقيقية (Page 4)
  // ==========================================
  {
    id: 26,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما ناتج المقدار الأسي التالي: [math][frac](ab)^3|b^3[/frac][/math]؟",
    options: [
      "[math]a^3[/math]",
      "[math][frac]a|b[/frac][/math]",
      "[math][frac]a^3|b^2[/frac][/math]",
      "[math][frac]a^2|b^3[/frac][/math]"
    ],
    correctAnswerIndex: 0,
    hint: "بتوزيع الأس على الضرب في البسط: [math](ab)^3 = a^3 \\times b^3[/math]. بالقسمة على [math]b^3[/math] في المقام يتبقى [math]a^3[/math]."
  },
  {
    id: 27,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما قيمة المقدار التالي: [math]([frac]7|\\sqrt{7}[/frac])^0 - [frac]7|(\\sqrt{7})^0[/frac][/math]؟",
    options: [
      "[math]0[/math]",
      "[math]6[/math]",
      "[math]1[/math]",
      "[math]-6[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "أي عدد حقيقي غير صفري أس صفر يساوي 1. إذن [math]([frac]7|\\sqrt{7}[/frac])^0 = 1[/math]، والمقام [math](\\sqrt{7})^0 = 1[/math] فتصبح [math][frac]7|1[/frac] = 7[/math]. الناتج: [math]1 - 7 = -6[/math]."
  },
  {
    id: 28,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما ناتج عملية الضرب الأسية التالية: [math](\\sqrt{3})^{-4} \\times (\\sqrt{3})^3[/math]؟",
    options: [
      "[math]\\sqrt{3}[/math]",
      "[math][frac]\\sqrt{3}|3[/frac][/math]",
      "[math]3[/math]",
      "[math][frac]1|3[/frac][/math]"
    ],
    correctAnswerIndex: 1,
    hint: "في الضرب نجمع الأسس للأساسات المتشابهة: [math](\\sqrt{3})^{-4 + 3} = (\\sqrt{3})^{-1} = [frac]1|\\sqrt{3}[/frac] = [frac]\\sqrt{3}|3[/frac][/math]."
  },
  {
    id: 29,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما ناتج رفع الكسر لأس سالب كالتالي: [math]([frac]\\sqrt{5}|10[/frac])^{-1}[/math]؟",
    options: [
      "[math]2\\sqrt{5}[/math]",
      "[math]5\\sqrt{2}[/math]",
      "[math][frac]5|\\sqrt{10}[/frac][/math]",
      "[math]2[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "الأس -1 يقلب الكسر: [math][frac]10|\\sqrt{5}[/frac][/math]. بالتبسيط بضرب المقام والبسط في [math]\\sqrt{5}[/math]: [math][frac]10\\sqrt{5}|5[/frac] = 2\\sqrt{5}[/math]."
  },
  {
    id: 30,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما محيط المربع الذي مساحته تعادل [math]a[/math] سم[sup]2[/sup]؟",
    options: [
      "[math]a^4[/math] سم",
      "[math](\\sqrt{a})^4[/math] سم",
      "[math]4\\sqrt{a}[/math] سم",
      "[math]4a[/math] سم"
    ],
    correctAnswerIndex: 2,
    hint: "طول ضلع المربع هو جذر المساحة: [math]L = \\sqrt{a}[/math]. محيط المربع يساوي [math]4 \\times L = 4\\sqrt{a}[/math] سم."
  },
  {
    id: 31,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما قيمة المقدار التالي المعبر عنه بصورة أسية أساسها 4: [math]4^2 + 4^2 + 4^2 + 4^2[/math]؟",
    options: [
      "[math]4^2[/math]",
      "[math]4^3[/math]",
      "[math]4^8[/math]",
      "[math]4^{16}[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نكرر الجمع 4 مرات وهو ما يعادل الضرب في 4: [math]4 \\times 4^2 = 4^{1 + 2} = 4^3[/math]."
  },
  {
    id: 32,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "إذا كانت المعادلة كالتالي: [math]2^{x-1} = 1[/math] فما قيمة المتغير [math]x[/math]؟",
    options: [
      "[math]0[/math]",
      "[math]1[/math]",
      "[math]-1[/math]",
      "[math]-2[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "بما أن [math]2^0 = 1[/math]، فإن الأس [math]x - 1 = 0 \\implies x = 1[/math]."
  },
  {
    id: 33,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "إذا كان [math](\\sqrt{6})^x \\times (\\sqrt{6})^x = 1[/math] فما قيمة المتغير [math]x[/math]؟",
    options: [
      "[math]0[/math]",
      "[math]1[/math]",
      "[math]-1[/math]",
      "[math]-2[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "عند الضرب نجمع الأسس: [math](\\sqrt{6})^{2x} = 1[/math]. وبما أن أي عدد حقيقي غير صفري أس صفر يساوي 1، فإن [math]2x = 0 \\implies x = 0[/math]."
  },
  {
    id: 34,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "ما قيمة خمس ([math][frac]1|5[/frac][/math]) العدد الحقيقي التالي: [math](\\sqrt{5})^6[/math]؟",
    options: [
      "[math]5[/math]",
      "[math]25[/math]",
      "[math]^3\\sqrt{5}[/math]",
      "[math](^3\\sqrt{5})^8[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "أولاً نحسب العدد: [math](\\sqrt{5})^6 = ((\\sqrt{5})^2)^3 = 5^3 = 125[/math]. خمس العدد 125 هو: [math][frac]125|5[/frac] = 25[/math]."
  },
  {
    id: 35,
    unit: 1,
    topic: "قوانين الأسس في الأعداد الحقيقية",
    questionText: "إذا كانت قيمة [math]2^x = 3[/math] فما القيمة العددية للمقدار [math]2^{x+1}[/math]؟",
    options: [
      "[math]4[/math]",
      "[math]5[/math]",
      "[math]6[/math]",
      "[math]9[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "باستخدام قوانين الأسس: [math]2^{x+1} = 2^x \\times 2^1 = 3 \\times 2 = 6[/math]."
  },

  // ==========================================
  // UNIT 1 - EVALUATION: تقييم الوحدة الأولى (Page 5)
  // ==========================================
  {
    id: 36,
    unit: 1,
    topic: "تقييم الوحدة الأولى",
    questionText: "إذا كانت قيمة [math]a = 2^3\\sqrt{[frac]1|4[/frac]} - [frac]1|2[/frac]^3\\sqrt{16}[/math] فما قيمة الثابت [math]a[/math]؟",
    options: [
      "[math]-1[/math]",
      "[math]1[/math]",
      "[math]^3\\sqrt{2}[/math]",
      "[math]0[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "ندخل الثوابت تحت الجذور التكعيبية: [math]2^3\\sqrt{[frac]1|4[/frac]} = ^3\\sqrt{[frac]8|4[/frac]} = ^3\\sqrt{2}[/math]. وأيضاً [math][frac]1|2[/frac]^3\\sqrt{16} = ^3\\sqrt{[frac]16|8[/frac]} = ^3\\sqrt{2}[/math]. الفارق بينهما: [math]^3\\sqrt{2} - ^3\\sqrt{2} = 0[/math]."
  },
  {
    id: 37,
    unit: 1,
    topic: "تقييم الوحدة الأولى",
    questionText: "إذا كانت المعادلة كالتالي: [math]\\sqrt{3} = (\\sqrt{2})^{x-1}[/math] فما القيمة الحقيقية للمقدار الأسي [math](\\sqrt{2})^x[/math]؟",
    options: [
      "[math][frac]1|2[/frac]\\sqrt{6}[/math]",
      "[math][frac]1|2[/frac]\\sqrt{3}[/math]",
      "[math]\\sqrt{6}[/math]",
      "[math][frac]1|6[/frac]\\sqrt{6}[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "نعلم أن [math](\\sqrt{2})^x = (\\sqrt{2})^{x-1} \\times \\sqrt{2}[/math]. بالتعويض عن المعطى [math](\\sqrt{2})^{x-1} = \\sqrt{3}[/math]، نحصل على: [math]\\sqrt{3} \\times \\sqrt{2} = \\sqrt{6}[/math]."
  },
  {
    id: 38,
    unit: 1,
    topic: "تقييم الوحدة الأولى",
    questionText: "أي من الأعداد والكسور الرياضية الآتية يمثل عدداً غير نسبي؟",
    options: [
      "[math]^3\\sqrt{-27}[/math]",
      "[math]-\\sqrt{2 [frac]1|4[/frac]}[/math]",
      "[math]0.5[/math]",
      "[math][frac]3|\\sqrt{3}[/frac][/math]"
    ],
    correctAnswerIndex: 3,
    hint: "تبسيط الخيارات: الأول هو -3 (نسبي)، الثاني هو [math]-\\sqrt{2.25} = -1.5[/math] (نسبي)، الثالث هو 0.5 (نسبي). الرابع هو [math]\\sqrt{3}[/math] وهو عدد غير نسبي لأن قيمه العشرية لا تنتهي وغير دورية."
  },
  {
    id: 39,
    unit: 1,
    topic: "تقييم الوحدة الأولى",
    questionText: "إذا كان [math]n[/math] عدداً صحيحاً يحقق العلاقة المزدوجة التالية: [math]n < \\sqrt{29} < n+1[/math] فإن [math]n[/math] تساوي:",
    options: [
      "[math]4[/math]",
      "[math]5[/math]",
      "[math]6[/math]",
      "[math]29[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نبحث عن المربعات الكاملة المحيطة بالعدد 29: [math]25 < 29 < 36 \\implies \\sqrt{25} < \\sqrt{29} < \\sqrt{36} \\implies 5 < \\sqrt{29} < 6[/math]. بالتالي فإن [math]n = 5[/math]."
  },

  // ==========================================
  // UNIT 2 - LESSON 1: التحليل بإخراج العامل المشترك (Page 6)
  // ==========================================
  {
    id: 40,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "ما العامل المشترك الأكبر (ع.م.أ) لثنائية الحدود التالية: [math]12x^2 - 8x[/math]؟",
    options: [
      "[math]2[/math]",
      "[math]4[/math]",
      "[math]2x[/math]",
      "[math]4x[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "العامل العددي المشترك الأكبر بين 12 و 8 هو 4. والعامل الرمزي المشترك بين [math]x^2[/math] و [math]x[/math] هو [math]x[/math]. إذن العامل المشترك الأكبر الكلي هو [math]4x[/math]."
  },
  {
    id: 41,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "أي من الخيارات التالية يعبر عن تحليل المقدار الجبري التالي بإخراج ع.م.أ: [math]16x^2 - 24x^3[/math]؟",
    options: [
      "[math]8x(2x - 3x^2)[/math]",
      "[math]4x^2(4 - 6x)[/math]",
      "[math]8x^2(2 - 3x)[/math]",
      "[math]8(2x^2 - 3x^3)[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "العامل المشترك الأكبر هو [math]8x^2[/math]. عند إخراجه بالقسمة: [math]16x^2 \\div 8x^2 = 2[/math]، و [math]24x^3 \\div 8x^2 = 3x[/math]. لينتج المقدار المحلل: [math]8x^2(2 - 3x)[/math]."
  },
  {
    id: 42,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "ما تحليل المقدار التالي بإخراج العامل المشترك العددي: [math]6a - 8b[/math]؟",
    options: [
      "[math]6(a - 2b)[/math]",
      "[math]4(2a - 4b)[/math]",
      "[math]2(3a - 4b)[/math]",
      "[math]14(a - b)[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "العامل المشترك الأكبر للعددين 6 و 8 هو 2. نأخذه خارجاً ونقسم حدود المقدار عليه: [math]2(3a - 4b)[/math]."
  },
  {
    id: 43,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "تحليل المقدار ثنائي المتغيرات التالي يعادل: [math]x^2y - xy^2[/math] = ...",
    options: [
      "[math]xy(x - y)[/math]",
      "[math]x^2y(1 - y)[/math]",
      "[math]xy^2(x - 1)[/math]",
      "[math]xy(y - x)[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "نأخذ الرمز [math]x[/math] والرمز [math]y[/math] بأصغر أس كعامل مشترك وهو [math]xy[/math]. عند القسمة نحصل على [math]xy(x - y)[/math]."
  },
  {
    id: 44,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "تحليل المقدار ذو القوس المشترك التالي يعادل: [math]x(a+b) + y(a+b)[/math] = ...",
    options: [
      "[math](x-y)(a-b)[/math]",
      "[math](x+y)(a+b)[/math]",
      "[math](x-y)(a+b)[/math]",
      "[math](x+y)(a-b)[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "القوس بالكامل [math](a+b)[/math] هو عامل مشترك. نأخذه خارجاً ليبقى المقدار المتبقي في قوس آخر: [math](a+b)(x+y)[/math] وهو نفسه [math](x+y)(a+b)[/math]."
  },
  {
    id: 45,
    unit: 2,
    topic: "التحليل بإخراج العامل المشترك الأكبر",
    questionText: "إذا كانت قيمة [math]a - b = 7[/math] وقيمة [math]x + y = 10[/math] فما قيمة المقدار التالي: [math]x(a-b) - y(b-a)[/math]؟",
    options: [
      "[math]3[/math]",
      "[math]17[/math]",
      "[math]51[/math]",
      "[math]70[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "نعلم أن [math](b-a) = -(a-b)[/math]. بالتعويض، يصبح المقدار [math]x(a-b) + y(a-b) = (x+y)(a-b)[/math]. بالضرب: [math]10 \\times 7 = 70[/math]."
  },

  // ==========================================
  // UNIT 2 - LESSON 2: تحليل الحالات الخاصة (Page 7)
  // ==========================================
  {
    id: 46,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كانت المعادلة كالتالي: [math](x-3)(x+3) = x^2 - b^2[/math] فما قيمة المتغير [math]b[/math]؟",
    options: [
      "[math]\\pm 1[/math]",
      "[math]\\pm 3[/math]",
      "[math]\\pm 6[/math]",
      "[math]\\pm 9[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "الطرف الأيسر يمثل فرقاً بين مربعين: [math](x-3)(x+3) = x^2 - 9[/math]. بمطابقة الطرف الأيمن: [math]b^2 = 9 \\implies b = \\pm 3[/math]."
  },
  {
    id: 47,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كان [math](3x-2)(3x+2) = ax^2 - b[/math] فما قيمة جمع الثوابت [math]a + b[/math]؟",
    options: [
      "[math]-13[/math]",
      "[math]13[/math]",
      "[math]-5[/math]",
      "[math]5[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "بضرب القوسين المترافقين: [math](3x-2)(3x+2) = (3x)^2 - (2)^2 = 9x^2 - 4[/math]. إذن [math]a = 9[/math] و [math]b = 4[/math] (بما أن الإشارة سالبة في الطرفين). المجموع: [math]9 + 4 = 13[/math]."
  },
  {
    id: 48,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كان [math](2x-3)(4x^2 + bx + 9) = ax^3 - 27[/math] فما قيمة ضرب الثابتين [math]ab[/math]؟",
    options: [
      "[math]6[/math]",
      "[math]12[/math]",
      "[math]24[/math]",
      "[math]48[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "هذا يمثل تحليل فرق بين مكعبين: [math](2x)^3 - 3^3 = 8x^3 - 27[/math]. بمطابقة المعاملات: القوس الصغير هو [math](2x-3)[/math]، القوس الكبير هو [math]((2x)^2 + (2x)(3) + 3^2) = (4x^2 + 6x + 9)[/math]. إذن [math]a=8[/math] و [math]b=6[/math]، والضرب يعطي [math]8 \\times 6 = 48[/math]."
  },
  {
    id: 49,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كان المقدار ثلاثي الحدود [math]4x^2 + kx + 1[/math] يمثل مربعاً كاملاً، فما قيمة الثابت [math]k[/math]؟",
    options: [
      "[math]\\pm 1[/math]",
      "[math]\\pm 2[/math]",
      "[math]\\pm 4[/math]",
      "[math]\\pm 8[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "في المربع الكامل، الحد الأوسط يساوي [math]\\pm 2 \\sqrt{\\text{الحد الأول} \\times \\text{الحد الثالث}} = \pm 2 \\sqrt{4x^2 \\times 1} = \\pm 4x[/math]. إذن [math]k = \\pm 4[/math]."
  },
  {
    id: 50,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كان المقدار ثلاثي الحدود [math]kx^2 - 12x + 9[/math] يمثل مربعاً كاملاً، فما قيمة الثابت الموجب [math]k[/math]؟",
    options: [
      "[math]4[/math]",
      "[math]\\pm 4[/math]",
      "[math]2[/math]",
      "[math]\\pm 2[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "قانون الحد الأول في المربع الكامل: [math]\\text{الحد الأول} = [frac](\\text{الحد الأوسط})^2|4 \\times \\text{الحد الثالث}[/frac] = [frac](-12x)^2|4 \\times 9[/frac] = [frac]144x^2|36[/frac] = 4x^2[/math]. وبما أن الحد الأول هو [math]kx^2[/math]، فإن [math]k = 4[/math]."
  },
  {
    id: 51,
    unit: 2,
    topic: "تحليل الحالات الخاصة",
    questionText: "إذا كان [math]x^2 - y^2 = -16[/math] وقيمة [math]x - y = -2[/math] فما الوسط الحسابي للعددين [math]x[/math] و [math]y[/math]؟",
    options: [
      "[math]2[/math]",
      "[math]4[/math]",
      "[math]8[/math]",
      "[math]16[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "بما أن [math]x^2 - y^2 = (x-y)(x+y)[/math]، فإن [math]-16 = -2(x+y) \\implies x+y = 8[/math]. الوسط الحسابي للعددين هو مجموعهم مقسوماً على 2: [math][frac]x+y|2[/frac] = [frac]8|2[/frac] = 4[/math]."
  },

  // ==========================================
  // UNIT 2 - LESSON 3: التحليل بالتقسيم وإكمال المربع (Pages 8 & 9)
  // ==========================================
  {
    id: 52,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "ما تحليل المقدار الرباعي التالي بالتقسيم: [math]x^2 - ax + bx - ab[/math]؟",
    options: [
      "[math](x-a)(x-b)[/math]",
      "[math](x-a)(x+b)[/math]",
      "[math](x+a)(x+b)[/math]",
      "[math](x+a)(x-b)[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نقسم الحدود إلى مجموعتين: [math](x^2 - ax) + (bx - ab)[/math]. نخرج العوامل المشتركة: [math]x(x-a) + b(x-a)[/math]. نأخذ القوس المشترك: [math](x-a)(x+b)[/math]."
  },
  {
    id: 53,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "إذا كان [math]xy + 5x + 7y + 35 = (x+a)(y+b)[/math] فما قيمة طرح الثوابت [math]a-b[/math]؟",
    options: [
      "[math]2[/math]",
      "[math]-2[/math]",
      "[math]12[/math]",
      "[math]-12[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "نحلل المقدار بالتقسيم: [math]x(y+5) + 7(y+5) = (x+7)(y+5)[/math]. بمطابقته بالقوسين: [math]a = 7[/math] و [math]b = 5[/math]، وبالتالي قيمة [math]a - b = 7 - 5 = 2[/math]."
  },
  {
    id: 54,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "إذا كان المقدار التكعيبي [math]x^3 + 5x^2 - 4x - 20 = (x+a)(x+b)(x+c)[/math] فما قيمة مجموع الثوابت [math]a+b+c[/math]؟",
    options: [
      "[math]2[/math]",
      "[math]5[/math]",
      "[math]7[/math]",
      "[math]9[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "نحلل بالتقسيم أولاً: [math]x^2(x+5) - 4(x+5) = (x+5)(x^2 - 4)[/math]. نحلل فرق المربعين: [math](x+5)(x-2)(x+2)[/math]. بمطابقة الأقواس، الثوابت هي [math]5, -2, 2[/math]. مجموعها: [math]5 + (-2) + 2 = 5[/math]."
  },
  {
    id: 55,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "إذا علمت أن قيمة [math]x+b=5[/math] وقيمة [math]x^2+a=12[/math]، فما القيمة العددية للمقدار [math]x^3 + bx^2 + ax + ab[/math]؟",
    options: [
      "[math]7[/math]",
      "[math]17[/math]",
      "[math]30[/math]",
      "[math]60[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "نحلل المقدار المطلوب بالتقسيم: [math]x^2(x+b) + a(x+b) = (x+b)(x^2 + a)[/math]. بالتعويض بالقيم المعطاة: [math]5 \\times 12 = 60[/math]."
  },
  {
    id: 56,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "عند إكمال المربع للمقدار ثنائي الحدود [math]9 + x^2[/math]، ما هو الحد الذي يجب إضافته وطرحه؟",
    options: [
      "[math]\\pm 3x[/math]",
      "[math]\\pm 6x[/math]",
      "[math]\\pm 9x[/math]",
      "[math]\\pm 12x[/math]"
    ],
    correctAnswerIndex: 1,
    hint: "الحد الأوسط المطلوب لإكمال المربع هو: [math]\\pm 2 \\sqrt{\\text{الحد الأول} \\times \\text{الحد الثالث}} = \\pm 2 \\sqrt{9 \\times x^2} = \\pm 6x[/math]."
  },
  {
    id: 57,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "عند إكمال المربع للمقدار التالي بإضافة ثابت موجب: [math]12x + x^2[/math]، ما قيمة الثابت التي تضاف ليصبح مربعاً كاملاً؟",
    options: [
      "[math]\\pm 9[/math]",
      "[math]\\pm 36[/math]",
      "[math]9[/math]",
      "[math]36[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "قيمة الثابت المطلوبة هي مربع نصف معامل الحد الأوسط: [math]([frac]12|2[/frac])^2 = 6^2 = 36[/math]. وبما أنه ثابت للمربع الكامل فيضاف كـ [math]+36[/math]."
  },
  {
    id: 58,
    unit: 2,
    topic: "التحليل بالتقسيم وإكمال المربع",
    questionText: "إذا كان المقدار ثنائي الحدود [math]x^2+2x+2[/math] هو أحد عاملي المقدار [math]4+x^4[/math] فما قيمة العامل الآخر؟",
    options: [
      "[math]x^2 - 2x + 2[/math]",
      "[math]x^2 - 2x - 2[/math]",
      "[math]x^2 + x + 2[/math]",
      "[math]x^2 - x + 2[/math]"
    ],
    correctAnswerIndex: 0,
    hint: "بإكمال المربع لـ [math]x^4 + 4[/math]، نضيف ونطرح [math]4x^2[/math]: [math](x^4 + 4x^2 + 4) - 4x^2 = (x^2+2)^2 - (2x)^2[/math]. بتحليله كفرق مربعين: [math](x^2 - 2x + 2)(x^2 + 2x + 2)[/math]. إذن العامل الآخر هو [math]x^2 - 2x + 2[/math]."
  },

  // ==========================================
  // UNIT 2 - EVALUATION: تقييم الوحدة الثانية (Page 9)
  // ==========================================
  {
    id: 59,
    unit: 2,
    topic: "تقييم الوحدة الثانية",
    questionText: "إذا كانت كثيرة الحدود ثلاثية الحدود [math]9x^2 + kx + 49[/math] مربعاً كاملاً، فما قيمة المتغير [math]k[/math]؟",
    options: [
      "[math]\\pm 7[/math]",
      "[math]\\pm 21[/math]",
      "[math]\\pm 42[/math]",
      "[math]\\pm 72[/math]"
    ],
    correctAnswerIndex: 2,
    hint: "قانون الحد الأوسط: [math]\\pm 2 \\sqrt{\\text{الحد الأول} \\times \\text{الحد الثالث}} = \\pm 2 \\sqrt{9x^2 \\times 49} = \\pm 2 (3x \\times 7) = \\pm 42x[/math]. إذن [math]k = \\pm 42[/math]."
  },
  {
    id: 60,
    unit: 2,
    topic: "تقييم الوحدة الثانية",
    questionText: "إذا كان التحليل كالتالي: [math]x^2 - 14x + 24 = (x-a)(x-b)[/math] فما قيمة جمع الثابتين [math]a+b[/math]؟",
    options: [
      "[math]-10[/math]",
      "[math]-14[/math]",
      "[math]10[/math]",
      "[math]14[/math]"
    ],
    correctAnswerIndex: 3,
    hint: "نحلل المقدار لضرب قوسين: نبحث عن عددين ضربهما 24 وجمعهما -14، وهما -12 و -2. إذن القوسين هما [math](x-12)(x-2)[/math]. الثوابت تعادل [math]a=12[/math] و [math]b=2[/math]. المجموع: [math]12 + 2 = 14[/math]."
  }
];
