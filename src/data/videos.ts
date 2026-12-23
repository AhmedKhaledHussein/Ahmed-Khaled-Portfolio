/**
 * Everything promised in the videos. Each entry becomes a page at /videos/<slug>, a card on
 * /videos and a set of ready replies on /videos/replies.
 *
 * To add a video: add an object at the top of the list, then put its cover at
 * public/images/videos/<slug>.webp (9:16) and <slug>-og.jpg (1200×630, the link preview).
 * Give it a "shots" block too: one picture of the app and one of its website.
 */
export type VideoBlock =
  | { type: "links"; title: string; items: { name: string; url: string; note: string }[] }
  | { type: "shots"; title: string; items: VideoShot[] }
  | { type: "steps"; title: string; items: string[] }
  | { type: "table"; title: string; rows: [string, string][] }
  | { type: "github"; title: string; body: string }
  | { type: "copy"; title: string; body: string; text: string }
  | { type: "fixes"; title: string; body: string; items: VideoFix[] }
  | { type: "note"; title: string; body: string };

/** A picture in public/images/videos. It opens `url`, or the picture itself when there is none. */
export type VideoShot = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  url?: string;
};

export type VideoFix = {
  /** Picture in public/images/videos, 720×647. */
  image: string;
  title: string;
  why: string;
  how: string;
  code: string;
  prompt: string;
};

export type VideoEntry = {
  slug: string;
  /** The page is off the live site until this moment, half an hour before the first post. */
  opensAt: string;
  /** The word people write in the comments. */
  keyword: string;
  title: string;
  lead: string;
  /** Link to the published video. Leave it out until the video is live. */
  watch?: string;
  blocks: VideoBlock[];
  /** What to send. {link} becomes the address of the video's page. */
  message: string;
};

