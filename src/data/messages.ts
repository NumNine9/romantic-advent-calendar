// src/data/messages.ts
export const doorMessages: string[] = [
  "Song of Songs 4:7 - You are altogether beautiful, my darling; there is no flaw in you.",
  "The way you laugh is my favorite sound.",
  "Jeremiah 29:11 - For I know the plans I have for you...",
  "Remember our first date? I was so nervous.",
  "I love how you always strive to be better. It inspires me.",
  "Proverbs 31:25 - She is clothed with strength and dignity...",
  "I promise to always make you tea just the way you like it.",
  "Thinking of you fills me with joy.",
  "1 Corinthians 13:4-7 - Love is patient, love is kind...",
  "Your smile brightens my darkest days.",
  "Philippians 4:13 - I can do all things through Christ who strengthens me.",
  "I cherish our deep conversations.",
  "Your strength and grace amaze me every day.",
  "Psalm 46:5 - God is within her, she will not fall.",
  "I love watching you grow and pursue your dreams.",
  "Our journey together is my favorite story.",
  "Isaiah 40:31 - But those who hope in the Lord will renew their strength.",
  "Your kindness to others inspires me to be better.",
  "I'm grateful for every moment with you.",
  "Romans 15:13 - May the God of hope fill you with all joy and peace.",
  "Your passion for life is contagious.",
  "I love how we can be silly together.",
  "You make me want to be the best version of myself.",
  "Day 24: My greatest adventure is always with you. I love you.",
];

export const getStartDate = (): Date => {
  const currentYear = new Date().getFullYear();
  return new Date(currentYear, 11, 1); // December 1st of current year
};
