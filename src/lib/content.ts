export type Lang = "ja" | "en";

export const EMAIL = "yahari@skyia.jp";
export const GITHUB = "https://github.com/Ya-hari";
export const X_URL = "https://x.com/Yaaaaahari";

type Work = { name: string; body: string; href?: string };

export const content = {
  ja: {
    nav: { about: "About", works: "Works", contact: "Contact" },
    location: { label: "LOCATION / FIELD", value: "TOKYO, JAPAN" },
    heroSub: "やーはり",
    about: {
      name: "やーはり",
      romaji: "Ya-hari",
      role: "Student",
      lead: ["OSSプロジェクトや", "Webアプリケーションの開発を", "しています。"],
      more: "More",
      facts: [
        ["NAME", "やーはり / Ya-hari"],
        ["LOCATION", "TOKYO, JAPAN"],
        ["ROLE", "Student"],
        ["FOCUS", "OSS / Web アプリケーション開発"],
        ["NOW", "Senri と KinaMoci を開発しながら、インフラや Kubernetes まわりの知識を広げています。"],
      ] as [string, string][],
      stack: "STACK",
    },
    worksAll: "すべての活動",
    worksIntro: "これまでに作ってきたもの。",
    works: [
      { name: "Senri", body: "開発中のプロジェクト。詳細は準備中です。", href: "https://github.com/Senrijs/Senri" },
      { name: "KinaMoci", body: "開発中のプロジェクト。詳細は準備中です。", href: "https://github.com/Ya-hari/KinaMoci" },
      {
        name: "BlueArchiveAPI",
        body: "ブルーアーカイブのゲームデータを提供するRESTful API。",
        href: "https://github.com/Ya-hari/BlueArchiveAPI",
      },
      { name: "Alt-bot", body: "サーバー運営に役立つ基本機能と独自の経済システムを備えたDiscord Bot。", href: "https://github.com/Ya-hari/Alt-bot" },
    ] as Work[],
    contact: {
      lead: "お仕事のご相談、OSSへの参加、ちょっとした雑談など、お気軽にご連絡ください。",
      button: "Contact",
      form: { name: "お名前", email: "メールアドレス", message: "メッセージ", send: "送信する", sent: "メールアプリを開きました" },
      note: "送信するとメールアプリが開きます。",
    },
  },
  en: {
    nav: { about: "About", works: "Works", contact: "Contact" },
    location: { label: "LOCATION / FIELD", value: "TOKYO, JAPAN" },
    heroSub: "Yahari",
    about: {
      name: "Yahari",
      romaji: "Ya-hari",
      role: "Student",
      lead: ["I build OSS projects", "and web applications."],
      more: "More",
      facts: [
        ["NAME", "Yahari / やーはり"],
        ["LOCATION", "TOKYO, JAPAN"],
        ["ROLE", "Student"],
        ["FOCUS", "OSS / Web application development"],
        ["NOW", "Building Senri and KinaMoci, while expanding my knowledge of infrastructure and Kubernetes."],
      ] as [string, string][],
      stack: "STACK",
    },
    worksAll: "All activities",
    worksIntro: "Things I have built so far.",
    works: [
      { name: "Senri", body: "A project in development. Details coming soon.", href: "https://github.com/Senrijs/Senri" },
      { name: "KinaMoci", body: "A project in development. Details coming soon.", href: "https://github.com/Ya-hari/KinaMoci" },
      {
        name: "BlueArchiveAPI",
        body: "A RESTful API serving Blue Archive game data.",
        href: "https://github.com/Ya-hari/BlueArchiveAPI",
      },
      { name: "Alt-bot", body: "A Discord bot with core server tools and its own economy system.", href: "https://github.com/Ya-hari/Alt-bot" },
    ] as Work[],
    contact: {
      lead: "Feel free to reach out about work, joining OSS projects, or just a chat.",
      button: "Contact",
      form: { name: "Name", email: "Email", message: "Message", send: "Send", sent: "Mail app opened" },
      note: "Sending opens your mail app.",
    },
  },
} as const;

export const technologies = [
  { title: "LANGUAGE", items: ["TypeScript / JavaScript", "Go", "Rust", "Ruby", "C#"] },
  { title: "FRONTEND", items: ["React", "Next.js", "Vue.js"] },
  { title: "BACKEND", items: ["Go", "Rust", "Node.js", "Bun"] },
  { title: "INFRASTRUCTURE", items: ["Docker", "Kubernetes (k8s)", "Linux"] },
  { title: "DATABASE", items: ["MySQL", "PostgreSQL"] },
  { title: "TOOLS", items: ["Git", "Github"] },
] as const;
