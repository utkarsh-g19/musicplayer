export type Track = {
  id: string; // YouTube video id — the source of truth for playback + cover art
  title: string;
  artist: string;
};

// Sourced from "Claude Media Player.txt" — a running dump of nostalgia
// tracks (slowed+reverb edits, 90s/2000s Bollywood, a couple of foreign
// throwbacks). Titles/artists are cleaned up from the raw YouTube titles.
export const playlist: Track[] = [
  {
    id: "KXQrzsUyYV0",
    title: "Khuda Jaane (Slowed + Reverb)",
    artist: "KK",
  },
  {
    id: "7VHzR0Rp91Y",
    title: "Teri Ore (Slowed + Reverb + LoFi)",
    artist: "Rahat Fateh Ali Khan",
  },
  {
    id: "oGneAab3e88",
    title: "Jai Jai Shivshankar",
    artist: "Vishal & Shekhar, Benny Dayal — from War",
  },
  {
    id: "NJwGCa0QRz8",
    title: "Oh Ho Ho Ho (Remix)",
    artist: "Sukhbir, Ikka — from Hindi Medium",
  },
  {
    id: "trOGNQFiPWE",
    title: "La Despedida",
    artist: "Daddy Yankee",
  },
  {
    id: "-4M2XBfz6nA",
    title: "Dil Pe Chalai Chhuriya",
    artist: "90s Hit",
  },
  {
    id: "qOBLUgHsVN8",
    title: "Proper Patola (Slowed + Reverb)",
    artist: "Diljit Dosanjh, Badshah",
  },
  {
    id: "iEdlXLMZKWI",
    title: "Kiya Kiya (Bass Boosted)",
    artist: "From Welcome",
  },
  {
    id: "p_ee3d8bU-A",
    title: "Ucha Lamba Kad (Slowed + Reverb)",
    artist: "Insane Ashraf",
  },
  {
    id: "giqhzwd41UY",
    title: "Twist (Slowed + Reverb)",
    artist: "Neeraj Shridhar — Sangharaj",
  },
  {
    id: "tzUw6ffyOlI",
    title: "Bloody Mary (Outro, Looped, Slowed + Reverb)",
    artist: "Lady Gaga",
  },
];
