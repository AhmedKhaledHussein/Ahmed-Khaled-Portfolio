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
  | { type: "prompts"; title: string; body: string; items: { title: string; text: string }[] }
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
  /** Set when the video promises a PDF. The file is public/files/videos/<slug>.pdf. */
  pdf?: true;
  blocks: VideoBlock[];
  /** What to send. {link} becomes the address of the video's page. */
  message: string;
};

export const videos: VideoEntry[] = [
  {
    slug: "reels",
    opensAt: "2026-12-27T18:30:00+02:00",
    keyword: "ريلز",
    title: "ريلز موشن جرافيك ببلاش في 4 خطوات",
    lead: "إعدادات Reels Studio كلها: الفولدرات، الأربع أدوات المجانية، ملف الستايل، والطلب الجاهز اللي بيطلّع الريل من صوتك.",
    message:
      "أهلًا 👋 دي إعدادات Reels Studio كلها، الفولدرات والأدوات والطلبات الجاهزة:\n{link}\n\nلو وقفت في أي خطوة، ابعتلي هنا.",
    blocks: [
      {
        type: "steps",
        title: "الخطوة 1: البرنامج والفولدرات",
        items: [
          "نزّل Google Antigravity من موقعه الرسمي وسجّل بحساب Google. الخطة المجانية ليها حد استخدام أسبوعي.",
          "اعمل فولدر على الديسكتوب اسمه Reels Studio.",
          "جوّاه تلات فولدرات: raw videos للفيديوهات الخام، style reference للمراجع، export للتصدير.",
          "اسحب فولدر Reels Studio وافلته جوّه Antigravity علشان يفتحه.",
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "reels-site",
            width: 1280,
            height: 800,
            alt: "الصفحة الرئيسية لموقع Google Antigravity وفيها زرار التحميل",
            caption: "الموقع الرسمي، ومنه زرار Download",
            url: "https://antigravity.google/",
          },
          {
            file: "reels-app",
            width: 1080,
            height: 1300,
            alt: "لوحة Agent وفيها الأربع أدوات اتنزّلت: HyperFrames وFFmpeg وWhisper وEdge TTS",
            caption: "رسم توضيحي من الفيديو",
          },
        ],
      },
      {
        type: "table",
        title: "الخطوة 2: الأربع أدوات المجانية",
        rows: [
          ["HyperFrames", "بيحوّل HTML لفيديو، وده اللي بيعمل الحركة"],
          ["FFmpeg", "القص والدمج والتصدير"],
          ["Whisper", "بيطلّع الكابشن من الصوت بتوقيت كل كلمة"],
          ["Edge TTS", "بيحوّل النص لصوت لو مش هتسجّل بصوتك"],
        ],
      },
      {
        type: "copy",
        title: "طلب التثبيت",
        body: "الصقه في خانة Agent جوّه Antigravity. هيطلب إذنك قبل كل أمر، اقرا الأمر ووافق.",
        text: "Install these four free tools on this computer, one at a time, and tell me when each one works:\n1. HyperFrames skills: npx skills add heygen-com/hyperframes (it needs Node.js 22.19 or newer, install it first if it is missing)\n2. FFmpeg\n3. Whisper: pip install -U openai-whisper\n4. Edge TTS: pip install edge-tts\nAfter that, run each tool's version command to confirm it is installed.",
      },
      {
        type: "steps",
        title: "الخطوة 3: ملف الستايل والقاعدة",
        items: [
          "حط ريلين أو تلاتة عاجبينك في فولدر style reference.",
          "ابعت طلب ملف الستايل اللي تحت، وهيكتبلك style-sheet.md.",
          "افتح Customizations ثم Rules ودوس + Workspace.",
          "الصق محتوى style-sheet.md في القاعدة واحفظ، علشان كل ريل جديد يمشي عليه.",
        ],
      },
      {
        type: "prompts",
        title: "الطلبات الجاهزة",
        body: "انسخ الطلب زي ما هو، وغيّر اللي بين القوسين.",
        items: [
          {
            title: "ملف الستايل",
            text: "Study the reels in the \"style reference\" folder frame by frame.\nWrite style-sheet.md in this folder covering: transitions and how many frames each one takes, how text and key words animate, the colour palette and fonts, the pacing in cuts per second, and where sound effects land.\nBe specific with numbers so another reel can follow it exactly.",
          },
          {
            title: "الريل من صوتك",
            text: "Make this reel. Follow the style rule.\nAudio: [اسم ملف الصوت] in \"raw videos\".\nTranscribe it with Whisper for word-level timing, build the animation in HyperFrames at 1080x1920 and 30 fps with captions synced to the words, then render the MP4 into the \"export\" folder.",
          },
          {
            title: "من غير تسجيل صوت",
            text: "Turn this script into a voice-over with Edge TTS and save it in \"raw videos\" as voice.mp3:\n[الصق السكريبت هنا]\nThen make the reel from it and follow the style rule.",
          },
          {
            title: "تعديل بعد أول نسخة",
            text: "Watch the exported reel against style-sheet.md and list what does not match.\nThen fix only this: [التعديل اللي عايزه]. Keep everything else as it is and render again into \"export\".",
          },
        ],
      },
      {
        type: "note",
        title: "قبل ما تنشر",
        body: "المراجع علشان يتعلّم منها الإيقاع والحركة بس. ما تنسخش ريل حد بالنص، واستخدم صوتك ولوجوهاتك وألوانك. وأول نسخة غالبًا هتحتاج تعديل أو اتنين.",
      },
      {
        type: "links",
        title: "اللينكات الرسمية",
        items: [
          {
            name: "Google Antigravity",
            url: "https://antigravity.google/download",
            note: "صفحة التحميل الرسمية.",
          },
          {
            name: "HyperFrames على GitHub",
            url: "https://github.com/heygen-com/hyperframes",
            note: "مفتوح المصدر من HeyGen، برخصة Apache 2.0.",
          },
          {
            name: "FFmpeg",
            url: "https://ffmpeg.org/download.html",
            note: "التحميل الرسمي لكل الأنظمة.",
          },
          {
            name: "Whisper على GitHub",
            url: "https://github.com/openai/whisper",
            note: "مفتوح المصدر من OpenAI، وبيشتغل على جهازك.",
          },
          {
            name: "Edge TTS على GitHub",
            url: "https://github.com/rany2/edge-tts",
            note: "مكتبة مجانية فيها أصوات عربي مصري.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "reach",
    opensAt: "2026-12-26T18:30:00+02:00",
    keyword: "لينك",
    title: "افتح لـ Claude باب الإنترنت",
    lead: "رسالة تثبيت Agent Reach و5 طلبات جاهزة، علشان Claude يقرا YouTube وGitHub وReddit بدل ما يقولك مش قادر أفتحه.",
    message:
      "أهلًا 👋 دي رسالة تثبيت Agent Reach و5 طلبات جاهزة تجرّبها على Claude:\n{link}\n\nلو وقفت في أي خطوة، ابعتلي هنا.",
    blocks: [
      {
        type: "copy",
        title: "رسالة التثبيت",
        body: "افتح Claude Code والصق الرسالة دي. هو اللي هينزّل كل حاجة ويقولك خلص. نفس الرسالة شغّالة مع Codex وCursor.",
        text: "Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md",
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "reach-site",
            width: 1280,
            height: 800,
            alt: "صفحة مشروع Agent Reach على GitHub",
            caption: "المشروع الرسمي على GitHub",
            url: "https://github.com/Panniantong/Agent-Reach",
          },
          {
            file: "reach-app",
            width: 1080,
            height: 1300,
            alt: "قايمة مواقع، YouTube وGitHub شغّالين والباقي مقفول",
            caption: "رسم توضيحي من الفيديو",
          },
        ],
      },
      {
        type: "steps",
        title: "من التثبيت لأول طلب",
        items: [
          "افتح Claude Code على جهازك والصق رسالة التثبيت.",
          "هيطلب إذنك قبل ما يشغّل الأوامر. اقرا الأمر ووافق.",
          "لما يخلص هيعرض تقرير بالمواقع اللي بقت شغّالة.",
          "عايز Reddit أو X أو Instagram؟ قوله «ضيف Reddit» وسجّل دخولك بنفسك.",
          "جرّب أول طلب من الخمسة اللي تحت.",
        ],
      },
      {
        type: "prompts",
        title: "الخمس طلبات",
        body: "انسخ الطلب وغيّر اللي بين القوسين.",
        items: [
          {
            title: "لخّص فيديو",
            text: "اقرا الكلام اللي في الفيديو ده: [لينك YouTube]\nلخّصهولي بالعربي في 5 نقط، وجنب كل نقطة الدقيقة اللي اتقالت فيها. وفي الآخر قولي يستاهل أتفرج عليه كامل ولا لأ، وليه.",
          },
          {
            title: "رأي الناس في منتج",
            text: "دوّر على Reddit على تجارب ناس استخدمت [اسم المنتج] فعلًا.\nاجمعلي أكتر 3 حاجات بيمدحوها وأكتر 3 شكاوى متكررة، ومع كل واحدة لينك النقاش. لو الآراء قليلة قولي، وما تكمّلش من عندك.",
          },
          {
            title: "تابع منافسك",
            text: "افتح حساب [اسم الحساب] على Instagram وهات آخر 10 بوستات.\nرتّبهم في جدول حسب التفاعل: الموضوع، النوع، التاريخ، اللايكات والكومنتات. وبعدها قولي إيه المشترك بين أعلى 3، واقترح عليا فكرتين مختلفتين عنه.",
          },
          {
            title: "افهم مشروع",
            text: "ادخل على مشروع GitHub ده: [لينك المشروع]\nاشرحلي بالعربي بيعمل إيه، ولمين، وإزاي أشغّله خطوة بخطوة. وبص على الـ Issues المفتوحة وقولي أشهر مشكلة ممكن تقابلني.",
          },
          {
            title: "قارن أداتين",
            text: "قارنلي بين [الأداة الأولى] و[الأداة التانية] لاستخدام [بتعمل بيها إيه].\nارجع لموقعهم الرسمي وGitHub وآراء الناس. اعمل جدول بالسعر والمميزات والعيوب وآخر تحديث، ورشّحلي واحدة بسبب واضح، ومع كل معلومة لينكها.",
          },
        ],
      },
      {
        type: "table",
        title: "إيه شغّال على طول",
        rows: [
          ["YouTube", "من غير تسجيل دخول"],
          ["GitHub", "من غير تسجيل دخول للمشاريع العامة"],
          ["صفحات الويب", "من غير تسجيل دخول"],
          ["Reddit", "تضيفه وتسجّل دخول"],
          ["X وInstagram وFacebook", "تجريبي، بتسجيل دخول، وممكن يقف في أي وقت"],
        ],
      },
      {
        type: "note",
        title: "ادخل بحساب تاني",
        body: "المواقع دي ممكن تقفل أي حساب بيتحرك أوتوماتيك، فاستخدم حساب إضافي مش حسابك الأساسي. وسجّل الدخول بإيدك، وماتكتبش الباسورد في الشات.",
      },
      {
        type: "steps",
        title: "لو حاجة وقفت",
        items: [
          "قول لـ Claude: «حدّث Agent Reach»، لأن المواقع بتتغير والتحديث بيصلّح كتير.",
          "لو قال إن الأمر مش موجود، اقفل Claude Code وافتحه تاني.",
          "نزّله من لينك GitHub بس. فيه حزمة بنفس الاسم على PyPI ومش هي المشروع.",
          "لو مش عايزه: «احذف Agent Reach».",
        ],
      },
      {
        type: "links",
        title: "اللينكات الرسمية",
        items: [
          {
            name: "Agent Reach على GitHub",
            url: "https://github.com/Panniantong/Agent-Reach",
            note: "الكود كله، مجاني وبرخصة MIT.",
          },
          {
            name: "دليل التثبيت",
            url: "https://github.com/Panniantong/Agent-Reach/blob/main/docs/install.md",
            note: "الملف اللي Claude بيمشي عليه، لو عايز تقراه قبل ما تثبّت.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "world",
    opensAt: "2027-01-06T18:30:00+02:00",
    keyword: "عالم",
    title: "العالم كله على شاشة واحدة",
    lead: "لينك World Monitor وشرح طبقات الخريطة بالعربي، وإزاي تتابع بلدك بس.",
    pdf: true,
    message:
      "أهلًا! 👋\nده لينك الخريطة، ومعاه شرح الطبقات بالعربي وإزاي تتابع بلدك:\n{link}\n\nافتحها من الكمبيوتر، شكلها هناك أحلى بكتير.",
    blocks: [
      {
        type: "links",
        title: "افتح الموقع",
        items: [
          {
            name: "World Monitor",
            url: "https://www.worldmonitor.app/dashboard",
            note: "مجاني ومن غير تسجيل. فيه خطة مدفوعة لمزايا زيادة مش هتحتاجها.",
          },
          {
            name: "الكود على GitHub",
            url: "https://github.com/koala73/worldmonitor",
            note: "مفتوح المصدر برخصة AGPL-3.0.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "world-site",
            width: 1280,
            height: 800,
            alt: "خريطة World Monitor ومعاها الأخبار والأسواق",
            caption: "الموقع وهو شغّال",
            url: "https://www.worldmonitor.app/dashboard",
          },
          {
            file: "world-code",
            width: 1280,
            height: 800,
            alt: "مشروع World Monitor على GitHub",
            caption: "الكود على GitHub",
            url: "https://github.com/koala73/worldmonitor",
          },
        ],
      },
      {
        type: "steps",
        title: "أول 3 دقايق",
        items: [
          "افتح الموقع من الكمبيوتر، وقرّب على المنطقة اللي تهمك.",
          "من قايمة Layers، اقفل كل الطبقات وشغّل واحدة أو اتنين بس.",
          "دوس على أي نقطة تشوف تفاصيلها ومصدرها ووقتها.",
          "الواجهة فيها عربي، غيّر اللغة من الإعدادات.",
        ],
      },
      {
        type: "table",
        title: "طبقات الأخبار والسياسة",
        rows: [
          ["Intel Hotspots", "مناطق عليها أخبار كتير دلوقتي"],
          ["Conflict Zones", "مناطق النزاعات"],
          ["Protests", "المظاهرات"],
          ["Sanctions", "الدول اللي عليها عقوبات"],
          ["Displacement Flows", "حركة النزوح"],
          ["Country Instability", "مؤشر استقرار كل دولة"],
        ],
      },
      {
        type: "table",
        title: "طبقات الحركة والتجارة",
        rows: [
          ["Aviation", "تأخير وتعطّل المطارات"],
          ["Ship Traffic", "حركة السفن"],
          ["Trade Routes", "ممرات التجارة البحرية"],
          ["Chokepoints", "المضايق المهمة زي قناة السويس"],
          ["Undersea Cables", "كابلات النت تحت البحر"],
          ["Pipelines", "خطوط البترول والغاز"],
        ],
      },
      {
        type: "table",
        title: "طبقات الطبيعة والتقنية",
        rows: [
          ["Natural Events", "الزلازل والأحداث الطبيعية"],
          ["Fires", "الحرايق"],
          ["Weather Alerts", "تحذيرات الطقس"],
          ["Internet Disruptions", "انقطاع النت"],
          ["Data Centers", "مراكز البيانات"],
          ["Live Webcams", "كاميرات لايف من المدن"],
        ],
      },
      {
        type: "steps",
        title: "تابع بلدك بس",
        items: [
          "دوس ⌘K على الماك أو Ctrl+K على ويندوز.",
          "اكتب اسم بلدك بالإنجليزي، زي Egypt، واختارها.",
          "شغّل الطبقات اللي تهمك، واحفظ لينك الصفحة في المفضلة. اللينك بيفتكر المكان والطبقات.",
        ],
      },
      {
        type: "steps",
        title: "تتأكد من الخبر إزاي؟",
        items: [
          "بص على وقت الخبر الأول. ممكن يكون قديم أو متأخر.",
          "افتح المصدر الأصلي، مش الملخص. الملخصات معمولة بالذكاء الاصطناعي.",
          "دوّر على نفس الخبر في مصدرين مالهمش علاقة ببعض.",
          "نقطتين جنب بعض على الخريطة مش معناها إن واحدة سبّبت التانية.",
        ],
      },
      {
        type: "table",
        title: "نسخ تانية من نفس الموقع",
        rows: [
          ["tech.worldmonitor.app", "للتقنية والذكاء الاصطناعي"],
          ["finance.worldmonitor.app", "للأسواق والاقتصاد"],
        ],
      },
      {
        type: "note",
        title: "مبرمج؟ اتعلّم منه",
        body: "المشروع مكتوب بـ TypeScript. ابدأ من ملف src/config/map-layer-definitions.ts، فيه تعريف كل طبقة، وشوف إزاي الخريطة بتتبني من الليستة دي. وراجع الرخصة قبل ما تستخدم الكود في مشروع تجاري.",
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "apple",
    opensAt: "2027-01-20T18:30:00+02:00",
    keyword: "آبل",
    title: "10 حركات بين الآيفون والماك",
    lead: "كل حركة وإزاي تشغّلها، وكلها موجودة في الجهازين من غير أي برنامج.",
    pdf: true,
    message:
      "أهلًا! 👋\nدي العشر حركات بين الآيفون والماك، وكل واحدة بطريقة تشغيلها:\n{link}\n\nابدأ بـ iPhone Mirroring، هي أكتر واحدة هتستخدمها.",
    blocks: [
      {
        type: "steps",
        title: "الشرط الأول",
        items: [
          "نفس حساب Apple على الجهازين، ومفعّل عليه التحقق بخطوتين.",
          "الواي فاي والبلوتوث شغّالين على الاتنين، والجهازين قريبين من بعض.",
          "Handoff مفتوح. ماك: System Settings \u200f←\u200f General \u200f←\u200f AirDrop & Continuity. آيفون: Settings \u200f←\u200f General \u200f←\u200f AirPlay & Continuity.",
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "apple-site",
            width: 1280,
            height: 800,
            alt: "صفحة iPhone Mirroring على موقع Apple",
            caption: "صفحة iPhone Mirroring",
            url: "https://support.apple.com/en-us/120421",
          },
          {
            file: "apple-app",
            width: 1080,
            height: 1160,
            alt: "شاشة الآيفون ظاهرة على الماك",
            caption: "رسم توضيحي من الفيديو",
          },
        ],
      },
      {
        type: "steps",
        title: "1. iPhone Mirroring: الآيفون على شاشة الماك",
        items: [
          "محتاج macOS 15 وiOS 18 أو أحدث، وماك بمعالج Apple أو شريحة T2. مش متاحة في الاتحاد الأوروبي.",
          "اقفل الآيفون وسيبه جنبك، وافتح iPhone Mirroring من الـ Dock.",
          "أكّد بباسورد الآيفون أول مرة. الكاميرا والمايك مابيشتغلوش من خلالها.",
        ],
      },
      {
        type: "steps",
        title: "2. انسخ هنا والزق هناك",
        items: [
          "انسخ أي نص أو صورة على جهاز، والزق على التاني زي العادي.",
          "الزق بسرعة، اللي نسخته بيفضل فترة قصيرة بس.",
        ],
      },
      {
        type: "steps",
        title: "3. الآيفون كاميرا للماك",
        items: [
          "محتاج iPhone XR أو أحدث، وiOS 16 وmacOS 13 أو أحدث.",
          "ثبّت الآيفون مقفول، والكاميرا اللي ورا ناحيتك.",
          "من FaceTime أو برنامج الاجتماع، اختار الآيفون من قايمة الكاميرا.",
        ],
      },
      {
        type: "steps",
        title: "4. صوّر ورقة تنزل PDF",
        items: [
          "على الماك: كليك يمين في Finder أو Notes، واختار Import أو Insert from iPhone، وبعدين Scan Documents.",
          "صوّر الورقة بالآيفون، ودوس Keep Scan وبعدين Save.",
          "الـ PDF هينزل على الماك في نفس المكان.",
        ],
      },
      {
        type: "steps",
        title: "5. ارسم على الآيفون يظهر في الماك",
        items: [
          "في Notes أو Pages أو Mail: كليك يمين \u200f←\u200f Insert from iPhone \u200f←\u200f Add Sketch.",
          "ارسم بصباعك ودوس Done، والرسمة تنزل في المستند.",
        ],
      },
      {
        type: "steps",
        title: "6. كمّل من مكان ما وقفت (Handoff)",
        items: [
          "افتح صفحة في Safari أو إيميل على الآيفون.",
          "على الماك، دوس على الأيقونة اللي بتظهر في الـ Dock وعليها علامة الآيفون.",
        ],
      },
      {
        type: "steps",
        title: "7. رد على مكالماتك من الماك",
        items: [
          "آيفون: Settings \u200f←\u200f Apps \u200f←\u200f Phone \u200f←\u200f Calls on Other Devices، وشغّل الماك.",
          "ماك: FaceTime \u200f←\u200f Settings، وعلّم على Calls from iPhone.",
        ],
      },
      {
        type: "steps",
        title: "8. رسايل الـ SMS على الماك",
        items: [
          "آيفون: Settings \u200f←\u200f Apps \u200f←\u200f Messages \u200f←\u200f Text Message Forwarding.",
          "شغّل الماك من الليستة، وأكواد التفعيل هتوصلك على الماك كمان.",
        ],
      },
      {
        type: "steps",
        title: "9. نت الموبايل من غير باسورد",
        items: [
          "على الماك: أيقونة الواي فاي فوق، واختار اسم الآيفون.",
          "مش هيطلب باسورد. بس خد بالك من باقتك.",
        ],
      },
      {
        type: "steps",
        title: "10. إشعارات الآيفون على الماك",
        items: [
          "شغّل iPhone Mirroring مرة، والإشعارات هتبدأ توصل.",
          "للتحكم: System Settings \u200f←\u200f Notifications \u200f←\u200f Allow notifications from iPhone، واختار البرامج اللي عايزها بس.",
        ],
      },
      {
        type: "note",
        title: "حاجة مش شغّالة؟",
        body: "اتأكد إن الحساب نفسه على الجهازين، واقفل البلوتوث والواي فاي وافتحهم، وبعدين أعد تشغيل الاتنين. ولو الماك بيشارك النت، Mirroring مش هتشتغل. أسماء القوايم ممكن تفرق شوية حسب نسختك.",
      },
      {
        type: "links",
        title: "صفحات Apple الرسمية",
        items: [
          {
            name: "iPhone Mirroring",
            url: "https://support.apple.com/en-us/120421",
            note: "التشغيل والشروط.",
          },
          {
            name: "الكاميرا",
            url: "https://support.apple.com/en-us/102546",
            note: "الآيفون ككاميرا للماك.",
          },
          {
            name: "تصوير المستندات",
            url: "https://support.apple.com/en-us/102332",
            note: "البرامج اللي بتدعمها.",
          },
          {
            name: "شروط كل المزايا",
            url: "https://support.apple.com/en-us/108046",
            note: "أنهي جهاز وأنهي نسخة.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "wifi",
    opensAt: "2027-01-21T18:30:00+02:00",
    keyword: "واي فاي",
    title: "هات باسورد الواي فاي من اللابتوب",
    lead: "على ماك وويندوز، وبعدها تعرف مين داخل على شبكتك وتقفلها صح.",
    pdf: true,
    message:
      "أهلًا! 👋\nده أمر ويندوز وخطوات الماك، ومعاهم إزاي تعرف مين داخل على شبكتك وتقفلها:\n{link}\n\nالطريقة لشبكتك إنت، أو شبكة صاحبها موافق.",
    blocks: [
      {
        type: "steps",
        title: "على الماك",
        items: [
          "افتح System Settings \u200f←\u200f Wi-Fi.",
          "الشبكة اللي إنت عليها: دوس على التلات نقط اللي جنبها، وبعدين Copy Password.",
          "شبكة قديمة: انزل تحت ودوس Advanced، وجنب اسم الشبكة دوس على التلات نقط، وبعدين Copy Password.",
          "أكّد ببصمتك أو بباسورد الماك، والصقه في أي مكان.",
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "wifi-site",
            width: 1280,
            height: 800,
            alt: "صفحة Apple لإعدادات الراوتر",
            caption: "إعدادات الراوتر من Apple",
            url: "https://support.apple.com/en-us/102766",
          },
          {
            file: "wifi-app",
            width: 1080,
            height: 1100,
            alt: "اختيار Copy Password على الماك",
            caption: "على الماك",
          },
          {
            file: "wifi-cmd",
            width: 1080,
            height: 1100,
            alt: "أمر netsh في Command Prompt",
            caption: "على ويندوز",
          },
        ],
      },
      {
        type: "copy",
        title: "على ويندوز: أمر واحد",
        body: "افتح Command Prompt، وغيّر Home لاسم شبكتك. الباسورد هيبقى قدام Key Content.",
        text: 'netsh wlan show profile name="Home" key=clear',
        command: true,
      },
      {
        type: "copy",
        title: "مش فاكر اسم الشبكة؟",
        body: "الأمر ده بيطلّع كل الشبكات المحفوظة على الجهاز.",
        text: "netsh wlan show profiles",
        command: true,
      },
      {
        type: "steps",
        title: "ويندوز 11 من غير أوامر",
        items: [
          "Settings \u200f←\u200f Network & internet \u200f←\u200f Wi-Fi \u200f←\u200f Manage known networks.",
          "اختار الشبكة، ودوس Show أو View جنب الباسورد. الاسم بيختلف حسب نسخة ويندوز.",
        ],
      },
      {
        type: "steps",
        title: "مين داخل على الشبكة؟",
        items: [
          "افتح صفحة الراوتر من المتصفح. العنوان غالبًا 192.168.1.1 أو 192.168.0.1، ومكتوب على الاستيكر اللي تحت الراوتر.",
          "ادخل بحساب الراوتر، وده غير باسورد الواي فاي. هتلاقيه على نفس الاستيكر لو ماغيّرتوش.",
          "دوّر على قايمة اسمها Connected Devices أو DHCP Clients أو Device List.",
          "عدّ أجهزة البيت. لو اسم مش واضح، اقفل الواي فاي من جهازك وشوف مين اختفى.",
        ],
      },
      {
        type: "steps",
        title: "اقفل شبكتك صح",
        items: [
          "غيّر باسورد الواي فاي، وكل الأجهزة هتخرج وتدخل من جديد.",
          "اختار WPA3 Personal. لو جهاز قديم مابيدخلش، اختار WPA2/WPA3، أو WPA2 (AES).",
          "اقفل WPS. بيسهّل الدخول من غير باسورد.",
          "غيّر باسورد صفحة الراوتر نفسها، وحدّث الـ Firmware لو فيه تحديث.",
        ],
      },
      {
        type: "table",
        title: "لو حاجة مامشيتش",
        rows: [
          ["Profile is not found", "الاسم مش مطابق. انسخه زي ما هو من أمر show profiles."],
          ["Key Content مش ظاهرة", "افتح Command Prompt بـ Run as administrator، وجرّب تاني."],
          ["صفحة الراوتر مش بتفتح", "اتأكد إنك على الواي فاي، وشوف العنوان الصح على الاستيكر."],
        ],
      },
      {
        type: "note",
        title: "لشبكتك إنت بس",
        body: "الطرق دي بتطلّع باسورد محفوظ على جهازك إنت. ماتستخدمهاش على جهاز حد من غير إذنه، ومافيهاش أي طريقة تدخل بيها على شبكة الجيران.",
      },
      {
        type: "links",
        title: "المصادر",
        items: [
          {
            name: "إعدادات الراوتر من Apple",
            url: "https://support.apple.com/en-us/102766",
            note: "أنهي حماية تختار وليه.",
          },
          {
            name: "خطوات CISA لتأمين الواي فاي",
            url: "https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5",
            note: "WPA3 وقفل الـ WPS.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "server",
    opensAt: "2027-01-18T18:30:00+02:00",
    keyword: "سيرفر",
    title: "حوّل موبايلك القديم لسيرفر",
    lead: "كل الأوامر بالترتيب، من تنزيل Termux لحد لينك مؤقت تفتحه من بره البيت.",
    pdf: true,
    message:
      "أهلًا! 👋\nدي كل الأوامر اللي تحوّل موبايلك القديم لسيرفر، جاهزة للنسخ:\n{link}\n\nافتح الصفحة من الموبايل القديم نفسه، عشان تنسخ وتلصق على طول.",
    blocks: [
      {
        type: "links",
        title: "نزّل Termux",
        items: [
          {
            name: "Termux من F-Droid",
            url: "https://f-droid.org/en/packages/com.termux/",
            note: "النسخة المستقرة. محتاج أندرويد 7 أو أحدث.",
          },
          {
            name: "الكود على GitHub",
            url: "https://github.com/termux/termux-app",
            note: "مفتوح المصدر، وفيه شرح الفرق بين النسخ.",
          },
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "server-site",
            width: 1280,
            height: 800,
            alt: "صفحة Termux على F-Droid",
            caption: "صفحة Termux على F-Droid",
            url: "https://f-droid.org/en/packages/com.termux/",
          },
          {
            file: "server-app",
            width: 1080,
            height: 1050,
            alt: "التلات أوامر جوّه Termux",
            caption: "التلات أوامر جوّه Termux",
          },
        ],
      },
      {
        type: "copy",
        title: "1. حدّث البرنامج",
        body: "لو سألك في النص عن أي حاجة، دوس Enter وسيب الاختيار الأساسي.",
        text: "pkg update -y",
        command: true,
      },
      {
        type: "copy",
        title: "2. نزّل Python",
        body: "ده اللي هيشغّل السيرفر.",
        text: "pkg install python -y",
        command: true,
      },
      {
        type: "copy",
        title: "3. اعمل أول صفحة",
        body: "فولدر جديد وجوّاه صفحة تجربة. غيّر الكلام براحتك.",
        text: 'mkdir -p ~/site && cd ~/site\necho "<h1>Hello from my old phone</h1>" > index.html',
        command: true,
      },
      {
        type: "copy",
        title: "4. شغّل السيرفر",
        body: "خليك جوّه فولدر site. عشان توقّفه: Ctrl وبعدين C.",
        text: "cd ~/site && python -m http.server 8080",
        command: true,
      },
      {
        type: "steps",
        title: "افتحه من أي جهاز في البيت",
        items: [
          "من الموبايل القديم: إعدادات الواي فاي، ودوس على اسم الشبكة، وانسخ الـ IP address.",
          "من أي جهاز على نفس الواي فاي، افتح العنوان ده وحط الـ IP بتاعك مكان اللي فيه: http://192.168.1.7:8080",
          "لازم الجهازين يبقوا على نفس الشبكة، مش واحد فيهم على الداتا.",
        ],
      },
      {
        type: "copy",
        title: "5. حط موقعك إنت",
        body: "اسمح بالوصول للملفات، وبعدين انسخ فولدر موقعك من Downloads. غيّر my-site لاسم فولدرك.",
        text: "termux-setup-storage\ncp -r ~/storage/downloads/my-site/. ~/site/",
        command: true,
      },
      {
        type: "copy",
        title: "6. لينك من بره البيت",
        body: "سيب السيرفر شغّال، واسحب من شمال الشاشة ودوس New session، وشغّل الأمرين. هيظهرلك لينك آخره trycloudflare.com",
        text: "pkg install cloudflared -y\ncloudflared tunnel --url http://localhost:8080",
        command: true,
      },
      {
        type: "copy",
        title: "7. خليه مايوقفش لوحده",
        body: "بيمنع المعالج ينام والشاشة مقفولة.",
        text: "termux-wake-lock",
        command: true,
      },
      {
        type: "table",
        title: "حل المشاكل",
        rows: [
          [
            "Process completed (signal 9)",
            "أندرويد 12 وأحدث بيقفل البرامج في الخلفية. وقّف توفير البطارية لـ Termux وسيبه مفتوح.",
          ],
          ["Address already in use", "السيرفر شغّال في جلسة تانية. اقفلها، أو غيّر 8080 لـ 8081."],
          [
            "الصفحة مش بتفتح",
            "راجع الـ IP، وإن الجهازين على نفس الواي فاي، وإنك كاتب http مش https.",
          ],
          ["لينك Cloudflare وقف", "اللينك بيتغيّر كل مرة تشغّل فيها الأمر. هات الجديد."],
        ],
      },
      {
        type: "note",
        title: "خد بالك",
        body: "أي حد معاه لينك Cloudflare يقدر يفتح موقعك، والسيرفر ده للتجربة مش لموقع عميل. ماتحطّش عليه بيانات مهمة، وماتسيبوش على الشاحن في مكان سخن. ولو البطارية منفوخة، ماتستخدموش خالص.",
      },
      {
        type: "links",
        title: "المصادر",
        items: [
          {
            name: "Cloudflare Quick Tunnels",
            url: "https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/do-more-with-tunnels/trycloudflare/",
            note: "من غير حساب، وللتجربة بس. الحد 200 طلب في نفس اللحظة.",
          },
          {
            name: "Python http.server",
            url: "https://docs.python.org/3/library/http.server.html",
            note: "كل اختيارات الأمر.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "whatsapp",
    opensAt: "2027-01-16T18:30:00+02:00",
    keyword: "واتساب",
    title: "5 إعدادات تقفل واتسابك صح",
    lead: "مكان كل إعداد خطوة بخطوة على أندرويد وآيفون. الخمسة مش هياخدوا منك 5 دقايق.",
    pdf: true,
    message:
      "أهلًا! 👋\nدي الخمس إعدادات اللي في الفيديو، ومكان كل واحد خطوة بخطوة:\n{link}\n\nابدأ بالأجهزة المرتبطة، ولو لقيت جهاز مش بتاعك اخرج منه فورًا.",
    blocks: [
      {
        type: "note",
        title: "تفتح الإعدادات منين؟",
        body: "على أندرويد: التلات نقط اللي فوق، وبعدين Settings. على آيفون: Settings من تحت. الأسماء هنا بالإنجليزي، ولو واتسابك عربي هتلاقي نفس الترتيب بالظبط.",
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "whatsapp-site",
            width: 1280,
            height: 800,
            alt: "صفحة التحقق بخطوتين في مركز مساعدة واتساب",
            caption: "مركز مساعدة واتساب",
            url: "https://faq.whatsapp.com/1920866721452534",
          },
          {
            file: "whatsapp-app",
            width: 1080,
            height: 1180,
            alt: "شاشة الأجهزة المرتبطة وعليها جهاز غريب",
            caption: "رسم توضيحي من الفيديو",
          },
        ],
      },
      {
        type: "steps",
        title: "1. الأجهزة المرتبطة (Linked Devices)",
        items: [
          "أندرويد: التلات نقط \u200f←\u200f Linked Devices. آيفون: Settings \u200f←\u200f Linked Devices.",
          "بص على كل جهاز في الليستة. لو واحد مش بتاعك، دوس عليه وبعدين Log Out.",
          "كررها لكل جهاز مش عارفه، وبعدها كمّل على الإعداد التاني على طول.",
        ],
      },
      {
        type: "steps",
        title: "2. التحقق بخطوتين (Two-step verification)",
        items: [
          "Settings \u200f←\u200f Account \u200f←\u200f Two-step verification، وشغّله.",
          "اكتب باسورد 8 حروف على الأقل، فيه حرف ورقم. ده بدل الـ 6 أرقام بتوع زمان.",
          "ضيف إيميلك وأكّده بالكود اللي هيوصلك. ده اللي هينقذك لو نسيت الباسورد.",
          "لو عندك PIN قديم: Settings \u200f←\u200f Account \u200f←\u200f Password \u200f←\u200f Create password.",
        ],
      },
      {
        type: "steps",
        title: "3. الدخول ببصمتك (Passkeys)",
        items: [
          "Settings \u200f←\u200f Account \u200f←\u200f Passkeys، وبعدين اعمل واحد جديد.",
          "أكّد ببصمتك أو بوشّك أو برقم قفل الموبايل.",
          "بعد كده تقدر تأكد إنك صاحب الحساب من غير ما تستنى رسالة.",
        ],
      },
      {
        type: "steps",
        title: "4. المكالمات الغريبة (Silence unknown callers)",
        items: [
          "Settings \u200f←\u200f Privacy \u200f←\u200f Calls.",
          "شغّل Silence unknown callers.",
          "الموبايل مش هيرن، بس هتلاقي المكالمة في تاب Calls لو احتجت ترجعلها.",
        ],
      },
      {
        type: "steps",
        title: "5. مين يضيفك لجروبات (Groups)",
        items: [
          "Settings \u200f←\u200f Privacy \u200f←\u200f Groups.",
          "اختار My Contacts بدل Everyone.",
          "عايز تمنع حد معيّن من جهات اتصالك؟ اختار My Contacts Except وحدده.",
          "اللي مش عندك لسه يقدر يبعتلك لينك دعوة، والقرار ليك.",
        ],
      },
      {
        type: "note",
        title: "كود التفعيل",
        body: "محدش في الدنيا محتاج الكود اللي بيوصلك: لا صاحبك، ولا واتساب، ولا شركة شحن. لو حد طلبه منك، غالبًا حساب صاحبك نفسه متسروق. كلّمه مكالمة عادية واتأكد.",
      },
      {
        type: "steps",
        title: "لو حسابك اتسرق خلاص",
        items: [
          "سجّل دخول برقمك من موبايلك واكتب الكود اللي هيوصلك، وده بيخرّج الجهاز التاني.",
          "لو طلب كود التحقق بخطوتين وإنت ماعملتوش، يبقى الحرامي شغّله. استنى 7 أيام وجرّب تاني، وهو برضه خرج من الحساب أول ما كتبت كود الـ SMS.",
          "تغيير الباسورد لوحده مش بيخرّجه. لازم تسجّل الرقم من جديد بالكود.",
          "بلّغ أهلك وصحابك بأي طريقة تانية إن أي حد بيطلب فلوس من رقمك مش إنت.",
        ],
      },
      {
        type: "links",
        title: "صفحات واتساب الرسمية",
        items: [
          {
            name: "الأجهزة المرتبطة",
            url: "https://faq.whatsapp.com/1428782138011916",
            note: "إزاي تراجعها وتخرج من جهاز.",
          },
          {
            name: "التحقق بخطوتين",
            url: "https://faq.whatsapp.com/1920866721452534",
            note: "التشغيل وإضافة الإيميل.",
          },
          {
            name: "كتم المكالمات الغريبة",
            url: "https://faq.whatsapp.com/1238612517047244",
            note: "تشغيله وإزاي تشوف المكالمات.",
          },
          {
            name: "إعدادات الجروبات",
            url: "https://faq.whatsapp.com/1131457590844955",
            note: "كل اختيار بيعمل إيه.",
          },
          {
            name: "استرجاع حساب مسروق",
            url: "https://faq.whatsapp.com/1131652977717250",
            note: "الخطوات الرسمية بالترتيب.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
  {
    slug: "human",
    opensAt: "2027-01-14T18:30:00+02:00",
    keyword: "إنسان",
    title: "خلّي Claude يكتب بأسلوبك إنت",
    lead: "أربع رسايل جاهزة تعلّم Claude أسلوبك مرة واحدة، وبعدها أي كابشن أو إيميل يطلع شبهك.",
    pdf: true,
    message:
      "أهلًا! 👋\nده الملف كامل بالرسايل الجاهزة اللي تخلّي Claude يكتب بأسلوبك إنت:\n{link}\n\nابدأ بالرسالة الأولى، وجهّز 5 بوستات كاتبهم بإيدك.",
    blocks: [
      {
        type: "steps",
        title: "قبل ما تبدأ",
        items: [
          "افتح Claude من claude.ai أو من التطبيق. الـ Skills شغّالة على الخطة المجانية كمان.",
          "من Settings \u200f←\u200f Capabilities فعّل Code execution and file creation.",
          "جهّز 5 بوستات أو رسايل إنت كاتبهم بنفسك. كل ما كانوا طبيعيين، النتيجة أحسن.",
        ],
      },
      {
        type: "shots",
        title: "شكلها إيه",
        items: [
          {
            file: "human-site",
            width: 1280,
            height: 800,
            alt: "صفحة Signs of AI writing على ويكيبيديا",
            caption: "صفحة العلامات على ويكيبيديا",
            url: "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing",
          },
          {
            file: "human-claude",
            width: 1280,
            height: 800,
            alt: "صفحة Skills على موقع Claude",
            caption: "موقع Claude Skills",
            url: "https://claude.com/skills",
          },
          {
            file: "human-app",
            width: 1080,
            height: 800,
            alt: "ملف SKILL.md باسم my-voice",
            caption: "شكل الـ Skill بعد ما تجهز",
          },
        ],
      },
      {
        type: "copy",
        title: "الرسالة الأولى: طلّع العلامات",
        body: "ابعتها في شات جديد. لو Claude ماقدرش يفتح الصفحة، انسخ كلام الصفحة والصقه بعد الرسالة.",
        text: "افتح صفحة ويكيبيديا دي واقراها كلها:\nhttps://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing\n\nطلّعلي العلامات اللي بتخلّي الكلام باين إنه مكتوب بالذكاء الاصطناعي. لكل علامة: اسمها، ومثال قصير بالعربي المصري، وإزاي أقولها بشكل طبيعي.\nركّز على اللي بيظهر في البوستات والإيميلات، وسيب اللي يخص ويكيبيديا نفسها.",
      },
      {
        type: "copy",
        title: "الرسالة التانية: وريه كلامك",
        body: "في نفس الشات. حط بوستاتك مكان الأقواس.",
        text: "دي 5 حاجات أنا كاتبها بإيدي:\n\n1) [الصق هنا]\n2) [الصق هنا]\n3) [الصق هنا]\n4) [الصق هنا]\n5) [الصق هنا]\n\nحلّل أسلوبي: طول الجمل، الكلمات اللي بكررها، ببدأ وبختم إزاي، بهزر ولا جد، وبستخدم إيموجي قد إيه.\nاكتبه في نقط قصيرة، وماتجاملنيش. لو حاجة مش واضحة من العينات، اسألني.",
      },
      {
        type: "copy",
        title: "الرسالة التالتة: حوّله لـ Skill",
        body: "في نفس الشات برضه.",
        text: "اعمل Skill اسمها my-voice من كل اللي فوق.\n\nتشتغل كل ما أطلب منك تكتب أو تعدّل كابشن أو بوست أو إيميل أو رسالة.\nجوّاها:\n- أسلوبي زي ما حلّلته، ومعاه جملتين من عيناتي كمثال.\n- ليستة العلامات اللي تبعد عنها.\n- قاعدة: ماتألّفش أرقام ولا قصص عني. لو ناقصك معلومة، اسألني.\n- قبل ما ترد، راجع النص على الليستة وصلّح اللي فاضل.\n\nجهّزهالي ملف ZIP، جوّاه فولدر اسمه my-voice وفيه ملف الـ Skill، عشان أرفعه.",
      },
      {
        type: "steps",
        title: "ارفع الـ Skill",
        items: [
          "نزّل ملف الـ ZIP اللي Claude جهّزه.",
          "افتح claude.ai/customize/skills، ودوس + وبعدين Create skill وبعدين Upload a skill.",
          "لو القايمة عندك فيها Plugins بدل Customize، ادخل Plugins \u200f←\u200f Add \u200f←\u200f Upload plugin وارفع نفس الملف.",
          "اتأكد إن الزرار اللي جنب my-voice مفتوح.",
        ],
      },
      {
        type: "copy",
        title: "الرسالة الرابعة: جرّبها",
        body: "ابعتها في شات جديد، عشان تتأكد إنها بتشتغل لوحدها.",
        text: "اكتبلي كابشن إنستجرام عن [الموضوع]. اسألني الأول عن أي تفصيلة ناقصة، وبعدين اكتب.",
      },
      {
        type: "note",
        title: "راجع بنفسك قبل ما تنشر",
        body: "صفحة ويكيبيديا بتجمع علامات، مش دليل قاطع إن الكلام مكتوب بالذكاء الاصطناعي. فالهدف إن كلامك يبقى شبهك، مش إنك تعدّي من برامج الكشف. ولو جملة مش شبهك، قول لـ Claude يعدّل الـ Skill.",
      },
      {
        type: "links",
        title: "المصادر",
        items: [
          {
            name: "Signs of AI writing",
            url: "https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing",
            note: "صفحة ويكيبيديا اللي في الفيديو، بالإنجليزي.",
          },
          {
            name: "شرح الـ Skills من Claude",
            url: "https://support.claude.com/en/articles/12512180-using-skills-in-claude",
            note: "الطريقة الرسمية للتفعيل والرفع.",
          },
        ],
      },
      {
        type: "links",
        title: "محتاج موقع أو تطبيق لشغلك؟",
        items: [
          {
            name: "كلّمني على واتساب",
            url: "https://wa.me/201043263308",
            note: "ابعتلي فكرتك، ونشوف نبدأ منين.",
          },
        ],
      },
    ],
  },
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

/** The number of a video, counted from the first one published. */
export const videoNumber = (slug: string) =>
  [...videos]
    .sort((a, b) => a.opensAt.localeCompare(b.opensAt))
    .findIndex((video) => video.slug === slug) + 1;

/** The first thing the video points to, for the main button of its page. */
export const videoLink = (video: VideoEntry) =>
  video.blocks.flatMap((block) => (block.type === "links" ? block.items : []))[0];

/** Checked on every visit, so a page opens by itself. The development server shows them all. */
export const isLive = (video: VideoEntry) =>
  import.meta.env.DEV || Date.now() >= Date.parse(video.opensAt);
export const findVideo = (slug: string) =>
  videos.find((video) => video.slug === slug && isLive(video));
export const videoPath = (slug: string) => `/videos/${slug}`;
export const videoPdf = (slug: string) => `/files/videos/${slug}.pdf`;
export const videoCover = (slug: string) => `/images/videos/${slug}.webp`;
export const videoShot = (file: string) => `/images/videos/${file}.webp`;
export const videoPreview = (slug: string) => `/images/videos/${slug}-og.jpg`;
