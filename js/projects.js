/* =========================================================
   NETHUM DIGITAL HUB — js/projects.js
   ملف الإعدادات المركزي: كل المشاريع والأقسام والروابط.
   لإضافة مشروع جديد: أضف كائنًا إلى مصفوفة projects بنفس الحقول.

   حقل check لكل رابط:
     live  : فُتح الرابط فعليًا ونجح قبل النشر
     route : مسار hash داخلي في تطبيق، مأخوذ من وصف المشروع ولم يُفحص فرديًا
     repo  : مستودع GitHub مؤكد عبر الـ API
   قاعدة المؤسسة: لا يُكتب في البوابة أي شيء عن وسائل الدفع، ويُكتب فقط «وسيلة الدفع المعتمدة لدى المؤسسة» إن لزم.
   ========================================================= */

window.HUB_DATA = (function () {
  'use strict';

  var SITE = 'https://albeekcoder.github.io/nethum-digital/';
  var ACADEMY = 'https://albeekcoder.github.io/nethum-academy/';
  var GAMES = 'https://albeekcoder.github.io/games/';
  var PUZZLE = 'https://albeekcoder.github.io/puzzle-games/';
  var VERCEL = 'https://puzzle-games-ten.vercel.app/';
  var HUB = 'https://albeekcoder.github.io/nethum-digital-hub/';
  var GH = 'https://github.com/albeekcoder/';
  var PAGES = 'https://albeekcoder.github.io/';
  var INSIDE = 'هاد القسم داخل nethumk.cv نفسه وما إله مسار منشور منفصل.';

  function live(label, url) { return { label: label, url: url, check: 'live' }; }
  function route(label, url) { return { label: label, url: url, check: 'route' }; }
  function repo(name) { return { label: 'مستودع ' + name, url: GH + name, check: 'repo' }; }
  function gameList(pairs) {
    return pairs.map(function (p) { return live(p[0], GAMES + p[1]); });
  }
  function academy(rows) {
    return rows.map(function (r) { return route(r[0], ACADEMY + '#/' + r[1]); });
  }

  /* تطبيق مفرد: بطاقة واحدة بقسم روابط فيه التطبيق ومستودعه */
  function singleApp(cfg) {
    return {
      id: cfg.id,
      name: cfg.name,
      tag: cfg.tag,
      icon: cfg.icon || 'tool',
      status: 'live',
      domain: 'albeekcoder.github.io/' + cfg.repo,
      url: PAGES + cfg.repo + '/',
      desc: cfg.desc,
      sections: [
        {
          id: 'links',
          title: 'التطبيق والمستودع',
          desc: cfg.linkDesc || 'الصفحة تعمل مباشرة، والكود في مستودع مستقل.',
          links: [live(cfg.name, PAGES + cfg.repo + '/'), repo(cfg.repo)]
        }
      ]
    };
  }

  var projects = [
    {
      id: 'nethumk-cv',
      name: 'منظومة نيثوم',
      tag: 'بوابات مترابطة بحساب واحد',
      icon: 'globe',
      status: 'live',
      domain: 'nethumk.cv',
      url: 'https://nethumk.cv',
      desc: 'الواجهة الأم لمنظومة نيثوم الرقمية: وظائف، مساعدات، تدريب مجتمعي، خدمات رقمية، متجر، وبوت تيليغرام، كلها من دومين واحد. المستودع nethumk.cv فيه ملف index.html واحد، والموقع شغّال على الدومين.',
      sections: [
        { id: 'jobs', title: 'بوابة التوظيف', desc: 'وظائف فلسطين وغزة والأردن وعن بعد، مع رفع السيرة الذاتية والتقديم.', links: [], note: INSIDE },
        { id: 'aid', title: 'أخبار المساعدات', desc: 'أخبار المساعدات وخريطة تفاعلية وروابط رسمية لغزة واليمن والدول المنكوبة.', links: [], note: INSIDE },
        { id: 'academy', title: 'الأكاديمية المجتمعية', desc: 'دورات مجانية في البرمجة والويب والأمن السيبراني للشباب العربي.', links: [], note: INSIDE },
        { id: 'services', title: 'الخدمات الرقمية', desc: 'مواقع وتطبيقات وأتمتة بالذكاء الاصطناعي وأمن سيبراني.', links: [], note: INSIDE },
        { id: 'store', title: 'المتجر الرقمي', desc: 'منتجات رقمية وحزم وخدمات بباقات، وتحميل محمي لحسابك بعد تأكيد الطلب.', links: [], note: INSIDE },
        { id: 'demos', title: 'النماذج التجريبية', desc: 'مخزون ومبيعات وفواتير، موارد بشرية ورواتب، CRM ومشاريع، وثلاثة مواقع جاهزة للموبايل، كلها ببيانات وهمية للمعاينة.', links: [], note: INSIDE },
        { id: 'bot', title: 'بوت تيليغرام', desc: 'تنبيهات الوظائف والمساعدات والدورات، وتسجيل الدخول بحساب واحد.', links: [], note: INSIDE },
        { id: 'gallery', title: 'معرض الأعمال', desc: 'ألعاب وتصاميم وتطبيقات ومتجر من إنتاج نيثوم.', links: [], note: INSIDE },
        { id: 'repo', title: 'المستودع', desc: 'المستودع على GitHub فيه ملف واحد: index.html.', links: [repo('nethumk.cv')] }
      ]
    },
    {
      id: 'nethum-digital',
      name: 'موقع نيثوم التعريفي',
      tag: 'موقع ثابت بالعربية والإنجليزية',
      icon: 'layers',
      status: 'live',
      domain: 'albeekcoder.github.io/nethum-digital',
      url: SITE,
      desc: 'الموقع التعريفي لشركة نيثوم الرقمية: الخدمات، التخصصات الـ120، التقنيات، والتواصل. صفحات ثابتة بلا خادم خلفي، منشورة من مستودع nethum-digital.',
      sections: [
        {
          id: 'pages',
          title: 'صفحات الموقع',
          desc: 'الصفحات الأساسية السبع المنشورة والمنقولة فعليًا.',
          links: [
            live('الرئيسية', SITE),
            live('من نحن', SITE + 'about.html'),
            live('الخدمات', SITE + 'services.html'),
            live('التخصصات', SITE + 'specializations.html'),
            live('أعمالنا', SITE + 'portfolio.html'),
            live('التقنيات', SITE + 'technologies.html'),
            live('تواصل', SITE + 'contact.html')
          ]
        },
        {
          id: 'legal',
          title: 'الصفحات القانونية',
          desc: 'سياسة الخصوصية وشروط الاستخدام، محدّثتان في 14 ديسمبر 2026.',
          links: [
            live('سياسة الخصوصية', SITE + 'privacy.html'),
            live('شروط الاستخدام', SITE + 'terms.html')
          ]
        },
        {
          id: 'repo',
          title: 'المستودع',
          desc: 'الكود المنشور: HTML وCSS وJS بدون خطوة بناء، مع دليل استخدام.',
          links: [repo('nethum-digital')]
        }
      ]
    },
    {
      id: 'nethum-academy',
      name: 'أكاديمية نيثوم',
      tag: 'تعليم موبايل أولًا',
      icon: 'book',
      status: 'live',
      domain: 'albeekcoder.github.io/nethum-academy',
      url: ACADEMY,
      desc: 'واجهات أكاديمية تعليمية موبايل أولًا ببيانات تجريبية، مشروع مستقل تمامًا عن الموقع التعريفي. على الكمبيوتر تعرض شاشة منع وتطلب الدخول من الهاتف.',
      sections: [
        {
          id: 'screens',
          title: 'شاشات التطبيق',
          desc: 'تسعة مسارات hash تفتح مباشرة. ومسارا /course/:id و/lesson/:courseId/:lessonId نمطا مسار يحتاجان معرّفًا من بيانات التطبيق، فما لهما رابط ثابت.',
          links: academy([
            ['الرئيسية', 'home'],
            ['الدورات', 'courses'],
            ['لوحة التقدم', 'dashboard'],
            ['الملف الشخصي', 'profile'],
            ['الشهادات', 'certificates'],
            ['الإشعارات', 'notifications'],
            ['تسجيل الدخول', 'login'],
            ['حساب جديد', 'signup'],
            ['البحث', 'search']
          ])
        },
        {
          id: 'repo',
          title: 'المستودع',
          desc: 'index.html مع js/app.js وjs/data.js وملفات التنسيق.',
          links: [repo('nethum-academy')]
        }
      ]
    },
    {
      id: 'games',
      name: 'مكتبة الألعاب',
      tag: '68 لعبة ويب تلعب مباشرة',
      icon: 'gamepad',
      status: 'live',
      domain: 'albeekcoder.github.io/games',
      url: GAMES,
      desc: '68 لعبة ويب مجانية بصفحة فهرسة واحدة، مقسّمة خمس فئات ومصنوعة بملفات HTML مستقلة بدون تسجيل ولا تثبيت.',
      sections: [
        {
          id: 'index',
          title: 'صفحة الفهرس',
          desc: 'صفحة واحدة تعرض كل الألعاب بالفئات وعدد كل فئة.',
          links: [live('فهرس الألعاب', GAMES)]
        },
        {
          id: 'shooting',
          title: 'تصويب',
          desc: '16 لعبة: مركبة تُوجَّه بالإصبع أو الماوس، وألعاب ضغط على الأهداف.',
          links: gameList([
            ['مدمرة الفضاء', 'space-blaster.html'],
            ['غزو الفضائيين', 'alien-invasion.html'],
            ['حامي البحر', 'sea-defender.html'],
            ['صيد الزومبي', 'zombie-shoot.html'],
            ['نار التنين', 'dragon-fire.html'],
            ['مبيد الحشرات', 'bug-buster.html'],
            ['حرب الروبوتات', 'robot-war.html'],
            ['مدفع الحلوى', 'candy-cannon.html'],
            ['نجوم النينجا', 'ninja-stars.html'],
            ['انفجار الجليد', 'ice-blast.html'],
            ['تدريب الرماية', 'target-practice.html'],
            ['فرقعة البالونات', 'balloon-pop.html'],
            ['صيد البط', 'duck-hunt.html'],
            ['فقاعات البحر', 'bubble-shooter-fun.html'],
            ['قطف اليقطين', 'pumpkin-patch.html'],
            ['نجوم السماء', 'star-catcher-tap.html']
          ])
        },
        {
          id: 'arcade',
          title: 'أركيد',
          desc: '12 لعبة: التقاط وتفادي، وضرب الخلد، وقفز بين الأعمدة.',
          links: gameList([
            ['سلة الفواكه', 'fruit-catcher.html'],
            ['جامع العملات', 'coin-collector.html'],
            ['نجوم متساقطة', 'star-fall.html'],
            ['وجبة سريعة', 'food-catch.html'],
            ['مظلة المطر', 'rain-umbrella.html'],
            ['سلة البيض', 'egg-catcher.html'],
            ['اضرب الخلد', 'whack-mole.html'],
            ['اطرد الوحوش', 'whack-monster.html'],
            ['الطائر القافز', 'flappy-bird.html'],
            ['صاروخ الفضاء', 'flappy-rocket.html'],
            ['الثعبان الكلاسيكي', 'snake-classic.html'],
            ['مزرعتي', 'farm-builder.html']
          ])
        },
        {
          id: 'girls',
          title: 'بنات',
          desc: '19 لعبة: ذاكرة وتلوين وتلبيس وتصميم مشاهد.',
          links: gameList([
            ['ذاكرة الأميرات', 'memory-princess.html'],
            ['ذاكرة الحلويات', 'memory-sweets.html'],
            ['ذاكرة الزهور', 'memory-flowers.html'],
            ['مطر الحلوى', 'candy-rain.html'],
            ['باقة الورد', 'flower-garden-catch.html'],
            ['أرنب الجزرة', 'whack-bunny.html'],
            ['كب كيك سريع', 'whack-cupcake.html'],
            ['يونيكورن الأحلام', 'flappy-unicorn.html'],
            ['ثعبان الحلوى', 'snake-candy.html'],
            ['لوحة الرسم', 'paint-colors.html'],
            ['تلوين اليونيكورن', 'paint-unicorn-color.html'],
            ['تلوين الفراشة', 'paint-butterfly-color.html'],
            ['تلبيس الأميرة', 'dress-princess.html'],
            ['أزياء العرض', 'dress-fashion.html'],
            ['مصممة الحديقة', 'garden-designer.html'],
            ['مصممة الكعك', 'cake-designer.html'],
            ['غرفة الأميرة', 'princess-room.html'],
            ['صانعة الحوض', 'aquarium-maker.html'],
            ['سماء الجنيات', 'fairy-sky.html']
          ])
        },
        {
          id: 'edu',
          title: 'تعليمي',
          desc: '19 لعبة: ذاكرة واختبارات ثقافة وسباقات حساب ومشاهد تعليمية.',
          links: gameList([
            ['ذاكرة الحيوانات', 'memory-animals.html'],
            ['ذاكرة الفواكه', 'memory-fruits.html'],
            ['ذاكرة الفضاء', 'memory-space.html'],
            ['ذاكرة المركبات', 'memory-vehicles.html'],
            ['ذاكرة البحر', 'memory-sea.html'],
            ['عواصم العالم', 'quiz-capitals.html'],
            ['عالم الحيوان', 'quiz-animals.html'],
            ['العلوم الممتعة', 'quiz-science.html'],
            ['تعلم الإنجليزية', 'quiz-english.html'],
            ['لغتنا العربية', 'quiz-arabic.html'],
            ['الجغرافيا', 'quiz-geography.html'],
            ['جسم الإنسان', 'quiz-body.html'],
            ['الألوان والأشكال', 'quiz-colors-kids.html'],
            ['رحلة إلى الفضاء', 'quiz-space.html'],
            ['سباق الجمع', 'math-add.html'],
            ['سباق الطرح', 'math-sub.html'],
            ['سباق الضرب', 'math-mul.html'],
            ['سباق القسمة', 'math-div.html'],
            ['محطة الفضاء', 'space-station.html']
          ])
        },
        {
          id: 'puzzle',
          title: 'ألغاز',
          desc: 'لعبتان: ذاكرة متقدمة باثني عشر زوجًا، وأسئلة ثقافة عامة.',
          links: gameList([
            ['ذاكرة متقدمة', 'memory-hard.html'],
            ['معلومات عامة', 'quiz-islamic.html']
          ])
        }
      ]
    },
    {
      id: 'puzzle-games',
      name: 'ألعاب الذكاء',
      tag: 'ثلاث ألعاب منشورة على Vercel',
      icon: 'puzzle',
      status: 'live',
      domain: 'puzzle-games-ten.vercel.app',
      url: VERCEL,
      desc: 'ثلاث ألعاب ذكاء بملفات HTML مفردة: لغز كلمات يتكيف مع أسلوب اللعب، أحجية انزلاقية ضد خصم ذكي، ولغز منطقي يومي. منشورة على Vercel، ونسخة GitHub Pages شغّالة كمان.',
      sections: [
        {
          id: 'games',
          title: 'الألعاب الثلاث',
          desc: 'كل لعبة صفحة مستقلة تعمل بدون تسجيل.',
          links: [
            live('WordMind — لغز الكلمات', PUZZLE + 'word-puzzle.html'),
            live('PixelRace — الأحجية الانزلاقية', PUZZLE + 'sliding-puzzle.html'),
            live('DailyGrid — لغز اليوم', PUZZLE + 'daily-logic.html')
          ]
        },
        {
          id: 'publish',
          title: 'النشر',
          desc: 'رابطان منشوران للفهرس نفسه، كلاهما فُتح ونجح.',
          links: [
            live('الفهرس على Vercel', VERCEL),
            live('الفهرس على GitHub Pages', PUZZLE)
          ]
        },
        {
          id: 'repo',
          title: 'المستودع',
          desc: 'index.html مع ثلاث صفحات ألعاب، بلا أدوات بناء.',
          links: [repo('puzzle-games')]
        }
      ]
    },
    singleApp({
      id: 'spacespot',
      repo: 'spacespot',
      name: 'SpaceSpot',
      tag: 'فرّق بين الصورتين في الفضاء',
      icon: 'rocket',
      desc: 'لعبة فروقات من خمس مراحل في أجواء الفضاء، ورسومها تُولَّد برمجيًا داخل الصفحة بدون ملفات صور.'
    }),
    singleApp({
      id: 'oceanspot',
      repo: 'oceanspot',
      name: 'OceanSpot',
      tag: 'فرّق بين الصورتين تحت البحر',
      icon: 'spark',
      desc: 'لعبة فروقات من خمس مراحل في أعماق المحيط، برسوم تُولَّد برمجيًا.'
    }),
    singleApp({
      id: 'forestfind',
      repo: 'forestfind',
      name: 'ForestFind',
      tag: 'فرّق بين الصورتين في الغابة',
      icon: 'spark',
      desc: 'لعبة فروقات من خمس مراحل في الغابة، برسوم تُولَّد برمجيًا.'
    }),
    singleApp({
      id: 'citynights',
      repo: 'citynights',
      name: 'CityNights',
      tag: 'فرّق بين الصورتين ليلًا',
      icon: 'spark',
      desc: 'لعبة فروقات من خمس مراحل في شوارع المدينة ليلًا، برسوم تُولَّد برمجيًا.'
    }),
    singleApp({
      id: 'pixelsynth',
      repo: 'pixelsynth',
      name: 'PixelSynth',
      tag: 'ارسم إيقاعًا واسمعه',
      icon: 'tool',
      desc: 'مسجّل إيقاعات على شبكة: الصفوف نوتات والأعمدة ضربات، مع تشغيل وتكرار وتوليد فكرة، وكل شيء في ملف واحد.'
    }),
    singleApp({
      id: 'paletteforge',
      repo: 'paletteforge',
      name: 'PaletteForge',
      tag: 'لوحات ألوان متناغمة',
      icon: 'tool',
      desc: 'مولّد لوحات ألوان بقواعد تناغم: متناظرة ومتكاملة وثلاثية وأحادية، مع قفل الألوان المفضلة وتصدير CSS.'
    }),
    singleApp({
      id: 'typetest',
      repo: 'typetest',
      name: 'TypeDash',
      tag: 'اختبار سرعة الكتابة',
      icon: 'tool',
      desc: 'اختبار سرعة كتابة يقيس الكلمات في الدقيقة والدقة، ويحفظ أفضل نتيجة على المتصفح.'
    }),
    singleApp({
      id: 'focusflow',
      repo: 'focusflow',
      name: 'FocusFlow',
      tag: 'مؤقت عمل عميق',
      icon: 'clock',
      desc: 'مؤقت بومودورو: جلسة تركيز وراحة وأخذ استراحة، مع عدد الجلسات ودقائق التركيز وسلسلة الأيام.'
    }),
    singleApp({
      id: 'invoicecraft',
      repo: 'invoicecraft',
      name: 'InvoiceCraft',
      tag: 'فواتير من المتصفح',
      icon: 'tool',
      desc: 'منشئ فواتير يعمل في الصفحة: بيانات الطرفين وبنود بكمية وسعر وضريبة، ثم تنزيل أو طباعة PDF وحفظ مسودة.'
    }),
    {
      id: 'al-zaytoun-media-network',
      name: 'شبكة الزيتون الإعلامية',
      tag: 'تحت الإنشاء',
      icon: 'rocket',
      status: 'soon',
      domain: 'github.com/albeekcoder/al-zaytoun-media-network',
      url: null,
      desc: 'شبكة إعلامية عربية مع لعبة HTML5 أصلية. المستودع موجود لكن ما فيه أي ملف، وفيه مسألة مفتوحة واحدة، فما له صفحات منشورة بعد.',
      sections: [
        {
          id: 'state',
          title: 'الحالة',
          desc: 'المستودع فاضي بلا ملفات ولا نشر على GitHub Pages، فما في أي رابط صفحة يُدرج.',
          links: [],
          note: 'يُحدَّث القسم لما تُرفع الملفات وتنشر الصفحة.'
        }
      ]
    },
    {
      id: 'hub',
      name: 'بوابة نيثوم الرقمية',
      tag: 'هذه الصفحة',
      icon: 'grid',
      status: 'live',
      domain: 'albeekcoder.github.io/nethum-digital-hub',
      url: HUB,
      desc: 'البوابة المركزية التي تجمع كل المشاريع في مكان واحد، مع بحث وفلترة ومفضلة وسجل آخر ما فُتح. بيانات المشاريع كلها في ملف واحد: js/projects.js.',
      sections: [
        {
          id: 'self',
          title: 'البوابة',
          desc: 'React 18 UMD وhtm من CDN، بدون خطوة بناء، ومنشورة كصفحة ثابتة على GitHub Pages.',
          links: [live('Nethum Digital Hub', HUB)]
        },
        {
          id: 'repo',
          title: 'المستودع',
          desc: 'index.html + css/hub.css + js/projects.js + js/app.js + README.md.',
          links: [repo('nethum-digital-hub')]
        }
      ]
    }
  ];

  var soon = [
    {
      title: 'KUNLUN',
      status: 'dev',
      desc: 'مشروع قيد التطوير، وما له مستودع على حساب albeekcoder بعد، فما له أي رابط.'
    },
    {
      title: 'دعم الكمبيوتر في أكاديمية نيثوم',
      status: 'soon',
      desc: 'الأكاديمية اليوم تعرض شاشة منع على الكمبيوتر وتعمل على الهاتف فقط.'
    },
    {
      title: 'أول عمل في صفحة أعمالنا',
      status: 'soon',
      desc: 'الصفحة جاهزة وتنتظر أول مشروع يُنشر بموافقة صاحبه.'
    }
  ];

  return {
    brand: 'NETHUM DIGITAL',
    tagline: 'عالم رقمي واحد، ومشاريع بلا حدود',
    updated: '14 ديسمبر 2026',
    projects: projects,
    soon: soon
  };
})();
