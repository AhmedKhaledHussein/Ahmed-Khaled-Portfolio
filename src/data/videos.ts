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
  | { type: "copy"; title: string; body: string; text: string; command?: true }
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
  /** Picture in public/images/videos, 720×647 unless imageHeight says otherwise. */
  image: string;
  imageHeight?: number;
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
    slug: "reactbits",
    opensAt: "2027-01-12T18:30:00+02:00",
    keyword: "حركة",
    title: "أحلى 10 حركات من React Bits",
    lead: "كل حركة بصورتها وأمر التركيب، ومعاها رسالة جاهزة تخلّي Claude يركّبها في مشروعك.",
    message:
      "أهلًا! 👋\nدي أحلى 10 حركات من فيديو React Bits، كل واحدة بأمر التركيب ورسالة جاهزة لـ Claude:\n{link}\n\nابدأ بواحدة بس في أول الصفحة، وشوف الفرق.",
    blocks: [
      {
        type: "links",
        title: "الموقع",
        items: [
          {
            name: "React Bits",
            url: "https://reactbits.dev",
            note: "أكتر من 200 حركة ومكوّن مجاني. جرّب كل حركة وغيّر ألوانها قبل ما تنسخها.",
          },
          {
            name: "الكود على GitHub",
            url: "https://github.com/DavidHDev/react-bits",
            note: "الكود والرخصة كاملة.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكل الموقع",
        items: [
          {
            file: "reactbits-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع React Bits",
            caption: "موقع React Bits",
            url: "https://reactbits.dev",
          },
        ],
      },
      {
        type: "steps",
        title: "التركيب",
        items: [
          "لازم يكون عندك مشروع React. الأوامر هنا لنسخة TypeScript وTailwind.",
          "لو أول مرة تستخدم shadcn في المشروع، شغّل npx shadcn@latest init الأول.",
          "انسخ أمر الحركة وشغّله في فولدر المشروع. الملف هينزل جوّه الـ components.",
          "مش شغّال بـ TypeScript أو Tailwind؟ غيّر آخر الأمر: JS بدل TS، وCSS بدل TW.",
        ],
      },
      {
        type: "fixes",
        title: "الحركات",
        body: "دوس على أي حركة عشان تشوف شكلها وأمر التركيب والرسالة.",
        items: [
          {
            image: "reactbits-splittext",
            imageHeight: 302,
            title: "SplitText",
            why: "العنوان بيظهر حرف حرف.",
            how: "استخدمه للعنوان الرئيسي بس. مع العربي، قسّم بالكلمات مش بالحروف، عشان الحروف ماتتفكش من بعض.",
            code: "npx shadcn@latest add @react-bits/SplitText-TS-TW",
            prompt:
              "ركّب SplitText من React Bits بالأمر ده: npx shadcn@latest add @react-bits/SplitText-TS-TW\nاستخدمه على العنوان الرئيسي في أول الصفحة بس. لو العنوان عربي، قسّم بالكلمات مش بالحروف. اقرا الـ props من الملف اللي نزل، ووقّف الحركة للي مفعّل prefers-reduced-motion.",
          },
          {
            image: "reactbits-blurtext",
            imageHeight: 302,
            title: "BlurText",
            why: "الكلام بيبدأ مغبّش وبيوضح واحدة واحدة.",
            how: "حلو للجملة اللي تحت العنوان. خليه بالكلمات مع العربي.",
            code: "npx shadcn@latest add @react-bits/BlurText-TS-TW",
            prompt:
              "ركّب BlurText من React Bits بالأمر ده: npx shadcn@latest add @react-bits/BlurText-TS-TW\nاستخدمه على الجملة اللي تحت العنوان الرئيسي، بالكلمات مش بالحروف. اقرا الـ props من الملف اللي نزل، وخلي الكلام يظهر مرة واحدة بس.",
          },
          {
            image: "reactbits-shinytext",
            imageHeight: 302,
            title: "ShinyText",
            why: "لمعة بتعدّي على الكلام.",
            how: "حطها على كلمة صغيرة زي «جديد» أو «عرض»، مش على فقرة كاملة.",
            code: "npx shadcn@latest add @react-bits/ShinyText-TS-TW",
            prompt:
              "ركّب ShinyText من React Bits بالأمر ده: npx shadcn@latest add @react-bits/ShinyText-TS-TW\nاستخدمه على الـ badge الصغير اللي فوق العنوان، بلون البراند بتاعي، وبسرعة هادية. اتأكد إن الكلام يفضل مقروء طول الحركة.",
          },
          {
            image: "reactbits-countup",
            imageHeight: 302,
            title: "CountUp",
            why: "الرقم بيعدّ لحد ما يوصل لقيمته.",
            how: "للأرقام الحقيقية عندك، زي عدد العملاء أو المشاريع.",
            code: "npx shadcn@latest add @react-bits/CountUp-TS-TW",
            prompt:
              "ركّب CountUp من React Bits بالأمر ده: npx shadcn@latest add @react-bits/CountUp-TS-TW\nاستخدمه على الأرقام الموجودة في قسم الإحصائيات، ويبدأ العدّ لما القسم يظهر على الشاشة. ماتغيّرش أي رقم ولا تألّف أرقام جديدة.",
          },
          {
            image: "reactbits-aurora",
            imageHeight: 302,
            title: "Aurora",
            why: "خلفية ألوانها بتتحرّك زي الشفق.",
            how: "حطها ورا أول قسم بس، واختار 3 ألوان من البراند بتاعك.",
            code: "npx shadcn@latest add @react-bits/Aurora-TS-TW",
            prompt:
              "ركّب Aurora من React Bits بالأمر ده: npx shadcn@latest add @react-bits/Aurora-TS-TW\nحطها خلفية لأول قسم في الصفحة بألوان البراند بتاعي، ورا المحتوى ومن غير ما تمنع الضغط على الزراير. حمّلها lazy، واعرض لون ثابت للي مفعّل prefers-reduced-motion.",
          },
          {
            image: "reactbits-threads",
            imageHeight: 302,
            title: "Threads",
            why: "خيوط بتتموّج في الخلفية.",
            how: "أهدى من Aurora، وبتليق على الخلفيات الغامقة.",
            code: "npx shadcn@latest add @react-bits/Threads-TS-TW",
            prompt:
              "ركّب Threads من React Bits بالأمر ده: npx shadcn@latest add @react-bits/Threads-TS-TW\nحطها خلفية لقسم واحد بلون البراند، واتأكد إن الكلام اللي فوقها مقروء. وقّف الحركة لما القسم يخرج من الشاشة.",
          },
          {
            image: "reactbits-tiltedcard",
            imageHeight: 302,
            title: "TiltedCard",
            why: "كارت بيميل مع الماوس.",
            how: "لصور المشاريع أو المنتجات. على الموبايل مفيش ماوس، فخلي الكارت واضح وهو ثابت.",
            code: "npx shadcn@latest add @react-bits/TiltedCard-TS-TW",
            prompt:
              "ركّب TiltedCard من React Bits بالأمر ده: npx shadcn@latest add @react-bits/TiltedCard-TS-TW\nاستخدمه لصور المشاريع في موقعي، بميل بسيط. على شاشات اللمس اعرض الكارت ثابت، وخلي اللينكات شغالة من الكيبورد.",
          },
          {
            image: "reactbits-spotlightcard",
            imageHeight: 302,
            title: "SpotlightCard",
            why: "نور خفيف بيمشي ورا الماوس جوّه الكارت.",
            how: "مناسب لكروت المميزات أو الأسعار.",
            code: "npx shadcn@latest add @react-bits/SpotlightCard-TS-TW",
            prompt:
              "ركّب SpotlightCard من React Bits بالأمر ده: npx shadcn@latest add @react-bits/SpotlightCard-TS-TW\nحوّل كروت المميزات عندي ليه من غير ما تغيّر المحتوى، ولون النور يبقى لون البراند بشفافية خفيفة.",
          },
          {
            image: "reactbits-magnet",
            imageHeight: 302,
            title: "Magnet",
            why: "الزرار بيقرّب من الماوس كأنه مغناطيس.",
            how: "استخدمه لزرار واحد مهم في الصفحة.",
            code: "npx shadcn@latest add @react-bits/Magnet-TS-TW",
            prompt:
              "ركّب Magnet من React Bits بالأمر ده: npx shadcn@latest add @react-bits/Magnet-TS-TW\nلفّ بيه الزرار الأساسي في أول الصفحة بس، بحركة خفيفة. اتأكد إن الضغط عليه شغّال من الماوس والكيبورد واللمس.",
          },
          {
            image: "reactbits-dock",
            imageHeight: 302,
            title: "Dock",
            why: "شريط أيقونات بيكبر زي بتاع الماك.",
            how: "حلو لبورتفوليو أو لوحة تحكم. لو حطيته قايمة أساسية، اكتب اسم كل أيقونة.",
            code: "npx shadcn@latest add @react-bits/Dock-TS-TW",
            prompt:
              "ركّب Dock من React Bits بالأمر ده: npx shadcn@latest add @react-bits/Dock-TS-TW\nاعمل بيه شريط تنقّل بأقسام موقعي، وكل أيقونة ليها اسم واضح وaria-label. على الموبايل اعرض قايمة عادية بدل التكبير.",
          },
        ],
      },
      {
        type: "note",
        title: "خد بالك",
        body: "حركة أو اتنين في الصفحة كفاية، الكتير بيتقّل الموقع وبيشتّت. وتقدر تستخدمها في شغل العملاء، بس الرخصة بتمنع إنك تبيع الحركات نفسها.",
      },
    ],
  },
  {
    slug: "dot",
    opensAt: "2027-01-09T18:30:00+02:00",
    keyword: "نقطة",
    title: "زرار النقطة في GitHub",
    lead: "دوس نقطة في أي مشروع على GitHub، وهيفتح في محرر شبه VS Code جوّه المتصفح.",
    message:
      "أهلًا! 👋\nدي اختصارات GitHub اللي في الفيديو، ومعاها الحل لو زرار النقطة ما اشتغلش:\n{link}\n\nلازم تكون عامل تسجيل دخول على GitHub عشان المحرر يفتح.",
    blocks: [
      {
        type: "steps",
        title: "جرّبها دلوقتي",
        items: [
          "سجّل دخولك على GitHub من الكمبيوتر، وافتح أي مشروع.",
          "حوّل الكيبورد إنجليزي، ودوس على زرار النقطة.",
          "ما اشتغلش؟ في اللينك غيّر github.com لـ github.dev ودوس Enter.",
        ],
      },
      {
        type: "links",
        title: "لينكات",
        items: [
          {
            name: "افتح مشروع جاهز للتجربة",
            url: "https://github.dev/karpathy/nanoGPT",
            note: "نفس المشروع اللي في الفيديو. هيطلب منك تسجيل دخول GitHub.",
          },
          {
            name: "شرح GitHub الرسمي",
            url: "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor",
            note: "كل اللي المحرر بيعمله، واللي مابيعملوش.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكله إيه؟",
        items: [
          {
            file: "dot-app",
            width: 1080,
            height: 1000,
            alt: "رسم للمحرر وفيه ملفات مشروع nanoGPT على الشمال والكود على اليمين",
            caption: "رسم توضيحي للمحرر من الفيديو",
          },
          {
            file: "dot-site",
            width: 1280,
            height: 800,
            alt: "صفحة شرح المحرر في GitHub Docs",
            caption: "صفحة الشرح في GitHub Docs",
            url: "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor",
          },
        ],
      },
      {
        type: "table",
        title: "الاختصارات",
        rows: [
          [".", "يفتح المشروع في المحرر، في نفس التاب"],
          ["Shift + .", "يفتحه في تاب جديد"],
          ["T", "دوّر على ملف بالاسم"],
          ["L", "روح لسطر معيّن في الملف"],
          ["W", "غيّر الـ branch"],
          ["Y", "لينك ثابت للنسخة دي من الملف"],
          ["B", "مين كتب كل سطر (Blame)"],
          ["/", "البحث"],
          ["G ثم C", "تاب الكود"],
          ["G ثم I", "تاب الـ Issues"],
          ["G ثم P", "تاب الـ Pull requests"],
          ["?", "كل الاختصارات المتاحة في الصفحة اللي فاتحها"],
        ],
      },
      {
        type: "steps",
        title: "تعمل Commit إزاي؟",
        items: [
          "عدّل في الملف، وبعدها افتح Source Control من الشريط اللي على الشمال.",
          "دوس + جنب الملف عشان تضيفه.",
          "اكتب وصف قصير للتعديل، ودوس Commit & Push.",
        ],
      },
      {
        type: "note",
        title: "خد بالك",
        body: "المحرر للقراية والتعديل السريع: مفيش Terminal ومش هيشغّل المشروع. والتعديلات بتتحفظ في المتصفح بس لحد ما تعمل Commit. لو المشروع مش بتاعك، التعديل محتاج نسخة عندك (Fork) الأول.",
      },
    ],
  },
  {
    slug: "security",
    opensAt: "2027-01-07T18:30:00+02:00",
    keyword: "أمان",
    title: "10 حاجات تراجعها قبل ما تنشر",
    lead: "عشر ثغرات منتشرة في المواقع اللي بتتعمل بالـ AI. كل واحدة بالكود ورسالة جاهزة لـ Claude.",
    message:
      "أهلًا! 👋\nدي العشر حاجات اللي في فيديو الأمان، كل واحدة بالكود ورسالة جاهزة تنسخها لـ Claude:\n{link}\n\nابدأ بأول أربعة، دول اللي بيسرّبوا البيانات.",
    blocks: [
      {
        type: "steps",
        title: "قبل ما تبدأ",
        items: [
          "اعمل Commit لمشروعك، عشان تقدر ترجع لو حاجة وقفت.",
          "اعمل حسابين تجربة على موقعك. هتحتاجهم عشان تتأكد إن محدش بيشوف بيانات غيره.",
          "نفّذ واحدة واحدة، وجرّب الموقع بعد كل واحدة.",
        ],
      },
      {
        type: "fixes",
        title: "العشرة",
        body: "دوس على أي واحدة عشان تشوف الكود والرسالة.",
        items: [
          {
            image: "security-1",
            title: "شيل المفاتيح السرية من كود المتصفح",
            why: "أي حاجة في كود المتصفح، أي حد يقدر يقراها.",
            how: "خلي المفتاح في السيرفر، والمتصفح يكلّم السيرفر بتاعك. لو المفتاح اتنشر قبل كده، الغيه واعمل واحد جديد، لأن مسحه من الكود مش كفاية.",
            code: "// server only\nconst key = process.env.API_KEY;\n\n// NEXT_PUBLIC_* and VITE_* reach the browser",
            prompt:
              "دوّر في الكود وفي تاريخ الـ git على أي مفتاح أو token أو كلمة سر. قولي أنهي واحد بيوصل للمتصفح، وانقل النداء بتاعه لـ endpoint في السيرفر. اعملي قايمة بالمفاتيح اللي لازم ألغيها وأعمل غيرها، من غير ما تطبع قيمتها كاملة.",
          },
          {
            image: "security-2",
            title: "فعّل RLS على كل جدول في Supabase",
            why: "من غيره، اللي معاه المفتاح العام ممكن يقرا الجدول كله.",
            how: "فعّله، واكتب policy تحدد مين يشوف إيه. لو فعّلته من غير policy، محدش هيشوف حاجة من المتصفح.",
            code: 'alter table orders enable row level security;\n\ncreate policy "own orders"\non orders for select\nto authenticated\nusing ((select auth.uid()) = user_id);',
            prompt:
              "راجع كل جداول Supabase وقولي أنهي جدول الـ RLS مقفول فيه أو الـ policy بتاعته مفتوحة للكل. اكتب migration يفعّل RLS، وpolicies منفصلة للقراية والإضافة والتعديل والمسح. اتأكد إن مفتاح service_role مش موجود في كود المتصفح. وريني الـ migration قبل ما تشغّله.",
          },
          {
            image: "security-3",
            title: "غيّر الرقم اللي في اللينك",
            why: "لو لينك invoices/1042 فتحلك فاتورة حد تاني، دي ثغرة اسمها IDOR.",
            how: "كل طلب لازم يتأكد إن الحاجة دي بتاعة المستخدم اللي فاتح.",
            code: "const invoice = await db.invoice.findFirst({\n  where: { id, userId: session.user.id },\n});\nif (!invoice) return notFound();",
            prompt:
              "راجع كل endpoint أو صفحة بتاخد id من اللينك أو من الطلب. اتأكد إن الـ query بتتحقق إن السجل ملك المستخدم الحالي من الـ session، مش من id جاي من المتصفح. ضيف test بحسابين: الأول مايقدرش يفتح بيانات التاني.",
          },
          {
            image: "security-4",
            title: "راجع الصلاحيات في السيرفر",
            why: "إخفاء زرار الأدمن مابيمنعش حد يبعت الطلب بنفسه.",
            how: "في أول كل endpoint حساس، اتأكد مين المستخدم وصلاحيته إيه.",
            code: 'const user = await requireUser(request);\nif (user.role !== "admin") {\n  return new Response("Forbidden", { status: 403 });\n}',
            prompt:
              "اعملي جدول بكل الـ endpoints والـ server actions: مين المفروض يستخدمها، والتحقق موجود في السيرفر ولا في الواجهة بس. ضيف التحقق الناقص في مكان واحد مشترك، ورجّع 401 للي مش مسجّل و403 للي مالوش صلاحية.",
          },
          {
            image: "security-5",
            title: "ابعد كلام المستخدم عن أوامر الداتابيز",
            why: "لو كلامه اتلزق في الأمر، ممكن يغيّر الأمر نفسه. دي SQL Injection.",
            how: "ابعت القيمة منفصلة عن الأمر، والمكتبة هتتعامل معاها كنص.",
            code: 'await db.query(\n  "SELECT * FROM users WHERE name = $1",\n  [input],\n);',
            prompt:
              "دوّر على أي SQL بيتبني بلزق نصوص أو template string فيها متغيرات، وعلى أي raw query في الـ ORM. حوّلهم لـ parameterized queries. لو اسم عمود أو ترتيب جاي من المستخدم، اسمح بقايمة محددة بس.",
          },
          {
            image: "security-6",
            title: "نضّف كلام المستخدم قبل ما تعرضه",
            why: "لو اتعرض كـ HTML، ممكن يشغّل كود عند باقي الزوار. دي XSS.",
            how: "اعرضه كنص عادي. لو محتاج HTML فعلًا، نضّفه بمكتبة زي DOMPurify.",
            code: "// safe: shown as plain text\n<div>{comment.text}</div>\n\n// if you really need HTML\nDOMPurify.sanitize(html);",
            prompt:
              "دوّر على dangerouslySetInnerHTML وinnerHTML وأي مكان بيعرض محتوى جاي من مستخدم. حوّله لنص عادي، ولو لازم HTML نضّفه بـ DOMPurify. راجع كمان اللينكات اللي المستخدم بيدخلها، واسمح بـ http وhttps بس.",
          },
          {
            image: "security-7",
            title: "حط حد لمحاولات الدخول",
            why: "من غير حد، برنامج يقدر يجرّب آلاف كلمات السر.",
            how: "اسمح بعدد محاولات قليل في الربع ساعة، ورجّع 429 بعدها. نفس الفكرة لنسيت كلمة السر وأكواد التحقق.",
            code: 'const limit = new Ratelimit({\n  redis,\n  limiter: Ratelimit.slidingWindow(5, "15 m"),\n});\n\nconst { success } = await limit.limit(`login:${ip}:${email}`);\nif (!success) return new Response("Try later", { status: 429 });',
            prompt:
              "ضيف rate limiting على تسجيل الدخول، وإنشاء الحساب، ونسيت كلمة السر، وأكواد التحقق، وأي endpoint بيكلّف فلوس زي الـ AI. احسب على الـ IP والحساب مع بعض، وخزّن العداد في مكان مشترك زي Redis مش في الذاكرة. رسالة الخطأ ماتقولش الإيميل مسجّل ولا لأ.",
          },
          {
            image: "security-8",
            title: "افحص أي ملف بيترفع",
            why: "اسم الملف ونوعه جايين من المستخدم، وممكن يكونوا غلط عن قصد.",
            how: "حدد الحجم والأنواع المسموحة، واتأكد من محتوى الملف نفسه، واحفظه باسم جديد.",
            code: 'const MAX = 5 * 1024 * 1024;\nif (file.size > MAX) throw new Error("Too large");\n\nconst bytes = new Uint8Array(await file.arrayBuffer());\nconst type = await fileTypeFromBuffer(bytes);\nif (!["image/png", "image/jpeg"].includes(type?.mime ?? ""))\n  throw new Error("Not allowed");\n\nconst name = `${crypto.randomUUID()}.${type.ext}`;',
            prompt:
              "راجع كل مكان بيرفع ملفات. في السيرفر: حدد الحجم، واسمح بأنواع محددة بعد فحص محتوى الملف مش الامتداد، وسمّي الملف باسم عشوائي، واحفظه في storage منفصل. الملفات الخاصة تتفتح بلينك مؤقت لصاحبها بس.",
          },
          {
            image: "security-9",
            title: "حدّث المكتبات القديمة",
            why: "الثغرات القديمة معروفة ومنشورة، وفي أدوات بتدوّر عليها.",
            how: "شوف الثغرات الأول، وحدّث، وبعدها جرّب الموقع. بلاش --force، ممكن يكسر حاجات.",
            code: "npm audit\nnpm outdated\nnpm audit fix",
            prompt:
              "شغّل npm audit وnpm outdated، ورتبلي الثغرات حسب خطورتها على مشروعي أنا. حدّث الآمن الأول، وشغّل الـ build والـ tests بعد كل مجموعة. أي تحديث major استنى موافقتي، وماتستخدمش --force.",
          },
          {
            image: "security-10",
            title: "ضيف Security Headers",
            why: "سطور بتقول للمتصفح يمنع حاجات خطر من الأول.",
            how: "ابدأ بالأربعة دول. الـ CSP ممكن يوقف سكريبتات محتاجها، فجرّبه بوضع Report-Only الأول.",
            code: "Content-Security-Policy-Report-Only: default-src 'self'\nStrict-Transport-Security: max-age=31536000\nX-Frame-Options: DENY\nX-Content-Type-Options: nosniff",
            prompt:
              "ضيف Security Headers لموقعي: HSTS وX-Content-Type-Options وX-Frame-Options وReferrer-Policy وCSP. ابني الـ CSP على الموارد اللي الموقع بيستخدمها فعلًا، وابدأ بـ Report-Only. قولي إيه اللي ممكن يتكسر قبل ما نفعّله.",
          },
        ],
      },
      {
        type: "copy",
        title: "رسالة واحدة تراجع العشرة",
        body: "لو عايز تبدأ بنظرة سريعة على مشروعك كله.",
        text: "راجع أمان المشروع ده من غير ما تعدّل أي حاجة. ابحث عن: مفاتيح سرية في كود المتصفح، جداول من غير RLS، مستخدم يقدر يشوف بيانات غيره، صلاحيات متراجعة في الواجهة بس، SQL Injection، XSS، دخول من غير rate limit، رفع ملفات من غير فحص، مكتبات فيها ثغرات، وSecurity Headers ناقصة.\nلكل مشكلة اكتب: الملف والسطر، الخطر الحقيقي، والحل. رتبهم من الأخطر للأقل، ولو مش متأكد من حاجة قول إنك مش متأكد.",
      },
      {
        type: "note",
        title: "خد بالك",
        body: "جرّب الحاجات دي على موقعك إنت بس. والعشرة دول بداية كويسة، مش بديل عن مراجعة متخصص لو موقعك فيه مدفوعات أو بيانات حساسة.",
      },
    ],
  },
  {
    slug: "notch",
    opensAt: "2027-01-04T18:30:00+02:00",
    keyword: "نوتش",
    title: "Boring Notch: خلّي النوتش يشتغل",
    lead: "برنامج مجاني ومفتوح المصدر للماك، بيحوّل النوتش لمشغّل مزيكا ورف ملفات ومواعيد.",
    message:
      "أهلًا! 👋\nده برنامج Boring Notch اللي في الفيديو، مجاني ومفتوح المصدر. هنا لينك التحميل وطريقة تشغيله لما الماك يحذّرك:\n{link}\n\nلو وقفت في أي خطوة ابعتلي.",
    blocks: [
      {
        type: "links",
        title: "التحميل",
        items: [
          {
            name: "موقع Boring Notch الرسمي",
            url: "https://theboring.name/",
            note: "محتاج macOS 14 أو أحدث، وبيشتغل على Apple silicon وIntel.",
          },
          {
            name: "الكود على GitHub",
            url: "https://github.com/TheBoredTeam/boring.notch",
            note: "مفتوح المصدر برخصة GPL-3.0. نزّله من هنا أو من موقعهم بس.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكل البرنامج والموقع",
        items: [
          {
            file: "notch-app",
            width: 1000,
            height: 926,
            alt: "رسم للنوتش وهو مفتوح وفيه غلاف أغنية وزراير التشغيل",
            caption: "رسم توضيحي من الفيديو للنوتش وهو مشغّل مزيكا",
          },
          {
            file: "notch-site",
            width: 1280,
            height: 800,
            alt: "موقع Boring Notch على شكل شاشة ماك والنوتش فوق",
            caption: "موقعهم الرسمي، معمول على شكل شاشة ماك",
            url: "https://theboring.name/",
          },
        ],
      },
      {
        type: "steps",
        title: "التشغيل لما الماك يحذّرك",
        items: [
          "افتح ملف الـ dmg، واسحب Boring Notch لفولدر Applications.",
          "افتح البرنامج. هيظهر تحذير، اقفله من غير ما تدوس Move to Bin.",
          "افتح System Settings، وبعدها Privacy & Security، وانزل لآخر الصفحة.",
          "دوس Open Anyway جنب اسم البرنامج، وأكّد.",
        ],
      },
      {
        type: "copy",
        title: "Open Anyway مش ظاهرة أو مش شغّالة؟",
        body: "ده الأمر اللي بينصح بيه صنّاع البرنامج. بيشيل تحذير التحميل من البرنامج ده بس. انسخه في Terminal بعد ما تنقل البرنامج لـ Applications.",
        text: 'xattr -dr com.apple.quarantine "/Applications/Boring Notch.app"',
        command: true,
      },
      {
        type: "table",
        title: "بيعمل إيه؟",
        rows: [
          ["قرّب الماوس من النوتش", "يفتح"],
          ["المزيكا", "الغلاف، والتشغيل والإيقاف، والتقليب"],
          ["الرف", "ارمي عليه ملف يستنّاك، أو ابعته AirDrop"],
          ["المواعيد", "مواعيد يومك من الكالندر"],
          ["الصوت والسطوع", "يظهروا من النوتش بدل شكل الماك العادي"],
        ],
      },
      {
        type: "note",
        title: "ليه الماك بيحذّر منه؟",
        body: "لأن صنّاعه مش مشتركين في برنامج مطوّرين Apple، فالماك مايعرفش يتأكد من مصدره. التحذير مش معناه إن فيه فيروس، ومش ضمان إنه آمن كمان. الكود مفتوح، والقرار ليك.",
      },
    ],
  },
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
