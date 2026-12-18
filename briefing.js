const briefings = {
  65: [
    "Start here after Infinity War. As the Avengers revisit familiar places, watch the blue cube called the Tesseract during the Battle of New York.",
    "In 2012, Loki grabs the fallen Tesseract and escapes. His story now takes a different path from the Loki who went back to Asgard.",
    "Infinity War ke baad yahan se shuru karo. Jab Avengers New York ki purani ladai mein lautein, neele cube Tesseract par nazar rakhna.",
    "2012 mein Tesseract girta hai aur Loki use lekar bhaag jaata hai. Ab is Loki ki kahaani Asgard waapas jaane waale Loki se alag hai.",
  ],
  76: [
    "The Time Variance Authority, or TVA, monitors history. Watch what happens when someone makes a choice the TVA says they were never meant to make.",
    "Sylvie is a variant of Loki. She has her own history and goals. Together they learn that He Who Remains created the TVA.",
    "Time Variance Authority yaani TVA, waqt par nazar rakhti hai. Agar koi TVA ke hisaab se galat faisla le, toh uske saath kya hota hai?",
    "Sylvie bhi Loki ka ek version hai, yaani ek variant. Uski apni kahaani aur apne maqsad hain. Dono ko pata chalta hai ki He Who Remains ne TVA banayi thi.",
  ],
  90: [
    "Peter asks Doctor Strange to help keep his identity a secret. Watch how differently the visitors from other worlds react to Spider-Man.",
    "Three Peter Parkers meet. Each became Spider-Man on his own Earth, so they can swap stories about villains the others have never faced.",
    "Peter apni pehchaan chhupane ke liye Doctor Strange se madad maangta hai. Doosri duniya se aaye log Spider-Man ko kaise pehchaante hain?",
    "Teen Peter Parker milte hain. Teeno apni-apni Earth par Spider-Man bane. Isliye ek Peter jis villain ko pehchaanta hai, doosre shayad usse kabhi mile hi nahi.",
  ],
  118: [
    "America Chavez can open doorways between universes. Look for familiar faces with unfamiliar jobs, and listen for the numbers people use to identify each Earth.",
    "On Earth-838, Reed Richards explains an incursion. The boundary between two universes breaks down, and the collision can destroy one or both.",
    "America Chavez ek universe se doosre mein jaane ke liye raasta khol sakti hai. Dhyaan dena ki har Earth ko kaise alag number se pehchaana jaata hai.",
    "Earth-838 par Reed Richards incursion samjhaata hai. Do universes ki sarhad toot jaati hai aur takkar mein ek ya dono khatam ho sakte hain.",
  ],
  130: [
    "Think of each timeline as a thread. The TVA’s Temporal Loom gathers those threads together. What happens when more and more keep appearing?",
    "Loki destroys the Loom and sustains the branching timelines himself. The glowing tree shows many different futures growing together, each with lives of its own.",
    "Har timeline ko ek dhaaga samjho. TVA ka Temporal Loom in dhaagon ko saath bunta hai. Agar naye dhaage aate hi rahein toh kya hoga?",
    "Loki Loom tod deta hai aur khud timelines ko sambhaalta hai. Us chamakte ped ki har shaakh par logon ki apni zindagi aur apna kal hai.",
  ],
  149: [
    "Meet Reed, Sue, Johnny and Ben on Earth-828. They’re already a team. Their futuristic city looks like the 1960s because this Earth has its own history.",
    "Galactus wants Franklin, Reed and Sue’s son. When the baby brings Sue back to life, we see why even a planet-eater noticed his power.",
    "Earth-828 par Reed, Sue, Johnny aur Ben pehle se ek team hain. Yahan 1960s mein bhi futuristic technology hai, kyunki is Earth ki apni history hai.",
    "Galactus ko Reed aur Sue ka beta Franklin chahiye. Jab baby Franklin apni maa ko phir se zinda karta hai, uski taaqat ka andaaza lagta hai.",
  ],
};

const comicBriefs = [
  [
    "Behind the mask",
    "Victor von Doom rules Latveria. He combines science with sorcery, and his rivalry with Reed Richards goes back to his first appearance in Fantastic Four #5.",
    "Victor von Doom Latveria ka ruler hai. Woh science aur jaadu dono istemaal karta hai. Fantastic Four #5 mein pehli baar dikhte hi uski takkar Reed Richards se hui.",
  ],
  [
    "Secret Wars (1984)",
    "The Beyonder takes heroes and villains to a planet called Battleworld and pits them against each other. Here, Battleworld is an arena.",
    "Beyonder heroes aur villains ko Battleworld naam ke planet par le jaata hai aur unhe aapas mein ladaata hai. Yahan Battleworld ek akhaada hai.",
  ],
  [
    "Secret Wars (2015)",
    "Incursions tear the multiverse apart. With Molecule Man’s help, Doom saves pieces of different realities and joins them into a new Battleworld that he rules.",
    "Incursions se multiverse bikhar jaata hai. Molecule Man ki madad se Doom alag-alag duniyaon ke tukde bachaata hai, unhe jodkar naya Battleworld banaata hai aur wahan raaj karta hai.",
  ],
];

const briefingSources = [
  [
    "D23 · From Endgame to Loki",
    "https://d23.com/7-magical-mischievous-highlights-from-the-loki-press-conference/",
  ],
  [
    "D23 · Loki, Sylvie and the TVA",
    "https://d23.com/everything-to-watch-before-ant-man-and-the-wasp-quantumania/",
  ],
  [
    "Sony Pictures · Spider-Man: No Way Home",
    "https://www.sonypictures.com/movies/spidermannowayhome",
  ],
  [
    "Los Angeles Times · The three Peter Parkers",
    "https://www.latimes.com/entertainment-arts/movies/story/2022-01-14/spider-man-no-way-home-writers-peter-parker",
  ],
  [
    "D23 · Doctor Strange in the Multiverse of Madness",
    "https://d23.com/a-to-z/doctor-strange-in-the-multiverse-of-madness-film/",
  ],
  [
    "ComicBook · MCU incursions",
    "https://comicbook.com/marvel/news/marvel-incursions-explained-mcu-doctor-strange-2/",
  ],
  [
    "TV Insider · The Temporal Loom",
    "https://www.tvinsider.com/1111345/loki-season-2-finale-questions-answered-god-season-3-citadel-sylvie-ravonna-alioth/",
  ],
  [
    "Entertainment Weekly · Loki season two",
    "https://ew.com/tv/loki-season-2-finale-explained/",
  ],
  [
    "D23 · Meet the Fantastic Four",
    "https://d23.com/the-fantastic-four-first-steps-cast-talks-putting-their-whole-hearts-into-marvel-studios-cosmic-action-adventure/",
  ],
  [
    "Entertainment Weekly · The family on Earth-828",
    "https://ew.com/the-fantastic-four-first-steps-ending-explained-11777746",
  ],
  [
    "D23 · Doctor Doom’s comic origins",
    "https://d23.com/what-to-know-before-avengers-doomsday-premieres/",
  ],
  [
    "Marvel Comics · Secret Wars reading list",
    "https://share.marvel.com/comics/discover/508/secret-wars",
  ],
  [
    "Space.com · Two versions of Battleworld",
    "https://www.space.com/entertainment/space-movies-shows/avengers-doomsday-what-is-battleworld",
  ],
];
