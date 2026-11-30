import { Performer } from "@/types";

// 逗子ライブインクルーシブ2027 出演者（あいうえお順）。出典: 2026-11-30 プレスリリース
export const performers: Performer[] = [
  {
    id: "asoh-kahori",
    name: "麻生かほ里",
    nameKana: "あそう かほり",
    role: "ボーカル",
    profile:
      "LIVE INCLUSIVEのコンセプトに賛同し、初回から続けて出演する、いまやこのコンサートの代名詞的存在。卓越した歌唱力には定評があり、「レ・ミゼラブル」や「サウンド・オブ・ミュージック」などのミュージカルや、ディズニーアニメ「アラジン」のジャスミン役など、俳優・声優として幅広く活躍。また、アニメやゲームの主題歌も多数担当している。",
    thumbnail: "/images/performers/kaoriasoh.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/kaoriasoh.jpg",
    sns: [
      { type: "website", url: "https://www.amuse.co.jp/artist/A0092/index.html" },
      { type: "instagram", url: "https://www.instagram.com/kaoriasoh_official/" },
      { type: "x", url: "https://x.com/kaoriasoh/" },
    ],
  },
  {
    id: "ishizuka-takamitsu",
    name: "石塚隆充",
    nameKana: "いしづか たかみつ",
    role: "ボーカル",
    profile:
      "名実ともに日本を代表するフラメンコ歌手。'98スペインへ留学、カンテを学びながら、現地のタブラオやメディアに出演。2006年に帰国後からはジャズやラテンの音楽家との共演、後進の指導を開始。11-12年にはスペイン単独ライブツアーを開催、「日出ずる国のカンタオール」と称賛を浴びる。フラメンコ界にとどまることなく、クラシック、ジャズ、ラテン、タンゴ等、他ジャンルの一流音楽家との共演や、舞台の音楽監修、作編曲、各種テレビ出演にも及ぶ。",
    thumbnail: "/images/performers/takamitsuishizuka.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/takamitsuishizuka.jpg",
    sns: [
      { type: "website", url: "https://www.coreport.jp/artist/takamitsu_rpol-10002.html" },
    ],
  },
  {
    id: "oki-jin",
    name: "沖仁",
    nameKana: "おき じん",
    role: "ギター",
    profile:
      "幼少期よりギターを学び、Okanagan College（カナダ）卒業後、スペインへ渡り、名手セラニートに師事。2006年メジャーデビュー。2010年、Concurso Internacional de Guitarra Flamenca “Niño Ricardo”国際部門で審査員満場一致の優勝を果たし、アジア人として初の快挙を成し遂げる。2026年、「II Concurso Internacional Cajasol de Composición para Flamenco Sinfónico」において、作曲・オーケストレーションを手がけた『Círculos［シルクロ］～円～』がMención Extraordinaria（特別顕賞）を受賞。演奏に加え、作曲にも活動の幅を広げている。",
    thumbnail: "/images/performers/jinoki.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/jinoki.jpg",
    sns: [{ type: "website", url: "https://jinoki.info/" }],
  },
  {
    id: "keima-touma",
    name: "ケーマトーマ",
    nameKana: "けーまとーま",
    role: "手話通訳・パフォーマンス",
    profile:
      "元アイドルケーマと現役高校教諭トーマふたりの手話通訳ユニット。名付け親は落語家の林家正蔵氏。NHK「おかあさんといっしょ」やドラマへの出演、東京五輪やデフリンピック会場、ライブやイベント等、エンタメ界での手話通訳を主に担当し、北海道から沖縄、海外までも通訳活動の場を広げている。また、教えている高校の手話部も全国大会の常連校へと導き、2026年9月の全国大会「全国高校生手話パフォーマンス甲子園」では1位（優勝）を勝ち取った。LIVE INCLUSIVEへは第2回から手話通訳として参加し、今回この公演では初めて楽曲に合わせた手話パフォーマンスも担当する。",
    thumbnail: "/images/performers/keimatouma.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/keimatouma.jpg",
    sns: [{ type: "x", url: "https://x.com/KEIMATOUMA" }],
  },
  {
    id: "sakagami-ryo",
    name: "坂上領",
    nameKana: "さかがみ りょう",
    role: "フルート",
    profile:
      "1978年6月9日生まれ。東京大学教育学部附属中・高、日本大学芸術学部音楽学科フルート科卒。様々なジャンルを「広く深く」追求。2001年、帆足彩(vn)と結成したラテン系脱力バンド【チャランガぽよぽよ】にてアルバム3枚をリリース。共演・録音参加アーティストに生田絵梨花、井上芳雄、香取慎吾、加山雄三、草彅剛、クミコ、菅原洋一、高嶋ちさ子、Chage、天童よしみ、NAOTO、松下奈緒など多数。映画『テルマエ・ロマエⅡ』『免許返納』、NHK『名曲アルバム』、ゲーム『レイトン教授』シリーズなどにも参加。雑誌「THE FLUTE」「THE SAX」での連載や教則本の出版も手がける。フルートを中心にウィンドシンセサイザー、リコーダー、オカリナなども駆使し、幅広い音楽活動を展開。",
    thumbnail: "/images/performers/ryosakagami.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/ryosakagami.jpg",
    sns: [{ type: "website", url: "https://www.ryosakagami.com/" }],
  },
  {
    id: "sekimoto-taiki",
    name: "関本泰輝",
    nameKana: "せきもと たいき",
    role: "ボーカル",
    profile:
      "生まれつき脳性麻痺という体や声帯を思うように使うことができないハンディキャップを持ちながらも、独自の歌唱法で聞く人の心に癒しを届けてくれる奇跡の車いすシンガー。14才から活動を開始し、関西のライブハウスを中心に精力的にライブ活動を行う。2022年には、母親への感謝の気持ちを込めた名曲「Myself」を制作。後にこの楽曲がきっかけとなり、2023年12月にテイチクエンタテインメントよりメジャーデビュー。素直な目線で歌った等身大の楽曲と、唯一無二の歌声で年代問わず幅広い層から支持されている。",
    thumbnail: "/images/performers/taikisekimoto.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/taikisekimoto.jpg",
    sns: [{ type: "website", url: "https://sekimototaiki.net/" }],
  },
  {
    id: "tomita-uchu",
    name: "富田宇宙 with 高辻なつみ",
    nameKana: "とみた うちゅう / たかつじ なつみ",
    role: "ブラインドダンス",
    profile:
      "東京2020、パリ2024のパラリンピック2大会で計5つのメダルを獲得した競泳選手。視覚障がい者による社交ダンス競技「ブラインドダンス」でも無敗のアジアチャンピオンであり、障がいの有無を超えたショーダンスを通じて、「誰もが自分らしくいていいんだ」というメッセージを届ける活動を行っている。日本テレビ「24時間テレビ」ではタレントの佐藤栞里とペアを組んで芸能人社交ダンス部に参加。NHK紅白歌合戦では松平健のバックダンサーを務めるなど、メディア出演も多数。\n\n高辻なつみ（パフォーマンスパートナー）\n幼少期よりクラシックバレエ、ジャズダンス、ヒップホップなどを経て、21歳で社交ダンスに出会う。海外遠征を重ね、現在もプロラテン現役選手として奮闘中。",
    thumbnail: "/images/performers/uchutomita.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/uchutomita.jpg",
    sns: [{ type: "website", url: "https://uchutomita.com/" }],
  },
  {
    id: "nancho-usagi",
    name: "難聴うさぎ",
    nameKana: "なんちょう うさぎ",
    role: "手話パフォーマンス",
    profile:
      "生まれつき耳が聞こえず、1歳から補聴器を使用。読唇術や手話も身につけた。SNSで日常を発信し、多くの共感を集めている。情報アクセシビリティや共生社会の実現を目指して、企業・自治体との協働や講演活動にも取り組む。著書に『音のない世界でコミュ力を磨く』（KADOKAWA）。本公演では、音楽を「目で感じる」手話パフォーマンスで、聞こえる人と聞こえない人が同じステージを分かち合う瞬間を届ける。",
    thumbnail: "/images/performers/nanchousagi.jpg",
    thumbnailPosition: "top",
    photo: "/images/performers/nanchousagi.jpg",
    sns: [
      { type: "website", url: "https://www.u-8.tokyo/talent/usagi-nancyo/" },
      { type: "youtube", url: "https://www.youtube.com/channel/UCcChCSqbhRgB0GA8fcd3dFQ" },
      { type: "tiktok", url: "https://www.tiktok.com/@yuixrab" },
      { type: "x", url: "https://x.com/yuixrab" },
      { type: "instagram", url: "https://www.instagram.com/yuixrab" },
    ],
  },
  {
    id: "yamadera-koichi",
    name: "山寺宏一",
    nameKana: "やまでら こういち",
    role: "ボーカル",
    profile:
      "声優として幅広く活躍。アニメ、洋画吹替、ドラマ、舞台など多彩な分野で第一線を走り続け、「七色の声を持つ男」と称される。主な出演作に『新世紀エヴァンゲリオン』加持リョウジ役、『それいけ！アンパンマン』チーズ役、「ルパン三世」シリーズ（銭形警部役）、『アラジン』ジーニー役など。洋画吹替えでは、エディ・マーフィーやジム・キャリー、ウィル・スミス、クリス・プラットなどを担当。俳優としても、NHK大河ドラマ「鎌倉殿の13人」やNHK連続テレビ小説「あんぱん」に出演するなど、豊かな表現力と圧倒的な演技力で世代を超えて支持されている。",
    thumbnail: "/images/performers/koichiyamadera.jpg",
    thumbnailPosition: "top",
    thumbnailSuffix: "スペシャルゲスト",
    photo: "/images/performers/koichiyamadera.jpg",
    sns: [
      { type: "website", url: "https://across-ent.com/voice_actor/detail.html?id=101" },
    ],
  },
  {
    id: "watanabe-chihiro",
    name: "わたなべちひろ",
    nameKana: "わたなべ ちひろ",
    role: "ピアノ・ボーカル",
    profile:
      "2004年生まれ。2013年「ヘレンケラー記念音楽コンクール」ピアノ低学年の部1位を受賞。2016年国際フォーラムでジョンレノンのImagineを弾き語りした事がきっかけで音楽活動が始まる。2017年ニューヨークのアポロシアターアマチュアナイトに出場。2018年NHKドキュメンタリー番組『イマジンそこに「境界」はない』が放送される。14歳、渋谷eggmanにてワンマンライブ。2021年東京2020パラリンピック閉会式に出演。本公演には2025から参加し、毎回圧巻のパフォーマンスを演じている。",
    thumbnail: "/images/performers/chihirowatanabe.jpg",
    photo: "/images/performers/chihirowatanabe.jpg",
    sns: [
      { type: "website", url: "https://chihirowofficial.wixsite.com/allsmiles" },
      { type: "youtube", url: "https://www.youtube.com/channel/UCdaZGZnt4TX_7OpPBR4WLJg" },
      { type: "instagram", url: "https://www.instagram.com/team_chihiro/" },
    ],
  },
];

export const bandMembers: { name: string; part: string }[] = [
  { name: "進藤克己", part: "音楽監督・キーボード" },
  { name: "細川圭一", part: "ギター" },
  { name: "大和田ハルヲ", part: "ベース" },
  { name: "坪根剛介", part: "ドラムス" },
  { name: "帆足彩", part: "ヴァイオリン" },
];

export const mc = "MITSUMI";