export const videos: VideoEntry[] = [
  {
    slug: "github",
    opensAt: "2026-12-24T18:30:00+02:00",
    keyword: "جيت هاب",
    title: "خدعتين في لينك GitHub",
    lead: "غيّر كلمة hub في لينك أي مشروع، وهتاخد رسمة للمشروع أو الكود كله في صفحة واحدة.",
    message:
      "أهلًا! 👋\nدي الأداتين اللي في فيديو GitHub، ومعاهم خانة تحط فيها لينك مشروعك وتطلعلك اللينكين جاهزين:\n{link}\n\nلو جرّبتها على مشروع قولي النتيجة طلعت إزاي.",
    blocks: [
      {
        type: "github",
        title: "جرّبها على مشروعك",
        body: "حط لينك أي مشروع Public من GitHub.",
      },
      {
        type: "links",
        title: "الأداتين",
        items: [
          {
            name: "GitDiagram",
            url: "https://gitdiagram.com",
            note: "يرسملك المشروع كخريطة. دوس على أي مربع يفتحلك الملف بتاعه.",
          },
          {
            name: "Gitingest",
            url: "https://gitingest.com",
            note: "يجمعلك ملخص وشجرة الفولدرات وكود الملفات كنص واحد تنسخه.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكلهم إيه؟",
        items: [
          {
            file: "gitdiagram-app",
            width: 1280,
            height: 800,
            alt: "خريطة مشروع nanoGPT مرسومة في GitDiagram",
            caption: "GitDiagram: مشروع nanoGPT بعد ما اترسم",
            url: "https://gitdiagram.com/karpathy/nanogpt",
          },
          {
            file: "gitdiagram-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع GitDiagram",
            caption: "موقع GitDiagram",
            url: "https://gitdiagram.com",
          },
          {
            file: "gitingest-app",
            width: 1280,
            height: 800,
            alt: "ملخص وشجرة ملفات وكود مشروع nanoGPT في Gitingest",
            caption: "Gitingest: نفس المشروع كنص جاهز للنسخ",
            url: "https://gitingest.com/karpathy/nanoGPT",
          },
          {
            file: "gitingest-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع Gitingest",
            caption: "موقع Gitingest",
            url: "https://gitingest.com",
          },
        ],
      },
      {
        type: "steps",
        title: "من غير ما تدخل أي موقع",
        items: [
          "افتح المشروع على GitHub.",
          "في اللينك، بدّل hub بـ diagram عشان الرسمة، أو بـ ingest عشان النص.",
          "دوس Enter.",
        ],
      },
      {
        type: "copy",
        title: "اكتب إيه للـ AI بعد ما تنسخ النص؟",
        body: "الصق ده الأول، وبعده النص اللي نسخته من Gitingest.",
        text: "ده كود مشروع كامل. اشرحهولي كأني أول يوم ليا فيه:\n1) المشروع بيعمل إيه في سطرين؟\n2) إيه أهم 5 ملفات، وكل واحد دوره إيه؟\n3) لما المستخدم يعمل أهم خطوة في المشروع، الكود بيمشي إزاي من البداية للنهاية؟\n4) لو عايز أعدّل فيه، أبدأ منين؟\nاعتمد على الكود اللي قدامك بس، ولو حاجة مش موجودة قول إنها مش موجودة.",
      },
      {
        type: "note",
        title: "خد بالك",
        body: "الطريقة دي بتشتغل على طول مع المشاريع الـ Public. المشاريع الـ Private محتاجة GitHub token، وماتبعتش كود شغلك لأي أداة من غير إذن.",
      },
    ],
  },
  {
    slug: "speed",
    opensAt: "2026-12-30T18:30:00+02:00",
    keyword: "سرعة",
    title: "12 حل يسرّعوا تطبيقك",
    lead: "كل حل بالسبب والكود، ومعاه رسالة جاهزة تديها لـ Claude أو أي AI بيشتغل على مشروعك.",
    message:
      "أهلًا! 👋\nدي الـ12 حل كلهم، كل واحد بالكود ورسالة جاهزة تنسخها لـ Claude:\n{link}\n\nامشي عليهم واحد واحد، وقيس السرعة بعد كل واحد.",
    blocks: [
      {
        type: "steps",
        title: "قبل ما تبدأ",
        items: [
          "افتح موقعك في Chrome، وشغّل Lighthouse من DevTools، واكتب الرقم عندك.",
          "نفّذ حل واحد بس، وجرّب إن كل حاجة لسه شغالة.",
          "قيس تاني. لو مفيش فرق، انقل على اللي بعده.",
        ],
      },
      {
        type: "shots",
        title: "قيس سرعة موقعك من هنا",
        items: [
          {
            file: "pagespeed-site",
            width: 1280,
            height: 560,
            alt: "الصفحة الرئيسية لموقع PageSpeed Insights",
            caption: "PageSpeed Insights من Google: حط لينك موقعك ودوس Analyze",
            url: "https://pagespeed.web.dev",
          },
        ],
      },
      {
        type: "fixes",
        title: "الحلول",
        body: "دوس على أي حل عشان تشوف الكود والرسالة.",
        items: [
          {
            image: "speed-1",
            title: "اعرض هيكل الصفحة وهي بتحمّل",
            why: "الشاشة الفاضية بتحسّس المستخدم إن التطبيق واقف.",
            how: "اعرض مربعات بنفس مقاس المحتوى لحد ما البيانات توصل، عشان الصفحة ماتتنططش.",
            code: "<Suspense fallback={<ProductSkeleton />}>\n  <Product id={id} />\n</Suspense>",
            prompt:
              "دوّر في المشروع على كل صفحة بتعرض شاشة فاضية أو spinner وهي بتحمّل بيانات. اعمل لكل واحدة skeleton بنفس مقاسات المحتوى النهائي عشان مايحصلش layout shift. وريني القايمة الأول قبل ما تعدّل.",
          },
          {
            image: "speed-2",
            title: "حوّل صورك لـ WebP",
            why: "الصور غالبًا أتقل حاجة في الصفحة، وWebP بيطلع أخف في أغلب الحالات بنفس الشكل.",
            how: "حوّل الصور، وصغّر مقاسها للمقاس اللي بتتعرض بيه فعلًا.",
            code: "cwebp -q 80 photo.png -o photo.webp",
            prompt:
              "اطلعلي بكل الصور في المشروع اللي أكبر من 100KB، ومقاس كل صورة مقابل المقاس اللي بتتعرض بيه. حوّلها لـ WebP بجودة 80 وبالمقاس المناسب، وعدّل اللينكات في الكود. سيب الصور الأصلية زي ما هي لحد ما أراجع.",
          },
          {
            image: "speed-3",
            title: "ماتبعتش نفس الطلب مرتين",
            why: "لو الهيدر والبروفايل والقايمة محتاجين نفس البيانات، طلب واحد كفاية.",
            how: "استخدم مكتبة بتشارك النتيجة، زي TanStack Query، بنفس الـ queryKey في كل مكان.",
            code: 'const useUser = () =>\n  useQuery({\n    queryKey: ["user"],\n    queryFn: fetchUser,\n    staleTime: 60_000,\n  });',
            prompt:
              "دوّر على أي طلب API بيتبعت أكتر من مرة في نفس الصفحة لنفس البيانات. وحّدهم في hook واحد بيشارك النتيجة، وقولي كل طلب كان بيتبعت كام مرة وبقى كام.",
          },
          {
            image: "speed-4",
            title: "في البحث، استنى المستخدم يخلّص كتابة",
            why: "من غير انتظار، كل حرف بيبعت طلب جديد للسيرفر.",
            how: "استنى حوالي 300ms بعد آخر حرف، وبعدها ابعت طلب واحد.",
            code: "useEffect(() => {\n  const id = setTimeout(() => search(text), 300);\n  return () => clearTimeout(id);\n}, [text]);",
            prompt:
              "لاقي كل خانة بحث أو فلتر بتبعت طلب مع كل حرف. ضيف debounce بـ 300ms، والغي الطلب القديم لما طلب جديد يتبعت عشان النتايج ماتتلخبطش.",
          },
          {
            image: "speed-5",
            title: "قسّم النتايج صفحات",
            why: "محدش هيقرا 10,000 صف، بس الكل هيستنى تحميلهم.",
            how: "هات 20 نتيجة في المرة، وكمّل من عند آخر واحدة وصلتلها.",
            code: "SELECT id, title\nFROM posts\nWHERE id < $1\nORDER BY id DESC\nLIMIT 20;",
            prompt:
              "دوّر على كل endpoint أو query بيرجّع قايمة من غير LIMIT. ضيف cursor pagination بـ 20 عنصر في الصفحة، وعدّل الواجهة تحمّل الباقي عند الحاجة.",
          },
          {
            image: "speed-6",
            title: "حط ملفاتك على CDN",
            why: "الملف بينزل من أقرب سيرفر للمستخدم بدل ما يلف نص الكوكب.",
            how: "لو موقعك على Vercel أو Cloudflare أو Netlify، الملفات الثابتة على CDN بالفعل. راجع الـ cache بس.",
            code: "Cache-Control: public, max-age=31536000, immutable",
            prompt:
              "راجع الملفات الثابتة (JS وCSS وصور وخطوط): بتتقدّم من CDN ولا من السيرفر؟ واظبط Cache-Control لسنة على الملفات اللي في اسمها hash بس، وسيب الـ HTML من غير cache طويل.",
          },
          {
            image: "speed-7",
            title: "اسأل الداتابيز مرة واحدة",
            why: "query جوه loop معناها 100 مستخدم = 100 رحلة للداتابيز.",
            how: "اجمع الـ ids وهاتهم في query واحدة. المشكلة دي اسمها N+1.",
            code: "SELECT *\nFROM posts\nWHERE user_id IN (1, 2, 3);",
            prompt:
              "دوّر على مشاكل N+1: أي query أو استدعاء ORM جوه loop أو map. حوّل كل واحدة لـ query واحدة بـ IN أو JOIN، وقولي عدد الـ queries قبل وبعد.",
          },
          {
            image: "speed-8",
            title: "فعّل ضغط Brotli",
            why: "بيصغّر الـ HTML والـ CSS والـ JS قبل ما ينزلوا، وغالبًا أحسن من GZIP.",
            how: "اعرف الأول هو شغال ولا لأ. لو الأمر ده رجّعلك br يبقى تمام.",
            code: 'curl -s -o /dev/null -D - \\\n  -H "Accept-Encoding: br" \\\n  https://your-site.com | grep -i content-encoding',
            prompt:
              "راجع إعدادات السيرفر أو الاستضافة وشوف ضغط Brotli شغال على HTML وCSS وJS وJSON ولا لأ. فعّله مع GZIP كبديل، وماتضغطش الصور والفيديوهات لأنها مضغوطة أصلًا.",
          },
          {
            image: "speed-9",
            title: "خزّن اللي بيتقري كتير في Redis",
            why: "البيانات اللي بتتقري كتير وبتتغير قليل مش محتاجة تروح للداتابيز كل مرة.",
            how: "دوّر في Redis الأول. لو مش موجودة، هاتها من الداتابيز وخزّنها لمدة قصيرة.",
            code: 'const hit = await redis.get("top");\nif (hit) return JSON.parse(hit);\n\nconst top = await db.getTopProducts();\nawait redis.set("top", JSON.stringify(top), "EX", 60);\nreturn top;',
            prompt:
              "حددلي أكتر queries بتتكرر وبياناتها بتتغير قليل. اقترح إيه يتخزن في Redis ولمدة قد إيه، وإمتى الـ cache يتمسح لما البيانات تتغير. ماتخزنش بيانات خاصة بمستخدم في مفتاح مشترك.",
          },
          {
            image: "speed-10",
            title: "امسح المكتبات اللي مش بتستخدمها",
            why: "كل مكتبة زيادة ممكن تزوّد الكود اللي بينزل ويشتغل على موبايل المستخدم.",
            how: "شغّل knip، هيطلعلك المكتبات والملفات اللي مش مستخدمة. راجعها قبل ما تمسح.",
            code: "npx knip",
            prompt:
              "شغّل knip وطلعلي المكتبات غير المستخدمة، وأكبر المكتبات في الـ bundle، وبديل أخف لكل واحدة لو موجود. استنى موافقتي قبل ما تمسح، وشغّل الـ build بعدها.",
          },
          {
            image: "speed-11",
            title: "حمّل الصور لما المستخدم ينزلّها",
            why: "الصور اللي تحت مش لازم تنزل قبل ما حد يوصلها.",
            how: "ضيف loading=lazy للصور اللي تحت، وسيب أول صورة في الصفحة تحمّل عادي.",
            code: '<img\n  src="photo.webp"\n  loading="lazy"\n  width="800"\n  height="600"\n  alt="..."\n/>',
            prompt:
              "ضيف loading=lazy وwidth وheight لكل الصور اللي مش بتظهر أول ما الصفحة تفتح. الصورة الرئيسية فوق سيبها من غير lazy وضيفلها fetchpriority=high.",
          },
          {
            image: "speed-12",
            title: "ضيف Index للحقول اللي بتدوّر بيها",
            why: "من غير Index، الداتابيز ممكن تقرا الجدول كله عشان تلاقي صف واحد.",
            how: "ضيفه للحقول اللي في WHERE وJOIN وORDER BY بس، لأن كل Index بيبطّأ الكتابة شوية. الكود ده لـ PostgreSQL.",
            code: "CREATE INDEX CONCURRENTLY idx_users_email\nON users (email);\n\nEXPLAIN ANALYZE\nSELECT * FROM users WHERE email = 'a@b.com';",
            prompt:
              "راجع كل الـ queries وشوف أنهي حقول في WHERE وJOIN وORDER BY من غير index. اقترح الـ indexes المهمة بس، ووريني EXPLAIN ANALYZE قبل وبعد. اعملها في migration وماتشغلهاش على الـ production.",
          },
        ],
      },
      {
        type: "note",
        title: "آخر خطوة",
        body: "جرّب على موبايل ضعيف ونت بطيء. من DevTools في Chrome، افتح Network واختار 3G، ومن Performance بطّأ المعالج. لو مشي كويس هنا، هيمشي عند الكل.",
      },
    ],
  },
  {
    slug: "brink",
    opensAt: "2026-12-28T18:30:00+02:00",
    keyword: "ماك",
    title: "Brink: زراير مخفية في التراك باد",
    lead: "برنامج مجاني للماك بيحوّل حواف التراك باد لأزرار صوت وسطوع وإضاءة كيبورد.",
    message:
      "أهلًا! 👋\nده برنامج Brink اللي في الفيديو، مجاني. هنا لينك التحميل وطريقة التشغيل وكل الحركات:\n{link}\n\nأول ما تفتحه هيطلب إذن Accessibility، والسبب مكتوب في الصفحة.",
    blocks: [
      {
        type: "links",
        title: "التحميل",
        items: [
          {
            name: "موقع Brink الرسمي",
            url: "https://zerowing.in/brink/",
            note: "مجاني من غير حساب. محتاج macOS 13 أو أحدث، وبيشتغل على Apple silicon وIntel.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكل البرنامج والموقع",
        items: [
          {
            file: "brink-app",
            width: 1000,
            height: 915,
            alt: "لوحة Brink وفيها مستوى الصوت والسطوع وصفحة الإعدادات",
            caption: "لوحة البرنامج والإعدادات، زي ما هي معروضة في موقعهم",
          },
          {
            file: "brink-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع Brink",
            caption: "موقع Brink الرسمي",
            url: "https://zerowing.in/brink/",
          },
        ],
      },
      {
        type: "steps",
        title: "التشغيل",
        items: [
          "نزّل الملف من الموقع الرسمي، وافتحه، واسحب Brink لفولدر Applications.",
          "افتح البرنامج ووافق على إذن Accessibility لما يطلبه.",
          "حرّك صباعك على حافة التراك باد اليمين. الصوت هيتغير.",
        ],
      },
      {
        type: "table",
        title: "الحركات",
        rows: [
          ["الحافة اليمين", "الصوت"],
          ["الحافة الشمال", "سطوع الشاشة"],
          ["الحافة اللي فوق", "إضاءة الكيبورد"],
          ["الحافة اللي تحت", "الأغنية اللي بعدها أو قبلها"],
          ["دوستين على الركن اليمين فوق", "كتم الصوت"],
          ["باقي الأركان", "إنت اللي بتختار: قفل الجهاز أو Mission Control وغيرهم"],
        ],
      },
      {
        type: "note",
        title: "ليه بيطلب إذن Accessibility؟",
        body: "عشان يغيّر الصوت والسطوع ويثبّت الماوس وإنت بتحرّك صباعك. وحسب موقعهم، مفيش بيانات بتخرج من جهازك.",
      },
    ],
  },
  {
    slug: "tendedero",
    opensAt: "2027-01-02T18:30:00+02:00",
    keyword: "حبل",
    title: "Tendedero: حبل غسيل للسكرين شوت",
    lead: "برنامج مجاني ومفتوح المصدر للماك، بيعلّق كل سكرين شوت وأي حاجة تنسخها على حبل فوق الشاشة.",
    message:
      "أهلًا! 👋\nده برنامج Tendedero اللي في الفيديو، مجاني ومفتوح المصدر. هنا لينك التحميل وكل الحركات والاختصارات:\n{link}\n\nوفي الموقع بتاعهم نسخة تجرّبها من المتصفح قبل ما تنزّله.",
    blocks: [
      {
        type: "links",
        title: "التحميل",
        items: [
          {
            name: "موقع Tendedero الرسمي",
            url: "https://tendedero.app/",
            note: "محتاج macOS 14 أو أحدث. تقدر تجرّبه في الصفحة نفسها قبل التحميل.",
          },
          {
            name: "الكود على GitHub",
            url: "https://github.com/alejandrobujan/tendedero",
            note: "مفتوح المصدر برخصة MIT.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكل البرنامج والموقع",
        items: [
          {
            file: "tendedero-app",
            width: 1280,
            height: 683,
            alt: "رسم توضيحي من Tendedero: ملاحظة وصورتين متعلّقين بمشابك على حبل تحت شريط القوايم",
            caption: "فكرة البرنامج، من الصور الرسمية بتاعتهم",
          },
          {
            file: "tendedero-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع Tendedero وفوقها سكرين شوتس متعلّقة على الحبل",
            caption: "موقع Tendedero الرسمي. الحبل اللي فوق شغال وتقدر تجرّبه",
            url: "https://tendedero.app/",
          },
        ],
      },
      {
        type: "steps",
        title: "أول استخدام",
        items: [
          "نزّله من الموقع الرسمي وافتحه.",
          "خد سكرين شوت عادي، هتتعلّق على الحبل لوحدها.",
          "وقّف الماوس في نص شريط القوايم فوق، والحبل هينزلك.",
        ],
      },
      {
        type: "table",
        title: "الحركات والاختصارات",
        rows: [
          ["دوسة واحدة", "نسخ"],
          ["دوسة مطوّلة", "الرسم والكتابة على الصورة"],
          ["دوستين", "فتح في Preview"],
          ["سحب لأي برنامج", "إرسال نسخة، والأصل يفضل متعلّق"],
          ["⌃ ⌥ T", "إظهار الحبل أو إخفاؤه"],
          ["⌃ ⌥ F", "البحث في كل اللي متعلّق"],
        ],
      },
    ],
  },
];

/** Checked on every visit, so a page opens by itself. The development server shows them all. */
export const isLive = (video: VideoEntry) =>
  import.meta.env.DEV || Date.now() >= Date.parse(video.opensAt);
export const findVideo = (slug: string) =>
  videos.find((video) => video.slug === slug && isLive(video));
export const videoPath = (slug: string) => `/videos/${slug}`;
export const videoCover = (slug: string) => `/images/videos/${slug}.webp`;
export const videoShot = (file: string) => `/images/videos/${file}.webp`;
export const videoPreview = (slug: string) => `/images/videos/${slug}-og.jpg`;
