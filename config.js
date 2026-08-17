const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "Shimu𔘓",
  photo: "./img/sh.jpg",
  music: "./music/hbd.mpeg",

  // ── Theme Colors ──────────────────────────────────────────────
  colors: {
    primary: "#f472b6",
    accent: "#60a5fa",

    dark: {
      background: "#0f172a",
      text: "#f1f5f9",
    },

    light: {
      background: "#fafaf9",
      text: "#1e293b",
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  sections: [
    {
      type: "greeting",
      title: "Hi",
      subtitle:
        "After 6 long years, I finally got the chance to wish you on your birthday.<br>Tried to do something a little different!",
    },

    {
      type: "countdown",
      from: 3,
      goText: "🎉",
    },

    {
      type: "announcement",
      text:
        "It's mine birthday!! :D<br>who became a beautiful part of my life𔘓",

    },

    {
      type: "chatbox",
      message:
        "Happy birthday to you. 🎂 I hope every day of your life is filled with peace, happiness, beautiful moments, and everything your heart wishes for. Wherever life takes you, I hope you always stay happy and keep smiling. Today is all about you. So I have no wishes for myself and no expectations from you—just endless good wishes for you. ❤️",
      buttonText: "Send",
    },

    {
      type: "ideas",
      lines: [
        "That's what I was going to do.",
        "But then I stopped.",
        "I realised, I wanted to do something <strong>special</strong>.",
        "Because you are special to me.",
        "You are a beautiful memory,",
        "a beautiful feeling,",
        "and a beautiful chapter of my life  <span>𔘓</span>",
      ],
      bigLetters: "YOU",
    },

    {
      type: "quote",
      text:
        "Some people stay in our lives by our side, while some stay as beautiful memories. No matter how much distance comes between us, beautiful memories always remain.",
      author: "",
    },

    {
      type: "stars",
      count: 40,
    },

    {
      type: "balloons",
      count: 25,
    },

    {
      type: "profile",
      wishTitle: "Happy Birthday, Someone Special ❤️",
      wishText:
        "I don't know where the future will take us. But I truly hope your future is beautiful.<br>May all your dreams come true, may your smile always remain, and may life give you all the happiness you deserve.<br>May the js.prototypes always be with you! ;)",
    },

    {
      type: "fireworks",
      count: 24,
    },

    {
      type: "confetti",
      count: 9,
    },

    {
      type: "closing",
      text:
        "The only reason I made this little surprise is to make you feel a little special on your birthday. I don't want anything in return. I just want you to be happy, take care of yourself, and keep smiling through life. ❤️ And there is one more thing I want you to know... I don't know what the future holds for us. But if someday you ever feel that our story deserves another chance, just remember one thing—I’m here for you. Always. ❤️ There is no pressure, no expectation, and no force. I just wanted you to know that my door will always be open for you. And even if that day never comes, I will still wish nothing but happiness and peace for you. Be happy. Always. ❤️",

      replayText:
        "And if you ever feel like seeing it again, you can always start from the beginning. Some moments never get old, no matter how many times we revisit them. ✨",
    },
  ],
};