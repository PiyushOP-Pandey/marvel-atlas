"use strict";
;
// data.js
window.ATLAS = {
  entries: [
    {
      id: 1,
      title: "Iron Man",
      kind: "FILM",
      chapter: 1,
      year: "2008",
      connection: "Tony Stark; the Avengers Initiative.",
      minutes: 126,
      mature: false,
      links: [],
    },
    {
      id: 2,
      title: "The Incredible Hulk",
      kind: "FILM",
      chapter: 1,
      year: "2008",
      connection: "Bruce Banner and the gamma storyline.",
      minutes: 112,
      mature: false,
      links: [],
    },
    {
      id: 3,
      title: "Iron Man 2",
      kind: "FILM",
      chapter: 1,
      year: "2010",
      connection: "Rhodey, Natasha and S.H.I.E.L.D.",
      minutes: 125,
      mature: false,
      links: [],
    },
    {
      id: 4,
      title: "A Funny Thing Happened on the Way to Thor’s Hammer",
      kind: "SHORT",
      chapter: 1,
      year: "2011",
      connection: "Coulson en route to New Mexico; bonus placement.",
      minutes: 4,
      mature: false,
      links: [],
    },
    {
      id: 5,
      title: "Thor",
      kind: "FILM",
      chapter: 1,
      year: "2011",
      connection: "Asgard, Loki and the Tesseract setup.",
      minutes: 114,
      mature: false,
      links: [],
    },
    {
      id: 6,
      title: "The Consultant",
      kind: "SHORT",
      chapter: 1,
      year: "2011",
      connection: "Connects Hulk’s ending to S.H.I.E.L.D.",
      minutes: 4,
      mature: false,
      links: [],
    },
    {
      id: 7,
      title: "Captain America: The First Avenger",
      kind: "FILM",
      chapter: 1,
      year: "2011",
      connection: "Steve, Peggy, Bucky and the Tesseract.",
      minutes: 124,
      mature: false,
      links: [],
    },
    {
      id: 8,
      title: "The Avengers",
      kind: "FILM",
      chapter: 1,
      year: "2012",
      connection: "The original team comes together.",
      minutes: 143,
      mature: false,
      links: [1, 2, 3, 5, 7],
    },
    {
      id: 9,
      title: "Item 47",
      kind: "SHORT",
      chapter: 1,
      year: "2012",
      connection: "Aftermath of the Battle of New York.",
      minutes: 12,
      mature: false,
      links: [],
    },
    {
      id: 10,
      title: "Iron Man 3",
      kind: "FILM",
      chapter: 2,
      year: "2013",
      connection: "Tony after the Avengers; leads to All Hail the King.",
      minutes: 130,
      mature: false,
      links: [],
    },
    {
      id: 11,
      title: "Agent Carter (One-Shot)",
      kind: "SHORT",
      chapter: 2,
      year: "2013",
      connection: "Peggy’s post-war career; a standalone short.",
      minutes: 15,
      mature: false,
      links: [],
    },
    {
      id: 12,
      title: "Agents of S.H.I.E.L.D. S1 • E1–7",
      kind: "LEG TV",
      chapter: 2,
      year: "2013",
      connection: "Coulson’s team; first modern TV detour.",
      minutes: 308,
      mature: false,
      links: [],
    },
    {
      id: 13,
      title: "Thor: The Dark World",
      kind: "FILM",
      chapter: 2,
      year: "2013",
      connection: "The Aether and cosmic mythology.",
      minutes: 112,
      mature: false,
      links: [],
    },
    {
      id: 14,
      title: "Agents of S.H.I.E.L.D. S1 • E8–16",
      kind: "LEG TV",
      chapter: 2,
      year: "2013–14",
      connection: "Continues through the Thor tie-in.",
      minutes: 396,
      mature: false,
      links: [],
    },
    {
      id: 15,
      title: "All Hail the King",
      kind: "SHORT",
      chapter: 2,
      year: "2014",
      connection: "Trevor Slattery; later echoes in Shang-Chi.",
      minutes: 14,
      mature: false,
      links: [],
    },
    {
      id: 16,
      title: "Captain America: The Winter Soldier",
      kind: "FILM",
      chapter: 2,
      year: "2014",
      connection: "S.H.I.E.L.D. turning point.",
      minutes: 136,
      mature: false,
      links: [7, 8],
    },
    {
      id: 17,
      title: "Agents of S.H.I.E.L.D. S1 • E17–22",
      kind: "LEG TV",
      chapter: 2,
      year: "2014",
      connection: "Repercussions of The Winter Soldier.",
      minutes: 264,
      mature: false,
      links: [],
    },
    {
      id: 18,
      title: "Guardians of the Galaxy",
      kind: "FILM",
      chapter: 2,
      year: "2014",
      connection: "Cosmic characters and an Infinity Stone.",
      minutes: 122,
      mature: false,
      links: [],
    },
    {
      id: 19,
      title: "Agents of S.H.I.E.L.D. S2 • E1–10",
      kind: "LEG TV",
      chapter: 2,
      year: "2014",
      connection: "New mysteries and Inhuman origins.",
      minutes: 440,
      mature: false,
      links: [],
    },
    {
      id: 20,
      title: "Agent Carter S1 (8 episodes)",
      kind: "LEG TV",
      chapter: 2,
      year: "2015",
      connection: "Peggy and Howard Stark after WWII.",
      minutes: 344,
      mature: false,
      links: [],
    },
    {
      id: 21,
      title: "Agents of S.H.I.E.L.D. S2 • E11–19",
      kind: "LEG TV",
      chapter: 2,
      year: "2015",
      connection: "Continues Coulson’s mission.",
      minutes: 396,
      mature: false,
      links: [],
    },
    {
      id: 22,
      title: "Daredevil S1 (13 episodes)",
      kind: "DEF TV",
      chapter: 2,
      year: "2015",
      connection: "Matt Murdock and Wilson Fisk; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 23,
      title: "Avengers: Age of Ultron",
      kind: "FILM",
      chapter: 2,
      year: "2015",
      connection: "Wanda, Vision and the expanding team.",
      minutes: 141,
      mature: false,
      links: [8, 16, 18],
    },
    {
      id: 24,
      title: "Agents of S.H.I.E.L.D. S2 • E20–22",
      kind: "LEG TV",
      chapter: 2,
      year: "2015",
      connection: "After the Avengers crossover.",
      minutes: 132,
      mature: false,
      links: [],
    },
    {
      id: 25,
      title: "WHIH Newsfront S1 (5 clips)",
      kind: "EXTRA",
      chapter: 2,
      year: "2015",
      connection: "In-universe news promoting Ant-Man.",
      minutes: 12,
      mature: false,
      links: [],
    },
    {
      id: 26,
      title: "Ant-Man",
      kind: "FILM",
      chapter: 2,
      year: "2015",
      connection: "Scott Lang, Hank Pym and quantum technology.",
      minutes: 117,
      mature: false,
      links: [],
    },
    {
      id: 27,
      title: "Agents of S.H.I.E.L.D. S3 • E1–10",
      kind: "LEG TV",
      chapter: 3,
      year: "2015",
      connection: "Inhuman storyline continues.",
      minutes: 440,
      mature: false,
      links: [],
    },
    {
      id: 28,
      title: "Jessica Jones S1 (13 episodes)",
      kind: "DEF TV",
      chapter: 3,
      year: "2015",
      connection: "Introduces Jessica; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 29,
      title: "Agent Carter S2 (10 episodes)",
      kind: "LEG TV",
      chapter: 3,
      year: "2016",
      connection: "Peggy’s next adventure.",
      minutes: 430,
      mature: false,
      links: [],
    },
    {
      id: 30,
      title: "Agents of S.H.I.E.L.D. S3 • E11–19",
      kind: "LEG TV",
      chapter: 3,
      year: "2016",
      connection: "Builds toward Civil War.",
      minutes: 396,
      mature: false,
      links: [],
    },
    {
      id: 31,
      title: "Daredevil S2 (13 episodes)",
      kind: "DEF TV",
      chapter: 3,
      year: "2016",
      connection: "Introduces Frank Castle and Elektra; mature.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 32,
      title: "WHIH Newsfront S2 (5 clips)",
      kind: "EXTRA",
      chapter: 3,
      year: "2016",
      connection: "Public debate over superheroes.",
      minutes: 15,
      mature: false,
      links: [],
    },
    {
      id: 33,
      title: "Captain America: Civil War",
      kind: "FILM",
      chapter: 3,
      year: "2016",
      connection: "Sokovia Accords; Peter Parker and T’Challa.",
      minutes: 147,
      mature: false,
      links: [16, 23, 26],
    },
    {
      id: 34,
      title: "Agents of S.H.I.E.L.D. S3 • E20–22",
      kind: "LEG TV",
      chapter: 3,
      year: "2016",
      connection: "Responds to the Accords.",
      minutes: 132,
      mature: false,
      links: [],
    },
    {
      id: 35,
      title: "Team Thor: Part 1",
      kind: "EXTRA",
      chapter: 3,
      year: "2016",
      connection: "Non-canon comedy sketch.",
      minutes: 3,
      mature: false,
      links: [],
    },
    {
      id: 36,
      title: "Agents of S.H.I.E.L.D. S4 • E1–8",
      kind: "LEG TV",
      chapter: 3,
      year: "2016",
      connection: "Ghost Rider and new technology.",
      minutes: 352,
      mature: false,
      links: [],
    },
    {
      id: 37,
      title: "Luke Cage S1 (13 episodes)",
      kind: "DEF TV",
      chapter: 3,
      year: "2016",
      connection: "Harlem’s hero; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 38,
      title: "Doctor Strange",
      kind: "FILM",
      chapter: 3,
      year: "2016",
      connection: "Sorcery, dimensions and the Time Stone.",
      minutes: 115,
      mature: false,
      links: [5],
    },
    {
      id: 39,
      title: "Agents of S.H.I.E.L.D.: Slingshot (6 shorts)",
      kind: "LEG TV",
      chapter: 3,
      year: "2016",
      connection: "Elena’s story; watch after S4 E8.",
      minutes: 28,
      mature: false,
      links: [],
    },
    {
      id: 40,
      title: "Agents of S.H.I.E.L.D. S4 • E9–22",
      kind: "LEG TV",
      chapter: 3,
      year: "2017",
      connection: "Continues the season’s main arcs.",
      minutes: 616,
      mature: false,
      links: [],
    },
    {
      id: 41,
      title: "Team Thor: Part 2",
      kind: "EXTRA",
      chapter: 3,
      year: "2017",
      connection: "Non-canon comedy sketch.",
      minutes: 5,
      mature: false,
      links: [],
    },
    {
      id: 42,
      title: "Iron Fist S1 (13 episodes)",
      kind: "DEF TV",
      chapter: 3,
      year: "2017",
      connection: "Danny Rand and the Hand; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 43,
      title: "Guardians of the Galaxy Vol. 2",
      kind: "FILM",
      chapter: 3,
      year: "2017",
      connection: "The Guardians’ family story.",
      minutes: 136,
      mature: false,
      links: [],
    },
    {
      id: 44,
      title: "Spider-Man: Homecoming",
      kind: "FILM",
      chapter: 3,
      year: "2017",
      connection: "Peter’s first solo MCU film.",
      minutes: 133,
      mature: false,
      links: [33],
    },
    {
      id: 45,
      title: "The Defenders (8 episodes)",
      kind: "DEF TV",
      chapter: 3,
      year: "2017",
      connection: "Street-level team crossover; mature series.",
      minutes: 400,
      mature: true,
      links: [22, 28, 31, 37, 42],
    },
    {
      id: 46,
      title: "Inhumans (8 episodes)",
      kind: "LEG TV",
      chapter: 3,
      year: "2017",
      connection: "Separate royal-family storyline; disputed continuity.",
      minutes: 344,
      mature: false,
      links: [],
    },
    {
      id: 47,
      title: "Thor: Ragnarok",
      kind: "FILM",
      chapter: 3,
      year: "2017",
      connection: "Asgard and Hulk’s path into Infinity War.",
      minutes: 130,
      mature: false,
      links: [],
    },
    {
      id: 48,
      title: "The Punisher S1 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2017",
      connection: "Frank’s solo story; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 49,
      title: "Runaways S1 (10 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2017–18",
      connection: "Young heroes; legacy TV continuity.",
      minutes: 450,
      mature: false,
      links: [],
    },
    {
      id: 50,
      title: "Agents of S.H.I.E.L.D. S5 • E1–18",
      kind: "LEG TV",
      chapter: 4,
      year: "2017–18",
      connection: "Time and cosmic storylines.",
      minutes: 792,
      mature: false,
      links: [],
    },
    {
      id: 51,
      title: "Black Panther",
      kind: "FILM",
      chapter: 4,
      year: "2018",
      connection: "Wakanda, vibranium and T’Challa.",
      minutes: 134,
      mature: false,
      links: [],
    },
    {
      id: 52,
      title: "Team Darryl",
      kind: "EXTRA",
      chapter: 4,
      year: "2018",
      connection: "Non-canon comedy sketch.",
      minutes: 6,
      mature: false,
      links: [],
    },
    {
      id: 53,
      title: "Jessica Jones S2 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2018",
      connection: "Jessica’s past; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 54,
      title: "Avengers: Infinity War",
      kind: "FILM",
      chapter: 4,
      year: "2018",
      connection: "The Infinity Saga’s first climax.",
      minutes: 149,
      mature: false,
      links: [23, 33, 38, 43, 47, 51],
    },
    {
      id: 55,
      title: "Agents of S.H.I.E.L.D. S5 • E19–22",
      kind: "LEG TV",
      chapter: 4,
      year: "2018",
      connection: "Final episodes overlap the film era.",
      minutes: 176,
      mature: false,
      links: [],
    },
    {
      id: 56,
      title: "Cloak & Dagger S1 (10 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2018",
      connection: "Tandy and Tyrone; legacy TV.",
      minutes: 440,
      mature: false,
      links: [],
    },
    {
      id: 57,
      title: "Luke Cage S2 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2018",
      connection: "Harlem storyline; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 58,
      title: "Ant-Man and the Wasp",
      kind: "FILM",
      chapter: 4,
      year: "2018",
      connection: "Quantum Realm; credits belong here.",
      minutes: 118,
      mature: false,
      links: [],
    },
    {
      id: 59,
      title: "Iron Fist S2 (10 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2018",
      connection: "Danny and Colleen; mature series.",
      minutes: 530,
      mature: true,
      links: [],
    },
    {
      id: 60,
      title: "Daredevil S3 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2018",
      connection: "Matt and Fisk; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 61,
      title: "Runaways S2 (13 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2018",
      connection: "Continues the Runaways storyline.",
      minutes: 585,
      mature: false,
      links: [],
    },
    {
      id: 62,
      title: "The Punisher S2 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2019",
      connection: "Frank’s second season; mature series.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 63,
      title: "Captain Marvel",
      kind: "FILM",
      chapter: 4,
      year: "2019",
      connection: "Carol, Fury and the Skrulls.",
      minutes: 124,
      mature: false,
      links: [],
    },
    {
      id: 64,
      title: "Cloak & Dagger S2 (10 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2019",
      connection: "Watch before Runaways S3 crossover.",
      minutes: 440,
      mature: false,
      links: [],
    },
    {
      id: 65,
      title: "Avengers: Endgame",
      kind: "FILM",
      chapter: 4,
      year: "2019",
      connection: "Resolution of the Infinity Saga.",
      minutes: 181,
      mature: false,
      links: [54, 58, 63],
    },
    {
      id: 66,
      title: "Agents of S.H.I.E.L.D. S6 (13 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2019",
      connection: "Post-S5 story; chronology uncertain.",
      minutes: 572,
      mature: false,
      links: [],
    },
    {
      id: 67,
      title: "Jessica Jones S3 (13 episodes)",
      kind: "DEF TV",
      chapter: 4,
      year: "2019",
      connection: "Final original Defenders season; mature.",
      minutes: 689,
      mature: true,
      links: [],
    },
    {
      id: 68,
      title: "Spider-Man: Far From Home",
      kind: "FILM",
      chapter: 4,
      year: "2019",
      connection: "After Endgame; Peter’s next chapter.",
      minutes: 129,
      mature: false,
      links: [44, 65],
    },
    {
      id: 69,
      title: "Peter’s To-Do List",
      kind: "EXTRA",
      chapter: 4,
      year: "2019",
      connection: "Deleted-scene short set before the Europe trip.",
      minutes: 4,
      mature: false,
      links: [],
    },
    {
      id: 70,
      title: "The Daily Bugle S1 (web clips)",
      kind: "EXTRA",
      chapter: 4,
      year: "2019",
      connection: "In-universe promotional coverage.",
      minutes: 8,
      mature: false,
      links: [],
    },
    {
      id: 71,
      title: "Runaways S3 (10 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2019",
      connection: "Includes Cloak & Dagger crossover.",
      minutes: 450,
      mature: false,
      links: [],
    },
    {
      id: 72,
      title: "Agents of S.H.I.E.L.D. S7 (13 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2020",
      connection: "Final season; legacy continuity.",
      minutes: 572,
      mature: false,
      links: [],
    },
    {
      id: 73,
      title: "Helstrom (10 episodes)",
      kind: "LEG TV",
      chapter: 4,
      year: "2020",
      connection: "Standalone mature Marvel TV; canon not established.",
      minutes: 450,
      mature: true,
      links: [],
    },
    {
      id: 74,
      title: "WandaVision (9 episodes)",
      kind: "MCU TV",
      chapter: 5,
      year: "2021",
      connection: "Wanda and Vision; essential before Doctor Strange 2.",
      minutes: 360,
      mature: false,
      links: [23, 33, 54, 65],
    },
    {
      id: 75,
      title: "The Falcon and the Winter Soldier (6 episodes)",
      kind: "MCU TV",
      chapter: 5,
      year: "2021",
      connection: "Sam and Bucky; before Brave New World.",
      minutes: 330,
      mature: false,
      links: [],
    },
    {
      id: 76,
      title: "Loki S1 (6 episodes)",
      kind: "MCU TV",
      chapter: 5,
      year: "2021",
      connection: "TVA, variants and the branching timeline.",
      minutes: 288,
      mature: false,
      links: [8, 65],
    },
    {
      id: 77,
      title: "Black Widow",
      kind: "FILM",
      chapter: 5,
      year: "2021",
      connection: "Natasha and Yelena; credits after Endgame.",
      minutes: 134,
      mature: false,
      links: [],
    },
    {
      id: 78,
      title: "What If…? S1 (9 episodes)",
      kind: "MCU TV",
      chapter: 5,
      year: "2021",
      connection: "Alternate versions of MCU events.",
      minutes: 297,
      mature: false,
      links: [],
    },
    {
      id: 79,
      title: "Shang-Chi and the Legend of the Ten Rings",
      kind: "FILM",
      chapter: 5,
      year: "2021",
      connection: "Ten Rings and a connection to Trevor.",
      minutes: 132,
      mature: false,
      links: [10, 15],
    },
    {
      id: 80,
      title: "Eternals",
      kind: "FILM",
      chapter: 5,
      year: "2021",
      connection: "Celestials and ancient Earth history.",
      minutes: 156,
      mature: false,
      links: [],
    },
    {
      id: 81,
      title: "Hawkeye (6 episodes)",
      kind: "MCU TV",
      chapter: 5,
      year: "2021",
      connection: "Kate Bishop, Yelena, Fisk and Echo.",
      minutes: 306,
      mature: false,
      links: [],
    },
    {
      id: 82,
      title: "Spider-Man",
      kind: "ALT FILM",
      chapter: 6,
      year: "2002",
      connection: "Tobey Maguire’s Peter Parker; Raimi universe.",
      minutes: 121,
      mature: false,
      links: [],
    },
    {
      id: 83,
      title: "Spider-Man 2",
      kind: "ALT FILM",
      chapter: 6,
      year: "2004",
      connection: "Continues the Raimi trilogy.",
      minutes: 127,
      mature: false,
      links: [],
    },
    {
      id: 84,
      title: "Spider-Man 3",
      kind: "ALT FILM",
      chapter: 6,
      year: "2007",
      connection: "Completes the Raimi trilogy.",
      minutes: 139,
      mature: false,
      links: [],
    },
    {
      id: 85,
      title: "The Amazing Spider-Man",
      kind: "ALT FILM",
      chapter: 6,
      year: "2012",
      connection: "Andrew Garfield’s separate universe.",
      minutes: 136,
      mature: false,
      links: [],
    },
    {
      id: 86,
      title: "The Amazing Spider-Man 2",
      kind: "ALT FILM",
      chapter: 6,
      year: "2014",
      connection: "Continues Andrew’s story.",
      minutes: 142,
      mature: false,
      links: [],
    },
    {
      id: 87,
      title: "Venom",
      kind: "ALT FILM",
      chapter: 6,
      year: "2018",
      connection: "Sony’s separate universe.",
      minutes: 112,
      mature: false,
      links: [],
    },
    {
      id: 88,
      title: "Venom: Let There Be Carnage",
      kind: "ALT FILM",
      chapter: 6,
      year: "2021",
      connection: "Sony’s follow-up; watch credits before NWH.",
      minutes: 97,
      mature: false,
      links: [],
    },
    {
      id: 89,
      title: "The Daily Bugle S2 (web clips)",
      kind: "EXTRA",
      chapter: 6,
      year: "2021",
      connection: "Promotion for No Way Home; optional.",
      minutes: 10,
      mature: false,
      links: [],
    },
    {
      id: 90,
      title: "Spider-Man: No Way Home",
      kind: "FILM",
      chapter: 6,
      year: "2021",
      connection: "The central live-action Spider-Man crossover.",
      minutes: 148,
      mature: false,
      links: [44, 68, 76, 82, 83, 84, 85, 86, 87, 88],
    },
    {
      id: 91,
      title: "Morbius",
      kind: "ALT FILM",
      chapter: 6,
      year: "2022",
      connection: "Sony branch; optional.",
      minutes: 104,
      mature: false,
      links: [],
    },
    {
      id: 92,
      title: "Spider-Man: Into the Spider-Verse",
      kind: "ALT ANI",
      chapter: 6,
      year: "2018",
      connection: "Animated Miles Morales universe; independent.",
      minutes: 117,
      mature: false,
      links: [],
    },
    {
      id: 93,
      title: "Spider-Ham: Caught in a Ham",
      kind: "ALT ANI",
      chapter: 6,
      year: "2019",
      connection: "Animated Spider-Verse bonus short.",
      minutes: 4,
      mature: false,
      links: [],
    },
    {
      id: 94,
      title: "Spider-Man: Across the Spider-Verse",
      kind: "ALT ANI",
      chapter: 6,
      year: "2023",
      connection: "Continues Miles’ animated story.",
      minutes: 140,
      mature: false,
      links: [],
    },
    {
      id: 95,
      title: "The Spider Within: A Spider-Verse Story",
      kind: "ALT ANI",
      chapter: 6,
      year: "2024",
      connection: "Short about Miles and anxiety.",
      minutes: 7,
      mature: false,
      links: [],
    },
    {
      id: 96,
      title: "Madame Web",
      kind: "ALT FILM",
      chapter: 6,
      year: "2024",
      connection: "Independent Sony branch; optional.",
      minutes: 116,
      mature: false,
      links: [],
    },
    {
      id: 97,
      title: "Venom: The Last Dance",
      kind: "ALT FILM",
      chapter: 6,
      year: "2024",
      connection: "Sony Venom trilogy conclusion.",
      minutes: 109,
      mature: false,
      links: [],
    },
    {
      id: 98,
      title: "Kraven the Hunter",
      kind: "ALT FILM",
      chapter: 6,
      year: "2024",
      connection: "Separate Sony branch; mature film.",
      minutes: 127,
      mature: true,
      links: [],
    },
    {
      id: 99,
      title: "X-Men",
      kind: "ALT FILM",
      chapter: 7,
      year: "2000",
      connection: "Original Fox team; Xavier and Magneto.",
      minutes: 104,
      mature: false,
      links: [],
    },
    {
      id: 100,
      title: "X2: X-Men United",
      kind: "ALT FILM",
      chapter: 7,
      year: "2003",
      connection: "Continues the original team’s story.",
      minutes: 134,
      mature: false,
      links: [],
    },
    {
      id: 101,
      title: "X-Men: The Last Stand",
      kind: "ALT FILM",
      chapter: 7,
      year: "2006",
      connection: "Original trilogy finale.",
      minutes: 104,
      mature: false,
      links: [],
    },
    {
      id: 102,
      title: "X-Men Origins: Wolverine",
      kind: "ALT FILM",
      chapter: 7,
      year: "2009",
      connection: "Wolverine’s earlier Fox backstory.",
      minutes: 107,
      mature: false,
      links: [],
    },
    {
      id: 103,
      title: "X-Men: First Class",
      kind: "ALT FILM",
      chapter: 7,
      year: "2011",
      connection: "Younger Xavier and Magneto.",
      minutes: 132,
      mature: false,
      links: [],
    },
    {
      id: 104,
      title: "The Wolverine",
      kind: "ALT FILM",
      chapter: 7,
      year: "2013",
      connection: "Follows the original trilogy.",
      minutes: 126,
      mature: false,
      links: [],
    },
    {
      id: 105,
      title: "X-Men: Days of Future Past",
      kind: "ALT FILM",
      chapter: 7,
      year: "2014",
      connection: "Connects Fox’s generations and timelines.",
      minutes: 132,
      mature: false,
      links: [],
    },
    {
      id: 106,
      title: "X-Men: Apocalypse",
      kind: "ALT FILM",
      chapter: 7,
      year: "2016",
      connection: "Follows First Class and Days of Future Past.",
      minutes: 144,
      mature: false,
      links: [],
    },
    {
      id: 107,
      title: "Dark Phoenix",
      kind: "ALT FILM",
      chapter: 7,
      year: "2019",
      connection: "Continues the younger Fox team.",
      minutes: 114,
      mature: false,
      links: [],
    },
    {
      id: 108,
      title: "The New Mutants",
      kind: "ALT FILM",
      chapter: 7,
      year: "2020",
      connection: "Standalone Fox mutant branch.",
      minutes: 94,
      mature: false,
      links: [],
    },
    {
      id: 109,
      title: "Fantastic Four",
      kind: "ALT FILM",
      chapter: 7,
      year: "2005",
      connection: "Original Fox Fantastic Four.",
      minutes: 106,
      mature: false,
      links: [],
    },
    {
      id: 110,
      title: "Fantastic Four: Rise of the Silver Surfer",
      kind: "ALT FILM",
      chapter: 7,
      year: "2007",
      connection: "Sequel to the 2005 film.",
      minutes: 92,
      mature: false,
      links: [],
    },
    {
      id: 111,
      title: "Fantastic Four",
      kind: "ALT FILM",
      chapter: 7,
      year: "2015",
      connection: "Separate reboot universe.",
      minutes: 100,
      mature: false,
      links: [],
    },
    {
      id: 112,
      title: "Blade",
      kind: "ALT FILM",
      chapter: 7,
      year: "1998",
      connection: "Independent legacy adaptation; mature film.",
      minutes: 120,
      mature: true,
      links: [],
    },
    {
      id: 113,
      title: "Blade II",
      kind: "ALT FILM",
      chapter: 7,
      year: "2002",
      connection: "Legacy sequel; mature film.",
      minutes: 117,
      mature: true,
      links: [],
    },
    {
      id: 114,
      title: "Blade: Trinity",
      kind: "ALT FILM",
      chapter: 7,
      year: "2004",
      connection: "Legacy sequel; mature film.",
      minutes: 113,
      mature: true,
      links: [],
    },
    {
      id: 115,
      title: "Daredevil",
      kind: "ALT FILM",
      chapter: 7,
      year: "2003",
      connection: "Separate adaptation, not Netflix Matt.",
      minutes: 103,
      mature: false,
      links: [],
    },
    {
      id: 116,
      title: "Elektra",
      kind: "ALT FILM",
      chapter: 7,
      year: "2005",
      connection: "Spin-off of the 2003 adaptation.",
      minutes: 97,
      mature: false,
      links: [],
    },
    {
      id: 117,
      title: "Moon Knight (6 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2022",
      connection: "Egyptian mythology and Marc Spector.",
      minutes: 294,
      mature: false,
      links: [],
    },
    {
      id: 118,
      title: "Doctor Strange in the Multiverse of Madness",
      kind: "FILM",
      chapter: 8,
      year: "2022",
      connection: "Follow WandaVision and Doctor Strange.",
      minutes: 126,
      mature: false,
      links: [38, 74, 76, 90, 99, 109],
    },
    {
      id: 119,
      title: "Ms. Marvel (6 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2022",
      connection: "Kamala Khan; before The Marvels.",
      minutes: 264,
      mature: false,
      links: [],
    },
    {
      id: 120,
      title: "Thor: Love and Thunder",
      kind: "FILM",
      chapter: 8,
      year: "2022",
      connection: "Thor’s next story.",
      minutes: 119,
      mature: false,
      links: [],
    },
    {
      id: 121,
      title: "I Am Groot S1 (5 shorts)",
      kind: "MCU TV",
      chapter: 8,
      year: "2022",
      connection: "Baby Groot adventures; optional.",
      minutes: 25,
      mature: false,
      links: [],
    },
    {
      id: 122,
      title: "She-Hulk: Attorney at Law (9 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2022",
      connection: "Jen Walters and familiar characters.",
      minutes: 306,
      mature: false,
      links: [],
    },
    {
      id: 123,
      title: "Werewolf by Night",
      kind: "SHORT",
      chapter: 8,
      year: "2022",
      connection: "Supernatural corner; special presentation.",
      minutes: 54,
      mature: false,
      links: [],
    },
    {
      id: 124,
      title: "Black Panther: Wakanda Forever",
      kind: "FILM",
      chapter: 8,
      year: "2022",
      connection: "Wakanda and Talokan; before Ironheart.",
      minutes: 161,
      mature: false,
      links: [51, 54, 65],
    },
    {
      id: 125,
      title: "The Guardians of the Galaxy Holiday Special",
      kind: "SHORT",
      chapter: 8,
      year: "2022",
      connection: "Watch before Guardians Vol. 3.",
      minutes: 42,
      mature: false,
      links: [],
    },
    {
      id: 126,
      title: "Ant-Man and the Wasp: Quantumania",
      kind: "FILM",
      chapter: 8,
      year: "2023",
      connection: "Quantum Realm and multiverse context.",
      minutes: 124,
      mature: false,
      links: [26, 58, 76],
    },
    {
      id: 127,
      title: "Guardians of the Galaxy Vol. 3",
      kind: "FILM",
      chapter: 8,
      year: "2023",
      connection: "Continues Guardians and Holiday Special.",
      minutes: 150,
      mature: false,
      links: [18, 43, 125],
    },
    {
      id: 128,
      title: "Secret Invasion (6 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2023",
      connection: "Fury and Skrull follow-up.",
      minutes: 282,
      mature: false,
      links: [],
    },
    {
      id: 129,
      title: "I Am Groot S2 (5 shorts)",
      kind: "MCU TV",
      chapter: 8,
      year: "2023",
      connection: "More animated mini-adventures.",
      minutes: 25,
      mature: false,
      links: [],
    },
    {
      id: 130,
      title: "Loki S2 (6 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2023",
      connection: "TVA and multiverse follow-up.",
      minutes: 288,
      mature: false,
      links: [76, 126],
    },
    {
      id: 131,
      title: "The Marvels",
      kind: "FILM",
      chapter: 8,
      year: "2023",
      connection: "Carol, Monica and Kamala converge.",
      minutes: 105,
      mature: false,
      links: [63, 119, 74],
    },
    {
      id: 132,
      title: "What If…? S2 (9 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2023",
      connection: "Further alternate realities.",
      minutes: 297,
      mature: false,
      links: [],
    },
    {
      id: 133,
      title: "Echo (5 episodes)",
      kind: "MCU TV",
      chapter: 8,
      year: "2024",
      connection: "After Hawkeye and Defenders; mature series.",
      minutes: 220,
      mature: true,
      links: [81, 60],
    },
    {
      id: 134,
      title: "X-Men: The Animated Series (S1–5; 76 episodes)",
      kind: "ALT ANI",
      chapter: 9,
      year: "1992–97",
      connection: "Direct predecessor to X-Men ’97.",
      minutes: 1672,
      mature: false,
      links: [],
    },
    {
      id: 135,
      title: "X-Men ’97 S1 (10 episodes)",
      kind: "ALT ANI",
      chapter: 9,
      year: "2024",
      connection: "Continues the 1992 animated series.",
      minutes: 330,
      mature: false,
      links: [134],
    },
    {
      id: 136,
      title: "What If…? – An Immersive Story",
      kind: "EXTRA",
      chapter: 9,
      year: "2024",
      connection: "Interactive experience, not required; time varies.",
      minutes: 60,
      mature: false,
      links: [],
    },
    {
      id: 137,
      title: "Deadpool",
      kind: "ALT FILM",
      chapter: 9,
      year: "2016",
      connection: "Fox-adjacent comedy; mature film.",
      minutes: 108,
      mature: true,
      links: [],
    },
    {
      id: 138,
      title: "No Good Deed",
      kind: "EXTRA",
      chapter: 9,
      year: "2017",
      connection: "Deadpool promotional short; mature context.",
      minutes: 4,
      mature: true,
      links: [],
    },
    {
      id: 139,
      title: "Logan",
      kind: "ALT FILM",
      chapter: 9,
      year: "2017",
      connection: "Separate future of Wolverine; mature film.",
      minutes: 137,
      mature: true,
      links: [],
    },
    {
      id: 140,
      title: "Deadpool 2",
      kind: "ALT FILM",
      chapter: 9,
      year: "2018",
      connection: "Continues Deadpool; mature film.",
      minutes: 119,
      mature: true,
      links: [],
    },
    {
      id: 141,
      title: "Deadpool & Wolverine",
      kind: "FILM",
      chapter: 9,
      year: "2024",
      connection: "Multiverse crossover; mature film.",
      minutes: 128,
      mature: true,
      links: [76, 130, 105, 112, 115, 116, 137, 139, 140],
    },
    {
      id: 142,
      title: "Agatha All Along (9 episodes)",
      kind: "MCU TV",
      chapter: 9,
      year: "2024",
      connection: "Follow WandaVision; before VisionQuest.",
      minutes: 351,
      mature: false,
      links: [74, 118],
    },
    {
      id: 143,
      title: "What If…? S3 (8 episodes)",
      kind: "MCU TV",
      chapter: 9,
      year: "2024",
      connection: "Completes this animated anthology run.",
      minutes: 264,
      mature: false,
      links: [],
    },
    {
      id: 144,
      title: "Your Friendly Neighborhood Spider-Man S1 (10 episodes)",
      kind: "ALT ANI",
      chapter: 9,
      year: "2025",
      connection: "Alternative animated Spider-Man reality.",
      minutes: 300,
      mature: false,
      links: [],
    },
    {
      id: 145,
      title: "Captain America: Brave New World",
      kind: "FILM",
      chapter: 9,
      year: "2025",
      connection: "After Falcon and Winter Soldier and Hulk.",
      minutes: 118,
      mature: false,
      links: [75, 2],
    },
    {
      id: 146,
      title: "Daredevil: Born Again S1 (9 episodes)",
      kind: "MCU TV",
      chapter: 9,
      year: "2025",
      connection: "After Daredevil, Hawkeye and Echo; mature.",
      minutes: 459,
      mature: true,
      links: [22, 31, 45, 60, 81, 133],
    },
    {
      id: 147,
      title: "Thunderbolts*",
      kind: "FILM",
      chapter: 9,
      year: "2025",
      connection: "Yelena, Bucky and other familiar characters.",
      minutes: 127,
      mature: false,
      links: [75, 77, 145],
    },
    {
      id: 148,
      title: "Ironheart (6 episodes)",
      kind: "MCU TV",
      chapter: 9,
      year: "2025",
      connection: "Riri’s story after Wakanda Forever.",
      minutes: 306,
      mature: false,
      links: [124],
    },
    {
      id: 149,
      title: "The Fantastic Four: First Steps",
      kind: "FILM",
      chapter: 10,
      year: "2025",
      connection: "A new universe and a new Fantastic Four.",
      minutes: 114,
      mature: false,
      links: [],
    },
    {
      id: 150,
      title: "Eyes of Wakanda (4 episodes)",
      kind: "MCU TV",
      chapter: 10,
      year: "2025",
      connection: "Wakandan history; animated anthology.",
      minutes: 124,
      mature: false,
      links: [],
    },
    {
      id: 151,
      title: "Marvel Zombies (4 episodes)",
      kind: "MCU TV",
      chapter: 10,
      year: "2025",
      connection: "Alternate timeline from What If…?; mature animation.",
      minutes: 136,
      mature: true,
      links: [],
    },
    {
      id: 152,
      title: "Wonder Man (8 episodes)",
      kind: "MCU TV",
      chapter: 10,
      year: "2026",
      connection: "New superhero and entertainment-world story.",
      minutes: 248,
      mature: false,
      links: [],
    },
    {
      id: 153,
      title: "Daredevil: Born Again S2 (8 episodes)",
      kind: "MCU TV",
      chapter: 10,
      year: "2026",
      connection: "Continues Born Again; mature series.",
      minutes: 408,
      mature: true,
      links: [146],
    },
    {
      id: 154,
      title: "The Punisher: One Last Kill",
      kind: "SHORT",
      chapter: 10,
      year: "2026",
      connection: "Frank Castle special. Mature themes.",
      minutes: 51,
      mature: true,
      links: [146, 153],
    },
    {
      id: 155,
      title: "X-Men ’97 S2 (9 episodes)",
      kind: "ALT ANI",
      chapter: 10,
      year: "2026",
      connection: "Continues the animated mutant universe.",
      minutes: 297,
      mature: false,
      links: [135],
    },
    {
      id: 156,
      title: "Spider-Man: Brand New Day",
      kind: "FILM",
      chapter: 10,
      year: "2026",
      connection: "Next main MCU Spider-Man film.",
      minutes: 145,
      mature: false,
      links: [90],
    },
    {
      id: 157,
      title: "VisionQuest (8 episodes)",
      kind: "MCU TV",
      chapter: 10,
      year: "2026",
      connection: "Vision’s storyline after WandaVision and Agatha.",
      minutes: 416,
      mature: false,
      links: [74, 142],
    },
    {
      id: 158,
      title: "Howard the Duck",
      kind: "ALT FILM",
      chapter: 11,
      year: "1986",
      connection: "Independent Marvel adaptation.",
      minutes: 111,
      mature: false,
      links: [],
    },
    {
      id: 159,
      title: "The Punisher",
      kind: "ALT FILM",
      chapter: 11,
      year: "1989",
      connection: "Independent adaptation; mature film.",
      minutes: 89,
      mature: true,
      links: [],
    },
    {
      id: 160,
      title: "Captain America",
      kind: "ALT FILM",
      chapter: 11,
      year: "1990",
      connection: "Independent adaptation.",
      minutes: 97,
      mature: false,
      links: [],
    },
    {
      id: 161,
      title: "Hulk",
      kind: "ALT FILM",
      chapter: 11,
      year: "2003",
      connection: "Ang Lee’s separate Hulk universe.",
      minutes: 138,
      mature: false,
      links: [],
    },
    {
      id: 162,
      title: "The Punisher",
      kind: "ALT FILM",
      chapter: 11,
      year: "2004",
      connection: "Independent adaptation; mature film.",
      minutes: 123,
      mature: true,
      links: [],
    },
    {
      id: 163,
      title: "Ghost Rider",
      kind: "ALT FILM",
      chapter: 11,
      year: "2007",
      connection: "Independent supernatural adaptation.",
      minutes: 110,
      mature: false,
      links: [],
    },
    {
      id: 164,
      title: "Punisher: War Zone",
      kind: "ALT FILM",
      chapter: 11,
      year: "2008",
      connection: "Independent adaptation; mature film.",
      minutes: 103,
      mature: true,
      links: [],
    },
    {
      id: 165,
      title: "Ghost Rider: Spirit of Vengeance",
      kind: "ALT FILM",
      chapter: 11,
      year: "2011",
      connection: "Legacy Ghost Rider follow-up.",
      minutes: 95,
      mature: false,
      links: [],
    },
    {
      id: 166,
      title: "Doctor Strange (TV film)",
      kind: "ALT FILM",
      chapter: 11,
      year: "1978",
      connection: "Independent television adaptation.",
      minutes: 93,
      mature: false,
      links: [],
    },
    {
      id: 167,
      title: "Captain America (TV film)",
      kind: "ALT FILM",
      chapter: 11,
      year: "1979",
      connection: "Independent television adaptation.",
      minutes: 97,
      mature: false,
      links: [],
    },
    {
      id: 168,
      title: "Captain America II: Death Too Soon",
      kind: "ALT FILM",
      chapter: 11,
      year: "1979",
      connection: "Sequel to the 1979 TV film.",
      minutes: 88,
      mature: false,
      links: [],
    },
    {
      id: 169,
      title: "The Incredible Hulk Returns",
      kind: "ALT FILM",
      chapter: 11,
      year: "1988",
      connection: "Continuation of the classic TV Hulk.",
      minutes: 93,
      mature: false,
      links: [],
    },
    {
      id: 170,
      title: "The Trial of the Incredible Hulk",
      kind: "ALT FILM",
      chapter: 11,
      year: "1989",
      connection: "Classic Hulk TV film with Daredevil.",
      minutes: 95,
      mature: false,
      links: [],
    },
    {
      id: 171,
      title: "The Death of the Incredible Hulk",
      kind: "ALT FILM",
      chapter: 11,
      year: "1990",
      connection: "Classic Hulk TV finale.",
      minutes: 95,
      mature: false,
      links: [],
    },
    {
      id: 172,
      title: "Generation X",
      kind: "ALT FILM",
      chapter: 11,
      year: "1996",
      connection: "Independent mutant TV film.",
      minutes: 87,
      mature: false,
      links: [],
    },
    {
      id: 173,
      title: "Nick Fury: Agent of S.H.I.E.L.D.",
      kind: "ALT FILM",
      chapter: 11,
      year: "1998",
      connection: "Independent TV adaptation.",
      minutes: 90,
      mature: false,
      links: [],
    },
    {
      id: 174,
      title: "Legion (S1–3; 27 episodes)",
      kind: "LEG TV",
      chapter: 11,
      year: "2017–19",
      connection: "Independent Fox mutant series; mature.",
      minutes: 1215,
      mature: true,
      links: [],
    },
    {
      id: 175,
      title: "The Gifted (S1–2; 29 episodes)",
      kind: "LEG TV",
      chapter: 11,
      year: "2017–19",
      connection: "Independent mutant TV branch.",
      minutes: 1276,
      mature: false,
      links: [],
    },
  ],
  chapters: [
    {
      id: 1,
      name: "Assemble",
      subtitle: "Origins of the Avengers",
      color: "#fa454e",
      start: 1,
      end: 9,
    },
    {
      id: 2,
      name: "The World Expands",
      subtitle: "Cosmic origins & secret agencies",
      color: "#37b5cf",
      start: 10,
      end: 26,
    },
    {
      id: 3,
      name: "The Divide",
      subtitle: "Divided heroes & street-level stories",
      color: "#e8b45b",
      start: 27,
      end: 47,
    },
    {
      id: 4,
      name: "The Infinity War",
      subtitle: "The Infinity Saga conclusion",
      color: "#a281f9",
      start: 48,
      end: 73,
    },
    {
      id: 5,
      name: "Reality Fractures",
      subtitle: "Alternate realities & new heroes",
      color: "#de57b0",
      start: 74,
      end: 81,
    },
    {
      id: 6,
      name: "Spider-Verse Gateway",
      subtitle: "Raimi, Webb & Sony branches",
      color: "#ff6c50",
      start: 82,
      end: 98,
    },
    {
      id: 7,
      name: "Mutant Archive",
      subtitle: "Fox mutants & legacy heroes",
      color: "#f8c44b",
      start: 99,
      end: 116,
    },
    {
      id: 8,
      name: "Magic & Cosmos",
      subtitle: "Mystic and cosmic connections",
      color: "#27bda2",
      start: 117,
      end: 133,
    },
    {
      id: 9,
      name: "The Crossover",
      subtitle: "The multiverse converges",
      color: "#ad7af4",
      start: 134,
      end: 148,
    },
    {
      id: 10,
      name: "The Road to Doomsday",
      subtitle: "The next generation",
      color: "#5fc3ff",
      start: 149,
      end: 157,
    },
    {
      id: 11,
      name: "The Legacy Vault",
      subtitle: "Optional independent adaptations",
      color: "#9c9baa",
      start: 158,
      end: 175,
    },
  ],
  archive: [
    {
      name: "EARLY LIVE ACTION",
      items: [
        "Captain America (1944 serial)",
        "The Amazing Spider-Man (1977 TV film and 1977–79 series)",
        "Spider-Man Strikes Back (1978)",
        "Spider-Man: The Dragon’s Challenge (1981)",
        "Japanese Spider-Man (1978–79)",
        "The Incredible Hulk (1977 pilot and 1978–82 series)",
        "The Incredible Hulk: Death in the Family (1977)",
        "The Fantastic Four (1994, unreleased)",
      ],
    },
    {
      name: "LEGACY ANIMATION",
      items: [
        "The Marvel Super Heroes (1966)",
        "Fantastic Four (1967, 1978, 1994, 2006)",
        "Spider-Man (1967, 1981, 1994, 2003, 2017)",
        "Spider-Man and His Amazing Friends (1981)",
        "The Incredible Hulk (1982, 1996)",
        "Iron Man (1994, 2009)",
        "Silver Surfer (1998)",
        "Spider-Man Unlimited (1999)",
        "Avengers: United They Stand (1999)",
        "X-Men: Evolution (2000)",
        "Wolverine and the X-Men (2009)",
      ],
    },
    {
      name: "MORE INDEPENDENT ANIMATION",
      items: [
        "The Super Hero Squad Show",
        "The Avengers: Earth’s Mightiest Heroes",
        "Ultimate Spider-Man",
        "Avengers Assemble",
        "Hulk and the Agents of S.M.A.S.H",
        "Guardians of the Galaxy",
        "Marvel Rising shorts and specials",
        "Marvel Future Avengers",
        "Marvel Disk Wars: The Avengers",
        "Marvel Anime (Iron Man, Wolverine, X-Men, Blade)",
        "M.O.D.O.K",
        "Hit-Monkey",
        "Spidey and His Amazing Friends",
        "Moon Girl and Devil Dinosaur",
        "Iron Man and His Awesome Friends",
      ],
    },
    {
      name: "ANIMATED MOVIES & SPECIALS",
      items: [
        "Ultimate Avengers",
        "Ultimate Avengers 2",
        "The Invincible Iron Man",
        "Doctor Strange: The Sorcerer Supreme",
        "Next Avengers: Heroes of Tomorrow",
        "Hulk Vs",
        "Planet Hulk",
        "Thor: Tales of Asgard",
        "Iron Man: Rise of Technovore",
        "Avengers Confidential: Black Widow & Punisher",
        "Iron Man & Hulk: Heroes United",
        "Iron Man & Captain America: Heroes United",
        "Big Hero 6 (separate Disney adaptation)",
        "LEGO Marvel specials",
        "Marvel Super Hero Adventures shorts",
      ],
    },
    {
      name: "MAKING-OF & PROMOTIONAL EXTRAS",
      items: [
        "Marvel Studios: Legends",
        "Marvel Studios: Assembled",
        "Marvel’s 616",
        "MPower",
        "Expanding the Universe",
        "A Fan’s Guide to Ms. Marvel",
        "Director by Night",
        "Marvel One-Shot and film deleted scenes",
        "Marvel 75 Years: From Pulp to Pop!",
        "Marvel Studios: Assembling a Universe",
        "Marvel Studios: The First Ten Years retrospective",
        "Stan Lee documentary",
        "Marvel Studios’ Assembled-style featurettes",
        "trailers and official recaps",
      ],
    },
  ],
  future: [
    [
      "Avengers: Doomsday",
      "18 Dec 2026 (US)",
      "Planned crossover; date snapshot.",
    ],
    [
      "Your Friendly Neighborhood Spider-Man S2",
      "Jan 2027",
      "Separate animated branch.",
    ],
    ["Daredevil: Born Again S3", "2027", "Future season; check age rating."],
    [
      "Spider-Man: Beyond the Spider-Verse",
      "Upcoming",
      "Animated Miles Morales branch.",
    ],
    ["Avengers: Secret Wars", "Dec 2027", "Planned saga crossover."],
    ["X-Men ’97 S3 and other projects", "TBA", "Announced projects."],
  ],
  cuts: [
    "No Way Home: The More Fun Stuff Version",
    "Once Upon a Deadpool",
    "Deadpool 2 Super Duper Cut",
    "X-Men: Days of Future Past – The Rogue Cut",
    "The Wolverine extended cut",
    "Avengers: Endgame – Encore (re-release)",
    "Spider-Man: Brand New Day extended theatrical edition",
  ],
  sources: [
    "https://www.disneyplus.com/explore/articles/marvel-movies-in-order",
    "https://marvelmoviesorder.com/mcu-movie-list/",
    "https://marvelmoviesorder.com/how-long-is-the-mcu/",
    "https://www.digitalspy.com/movies/a825774/marvel-cinematic-universe-in-chronological-order/",
    "https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline",
    "https://www.9to5marvel.com/mcu-release-calendar/",
  ],
};

;
// media.js
window.media = [
  "earth",
  "triptych",
  "b1",
  "b10",
  "b104",
  "b105",
  "b117",
  "b118",
  "b12",
  "b120",
  "b123",
  "b124",
  "b126",
  "b127",
  "b131",
  "b134",
  "b135",
  "b137",
  "b141",
  "b145",
  "b146",
  "b147",
  "b149",
  "b156",
  "b16",
  "b163",
  "b176",
  "b18",
  "b2",
  "b22",
  "b23",
  "b26",
  "b33",
  "b38",
  "b43",
  "b44",
  "b47",
  "b48",
  "b5",
  "b51",
  "b54",
  "b63",
  "b65",
  "b68",
  "b7",
  "b74",
  "b75",
  "b76",
  "b77",
  "b79",
  "b8",
  "b80",
  "b81",
  "b82",
  "b90",
  "b92",
  "b94",
  "b99",
  "bdoom",
  "e0",
  "e1",
  "e10",
  "e11",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "f52",
  "g0",
  "g1",
  "g2",
  "g3",
  "g4",
  "g5",
  "g6",
  "g7",
  "g8",
  "g9",
  "h11",
  "h12",
  "h13",
  "h14",
  "h15",
  "h16",
  "h17",
  "h18",
  "h20",
  "h21",
  "h22",
  "h23",
  "h24",
  "h26",
  "h27",
  "h28",
  "h29",
  "h31",
  "h32",
  "icon",
  "l118",
  "l47",
  "l54",
  "l65",
  "l90",
  "ldoom",
  "p1",
  "p10",
  "p100",
  "p101",
  "p102",
  "p103",
  "p104",
  "p105",
  "p106",
  "p107",
  "p108",
  "p109",
  "p11",
  "p110",
  "p111",
  "p112",
  "p113",
  "p114",
  "p115",
  "p116",
  "p117",
  "p118",
  "p119",
  "p12",
  "p120",
  "p121",
  "p122",
  "p123",
  "p124",
  "p125",
  "p126",
  "p127",
  "p128",
  "p13",
  "p131",
  "p133",
  "p134",
  "p135",
  "p137",
  "p138",
  "p139",
  "p140",
  "p141",
  "p142",
  "p144",
  "p145",
  "p146",
  "p147",
  "p148",
  "p149",
  "p15",
  "p150",
  "p151",
  "p152",
  "p154",
  "p156",
  "p157",
  "p158",
  "p159",
  "p16",
  "p160",
  "p161",
  "p162",
  "p163",
  "p164",
  "p165",
  "p166",
  "p167",
  "p168",
  "p169",
  "p170",
  "p171",
  "p172",
  "p173",
  "p174",
  "p175",
  "p176",
  "p177",
  "p18",
  "p2",
  "p20",
  "p22",
  "p23",
  "p25",
  "p26",
  "p28",
  "p3",
  "p33",
  "p35",
  "p37",
  "p38",
  "p39",
  "p4",
  "p41",
  "p42",
  "p43",
  "p44",
  "p45",
  "p46",
  "p47",
  "p48",
  "p49",
  "p5",
  "p51",
  "p52",
  "p54",
  "p56",
  "p58",
  "p6",
  "p63",
  "p65",
  "p68",
  "p69",
  "p7",
  "p73",
  "p74",
  "p75",
  "p76",
  "p77",
  "p78",
  "p79",
  "p8",
  "p80",
  "p81",
  "p82",
  "p83",
  "p84",
  "p85",
  "p86",
  "p87",
  "p88",
  "p9",
  "p90",
  "p91",
  "p92",
  "p93",
  "p94",
  "p95",
  "p96",
  "p97",
  "p98",
  "p99",
];

const creditLinks = {
  b1: "https://images.metahub.space/background/large/tt0371746/img",
  b10: "https://images.metahub.space/background/large/tt1300854/img",
  b104: "https://images.metahub.space/background/large/tt1430132/img",
  b105: "https://images.metahub.space/background/large/tt1877832/img",
  b117: "https://images.metahub.space/background/large/tt10234724/img",
  b118: "https://images.metahub.space/background/large/tt9419884/img",
  b12: "https://images.metahub.space/background/large/tt2364582/img",
  b120: "https://images.metahub.space/background/large/tt10648342/img",
  b123: "https://images.metahub.space/background/large/tt15318872/img",
  b124: "https://images.metahub.space/background/large/tt9114286/img",
  b126: "https://images.metahub.space/background/large/tt10954600/img",
  b127: "https://images.metahub.space/background/large/tt6791350/img",
  b131: "https://images.metahub.space/background/large/tt10676048/img",
  b134: "https://images.metahub.space/background/large/tt0103584/img",
  b135: "https://images.metahub.space/background/large/tt16026746/img",
  b137: "https://images.metahub.space/background/large/tt1431045/img",
  b141: "https://images.metahub.space/background/large/tt6263850/img",
  b145: "https://images.metahub.space/background/large/tt14513804/img",
  b146: "https://images.metahub.space/background/large/tt18923754/img",
  b147: "https://images.metahub.space/background/large/tt20969586/img",
  b149: "https://images.metahub.space/background/large/tt10676052/img",
  b156: "https://images.metahub.space/background/large/tt22084616/img",
  b16: "https://images.metahub.space/background/large/tt1843866/img",
  b163: "https://images.metahub.space/background/large/tt0259324/img",
  b176: "https://images.metahub.space/background/large/tt21357150/img",
  b18: "https://images.metahub.space/background/large/tt2015381/img",
  b2: "https://images.metahub.space/background/large/tt0800080/img",
  b22: "https://images.metahub.space/background/large/tt3322312/img",
  b23: "https://images.metahub.space/background/large/tt2395427/img",
  b26: "https://images.metahub.space/background/large/tt0478970/img",
  b33: "https://images.metahub.space/background/large/tt3498820/img",
  b38: "https://images.metahub.space/background/large/tt1211837/img",
  b43: "https://images.metahub.space/background/large/tt3896198/img",
  b44: "https://images.metahub.space/background/large/tt2250912/img",
  b47: "https://images.metahub.space/background/large/tt3501632/img",
  b48: "https://images.metahub.space/background/large/tt5675620/img",
  b5: "https://images.metahub.space/background/large/tt0800369/img",
  b51: "https://images.metahub.space/background/large/tt1825683/img",
  b54: "https://images.metahub.space/background/large/tt4154756/img",
  b63: "https://images.metahub.space/background/large/tt4154664/img",
  b65: "https://images.metahub.space/background/large/tt4154796/img",
  b68: "https://images.metahub.space/background/large/tt6320628/img",
  b7: "https://images.metahub.space/background/large/tt0458339/img",
  b74: "https://images.metahub.space/background/large/tt9140560/img",
  b75: "https://images.metahub.space/background/large/tt9208876/img",
  b76: "https://images.metahub.space/background/large/tt9140554/img",
  b77: "https://images.metahub.space/background/large/tt3480822/img",
  b79: "https://images.metahub.space/background/large/tt9376612/img",
  b8: "https://images.metahub.space/background/large/tt0848228/img",
  b80: "https://images.metahub.space/background/large/tt9032400/img",
  b81: "https://images.metahub.space/background/large/tt10160804/img",
  b82: "https://images.metahub.space/background/large/tt0145487/img",
  b90: "https://images.metahub.space/background/large/tt10872600/img",
  b92: "https://images.metahub.space/background/large/tt4633694/img",
  b94: "https://images.metahub.space/background/large/tt9362722/img",
  b99: "https://images.metahub.space/background/large/tt0120903/img",
  bdoom:
    "https://lumiere-a.akamaihd.net/v1/images/pp_avengersdoomsday_marvel_banner_desktop_3c5198a2.jpeg",
  e0: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_04_17734_d89b8a71.jpeg",
  e1: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_03_17734_84e52ac4.jpeg",
  e10: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_11_17734_4d3bbfe2.jpeg",
  e11: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_12_17734_f5e18a5f.jpeg",
  e2: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_02_17734_bfc37569.jpeg",
  e3: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_01_17734_737ac855.jpeg",
  e4: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_05_17734_63c4c4d6.jpeg",
  e5: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_06_17734_c39369b6.jpeg",
  e6: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_07_17734_ab55f51f.jpeg",
  e7: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_08_17734_3fc6fbb0.jpeg",
  e8: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_09_17734_94c4e398.jpeg",
  e9: "https://lumiere-a.akamaihd.net/v1/images/g_avengersendgame_10_17734_fb6824ad.jpeg",
  f52: "https://www.impawards.com/2019/posters/avengers_endgame_ver52.jpg",
  g0: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_01_37a8c538.jpeg",
  g1: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_06_8355f3d7.jpeg",
  g2: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_07_660e0ac1.jpeg",
  g3: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_08_dbb89792.jpeg",
  g4: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_10_2dc54403.jpeg",
  g5: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_05_54868e20.jpeg",
  g6: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_09_ab332fa2.jpeg",
  g7: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_02_ae408d33.jpeg",
  g8: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_04_d0ec9c3c.jpeg",
  g9: "https://lumiere-a.akamaihd.net/v1/images/g_avengers_infinitywar_03_fe59c414.jpeg",
  h11: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver11.jpg",
  h12: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver12.jpg",
  h13: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver13_xlg.jpg",
  h14: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver14.jpg",
  h15: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver15.jpg",
  h16: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver16.jpg",
  h17: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver17.jpg",
  h18: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver18.jpg",
  h20: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver20.jpg",
  h21: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver21.jpg",
  h22: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver22.jpg",
  h23: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver23.jpg",
  h24: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver24_xlg.jpg",
  h26: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver26.jpg",
  h27: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver27.jpg",
  h28: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver28.jpg",
  h29: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver29.jpg",
  h31: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver31.jpg",
  h32: "https://www.impawards.com/2018/posters/avengers_infinity_war_ver32.jpg",
  icon: "https://cdn.marvel.com/content/1x/002irm_ons_crd_03.jpg",
  l118: "https://images.metahub.space/logo/medium/tt9419884/img",
  l47: "https://images.metahub.space/logo/medium/tt3501632/img",
  l54: "https://images.metahub.space/logo/medium/tt4154756/img",
  l65: "https://images.metahub.space/logo/medium/tt4154796/img",
  l90: "https://images.metahub.space/logo/medium/tt10872600/img",
  ldoom:
    "https://lumiere-a.akamaihd.net/v1/images/pp_avengersdoomsday_marvel_logo-1000_bc74dca5.png",
  p1: "https://images.metahub.space/poster/medium/tt0371746/img",
  p10: "https://images.metahub.space/poster/medium/tt1300854/img",
  p100: "https://images.metahub.space/poster/medium/tt0290334/img",
  p101: "https://images.metahub.space/poster/medium/tt0376994/img",
  p102: "https://images.metahub.space/poster/medium/tt0458525/img",
  p103: "https://images.metahub.space/poster/medium/tt1270798/img",
  p104: "https://images.metahub.space/poster/medium/tt1430132/img",
  p105: "https://images.metahub.space/poster/medium/tt1877832/img",
  p106: "https://images.metahub.space/poster/medium/tt3385516/img",
  p107: "https://images.metahub.space/poster/medium/tt6565702/img",
  p108: "https://images.metahub.space/poster/medium/tt4682266/img",
  p109: "https://images.metahub.space/poster/medium/tt0120667/img",
  p11: "https://images.metahub.space/poster/medium/tt3067038/img",
  p110: "https://images.metahub.space/poster/medium/tt0486576/img",
  p111: "https://images.metahub.space/poster/medium/tt1502712/img",
  p112: "https://images.metahub.space/poster/medium/tt0120611/img",
  p113: "https://images.metahub.space/poster/medium/tt0187738/img",
  p114: "https://images.metahub.space/poster/medium/tt0359013/img",
  p115: "https://images.metahub.space/poster/medium/tt0287978/img",
  p116: "https://images.metahub.space/poster/medium/tt0357277/img",
  p117: "https://images.metahub.space/poster/medium/tt10234724/img",
  p118: "https://images.metahub.space/poster/medium/tt9419884/img",
  p119: "https://images.metahub.space/poster/medium/tt10857164/img",
  p12: "https://images.metahub.space/poster/medium/tt2364582/img",
  p120: "https://images.metahub.space/poster/medium/tt10648342/img",
  p121: "https://images.metahub.space/poster/medium/tt13623148/img",
  p122: "https://images.metahub.space/poster/medium/tt10857160/img",
  p123: "https://images.metahub.space/poster/medium/tt15318872/img",
  p124: "https://images.metahub.space/poster/medium/tt9114286/img",
  p125: "https://images.metahub.space/poster/medium/tt13623136/img",
  p126: "https://images.metahub.space/poster/medium/tt10954600/img",
  p127: "https://images.metahub.space/poster/medium/tt6791350/img",
  p128: "https://images.metahub.space/poster/medium/tt13157618/img",
  p13: "https://images.metahub.space/poster/medium/tt1981115/img",
  p131: "https://images.metahub.space/poster/medium/tt10676048/img",
  p133: "https://images.metahub.space/poster/medium/tt13966962/img",
  p134: "https://images.metahub.space/poster/medium/tt0103584/img",
  p135: "https://images.metahub.space/poster/medium/tt16026746/img",
  p137: "https://images.metahub.space/poster/medium/tt1431045/img",
  p138: "https://images.metahub.space/poster/medium/tt6612630/img",
  p139: "https://images.metahub.space/poster/medium/tt3315342/img",
  p140: "https://images.metahub.space/poster/medium/tt5463162/img",
  p141: "https://images.metahub.space/poster/medium/tt6263850/img",
  p142: "https://images.metahub.space/poster/medium/tt15571732/img",
  p144: "https://images.metahub.space/poster/medium/tt16027074/img",
  p145: "https://images.metahub.space/poster/medium/tt14513804/img",
  p146: "https://images.metahub.space/poster/medium/tt18923754/img",
  p147: "https://images.metahub.space/poster/medium/tt20969586/img",
  p148: "https://images.metahub.space/poster/medium/tt13623126/img",
  p149: "https://images.metahub.space/poster/medium/tt10676052/img",
  p15: "https://images.metahub.space/poster/medium/tt3438640/img",
  p150: "https://images.metahub.space/poster/medium/tt13968252/img",
  p151: "https://images.metahub.space/poster/medium/tt16027014/img",
  p152: "https://images.metahub.space/poster/medium/tt21066182/img",
  p154: "https://images.metahub.space/poster/medium/tt36042156/img",
  p156: "https://images.metahub.space/poster/medium/tt22084616/img",
  p157: "https://images.metahub.space/poster/medium/tt23112594/img",
  p158: "https://images.metahub.space/poster/medium/tt0091225/img",
  p159: "https://images.metahub.space/poster/medium/tt0098141/img",
  p16: "https://images.metahub.space/poster/medium/tt1843866/img",
  p160: "https://images.metahub.space/poster/medium/tt0103923/img",
  p161: "https://images.metahub.space/poster/medium/tt0286716/img",
  p162: "https://images.metahub.space/poster/medium/tt0330793/img",
  p163: "https://images.metahub.space/poster/medium/tt0259324/img",
  p164: "https://images.metahub.space/poster/medium/tt0450314/img",
  p165: "https://images.metahub.space/poster/medium/tt1071875/img",
  p166: "https://images.metahub.space/poster/medium/tt0077469/img",
  p167: "https://images.metahub.space/poster/medium/tt0078937/img",
  p168: "https://images.metahub.space/poster/medium/tt0078938/img",
  p169: "https://images.metahub.space/poster/medium/tt0095368/img",
  p170: "https://images.metahub.space/poster/medium/tt0098512/img",
  p171: "https://images.metahub.space/poster/medium/tt0099387/img",
  p172: "https://images.metahub.space/poster/medium/tt0116401/img",
  p173: "https://images.metahub.space/poster/medium/tt0119781/img",
  p174: "https://images.metahub.space/poster/medium/tt5114356/img",
  p175: "https://images.metahub.space/poster/medium/tt4396630/img",
  p176: "https://images.metahub.space/poster/medium/tt21357150/img",
  p177: "https://images.metahub.space/poster/medium/tt16360004/img",
  p18: "https://images.metahub.space/poster/medium/tt2015381/img",
  p2: "https://images.metahub.space/poster/medium/tt0800080/img",
  p20: "https://images.metahub.space/poster/medium/tt3475734/img",
  p22: "https://images.metahub.space/poster/medium/tt3322312/img",
  p23: "https://images.metahub.space/poster/medium/tt2395427/img",
  p25: "https://images.metahub.space/poster/medium/tt5296048/img",
  p26: "https://images.metahub.space/poster/medium/tt0478970/img",
  p28: "https://images.metahub.space/poster/medium/tt2357547/img",
  p3: "https://images.metahub.space/poster/medium/tt1228705/img",
  p33: "https://images.metahub.space/poster/medium/tt3498820/img",
  p35: "https://images.metahub.space/poster/medium/tt6016776/img",
  p37: "https://images.metahub.space/poster/medium/tt3322314/img",
  p38: "https://images.metahub.space/poster/medium/tt1211837/img",
  p39: "https://images.metahub.space/poster/medium/tt6313900/img",
  p4: "https://images.metahub.space/poster/medium/tt2011109/img",
  p41: "https://images.metahub.space/poster/medium/tt6599818/img",
  p42: "https://images.metahub.space/poster/medium/tt3322310/img",
  p43: "https://images.metahub.space/poster/medium/tt3896198/img",
  p44: "https://images.metahub.space/poster/medium/tt2250912/img",
  p45: "https://images.metahub.space/poster/medium/tt4230076/img",
  p46: "https://images.metahub.space/poster/medium/tt4154858/img",
  p47: "https://images.metahub.space/poster/medium/tt3501632/img",
  p48: "https://images.metahub.space/poster/medium/tt5675620/img",
  p49: "https://images.metahub.space/poster/medium/tt1236246/img",
  p5: "https://images.metahub.space/poster/medium/tt0800369/img",
  p51: "https://images.metahub.space/poster/medium/tt1825683/img",
  p52: "https://images.metahub.space/poster/medium/tt8023090/img",
  p54: "https://images.metahub.space/poster/medium/tt4154756/img",
  p56: "https://images.metahub.space/poster/medium/tt5614844/img",
  p58: "https://images.metahub.space/poster/medium/tt5095030/img",
  p6: "https://images.metahub.space/poster/medium/tt2011118/img",
  p63: "https://images.metahub.space/poster/medium/tt4154664/img",
  p65: "https://images.metahub.space/poster/medium/tt4154796/img",
  p68: "https://images.metahub.space/poster/medium/tt6320628/img",
  p69: "https://images.metahub.space/poster/medium/tt11107678/img",
  p7: "https://images.metahub.space/poster/medium/tt0458339/img",
  p73: "https://images.metahub.space/poster/medium/tt10266874/img",
  p74: "https://images.metahub.space/poster/medium/tt9140560/img",
  p75: "https://images.metahub.space/poster/medium/tt9208876/img",
  p76: "https://images.metahub.space/poster/medium/tt9140554/img",
  p77: "https://images.metahub.space/poster/medium/tt3480822/img",
  p78: "https://images.metahub.space/poster/medium/tt10168312/img",
  p79: "https://images.metahub.space/poster/medium/tt9376612/img",
  p8: "https://images.metahub.space/poster/medium/tt0848228/img",
  p80: "https://images.metahub.space/poster/medium/tt9032400/img",
  p81: "https://images.metahub.space/poster/medium/tt10160804/img",
  p82: "https://images.metahub.space/poster/medium/tt0145487/img",
  p83: "https://images.metahub.space/poster/medium/tt0316654/img",
  p84: "https://images.metahub.space/poster/medium/tt0413300/img",
  p85: "https://images.metahub.space/poster/medium/tt0948470/img",
  p86: "https://images.metahub.space/poster/medium/tt1872181/img",
  p87: "https://images.metahub.space/poster/medium/tt1270797/img",
  p88: "https://images.metahub.space/poster/medium/tt7097896/img",
  p9: "https://images.metahub.space/poster/medium/tt2247732/img",
  p90: "https://images.metahub.space/poster/medium/tt10872600/img",
  p91: "https://images.metahub.space/poster/medium/tt5108870/img",
  p92: "https://images.metahub.space/poster/medium/tt4633694/img",
  p93: "https://images.metahub.space/poster/medium/tt9803682/img",
  p94: "https://images.metahub.space/poster/medium/tt9362722/img",
  p95: "https://images.metahub.space/poster/medium/tt27369002/img",
  p96: "https://images.metahub.space/poster/medium/tt11057302/img",
  p97: "https://images.metahub.space/poster/medium/tt16366836/img",
  p98: "https://images.metahub.space/poster/medium/tt8790086/img",
  p99: "https://images.metahub.space/poster/medium/tt0120903/img",
  brand: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Marvel_Logo.svg",
  studios:
    "https://upload.wikimedia.org/wikipedia/commons/1/10/Marvel_Studios_2016_logo.svg",
};

;
// guide.js
// Editorial guide. IDs refer to the original 175-entry catalogue.
const spotlights = [
  [
    54,
    3,
    "Thanos is closing in on the six Infinity Stones. The Avengers and their allies must unite to stop him from rewriting reality.",
    "6ZfuNTqbHE8",
  ],
  [
    90,
    4,
    "Peter Parker asks Doctor Strange for a fresh start. Instead, a spell opens the door to visitors from other worlds.",
    "ZYzbalQ6Lg8",
  ],
  [
    118,
    4,
    "A young traveller can cross between universes. To protect her, Doctor Strange must face other versions of himself.",
    "aWzlQ2N6qqg",
  ],
  [
    65,
    3,
    "Scattered across a changed universe, the remaining Avengers take one last chance to bring their friends home.",
    "TcMBFSGVi1c",
  ],
  [
    47,
    3,
    "Stranded on a distant planet, Thor must get past a familiar opponent in the arena and race home to save Asgard.",
    "ue80QwXMRHg",
  ],
];
spotlights.unshift(spotlights.splice(1,1)[0]);
const characters = [
  [
    31,
    "Iron Man",
    "Tony Stark",
    "An inventor builds armour to escape captivity. Each upgrade brings him closer to the question of who should control his inventions.",
    [1, 3, 8, 10, 23, 33, 44, 54, 65],
  ],
  [
    12,
    "Spider-Man",
    "Peter Parker",
    "A teenager from Queens learns what it costs to protect his neighbours. These steps follow the MCU Peter. The other two live-action Peters have their own stories.",
    [33, 44, 54, 65, 68, 90, 156],
  ],
  [
    16,
    "Captain America",
    "Steve Rogers",
    "A volunteer from Brooklyn becomes a super soldier. Decades later, his loyalty to friends puts his trust in institutions to the test.",
    [7, 8, 16, 23, 33, 54, 65],
  ],
  [
    24,
    "Doctor Strange",
    "Stephen Strange",
    "When surgery can no longer give him answers, a doctor learns to bend space and time. His spells connect several worlds.",
    [38, 47, 54, 65, 90, 118],
  ],
  [
    13,
    "Thor",
    "Son of Odin",
    "An Asgardian prince loses his hammer and finds a reason to protect Earth. His brother Loki keeps complicating the journey.",
    [5, 8, 13, 23, 47, 54, 65, 120],
  ],
  [
    27,
    "Scarlet Witch",
    "Wanda Maximoff",
    "Wanda’s power changes the world around her. Her connection to Vision is the thread from the Avengers to Westview.",
    [23, 33, 54, 65, 74, 118],
  ],
  [
    28,
    "Black Panther",
    "T’Challa",
    "Wakanda’s protector inherits a throne and a difficult choice about opening his country to the outside world.",
    [33, 51, 54, 65, 124],
  ],
  [
    11,
    "Black Widow",
    "Natasha Romanoff",
    "A spy with a complicated past finds a new family in the Avengers. Her solo story revisits the years after Civil War.",
    [3, 8, 16, 23, 33, 77, 54, 65],
  ],
  [
    17,
    "Hulk",
    "Bruce Banner",
    "A scientist shares his body with a powerful alter ego. Their search for balance takes them from Earth to a cosmic arena.",
    [2, 8, 23, 47, 54, 65, 122],
  ],
  [
    18,
    "Star-Lord",
    "Peter Quill",
    "Raised away from Earth, a thief with a treasured mixtape turns a band of fugitives into the Guardians of the Galaxy.",
    [18, 43, 54, 65, 120, 125, 127],
  ],
  [
    52,
    "Captain Marvel",
    "Carol Danvers",
    "A pilot pieces together a lost history on Earth. Her adventures connect Nick Fury, the Skrulls and a new generation of heroes.",
    [63, 65, 131],
  ],
  [
    26,
    "Vision",
    "The synthezoid",
    "An artificial mind gains a body powered by the Mind Stone. A quiet life with Wanda proves surprisingly hard to find.",
    [23, 33, 54, 74, 157],
  ],
  [
    14,
    "Winter Soldier",
    "Bucky Barnes",
    "Steve’s oldest friend has a history he can barely remember. Sam Wilson becomes an unlikely ally on the road back.",
    [7, 16, 33, 54, 65, 75, 147],
  ],
  [
    15,
    "Falcon",
    "Sam Wilson",
    "A rescue veteran brings his wings to Steve Rogers’ side. A shield challenges him to decide what the symbol means today.",
    [16, 26, 33, 54, 65, 75, 145],
  ],
  [
    29,
    "Shuri",
    "Princess of Wakanda",
    "The designer behind Wakanda’s most advanced technology has to find her own answer to the question of leadership.",
    [51, 54, 65, 124],
  ],
  [
    32,
    "War Machine",
    "James Rhodes",
    "A military pilot and Tony’s closest friend takes on an armoured identity of his own.",
    [1, 3, 10, 23, 33, 54, 65],
  ],
  [
    20,
    "Rocket & Groot",
    "The Guardians",
    "A brilliant mechanic and a talking tree start out chasing bounties. Their unlikely friendship holds a team together.",
    [18, 43, 54, 65, 120, 125, 127],
  ],
  [
    23,
    "Nebula",
    "Daughter of Thanos",
    "Raised in competition with Gamora, a formidable fighter has to decide what family means on her own terms.",
    [18, 43, 54, 65, 120, 125, 127],
  ],
  [
    22,
    "Mantis",
    "The empath",
    "Mantis can sense other people’s feelings through touch. The Guardians give her a chance to discover what she wants for herself.",
    [43, 54, 65, 120, 125, 127],
  ],
  [
    21,
    "Drax",
    "The Destroyer",
    "A warrior takes his search for justice into space, where he finds new friends with a very different sense of humour.",
    [18, 43, 54, 65, 120, 125, 127],
  ],
];
const chapterImages = [
  "b1",
  "b18",
  "b33",
  "g7",
  "b74",
  "b90",
  "b105",
  "b118",
  "b135",
  "b149",
  "b163",
];
const branches = [
  [
    "Main MCU",
    "Earth-616",
    "earth",
    "The shared world that starts with Iron Man. New York, Wakanda and Asgard are different places in the same universe. Most Avengers stories take place here.",
    [1, 8, 33, 54, 65, 75, 145],
  ],
  [
    "Spider worlds",
    "Parallel Peters",
    "b44",
    "The Raimi films and the Amazing Spider-Man films each have their own Peter Parker. No Way Home connects them to the MCU. Miles Morales leads a separate animated story.",
    [82, 83, 84, 85, 86, 44, 68, 90, 92, 94],
  ],
  [
    "Mutant worlds",
    "X-Men timelines",
    "b105",
    "The original X-Men films and their younger cast tell overlapping histories. Days of Future Past changes events inside that series. The animated X-Men are a separate version.",
    [99, 100, 101, 103, 105, 134, 135, 141],
  ],
  [
    "Fantastic Four",
    "Alternate Earths",
    "b149",
    "The 2005 team returns for Rise of the Silver Surfer. The 2015 film starts again. First Steps introduces another family in a retro-futuristic world, so you can start there.",
    [109, 110, 111, 149],
  ],
  [
    "The TVA",
    "Branching timelines",
    "b76",
    "A choice can split history into different paths. The Time Variance Authority monitors these branches. Follow the version of Loki who takes an unexpected turn in Endgame.",
    [8, 65, 76, 130],
  ],
  [
    "What If…?",
    "Animated realities",
    "b135",
    "Each scenario changes a familiar event. Think of different answers to the same question, each with its own consequences. Watch for the Watcher, who observes these worlds.",
    [78, 132, 143],
  ],
  [
    "Street level",
    "New York",
    "b22",
    "Daredevil, Jessica Jones, Luke Cage and Iron Fist share a corner of New York. This is a change of scale within a shared setting. Check local ratings for these series.",
    [22, 28, 31, 37, 42, 45, 60, 133, 146],
  ],
  [
    "Legacy TV",
    "S.H.I.E.L.D.",
    "b12",
    "Coulson’s team reacts to events from the early Avengers films. Later seasons explore their own paths. Their exact relationship to the main timeline is debated.",
    [11, 20, 12, 14, 17, 19, 21, 24, 72],
  ],
];
const prep = [
  [
    65,
    "Time travel",
    "The Avengers revisit earlier events. Look for the moment a familiar villain gets a different way out.",
  ],
  [
    76,
    "Variants",
    "A variant is another version of a person, with a history that may have taken a different turn. Loki meets people who manage those timelines.",
  ],
  [
    90,
    "Visitors",
    "Two people can share a name and a role while living very different lives. Peter’s visitors make that idea concrete.",
  ],
  [
    118,
    "Incursions",
    "When universes collide, one or both can be destroyed. Strange learns why crossing between them can be dangerous.",
  ],
  [
    130,
    "The bigger picture",
    "Return to the TVA to see how branching histories fit together and why protecting more than one matters.",
  ],
  [
    149,
    "Another Earth",
    "Meet Reed, Sue, Johnny and Ben in their own world. No older Fantastic Four movie is needed to follow this family.",
  ],
];
const galleries = {
  54: [
    "Wakanda assembles",
    "Into the woods",
    "Aboard the ship",
    "Spider-Man in action",
    "Falcon in flight",
    "Stark armour",
    "A team returns",
    "Thanos",
    "New York",
    "The Guardians",
  ],
  65: [
    "A quiet landscape",
    "Scott Lang",
    "Clint Barton",
    "Tony Stark",
    "Thor",
    "A familiar helmet",
    "Hawkeye",
    "Bruce Banner",
    "Steve Rogers",
    "Nebula",
    "Black Widow",
    "Rocket",
  ],
};

;
// extras.js
// Counts come from the catalogue. Split seasons retain their episode numbers.
function units(e) {
  const range = e.title.match(/• E(\d+)–(\d+)/);
  const count = e.title.match(/(\d+) (episodes|shorts|clips)/);
  if (!range && !count) return [];
  const start = range ? Number(range[1]) : 1;
  const end = range ? Number(range[2]) : Number(count[1]);
  return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}
function cleanedExtras(raw, entries) {
  const ratings = {},
    parts = {};
  for (const e of entries) {
    const r = raw.ratings?.[e.id];
    if (Number.isInteger(r) && r > 0 && r < 6) ratings[e.id] = r;
    const list = raw.parts?.[e.id];
    if (Array.isArray(list)) {
      const valid = units(e).filter((n) => list.includes(n));
      if (valid.length && valid.length < units(e).length) parts[e.id] = valid;
    }
  }
  return {
    ratings,
    parts,
    type: ["cinema", "classic", "large"].includes(raw.type)
      ? raw.type
      : "cinema",
  };
}
function watchedParts(e) {
  return done(e) ? units(e) : st.parts[e.id] || [];
}
function underway(e) {
  return !done(e) && Boolean(st.parts[e.id]?.length);
}
function timeLeft(a) {
  return Math.round(
    a.reduce(
      (m, e) =>
        m +
        (done(e)
          ? 0
          : underway(e)
            ? e.minutes * (1 - st.parts[e.id].length / units(e).length)
            : e.minutes),
      0,
    ),
  );
}
function epLabel(e) {
  return e.title.includes("shorts")
    ? "Short"
    : e.title.includes("clips")
      ? "Clip"
      : "Episode";
}
function partialLine(e) {
  if (!underway(e)) return "";
  const a = units(e),
    d = watchedParts(e);
  return `<small class="partline">${d.length}/${a.length} complete · Next ${epLabel(e).toLowerCase()} ${a.find((n) => !d.includes(n))}</small>`;
}
function episodePanel(e) {
  const a = units(e),
    d = watchedParts(e);
  if (!a.length) return "";
  const label = epLabel(e),
    next = a.find((n) => !d.includes(n));
  return `<section class="parts"><div class="partHead"><h3>${label} tracker</h3><span>${d.length} / ${a.length}</span></div>
 ${bar(d.length, a.length)}
 <p>${next ? "Next up · " + label + " " + next : "All complete"}${/S\d+–\d+/.test(e.title) ? " · Counted across seasons" : ""}</p>
 <div class="unitGrid">${a.map((n) => `<button data-action="episode:${e.id},${n}" aria-label="${label} ${n}" aria-pressed="${d.includes(n)}">${d.includes(n) ? icon("check") : ""}${two(n)}</button>`).join("")}</div></section>`;
}
function ratePanel(e) {
  const r = st.ratings[e.id] || 0;
  return `<div class="rate"><h3>My rating</h3><div class="ratingBtns">${[1, 2, 3, 4, 5].map((n) => `<button data-action="rate:${e.id},${n}" aria-label="Rate ${n} out of 5" aria-pressed="${r === n}" class="${r >= n ? "gold" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.3 7 1-5 5 1.2 7L12 18l-6.2 3.3L7 14.3l-5-5 7-1Z"/></svg></button>`).join("")}</div>${r ? btn("Clear", "rate:" + e.id + ",0", "clearRate") : ""}</div>`;
}
function editStory(k, v) {
  const [id, n] = v.split(",").map(Number),
    e = entry(id);
  if (k === "episode") {
    const was = done(e),
      d = watchedParts(e),
      now = d.includes(n) ? d.filter((x) => x !== n) : [...d, n];
    const complete = now.length === units(e).length;
    if (complete !== was) toggle(id);
    if (complete || !now.length) delete st.parts[id];
    else st.parts[id] = now;
  } else if (n) st.ratings[id] = n;
  else delete st.ratings[id];
  save();
  const note = $("#note").value,
    top = dialog.scrollTop;
  refresh();
  detail(id);
  $("#note").value = note;
  dialog.scrollTop = top;
  dialog
    .querySelector('[data-action="' + k + ":" + id + "," + (n || 1) + '"]')
    ?.focus({ preventScroll: true });
}
function typeSelector() {
  return `<div class="settingrow"><label>Typography</label><div class="types">${[
    ["cinema", "Cinema", "Anton & Manrope"],
    ["classic", "Classic", "Barlow & Inter"],
    ["large", "Large text", "Larger reading size"],
  ]
    .map(
      ([key, name, desc]) =>
        `<button class="type-${key}" data-action="type:${key}" aria-pressed="${key === st.type}"><b>${name}</b><small>${desc}</small></button>`,
    )
    .join("")}</div></div>`;
}
const nightCollections = [
  ["all", "All stories", null],
  [
    "beginnings",
    "First adventures",
    [1, 2, 5, 7, 18, 26, 38, 44, 51, 63, 79, 82, 85, 92, 99, 103, 109, 149],
  ],
  [
    "team",
    "Team-ups",
    [
      8, 18, 23, 33, 43, 47, 54, 58, 65, 90, 103, 105, 109, 110, 127, 131, 147,
      149,
    ],
  ],
  [
    "cosmic",
    "Cosmic journeys",
    [5, 13, 18, 38, 43, 47, 54, 63, 65, 80, 118, 120, 125, 127, 131, 149],
  ],
  [
    "spider",
    "Spider stories",
    [44, 68, 69, 82, 83, 84, 85, 86, 90, 92, 93, 94, 95, 156],
  ],
  ["mcu", "MCU films", null],
  ["saved", "My list", null],
];
let night = { time: 150, group: "all", unseen: true, choice: 1 };
function candidates() {
  const [, , ids] = nightCollections.find((x) => x[0] === night.group);
  return E.filter(
    (e) =>
      !e.mature &&
      e.minutes > 0 &&
      e.minutes <= night.time &&
      (!night.unseen || !done(e)) &&
      (!ids || ids.includes(e.id)) &&
      (night.group !== "saved" || faved(e)) &&
      (night.group !== "mcu" || e.kind === "FILM"),
  );
}
function pickNight(change = false) {
  const eligible = candidates();
  let e = eligible.find((x) => x.id === night.choice);
  if (!e || change) {
    const rest = eligible.filter((item) => item.id !== night.choice);
    e = rest[Math.floor(Math.random() * rest.length)] || eligible[0];
    night.choice = e?.id;
  }
  if (!e)
    return `<div class="nightEmpty"><h2>No matches yet</h2><p>Try a longer time or another collection.</p>${btn("Reset to 150 min · All stories", "nightReset", "primary")}</div>`;
  const feature = spotlights.find((s) => s[0] === e.id);
  return `<div class="nightArt">${img(art(e))}</div><div class="nightPick">
 <button class="nightCover" data-action="detail:${e.id}" aria-label="Open ${esc(e.title)}">${cover(e)}</button>
 <div><div class="eyebrow">Tonight’s pick</div><h2>${esc(short(e))}</h2><div class="meta">${esc(e.year)}<i></i>${fmt(e.minutes)}<i></i>${esc(names[e.kind])}</div>
 <p>${esc(feature?.[2] || safeSummary(e))}</p>
 <div class="actions">${btn("View details", "detail:" + e.id, "primary")}${btn(icon(faved(e) ? "check" : "plus") + (faved(e) ? "Saved" : "My list"), "favorite:" + e.id)}</div>
 <div class="again">${eligible.length > 1 ? btn("Pick another", "shuffle", "link") : ""}<small>${eligible.length} ${eligible.length === 1 ? "match" : "matches"} · ${night.time - e.minutes} min spare</small></div></div></div>`;
}
function cinema() {
  return (
    header(
      "Personal screening",
      "Movie night",
      "Choose a collection and how much time you have. Each pick fits the full runtime of one catalogue entry.",
    ) +
    `
 <div class="nightFilters"><label>Time available<select id="duration">${[15, 30, 60, 90, 120, 150, 180, 210, 240].map((t) => `<option value="${t}" ${night.time === t ? "selected" : ""}>${t} minutes</option>`).join("")}</select></label>
 <label>Collection<select id="collection">${nightCollections.map(([k, v]) => `<option value="${k}" ${night.group === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
 <label class="unseen"><input type="checkbox" id="unseen" ${night.unseen ? "checked" : ""}>Hide watched</label></div>
 <section id="pick" aria-live="polite">${pickNight()}</section>
 <p class="footnote">Uses the runtimes in your atlas and skips entries flagged for mature themes. Check local age ratings.</p>
 ${section("", "Pick a collection")}<div class="collections">${nightCollections
   .slice(1, 5)
   .map(
     ([k, t], i) =>
       `<button data-action="collection:${k}" aria-pressed="${night.group === k}">${img(["b1", "b8", "b18", "b90"][i])}<span>${t}</span></button>`,
   )
   .join("")}</div>`
  );
}
function nightBindings() {
  $("#duration").onchange = (e) => {
    night.time = Number(e.target.value);
    updatePick();
  };
  $("#collection").onchange = (e) => {
    night.group = e.target.value;
    updatePick();
  };
  $("#unseen").onchange = (e) => {
    night.unseen = e.target.checked;
    updatePick();
  };
}
function updatePick(shuffle = false) {
  $("#pick").innerHTML = pickNight(shuffle);
  $("#collection").value = night.group;
  $("#duration").value = night.time;
  $("#unseen").checked = night.unseen;
  document
    .querySelectorAll(".collections button")
    .forEach((el) =>
      el.setAttribute(
        "aria-pressed",
        el.dataset.action === "collection:" + night.group,
      ),
    );
}
const tabs = ["Saved", "In progress", "Rated", "History", "Notes"];
let tabId = 0;
function libraryPage() {
  let grouped = [
    st.favorites.map(entry),
    E.filter(underway),
    E.filter((e) => st.ratings[e.id]).sort(
      (a, b) => st.ratings[b.id] - st.ratings[a.id],
    ),
    st.watched.map(entry).reverse(),
    E.filter((e) => st.notes[e.id]?.trim()),
  ];
  const a = grouped[tabId],
    empty = [
      "Use the plus or bookmark to save a title.",
      "Tick an episode on any series to track it here.",
      "Choose stars in a title’s details to see your favourites ranked.",
      "Mark a title watched to see it here.",
      "Save a personal note on a title to find it here.",
    ];
  return (
    header(
      "Personal atlas",
      "My list",
      "Your saves, episode progress and viewing history on this browser.",
    ) +
    `<div class="savetabs">${tabs.map((t, i) => `<button data-action="savetab:${i}" aria-pressed="${tabId === i}">${t} <span>${grouped[i].length}</span></button>`).join("")}</div>
 ${a.length ? `<div class="grid movies">${a.map((e) => `<div>${card(e)}${tabId === 4 ? `<p class="notePeek">${esc(st.notes[e.id])}</p>` : tabId === 3 && Number.isFinite(Date.parse(st.dateLog[e.id])) ? `<small>${new Date(st.dateLog[e.id]).toLocaleDateString()}</small>` : ""}</div>`).join("")}</div>` : `<div class="libraryEmpty"><h2>${tabs[tabId]}</h2><p>${empty[tabId]}</p></div>`}
 <div class="actions">${btn("Browse titles", "nav:watch", "primary")}${btn("My progress", "nav:journey")}${btn("Movie night", "nav:night")}</div>`
  );
}

;
// art.js
const groupedArt={"p54": "featured", "p51": "featured", "p1": "featured", "p47": "featured", "p118": "featured", "p65": "featured", "p127": "featured", "p149": "featured", "p18": "featured", "p44": "featured", "p68": "featured", "p7": "featured", "p8": "featured", "p79": "featured", "p145": "featured", "bdoom": "featured", "ldoom": "featured", "b47": "featured", "b1": "featured", "b74": "featured", "b149": "featured", "b54": "spotlight", "b118": "spotlight", "b65": "spotlight", "l47": "spotlight", "l54": "spotlight", "l118": "spotlight", "l65": "spotlight", "f52": "portraits", "h11": "portraits", "h12": "portraits", "h13": "portraits", "h14": "portraits", "h15": "portraits", "h16": "portraits", "h17": "portraits", "h18": "portraits", "h20": "portraits", "h21": "portraits", "h22": "portraits", "h23": "portraits", "h24": "portraits", "h26": "portraits", "h27": "portraits", "h28": "portraits", "h29": "portraits", "h31": "portraits", "h32": "portraits", "e0": "gallery", "e1": "gallery", "e2": "gallery", "e3": "gallery", "e4": "gallery", "e5": "gallery", "e6": "gallery", "e7": "gallery", "e8": "gallery", "e9": "gallery", "e10": "gallery", "e11": "gallery", "earth": "gallery", "g0": "gallery", "g1": "gallery", "g2": "gallery", "g3": "gallery", "g4": "gallery", "g5": "gallery", "g6": "gallery", "g7": "gallery", "g8": "gallery", "g9": "gallery", "b2": "artwork-1", "b5": "artwork-1", "b7": "artwork-1", "b8": "artwork-1", "b10": "artwork-1", "b12": "artwork-1", "b16": "artwork-1", "b18": "artwork-1", "b22": "artwork-1", "b23": "artwork-1", "b26": "artwork-1", "b33": "artwork-1", "b38": "artwork-1", "b43": "artwork-1", "b44": "artwork-1", "b48": "artwork-1", "b51": "artwork-1", "b63": "artwork-1", "b68": "artwork-1", "b75": "artwork-1", "b76": "artwork-1", "b77": "artwork-1", "b79": "artwork-1", "b80": "artwork-1", "b81": "artwork-1", "b82": "artwork-2", "b92": "artwork-2", "b94": "artwork-2", "b99": "artwork-2", "b104": "artwork-2", "b105": "artwork-2", "b117": "artwork-2", "b120": "artwork-2", "b123": "artwork-2", "b124": "artwork-2", "b126": "artwork-2", "b127": "artwork-2", "b131": "artwork-2", "b134": "artwork-2", "b135": "artwork-2", "b137": "artwork-2", "b141": "artwork-2", "b145": "artwork-2", "b146": "artwork-2", "b147": "artwork-2", "b156": "artwork-2", "b163": "artwork-2", "b176": "artwork-2", "portal": "artwork-2", "p2": "artwork-3", "p3": "artwork-3", "p4": "artwork-3", "p5": "artwork-3", "p6": "artwork-3", "p9": "artwork-3", "p10": "artwork-3", "p11": "artwork-3", "p12": "artwork-3", "p13": "artwork-3", "p15": "artwork-3", "p16": "artwork-3", "p20": "artwork-3", "p22": "artwork-3", "p23": "artwork-3", "p25": "artwork-3", "p26": "artwork-3", "p28": "artwork-3", "p33": "artwork-3", "p35": "artwork-3", "p37": "artwork-3", "p38": "artwork-3", "p39": "artwork-3", "p41": "artwork-3", "p42": "artwork-3", "p43": "artwork-3", "p45": "artwork-3", "p46": "artwork-3", "p48": "artwork-3", "p49": "artwork-3", "p52": "artwork-4", "p56": "artwork-4", "p58": "artwork-4", "p63": "artwork-4", "p69": "artwork-4", "p73": "artwork-4", "p74": "artwork-4", "p75": "artwork-4", "p76": "artwork-4", "p77": "artwork-4", "p78": "artwork-4", "p80": "artwork-4", "p81": "artwork-4", "p82": "artwork-4", "p83": "artwork-4", "p84": "artwork-4", "p85": "artwork-4", "p86": "artwork-4", "p87": "artwork-4", "p88": "artwork-4", "p90": "artwork-4", "p91": "artwork-4", "p92": "artwork-4", "p93": "artwork-4", "p94": "artwork-4", "p95": "artwork-4", "p96": "artwork-4", "p97": "artwork-5", "p98": "artwork-5", "p99": "artwork-5", "p100": "artwork-5", "p101": "artwork-5", "p102": "artwork-5", "p103": "artwork-5", "p104": "artwork-5", "p105": "artwork-5", "p106": "artwork-5", "p107": "artwork-5", "p108": "artwork-5", "p109": "artwork-5", "p110": "artwork-5", "p111": "artwork-5", "p112": "artwork-5", "p113": "artwork-5", "p114": "artwork-5", "p115": "artwork-5", "p116": "artwork-5", "p117": "artwork-5", "p119": "artwork-5", "p120": "artwork-5", "p121": "artwork-5", "p122": "artwork-5", "p123": "artwork-5", "p124": "artwork-5", "p125": "artwork-5", "p126": "artwork-5", "p128": "artwork-5", "p131": "artwork-6", "p133": "artwork-6", "p134": "artwork-6", "p135": "artwork-6", "p137": "artwork-6", "p138": "artwork-6", "p139": "artwork-6", "p140": "artwork-6", "p141": "artwork-6", "p142": "artwork-6", "p144": "artwork-6", "p146": "artwork-6", "p147": "artwork-6", "p148": "artwork-6", "p150": "artwork-6", "p151": "artwork-6", "p152": "artwork-6", "p154": "artwork-6", "p156": "artwork-6", "p157": "artwork-6", "p158": "artwork-6", "p159": "artwork-6", "p160": "artwork-6", "p161": "artwork-6", "p162": "artwork-6", "p163": "artwork-6", "p164": "artwork-6", "p165": "artwork-6", "p166": "artwork-6", "p167": "artwork-6", "p168": "artwork-7", "p169": "artwork-7", "p170": "artwork-7", "p171": "artwork-7", "p172": "artwork-7", "p173": "artwork-7", "p174": "artwork-7", "p175": "artwork-7", "p176": "artwork-7", "p177": "artwork-7"};
// Only near-viewport groups are fetched, including when opened directly from disk.
const loadedArt = new Map(Object.entries({"cosmos": "data:image/webp;base64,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", "icon": "data:image/webp;base64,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", "l90": "data:image/webp;base64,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", "t118": "data:image/webp;base64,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", "t47": "data:image/webp;base64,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", "t54": "data:image/webp;base64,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", "t65": "data:image/webp;base64,UklGRuAhAABXRUJQVlA4INQhAADQdgCdASoQAZkAPoEyk0alIqGhMbm7QKAQCWYA01hHzmSSuO+5fq/crzK34PSj/X+nJ6Wf+r0Ofpr/r3qAdMX6NfTJf4awl/3vgv5Ifkmetj7609Rr5z+QM7n9R4A/NbUOud9rqATrBtVzxT7AH89/tPqB/3PECoCfpf0k8/77H/wfYL6VvpWpxY2MfJWd0kH8KKMW+IrwRgvWk7+jkDUFR41j+qolK2bKms55PJ/dYmZpR3dgm1fnSiZIUoYZ1/ElZ+KsNvrzRwDmuO2bE/DB/7xBTZ8LHD0kHl9d3IrSIXuEJ/D8l0kxm/dN2oaOOUvhjJEZSmyZhQSWG8IA/BtT6/clH1YaAIWLjphHh8kXL8K4aMg0msYam/NeVAbwZ3ETZVG/Mnd+cYR5HVo90Fvni7htrMbkDiiIlp40DlBBMGUrZda6t6BYSXLLrDRZwBYfvnGRsnEX5JL8l2pq6RP6dTcqL+2PbgDJARx/rO3QmBl3llRLiNWuoBkiYdBT9QkLosWIHQigQnmZ8mm2Q4EjbXJnGVzJPiCOq1TfrVh0eWp4MQDXwFcpTLxVwHPFLFnt0ebx0DmDjGQrrQ9OdrWCIVm/zgwNbWD4KUsYwQQsKbSSvWg3KPucH8DIygK5P1JcSNnHcLf+5+oUhfSg4TmHhHFEqDynbRONpnFJ8QKpZYCKvVJB6slcM8rAYHdVEXXrTd2yl+eVAqYep3mhfJKgiCx71bIniDM78qq+RMf+BXHfFXBJjh4YVaIGMyy4RPJUbTvtgdrry5LtbnQM+y3Iv5ixvrs/6Pifw/dHtE2vU/OIrqC3lz0F9Npbl/MKDcrBg+jAOHvmCo+F9Bj6jTF0NTjvxicrx3GsOpQKBDRI/WWz/ipgE3+rfCXNZ22LwBwRwpy8e6L9nJW+/Me4KdP7QmwsoXktc0Sudydyn0BqvWA4MJLLIqpF2VcBn+UwP3z/yq80tXB+XcU6olkTOyjawYaNFr4/0rxyC0ijuNI6drpcLg7bLdQAHaJscD0I74PKrd2lbhaAlk0IVmOXedMGDyS228jY86yCTAyobMYoAPEEctrzykQm/L1BdjSubFUxkFg8TNjcZX+lSQdNVz1rw34tvYdK/jwapI/p142T0nG3h+2ewpLcoGGS476vL4syCGk3wwSNC7vsifyM+XQtXkglNgM+Jv6uJcdnrU/lPrsMqFAuUoFsjjgsvAZXwpjkM7GWd9soeOb21Fas1WCsztH1+zm/e32tuATtOUnvL7cYczlqNTxC0OHjMfGk6AD+/yqKAAqppVpcwJ9TUi/ZEQhwuLU2ZR7zDbjpMKbjvAV/2RJfxrzAwcRlxYo9PPx7Me28wHn5U6L1IK8CTwll60swNfs4E4brCq81kO+Q+OPs2bI0gyLMAz8VDI2RpVUBsCdmvIF7xd2uYI3OJUM9gQwI3M/5oypjByQsi+mHgfDPhc5NzwZE2cCu3lA4bDC+LJ9krYZM3I9OFUcqz4xT2tS3Azb3EileDRUxkWa2JpXA2KgytuBKD1vsOoHlLG4LZFPZ/sxf9tctDPr56o8z1gdAcUPjTGBgLBbZhZfjeB6AUfZw44yCrEtMbvhHmc+INH27PC8Zei5h7W8EueCrfHkgtXmhYY0Br9u7VyZebStMwXtbaTtzUvm4ZrdjUplOZc6XocJY6j0Tmg05ClKlhjzs95XKaF0+K1WvjLo3ic9bjP1MsYuVmVcjtoz5Fy9t4aiPCUCvelNMQ8nvXc0Ngu8FDdYL1pkVDqwVWq1s2PpTcdtM9JxbrFi+Lm/UPn0WG2gk3/S1lK4buCn0jweuj7ZJU+SBDmcRMw3/R2lJr63fc2GDETyyNNr7WoL6WS8MKjoqUzTRlyQEjazx2sy3AZcrqO4gGkshDsmGHmI6OYr7CygIAWK2hqNu2LTmZn5fTlxb+GXW74S42ViYOBd0Uex/CHxKEnt4lOfNkx1rWU+Su5aQWnUfS13lGaugBH3bgtrn8DrVqQSQ8hghyX8BiSI0GneLKjDf6zT6nD/bGtNQhP6rC99gkeY8rD0zC0xNwmC4g7BKG9nTNIlDGfOg2HPz0X6OMCTqEVFhrqLpqHVLWoTorPHHJmivfE8fdXxbCk+ec2b2p1ZSf0V1MMXlaozrGUL2IIkq408IWp+eXJ6NHVkvXZjegfcw/JD2Rf0dvj/qoM/fJK/311TBLNBhoMSnJIwmMof87EJdLaHe9ooTDIerG2FwmGqg3HmRTiR+t365fgbYBzE3GMkmyKhQ0E0R/btDhEOvMBqCQCNxhQJDqpQi3L+XjgpAxCpRi6SqqE0hg6OyrFTJWCHqncDfXwhQqYfeaGfbN3OOQo+OuoXk1+n34e5jSeypBVj6rQ97J4ikcqdZR9NPHtvJyvfhlcydo6rgx9DJBL+aNQlvYn7ffYsGCoQtoOEYXGib/d8VWHECqoWyHGLtJspHoiAo7g9x5ZzLIaO7Q/Ji78RfqoHGuqyILdtV50ZO0Q22X0HoYO3M/2D/KMZ8E6bWQpUeQw+r02DU5FNLQtnXcX++UA1kjjFvkp9Wgld6CsBq80nUUQiTY6ZE+4q0o69gODmU5Mri+nmw56TTa/pTjpbSNrVrV4O2mm7hvqj2ELf5e3GV8RdkKap5Un0o+sBUhoNHVtO2d4Wi1Hwl726w+r8ve+PRa/IBCWBL5qn2CIEQ0rFH8EMKgvdcJrOUEsIqCsFLOX3zB/4yH5NGmO5ACD99l7mKPq8vCaQ/tOy66x/IGPklUaomulEq2gkWHl5Wbcp0mPY+h1hoow8/vWCjQWrF6g1UOKgi/lG8AHN7d4dOFuYLjo4rPs3/HtegOAQnmm7w0WcQjjYW9IdMiaRfjnVyqY1BQzcJEg9zTrhogJ15n9XcOcgTb4OuFJt92gbB4piCtqi/6eIctMUWm8viwTSkeg/6QtnLIwIm1F7UpGOzvu21zRztoStEEvJduPSLYTvvh4vall2lWmu4ZJPKCmeedtw6vnJGZ/lek+BVravQJ0jNhVt3G/WwTaqW1lIvPu3vyXX6ZXK/PnGZRMt/bd8578qIY+6Zw0/M60uvPDr5ZnPgIgeoXrIJD1C2umkrp9BjgXXgJjRt3ldIDIYp2OxHKAOML84ehY5QJXJWwAED71yOOxKbH8pfiAZSi/LIRf49iR7G2YjvqJ9E6P2C2t82VYCZi2VsT6BHZDICDgEt1hW5O/rBBbrILL0rhshEA1/rKPD3DoIHqw3kQYvBvRgSRVbUm2h1Q1PwyPDT4cmLMYtm7YP2C+5iH9MhJi6lE/KYx/oZVMsmUqmF0neLpJ74IqVtsvuaneSqNaCh8upN9//520rcCMKJRz5g1VHA1n2jaSu8ZIrN8Km5LTAiCgz6vOunaf9kaXokATDDqxmderPxc9QNPwLH5BAAEQzz3YwDfG7C3jvHlDNzPp4OGrMzBW5FqHuR0kmWczXAZvX1aVwteI7DdobIFTljaPz7jJJSksEBTg9qNLtlOyMqlmlzLzuNBNscZN5uq/hfRWVtJs1TR3xJAVHkR+OI395v8zPUS6wiQDKR7eTrAaqtYLjg1a/yhQEvQixWvphtjhsBsui85jy8wqvNef3kzH6YijKqA+p2rboqvkDEX7XXm5HuXhCQM00h4koerprt8YlpcCDkCPVyd47t/PKcxK3c/Etv+9BNDM1fRvVOCn7z4HTzgtTVvvtIrOBUrKu17HLcbMMPSE4lzGxzPAU3d7BVrSgjlifL4zZeciAWSA/3eHsGtq2GHUFBOmwzpoKxE/PjCC7to9CiQ8mAICvCme9TSL8ZmWgajJOWLO4ZcuE7K1/7WUwjqQTKeYSAoaRdyjEzC7fUQjtE2aCDiY1LXKJrgLD38SUm/PWvMwgp1YilnBPVeZnH89lbVjOQxnv5B4gExXIt/WXmm9L98Ba19VwR2AHxhIy0lRMVzzgt8/EEdI1k4oyZvYvxWntUi0H+0keFAw4W13h4FyxTxSOq0JnFI1VJ83npd63mKJKeReQxPE1M4ZZ3ZPgIzd3xVZ1VsT4w1NY4gLTKMKE4sR5NCaqFkWhHkwTFNyLc13dQ9hnfRVjH70+6ylJNzX7dYntrIB2ep9QE/zzZ6QbIHEYQ+GwnnuKYkzPXtnHECRZDil9Qg5b22wLXO/f3UqeiOz9YNgU5bHLe9q6B14+Htbt8hIbgTOf4RFzJwPMh9QUZxvb1JAI/L8Oomta4E0XhN3V3mGiiYALPAjQE08tv+Dfqh1eixzHG2phib2/TZPWcMRiG73O6MakC0BEe93bM6cLVj7USjtHuJwVwMDFEbm9LKZPyCJb/C2Houv5Qym5PKnxCZiVt5VKaeoHebSS7ZODayDjfgSzRv84VTvEmKWw2VJSEshcfMQE+GTfbEEyCOFe68TLKUbOvPoYDVzwXE7+tW9/z7Epp9w6gtwxTqfMViv/Hhza4ozXfT1nrUU28eBiKpc6eX8lj3gvbxWABSGFwYFoGvE9bstfbrq1wx2F7goXYfsDxJCvm13P9QRVtK7bji4FOJkbRxvIVbhjErstPCI5bdtUSFYv5l50qx1XSu2a3/KEtPVpJiFPtlvUizNrtGcX9Hkoigb5TV5p69yyf4uVUA1wLTiODEYkjtq60auibG8J6aPA5IrxU54BbcrECKwzkH0fLhkzJym745EigIpKpocpWHtU5wyE5vKaZd9TfATqfJ5UCXj1qRtF8iociilR9B76FwawC94auWu/LsQPKZwSnMmvliPDpFaHVaz/kRG28d75RKRn29k/Ph3JJw3pXKyQ21OyydqnDTdt+P36JUSt9lczCZMiPEvtEpXmMxbFj8iqkcAivHnLpLbVaNXSDknsm0+QhekluL7wGE6oewKDQa0Kfa9PV9+QeH9x+aqlhhfQS80umomOoCxPCrRKHyg9KJaEbU94UNP0zi8ZbcRK8aZwaW3rtJjcrZ+Oc8S6Ida108ngczjeGebgP61HRCWOFF+iGwnZSeaw38y27nSwQhePCAZdHv7wHUjbKtDcrS/SUG9IlzpJnEDnfj6ROUPa+S0DLaFoablH0pAqSa0IyPdlRSzhsT2M6srh0Ga7yGbgBLPZPzvNf0ku8KVlmbXK/eGK0xgGf9Vw+wcPlBTCqoeLsf4bWU4vzTvC4nU0N5xCFqGPUSMJq9zeEEkMPDgePxOlrqnDOeIZEu2OJk7v8OpRZmXGJ5BAsDymtFGCb+C1bdFd+GBV+9NFNvKEKoG9v70VdYlLxoVrLt5IxfEpgWzKtqHdYSPtYcDyfYPBTdQZNsTGMbHg/0uBuk4LKm3C1GpvoT5ReP3yNwAJJRR/osADIZSiTW2vQpPN8WF8ze6DBQ8+GMY1MOKCyIrkH1Eoz4kmUlXul4fALZZ8ZhXeDq5ZdCB0IPoKe0tyOghIBr0DigtWfXl7tSPVQlQvtnLQGffWL/mIM+2DcahaKQDL2ixLiZR63lZzJC2/uy3EH8sT2oVuGs4SwdxLjwZ3F8p8bdXu5bIjjMGr8ubui81dwA8tCIB9nM+hGbHgSyIWSCxBTZzphC8pFSpmi+uHwUdq2QbdHkSf6WuPC/ocTkitPBsR4beD4JsFCaVFh0WSfs9PrrLe7gh2YVjEvAsHUu7Qer7vHQDU7ztJ48INGmlfusj/bkxMAcixMTur8Qo/DILibwJq3+D5WLnjgIO+urKVtTF9R/bqHhEAWuM8f0hvM4QN3UBUK3Rfmj9bgZmNUJAS+ZkSeTDl8ZZvl0HL7gsYgNr7NA5aDYMdFDEJzjh48G3u8YuQ3Pw29fEjGf5nrZVxQEBaJt/i8Xwz3WcFPT0O9qXkjOtAyEqE1oc9mS1trJw3rzvDNch+MtGcJB67r7866VUq6fpDvcFtJeZvm1z5KWEuXZAz7CHnXKuJ5L9EcLNNM76N2RPAjftoRWtDbjsg3bE1CMhaRn0oWoCoOnO6F4AN/M9LMTt3XyUy7nmVqssFzNQh1gHJvPpEkP2sqkZlFZafGi74FIyHUTbVnAjYHn2NTlkH80Q5F6GPfbDaoaAWG9fVFfhlf1nP8kDP7j7+gIXWUEB1SyFVuyU1Yb9DLhDftstbye0OnhUdp4NFvt2Bb56xLoGRSDbMJ2d9YPA3D/DBYCM4GWn7c9ry7WDItF55neuXdKisCUXPNyvPhHoIG2TVXNS0sVXHRXic7b3o9XNsZW4WZ8hRUzWr+ief92s7FSi9a/mDHfrw9Z0nayAOpDttKJdMfRaZtG/I6vbI/A7gai6kmkZWGA+dXVGG0ahQu+F37xnhLqKpM0zu4gfyw3g/3yPobDj47xe7fyB37d7LHVekQD54kKjg2Wy6HEstvbx7bnNSw5OCM7cU1uENNAMP6EJymyzd3sgdCGXQGZSBfzbWKVKnd9f2A4bcNdOlkblBG+dj5v7EvmMckEh6P90Lpm3DqGz8Me2fZlvMPfTOJCT1a0yzaxU1KqiC/3SHI0XkIsyDLXui825SOlrUIhBqT2+Rl/VE5qlIHksflhGUS0dH8eOXJqkdiR0uONSwSxfYjcvfP41g4g5VQoP1kJXhBPMvclnNhYUhJrOtICagcbDJlD7VZnZOTawJQbMJsIrKwGqDCuZVZmXba3KwRfVVkX39OHkOMuyCMQROnU7ncppNWNVd8ZnpO1mioVzwFRA/DkApQXdUe3lJsTv92cFsGmhDeCLSh3MimP+oGW7Kx4xayfCRt9ruMKqO2lXngS7BiWU/Ekb1puD953J+8wICTcO+qDuzAgi503/1PGgjKZBhexym0TRN4ojKePn7dK1gBNuzOSFx1Saq8rQiCjBWJR/33IvGD2rc9gxsgQo05NqYVd6VGrHJylFxv3C4VXNR6eqkXpIOatkBQFpjZlQC67B6pntxUz93uTkVbaYSmyezergXO5RXEhpdjVSuqyyZZn4BkGp5Rj3LJHmRVR4ZSGlCKG3We18bowYcpdU/Ri7QwhgPvgX64MChJLNoMTibooPSK1rvIKgQyMretaf8cpnFTR5YoFjGvYtOusTWhVTXA+7WIJqmXppr8oijRTKW5NjlKoNtzsGffLPFlpYoWTnCRg/PswH+olaJkv8bKsF18T+A4ucjiTku2/2GlhkBpzx5jxeW2Dm75t0FNcQzZClHeBPSIF/CW8fcPld5MrBPy6I8jjt+9EYhTNFxOG7PYb4EK1g6vF/gLlsP2HYjYbBU+ck1aJbiNLxMz2GqnmF4G7a+/jUinubKzyJR5wCM53QjCeziuSgz4Xjja41UUbtAPnqaRjJuNWqvZbP0AL6uAlnLi8qOGhRrDqTb0rFl+g4M3si97vY5AJ4OQa3A2KSF0RuQr1yl7PySZgUY7oP6v0UDMcIrgT1OOqECaPzUQbyofTM5TQVHRY1MOffFZqLmbjgoOICzx96AxQnpeBQVIqQZMOIThGKNbIxkFYr3Vma6/1dA7/jNOqDLuA63srXByUtgm0xd7DhW7lA1fRf8XhSgJIR6hqW9cpOeqLb+Up1W7xNcM+a5x2PkGQN5O0h3aprxGkRjBxav8SFzBtwjdKr+PIaXPkfWOl8VT6sDO5xwofDAC2U+sq0DLI5CLCtRCM9vgaDxL7EikWmEOIqt5/NSgDsXEIYqIzLv3spAZufCXHIyXPIn8WVXSaQKAhmgJR/3jIzw5xlTotWCQwAg8M94zXCOvT1JuNh2vUq2C/8OyeuGvSejJ+Oam2RRK7axAXnKIUlK7sfmKYjzmnDeUnm00htPjJ0QsWY+T7aOA7urCpcMOaOB225KntpclpfikK+958T35wWEIsZEQDy4mDVPekuUdU9HsXmDvvNiCPVR4RYxXf+DOclrdM9WjufocJ4xwhjrq4EzNdV5U+kpR8U73sm/nexB1Av6eJJcDbvVF0hdgbGmKVUzNFDj9aWjcOmCJbrIwq9XHdwuFj5CJk5y3hcw2kmuAnBa694Dg3s6WZI+YK/zN1Vh4mXeTCnTqmOoHSDQS2xZeZ5pMx4v3nwiZgCYNCMey7dxwDauZKTb9xKFKVtpTPlJnf7X3EqZ/cQj8xqPCM2IDOFlIfzexWzPUn/e/LgO2Wigeg4SJupkkb6LD9fKmgDFuk8nbkVGhMiVWpyBpaOix6W86tGf2fLAHsI45ziByTiKNYPNHYm4gcxAs018nZmy0XTqhvxjrAoVQ7BLVGEJs96WtcaWuDwZreMGE1WP04vT+4jk+3kb/Dk6besDg+ePPGy/glIxLpO0gii/H5q7pRf9WxsMZsj6oVfGMOSDbrB04fQ2UUHFsVbgMpvrom6fNmTFzwP2uZHa62TCrRXkjRAQSl24aDs6midDhI6yrspsqubM2DLKXe0G008PZfykpU1j4HKqawv/rqH9AWbLmkO9aW9eseZrZsBl0C/jR0Ewv4H4vLbK2jr3oGBkWNcPgf6vxfcRYqWAn+H/nQ8mt/k0L1LCmva+DyjLWswjUk2RfF0+K/iTVYbxzkK0pAklmVwu3Y9ihn9bmq3pv1pqNKWytcDPHbdKJaHE7mC+QgWOslL8L6l4kX405uzrwgc3moevE2h7xzOSEpVuFmTAItx6RIBD0LWMDI8Xaa7wauOG39ythxGzKiY0k4WSWLNyXqppvFKs3g4MFfaPTadDBP3FlyGsG7pF8VZBx4isqpi4xRMWWRthmtSdJG+C9YGZpPbJfX7Nre2A1x9Fk3Ok6Zf4uWkOz51Ss8QaSvtCVhK3rexpqgyJi2Ow5nxq6tjX3K3iFFxZ4l0lkSp8QjA9eETxTbG7Yn+Ik5gM4ISTl4DPUcsjPLblOwS+VeQ60e0GfZzJ84EzFcmDrviD3ep5CH/Ex6/7hE8geHu4REesQx7w6Dqd5oPoWZNEVfHs7t3H8Se/1xUI2LshrYRvmVg6Wtu/ibls2QsTeEqk+NmcdJA5uIFspzAvPSnkpn3vvvdfNL9MznGTyYwyAA6iA6/1hWN6jSXiVWGGUUdROIExOqZjRhV5b1wkwAUf4EDnfDLZ4I3ZIeTE+EVCy7lhwzBLlB2fKaAoVu9gn1unJYRA+QzD3ZBmOq5+4WyS1FolC2Tgl+qDlzN0yKV7S0cF9IX/vRHiyHrZXg1IFDelTysILY1g+W51zJ03W0F+p8k9eI1FpyFtaexOapIFQyxMorPwMOKDfJtv9Tz3FaRvI5S0/IipTDXQ3HBlgZB6VNHiF95LS8civyFDJzBaHe4VvtDEcnc5R2MDqC27obH5/+yak1PDkyQlr7MqHI3SZNNkOhhDWtI9hPY/4uXh8vT0Z64LDJE1/eDFzZgEKVMixgJQA2HkT+Bna5m+53XLbxHTZDkFrvqOmIKU7LuBxwHrOCzcTLqowqqKu77DbHDzSaXQb/lnU5Ddo8+Mn2B6eFX8JLoiFTPnyeOK4aoYvWN2xrVX5vb+Dw95h7LCrl58HPbiL4DE0Rwy55QqLW025EI8ChC3X+cUI2QroaqZBSSiZr4ls8oU7kgP09eLCI7qaPYnaGzCk8Kf9aTQiaoIPc1pm58eiqENxo9cRt4hcyX2AYmxtqJfxpdLSwokzaX+U5PdCG9xvewAC/a2uVvsE2n1UfP6hwQQAqw3y3Nna7qbDNRZAgRvcnE87WVMl7PcZQsTrExaxl1hSpIIhhG+nEintfQHDXFYhQ/pzdVakP7NmpQWCGtQgWEuNmGQSTOnlfcYb2Lcp4A+FgEVtpro4soUkvbBQOhwpza2UFKmYET6aM8bOjf3pPbc/uRaaB0VNqMBj+MRo+rqf160X1i8r8MH5zwmE0EPbgexVBcDlH9y5fxP9NjSNQZGM0tGxhvNBTAEezmt78rVwQzAfOE04knoviHyK1Tirc68a/fD2CuvgUM0bLXz2YmfdQ7F2VkAA6aLndgwTe/npj8aGUVRojqRZrtlPoEUJzzMYsTgYEariochISA3X6p+bmm1MrfPgiRMilfy/WVkqBHWgYuzawoRqumce6lFV5odMgI2Lqc7uxJouVekkgDM5A6yCiccp5TPiJPlEeXa8ZFrYUEo4M1Otod8Ku7qMqyEIbo6sarGmYduF68TYEUVjaao0TceUNB8oCWKqKioz5vWIJGokKqYF5KELDfZ8AgaPdFRmj4LareyxgBgRB4M44v7wPXiIIhPiwUNGvJHxjk8vZaQ+HrqN4FWG6RtNWpt8ijOyEmOaFO9W4Iik3YIhzP7Hn+5BO7WsSZux09o5GDTHW9eIritvF2hO4VmO1xg6mRB0vfhgXw0t56gbSNkcRmpMVAeTDHccD0Z9pAIuC4XN73l02aY61UbvmwARaiZRydMMdXEG9Aq6UuD1GLtEQUjrPx+STuGkzz+PJHvGT7flZU90Js3rb7cr7G+yuB7DM1XpyJn7IMdFgkZkvti4CV+LnggoORCD8alHb70aQLIAjiPHLi33fAoBrRY4bkcbbq7xj4zAWxEHijY7EhorLWpDwEmlj6lMdQL1LvQUgappY3K/JImQ+Vfv35hj2ptz8Yct6CgK/u8xWl0Lm5m2mbAdQLiVp+kPQe/2GEO8cBPmliFhQyBUnA3UQj6zet7zsE+ksObyXwIlKuj+1oGCyTImqoDKXTLtJgSdu1qCC3HzylOcVa2KAUQwiovLFlZmusDvASvt9ifey6Iikj+V/CkaTWKiaDQbWQnTLNrPx+z4h8xJZjxIzFtL6TOuf4N7lKwV2zCy+XEggh4N1c+b10se010WZm/6oaT7C2mM/OcQ0mxKndOtxiQDpdSYBZVE9vq2GFxGjEwrh/AvZwghs9LVbZA0dTXjTUYPNXoTDM+mxAd/iaSKJYJMcdZ34Sb7JrIym4aSdxBcBBl0R1U+e9V6dFKOub0whxL2iHUomyppVpZa/S2usNkWemXaxEXeLf81Cwlk5nEQ0x1mCDIYA8a9QQcWwdTsm3IFi/TpjBnsCyYzw42IN2vkJm6LXRHsCxMYcrHCLjpemOhcKEZLkq17evTupFtCmp3obC6Yl0CvK8NDeHFqbTeeOFgSSS1uXZo0r12sH/zlnAg78V2uQ/bCZdjKvXOnM+uKNlLvyyQ1ZeyJahax5gU7UG57fz2gDuDKQnEMXlhYTABGCPBIJAnBg1QR04p0pYT1/un0SrR4jSPrC1OEhMykQQt6abejrhoZn62Mphs6jKSf7g3HOjamQzXNBRjnFgePfumVus/KaY3xuQsqh9sBujuypBhRyt/95x4dfJ7FUQZwLaYNmdIydKUjqQxhxtvHzEh+05A4MrojRrbPg+a/YuzqCg4hxBa03T6ESs1JsML+9lvXebXJqhwbj90UPbDDU9RTvA57us/ujZFkghKAhyb/VGcf+NyKxgKJ/Z2mv1rtnUjw5j8HwaeGKptPJ0RJMk3N1mz4gGD6+EQAq2copD8HdJXs34wV8OdYzZEm4Ncg23kzkmRZ6wsb5KeQ5/MLIoUTF9w+iBn23DCvXfozXIolMCa9mEq4AOxfsyNcD/TaI20/sArFo0JhHn3KMrBy5yviwiHLMJVAzAkrSSmE7YWLoqklE/2vK7Ew+oisUIWJ7UftAXo/SuVQrVZ4skPv1pZbkoTnz8ek53PN99P6hRoQbumw80yshtBoS8SAAA==", "t90": "data:image/webp;base64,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", "studios": "data:image/svg+xml;base64,PHN2ZwogICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iCiAgIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiCiAgIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogICB2ZXJzaW9uPSIxLjEiCiAgIGlkPSJzdmc4MDU0IgogICB2aWV3Qm94PSIwIDAgMjk5Ljk5OTk5IDY3LjIxNjMyMyIKICAgaGVpZ2h0PSIxOC45Njk5NG1tIgogICB3aWR0aD0iODQuNjY2NjY0bW0iPgogIDxkZWZzCiAgICAgaWQ9ImRlZnM4MDU2IiAvPgogIDxtZXRhZGF0YQogICAgIGlkPSJtZXRhZGF0YTgwNTkiPgogICAgPHJkZjpSREY+CiAgICAgIDxjYzpXb3JrCiAgICAgICAgIHJkZjphYm91dD0iIj4KICAgICAgICA8ZGM6Zm9ybWF0PmltYWdlL3N2Zyt4bWw8L2RjOmZvcm1hdD4KICAgICAgICA8ZGM6dHlwZQogICAgICAgICAgIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiIC8+CiAgICAgICAgPGRjOnRpdGxlPjwvZGM6dGl0bGU+CiAgICAgIDwvY2M6V29yaz4KICAgIDwvcmRmOlJERj4KICA8L21ldGFkYXRhPgogIDxnCiAgICAgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODg3LjE0Mjg4LDI4NC4xMDMxKSIKICAgICBpZD0ibGF5ZXIxIj4KICAgIDxnCiAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgxLjcxNDcwMjEsMCwwLDEuNzE0NzAyMSwtMTQ1NC4yNjA5LC0zNzkuNzkyKSIKICAgICAgIGlkPSJnNzk5NSI+CiAgICAgIDxwYXRoCiAgICAgICAgIGQ9Im0gNDIyLjY3MzUxLDU3LjI2ODcyIDgzLjAyMjUsMCAwLC0xLjQ1NzUgLTgzLjAyMjUsMCAwLDEuNDU3NSB6IgogICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICBpZD0icGF0aDQ5MzYiIC8+CiAgICAgIDxwYXRoCiAgICAgICAgIGQ9Im0gNDIyLjY3MzUxLDk0Ljk4OTk3IDgzLjAyMjUsMCAwLC0xLjQ1NzUgLTgzLjAyMjUsMCAwLDEuNDU3NSB6IgogICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICBpZD0icGF0aDQ5MzgiIC8+CiAgICAgIDxnCiAgICAgICAgIGlkPSJnNDk0OCIKICAgICAgICAgdHJhbnNmb3JtPSJtYXRyaXgoMS4yNSwwLDAsLTEuMjUsNDM0LjIwMjAxLDgwLjQ5NDU5NSkiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgZD0ibSAwLDAgMCwtMy4zNDQgYyAwLC0yLjg1MiAtMS40MSwtNC4yNjIgLTQuMjYyLC00LjI2MiBsIC0wLjcyMSwwIGMgLTIuODIsMCAtNC4xOTcsMS40MSAtNC4xOTcsNC4xOTcgbCAwLDMuMTk2IDIuNTU3LDAgMCwtMy4yOTUgYyAwLC0xLjE4IDAuNTU4LC0xLjczNyAxLjczOCwtMS43MzcgbCAwLjUyNCwwIGMgMS4xODEsMCAxLjczOCwwLjU1NyAxLjczOCwxLjczNyBsIDAsMy40NDMgYyAwLDEuMTQ3IC0wLjM5MywxLjYzOSAtMS4xNDgsMi4xOTYgTCAtNi45ODMsNC40NTkgQyAtOC42ODgsNS42NzIgLTkuMTgsNi44NTIgLTkuMTgsOC43MjEgbCAwLDIuNzUzIGMgMCwyLjg1MiAxLjQxLDQuMjYyIDQuMjYyLDQuMjYyIGwgMC42NTYsMCBjIDIuODE5LDAgNC4xOTYsLTEuNDEgNC4xOTYsLTQuMTk2IGwgMCwtMS45NjcgLTIuNTU3LDAgMCwyLjA2NSBjIDAsMS4xODEgLTAuNTU3LDEuNzM4IC0xLjczOCwxLjczOCBsIC0wLjQ1OSwwIGMgLTEuMTgsMCAtMS43MzcsLTAuNTU3IC0xLjczNywtMS43MzggbCAwLC0yLjg4NSBjIDAsLTEuMTQ3IDAuNDI2LC0xLjYzOSAxLjE4LC0yLjE5NiBMIC0yLjE5Niw0LjI2MiBDIC0wLjUyNSwzLjA0OSAwLDEuOTY3IDAsMCIKICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoNDk1MCIgLz4KICAgICAgPC9nPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ5NTIiCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDEuMjUsMCwwLC0xLjI1LDQzOS4yMzMzOCw4OS43NTU5NykiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgZD0ibSAwLDAgMCwyMC41MjMgLTMuNDQyLDAgMCwyLjQyNiA5LjUwNywwIDAsLTIuNDI2IC0zLjQ0MiwwIEwgMi42MjMsMCAwLDAgWiIKICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoNDk1NCIgLz4KICAgICAgPC9nPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ5NTYiCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDEuMjUsMCwwLC0xLjI1LDQ1OS43NDQ4OCw4NC42NzQzNDUpIgogICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmIj4KICAgICAgICA8cGF0aAogICAgICAgICAgIGQ9Im0gMCwwIGMgMCwtMi44NTIgLTEuNDEsLTQuMjYyIC00LjI2MiwtNC4yNjIgbCAtMC44MiwwIGMgLTIuODUyLDAgLTQuMjYyLDEuNDEgLTQuMjYyLDQuMjYyIGwgMCwxOC44ODQgMi42MjMsMCAwLC0xOS4wMTUgYyAwLC0xLjE4MSAwLjU1NywtMS43MzggMS43MzgsLTEuNzM4IGwgMC42MjMsMCBjIDEuMTgsMCAxLjczNywwLjU1NyAxLjczNywxLjczOCBsIDAsMTkuMDE1IDIuNjIzLDAgTCAwLDAgWiIKICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoNDk1OCIgLz4KICAgICAgPC9nPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ5NjAiCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDEuMjUsMCwwLC0xLjI1LDQ2NS4xMTQwMSw4Ni43NjQyMikiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmYiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgZD0ibSAwLDAgMS41NzQsMCBjIDEuNzcsMCAyLjU5LDAuODg1IDIuNTksMi42NTUgbCAwLDEyLjg1MiBjIDAsMS43NyAtMC44MiwyLjY1NSAtMi41OSwyLjY1NSBMIDAsMTguMTYyIDAsMCBaIG0gLTIuNjIzLDIwLjU1NSA0LjMyOCwwIGMgMy40NDIsMCA1LjA4MSwtMS42MzkgNS4wODEsLTUuMDgxIGwgMCwtMTIuNzg2IGMgMCwtMy40NDIgLTEuNjM5LC01LjA4MSAtNS4wODEsLTUuMDgxIGwgLTQuMzI4LDAgMCwyMi45NDggeiIKICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoNDk2MiIgLz4KICAgICAgPC9nPgogICAgICA8cGF0aAogICAgICAgICBkPSJtIDQ3OC44NDg1MSw4OS43NTYyMiAtMy4yNzg3NSwwIDAsLTI4LjY4NjI1IDMuMjc4NzUsMCAwLDI4LjY4NjI1IHoiCiAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgIGlkPSJwYXRoNDk2NCIgLz4KICAgICAgPGcKICAgICAgICAgaWQ9Imc0OTY2IgogICAgICAgICB0cmFuc2Zvcm09Im1hdHJpeCgxLjI1LDAsMCwtMS4yNSw0ODcuMjU0NzYsNjMuODE1NDcpIgogICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmIj4KICAgICAgICA8cGF0aAogICAgICAgICAgIGQ9Im0gMCwwIC0wLjc4NywwIGMgLTEuMTgsMCAtMS43MzcsLTAuNTU4IC0xLjczNywtMS43MzggbCAwLC0xNS4wOCBjIDAsLTEuMTgxIDAuNTU3LC0xLjczOCAxLjczNywtMS43MzggbCAwLjc4NywwIGMgMS4xOCwwIDEuNzM3LDAuNTU3IDEuNzM3LDEuNzM4IGwgMCwxNS4wOCBDIDEuNzM3LC0wLjU1OCAxLjE4LDAgMCwwIG0gMC4wOTgsLTIwLjk0OSAtMC45ODMsMCBjIC0yLjg1MiwwIC00LjI2MiwxLjQwOSAtNC4yNjIsNC4yNjIgbCAwLDE0LjgxOCBjIDAsMi44NTIgMS40MSw0LjI2MiA0LjI2Miw0LjI2MiBsIDAuOTgzLDAgYyAyLjg1MywwIDQuMjYyLC0xLjQxIDQuMjYyLC00LjI2MiBsIDAsLTE0LjgxOCBjIDAsLTIuODUzIC0xLjQwOSwtNC4yNjIgLTQuMjYyLC00LjI2MiIKICAgICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIgogICAgICAgICAgIGlkPSJwYXRoNDk2OCIgLz4KICAgICAgPC9nPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ5NzAiCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDEuMjUsMCwwLC0xLjI1LDUwNS42MjUxMyw4MC40OTQ1OTUpIgogICAgICAgICBzdHlsZT0iZmlsbDojZmZmZmZmIj4KICAgICAgICA8cGF0aAogICAgICAgICAgIGQ9Im0gMCwwIDAsLTMuMzQ0IGMgMCwtMi44NTIgLTEuNDEsLTQuMjYyIC00LjI2MiwtNC4yNjIgbCAtMC43MjEsMCBjIC0yLjgyLDAgLTQuMTk3LDEuNDEgLTQuMTk3LDQuMTk3IGwgMCwzLjE5NiAyLjU1NywwIDAsLTMuMjk1IGMgMCwtMS4xOCAwLjU1OCwtMS43MzcgMS43MzgsLTEuNzM3IGwgMC41MjQsMCBjIDEuMTgxLDAgMS43MzgsMC41NTcgMS43MzgsMS43MzcgbCAwLDMuNDQzIGMgMCwxLjE0NyAtMC4zOTMsMS42MzkgLTEuMTQ4LDIuMTk2IEwgLTYuOTgzLDQuNDU5IEMgLTguNjg4LDUuNjcyIC05LjE4LDYuODUyIC05LjE4LDguNzIxIGwgMCwyLjc1MyBjIDAsMi44NTIgMS40MSw0LjI2MiA0LjI2Miw0LjI2MiBsIDAuNjU2LDAgYyAyLjgxOSwwIDQuMTk3LC0xLjQxIDQuMTk3LC00LjE5NiBsIDAsLTEuOTY3IC0yLjU1OCwwIDAsMi4wNjUgYyAwLDEuMTgxIC0wLjU1NywxLjczOCAtMS43MzgsMS43MzggbCAtMC40NTksMCBjIC0xLjE4LDAgLTEuNzM3LC0wLjU1NyAtMS43MzcsLTEuNzM4IGwgMCwtMi44ODUgYyAwLC0xLjE0NyAwLjQyNiwtMS42MzkgMS4xOCwtMi4xOTYgTCAtMi4xOTYsNC4yNjIgQyAtMC41MjUsMy4wNDkgMCwxLjk2NyAwLDAiCiAgICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIKICAgICAgICAgICBpZD0icGF0aDQ5NzIiIC8+CiAgICAgIDwvZz4KICAgICAgPHBhdGgKICAgICAgICAgZD0ibSAzMzAuNzM4NTEsOTUuMDA0OTcgODcuMDI3NSwwIDAsLTM5LjIgLTg3LjAyNzUsMCAwLDM5LjIgeiIKICAgICAgICAgc3R5bGU9ImZpbGw6I2U1MGIxNDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIKICAgICAgICAgaWQ9InBhdGg0OTc0IiAvPgogICAgICA8ZwogICAgICAgICBpZD0iZzQ5NzYiCiAgICAgICAgIHRyYW5zZm9ybT0ibWF0cml4KDEuMjUsMCwwLC0xLjI1LDQwNC40OTMyNiw2Ni4yOTI1OTUpIj4KICAgICAgICA8cGF0aAogICAgICAgICAgIGQ9Im0gMCwwIC0zLjcxNiwwIDAsLTUuMTg0IDMuNzE2LDAgMCwtNC4xOSAtMy43MTYsMCAwLC01LjI2MiAzLjcxNiwwIDAsLTQuMTI4IC03LjgyNSwwIDAsMjAuOCAtMy4yOTksLTIwLjggLTQuODI3LC0wLjAxMyBjIDAsMCAtMi40NjIsMTQuNzMgLTIuNDY2LDE0Ljc2MSBsIDAsLTAuMDAxIGMgMC4zOTgsLTIuMzggLTEuMDk4LC00Ljg2NiAtMi40MjEsLTUuODQ3IGwgMi42MTIsLTguOSAtMC4wMDQsMCAtMC4wMDcsMCAwLjAwMiwtMC4wMDUgLTAuMDA3LDAgLTQuMDQ3LDAgLTAuMDA0LDAgLTEuOTkyLDcuNTk1IC0wLjk2LC0wLjE0MSAwLC03LjQ0OSAtMC4wMDcsMCAtMC4wMDUsMCAwLC0wLjAwNSAtMC4wMDQsMCAtNy44NDcsMC4wMDUgLTAuNDgyLDMuNTMgLTMuMjE4LDAgLTAuNDg0LC0zLjUzIC03Ljk5MSwwIDAsMTEuMDYxIC0xLjg1OSwtMTEuMDYxIC0yLjIwMywwIC0xLjg4NiwxMS4wNjEgMCwtMTEuMDYxIC00LjE0NiwwIDAsMjIuOTQ4IDUuMjY0LDAgMS44NDgsLTExLjg1NiAxLjg5NywxMS44NTYgNS4yNjEsMCAwLC0yMS4xMDQgMy4xNjUsMjEuMTA3IDUuNDk4LC0wLjAwMyAzLjA2MSwtMjAuMzcyIDAuMDE2LDIwLjM3MiBjIDAsMCA0LjE3NywwLjAwMiA0LjIwMiwwIDMuNzgzLDAgNS41MDEsLTIuNzc1IDUuOTg2LC0zLjczMSBsIC0wLjQ3LDMuNzMxIDQuMTk3LDAgMS44OTQsLTEzLjk3NiAxLjkxNiwxMy45NzYgTCAwLDQuMTg0IDAsMCBaIgogICAgICAgICAgIHN0eWxlPSJmaWxsOiNmZmZmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgaWQ9InBhdGg0OTc4IiAvPgogICAgICA8L2c+CiAgICAgIDxnCiAgICAgICAgIGlkPSJnNDk4MCIKICAgICAgICAgdHJhbnNmb3JtPSJtYXRyaXgoMS4yNSwwLDAsLTEuMjUsMzcyLjk2MjEzLDY2LjE2NzQ3KSIKICAgICAgICAgc3R5bGU9ImZpbGw6I2U1MGIxNDtmaWxsLW9wYWNpdHk6MSI+CiAgICAgICAgPHBhdGgKICAgICAgICAgICBkPSJtIDAsMCBjIC0wLjAwOSwwIC0wLjAxNiwwIC0wLjAyLDAgbCAwLC03LjM4IGMgMC4zMjQsMCAwLjY1NSwwLjA3NyAwLjk3NCwwLjIzIDAuOTY3LDAuNDcxIDEuNzksMS42NDMgMS43OSwzLjUgQyAyLjc0NCwtMC4wOTYgMC4zMjQsMC4wMDMgMCwwIgogICAgICAgICAgIHN0eWxlPSJmaWxsOiNlNTBiMTQ7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgaWQ9InBhdGg0OTgyIiAvPgogICAgICA8L2c+CiAgICAgIDxnCiAgICAgICAgIGlkPSJnNDk4NCIKICAgICAgICAgdHJhbnNmb3JtPSJtYXRyaXgoMS4yNSwwLDAsLTEuMjUsMzU5LjA5MzE0LDgwLjc2NzQ3KSIKICAgICAgICAgc3R5bGU9ImZpbGw6I2U1MGIxNDtmaWxsLW9wYWNpdHk6MSI+CiAgICAgICAgPHBhdGgKICAgICAgICAgICBkPSJNIDAsMCAyLjMxOSwwIDEuMTM4LDkuODEyIDAsMCBaIgogICAgICAgICAgIHN0eWxlPSJmaWxsOiNlNTBiMTQ7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiCiAgICAgICAgICAgaWQ9InBhdGg0OTg2IiAvPgogICAgICA8L2c+CiAgICAgIDxnCiAgICAgICAgIGlkPSJnNDk4OCIKICAgICAgICAgdHJhbnNmb3JtPSJtYXRyaXgoMS4yNSwwLDAsLTEuMjUsNDE0LjkzMTAxLDg5Ljc0MTM0NSkiPgogICAgICAgIDxwYXRoCiAgICAgICAgICAgZD0ibSAwLDAgLTcuNjM0LDAgMCwyMi45NDcgNC4xMTEsMCAwLC0xOC44MiBMIDAsNC4xMjcgMCwwIFoiCiAgICAgICAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIKICAgICAgICAgICBpZD0icGF0aDQ5OTAiIC8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo="})),
  pendingArt = new Set();
function src(k) {
  return (
    loadedArt.get(k) ||
    k + (k === "brand" || k === "studios" ? ".svg" : ".webp")
  );
}
function img(k, alt = "", lazy = true, cls = "") {
  const delayed = groupedArt[k] && !loadedArt.has(k);
  return `<img class="${cls}" ${lazy ? 'loading="lazy"' : 'decoding="async"'} alt="${esc(alt)}" ${delayed ? 'data-art="' + k + '"' : 'src="' + src(k) + '"'}>`;
}
function album(group) {
  for (const [name, bytes] of Object.entries(group)) {
    loadedArt.set(name, "data:image/webp;base64," + bytes);
    for (const image of document.querySelectorAll(
      'img[data-art="' + name + '"]',
    ))
      attachArt(image);
  }
}
function attachArt(image) {
  let k = image.dataset.art;
  if (!k || !image.isConnected) return;
  artObserver?.unobserve(image);
  if (loadedArt.has(k)) {
    image.src = src(k);
    delete image.dataset.art;
    return;
  }
  const group = groupedArt[k];
  if (!group || pendingArt.has(group)) return;
  pendingArt.add(group);
  const script = document.createElement("script");
  script.src = group + ".js";
  script.onerror = () => {
    pendingArt.delete(group);
    script.remove();
  };
  document.head.append(script);
}
const artObserver =
  typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(
        (entries) => {
          for (const row of entries)
            if (row.isIntersecting) attachArt(row.target);
        },
        { rootMargin: "140px 60px" },
      )
    : null;
function queueArt(node) {
  if (node.nodeType !== 1) return;
  const q = (el) => {
    if (!artObserver || el.loading !== "lazy") attachArt(el);
    else artObserver.observe(el);
  };
  if (node.matches("img[data-art]")) q(node);
  node.querySelectorAll("img[data-art]").forEach(q);
}
new MutationObserver((logs) =>
  logs.forEach((log) => {
    log.addedNodes.forEach(queueArt);
    if (artObserver)
      log.removedNodes.forEach((n) => {
        if (n.nodeType === 1) {
          artObserver.unobserve(n);
          n.querySelectorAll("img[data-art]").forEach((el) =>
            artObserver.unobserve(el),
          );
        }
      });
  }),
).observe(document.body, { childList: true, subtree: true });
window.addEventListener("online", () => queueArt(document.body));

;
// briefing.js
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

;
// design.js
// V4 editorial selection
const homeSets = {
  Films: [54, 51, 1, 47, 118, 65, 127, 149, 68, 8, 18, 38, 7, 145, 79, 44],
  Series: [76, 74, 117, 81, 135, 75, 78, 119, 130, 122, 148, 150],
  Specials: [125, 123, 11, 9, 4, 6, 15, 35, 41, 52],
};
let selectedSet = "Films";
const navSections = ["home", "watch", "characters", "map", "road"];
const v4Icons = {
  home: '<path d="m3 10 9-7 9 7v10H15v-6H9v6H3Z"/>',
  compass:
    '<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
  movies:
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 4l3 5m3-5 3 5m3-5 3 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',
  minus: '<path d="M4 12h16"/>',
  share:
    '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
  book: '<path d="M12 6C8 4 6 4 2 5v14q5-2 10 0 5-2 10 0V5q-5-1-10 1v13"/>',
};
const slideNames = {
  90: "No Way Home",
  54: "Infinity War",
  118: "Doctor Strange",
  65: "Endgame",
  47: "Ragnarok",
};
function masthead() {
  const more = [
    ...navSections,
    "discussions",
    "chapters",
    "night",
    "guide",
    "compare",
    "trailers",
    "journey",
    "vault",
    "future",
    "archive",
    "credits",
  ];
  return `<div class="wrap top">${tool("menu", "Navigation", "menu", "plain burger")}<a class="brand" aria-label="Marvel Multiverse Atlas home" href="#home">${img("brand", "Marvel", false)}<span>Multiverse<br><b>Atlas</b></span></a>
 <nav aria-label="Main">${navSections.map(link).join("")}<button data-action="menu" aria-expanded="false" aria-controls="more">More ${icon("down")}</button></nav>
 <div class="utilities">${tool("search", "Search atlas (/)", "search", "plain")}<i></i><a href="#list" data-page="list" aria-label="My list">${icon("save")}<span>My list</span></a><button class="avatar" data-action="profile" aria-label="Profile and settings" aria-expanded="false" aria-controls="profile">${img("icon", "", false)}${icon("down")}</button></div>
 <div id="more" class="dropdown" hidden>${more.map(link).join("")}</div>
 <div id="profile" class="dropdown" hidden><button data-action="profiles" class="userLabel"></button>${link("journey")}${link("list")}${link("vault")}<button data-action="settings">Settings & backup</button><button data-action="nav:credits">Sources & credits</button></div></div>`;
}
function mobileNav() {
  return [
    ["home", "Home", "home"],
    ["watch", "Watch", "movies"],
    ["map", "Explore", "compass"],
    ["guide", "Guide", "book"],
    ["list", "My list", "save"],
  ]
    .map(
      ([k, label, ic]) =>
        `<a href="#${k}" data-page="${k}">${icon(ic)}${label}</a>`,
    )
    .join("");
}
function slides() {
  const [id, phase, summary, vid] = spotlights[slide],
    e = entry(id);
  return `<div class="heroArt hero${id}">${img("b" + id, "", false)}</div><div class="wrap stage"><div class="headline">
 <h1>${img("studios", "Marvel Studios", false, "studio")}${img("l" + id, e.title, false, "wordmark")}</h1>
 <div class="meta"><span>Phase ${phase}</span>${e.year}<i></i>${icon("clock")}${fmt(e.minutes)}<i></i>Action &amp; adventure</div>
 <p>${summary}</p><div class="actions"><a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener noreferrer" class="primary" aria-label="Watch official trailer on YouTube">${icon("play")} Watch trailer</a>${btn(icon("info") + " More info", "detail:" + id, "secondary")}${tool(faved(e) ? "check" : "plus", faved(e) ? "Remove from My List" : "Add to My List", "favorite:" + id, "circle heroPin")}</div></div></div>`;
}
function carousel() {
  return `<section class="hero" aria-label="Featured movies" aria-roledescription="carousel"><div class="scene" aria-live="polite">${slides()}</div>
 <div class="wrap pager"><div class="controls">${tool("left", "Previous feature", "prev")}${tool("right", "Next feature", "next")}<div class="position"><b id="count">${two(slide + 1)}</b><div class="dots">${dots()}</div><span>05</span></div></div>
 <div class="previews">${spotlights.map(([id], n) => `<button aria-label="Feature ${slideNames[id]}" aria-pressed="${slide === n}" data-action="slide:${n}">${img("t" + id, slideNames[id], false)}</button>`).join("")}</div></div></section>`;
}
function highlights() {
  return `<section class="shelf premier" aria-label="Marvel essentials"><div class="sectionhead"><h2>Marvel essentials</h2>
 <div class="options">${Object.keys(homeSets)
   .map(
     (x) =>
       `<button aria-pressed="${selectedSet === x}" data-action="pickset:${x}">${x}</button>`,
   )
   .join("")}</div>
 <div class="controls">${btn("View all", "browseSet", "link")}${tool("left", "Previous titles", "scroll:-selections")}${tool("right", "Next titles", "scroll:selections")}</div></div>
 <div id="selections" class="rail movies">${homeSets[selectedSet].map((id) => card(entry(id))).join("")}</div></section>`;
}
function home() {
  const a = route(),
    next =
      a.find((e) => underway(e) && !e.mature) ||
      a.find((e) => !done(e) && !e.mature);
  const some = st.watched.length > 0 || E.some(underway);
  return (
    carousel() +
    `<div class="wrap home">
 ${!storageOK ? '<div class="callout">Storage is unavailable. Export a backup before closing.</div>' : ""}
 ${some && next ? `<div class="resume">${img(poster(next) || art(next))}<div><small>${underway(next) ? "Continue series" : "Up next · " + pct(a.filter(done).length, a.length) + "% complete"}</small><h3>${esc(short(next))}</h3>${partialLine(next)}</div>${btn("Continue", "detail:" + next.id, "link")}</div>` : ""}
 ${highlights()}
 <section class="discovery"><div class="promo guidePromo">${img("cosmos")}<div><div class="eyebrow">English &amp; Hinglish</div><h2>New to Marvel?</h2><p>Learn how the worlds connect, one story at a time.</p>${btn("Open beginner guide", "nav:guide", "primary")}</div></div>${roadBanner()}</section>
 ${rail("Character spotlight", characters.map(personCard).join(""), "characters", "people", "people")}
 ${fanShelf()}
 ${rail("Saga chapters", chapterCards(C), "chapters", "chaptersRail", "chapters")}
 <section class="nightPromo">${img("b47")}<div><div class="eyebrow">Choose a runtime</div><h2>Movie night</h2><p>Find a short or a feature that fits the time you have tonight.</p>${btn("Find a title", "nav:night", "primary")}</div></section>
 ${rail(
   "Watch order",
   a
     .slice(0, 16)
     .map((e) => card(e, true))
     .join(""),
   "watch",
   "movies",
   "movies",
 )}
 <div class="endLinks">${btn("Plan your journey", "nav:journey")}${btn("Explore universes", "nav:map")}</div></div>`
  );
}
function trailerPage() {
  return (
    header(
      "Screening room",
      "Official trailers",
      "Choose a trailer to open it on YouTube. Trailers can reveal plot details.",
    ) +
    `<div class="trailerGrid">${spotlights.map(([id, ph, s, v]) => `<article><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${v}" aria-label="Play ${esc(short(entry(id)))} official trailer">${img("b" + id)}<span>${icon("play")}</span></a><div><h3>${esc(short(entry(id)))}</h3>${btn("Details", "detail:" + id, "link")}</div></article>`).join("")}<article><a href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noopener noreferrer" aria-label="Doomsday on Disney">${img("bdoom")}<span>${icon("external")}</span></a><div><h3>Avengers: Doomsday</h3>${btn("Guide", "nav:road", "link")}</div></article></div>`
  );
}

;
// learn.js
// Only the six orientation titles have a written recap. Other titles link to their catalogue context.
const vocabulary = [
  [
    "Universe",
    "A whole world with its own history. New York and Wakanda can both be on the same Earth.",
    "Ek poori duniya jiski apni history hai. New York aur Wakanda ek hi Earth par ho sakte hain.",
    149,
  ],
  [
    "Timeline",
    "The order in which things happen. Think of it as a line connecting the pages of one story.",
    "Ek kahaani mein kab kya hua, uska poora silsila. Jaise kitaab ke panne ek ke baad ek.",
    65,
  ],
  [
    "Branch",
    "A different choice can send events down another path, like a road splitting at a junction.",
    "Ek alag faisle se kahaani ka raasta badal sakta hai, jaise ek sadak se do raaste nikalte hain.",
    76,
  ],
  [
    "Variant",
    "A version of someone whose life has taken a different path. Variants can even look different.",
    "Ek hi insaan ka doosra version jiski zindagi alag rahi ho. Shakal bhi alag ho sakti hai.",
    90,
  ],
  [
    "TVA",
    "The Time Variance Authority watches over timelines and investigates events that change their course.",
    "Time Variance Authority timelines par nazar rakhti hai aur pata lagaati hai ki raasta kab aur kyun badla.",
    76,
  ],
  [
    "Multiverse",
    "All those realities together. If each universe is a book, the multiverse is the whole library.",
    "Agar har universe ek kitaab hai, toh multiverse poori library hai.",
    130,
  ],
  [
    "Incursion",
    "The boundary between two universes breaks down. The collision threatens both worlds.",
    "Do universes ke beech ki sarhad toot jaati hai. Takkar se dono ko khatra hota hai.",
    118,
  ],
  [
    "Crossover",
    "Stories or characters that usually follow separate paths meet. They don’t have to come from different universes.",
    "Jab alag kahaaniyon ke log milte hain. Zaroori nahi ki woh alag universes se aaye hon.",
    8,
  ],
];
const tr = (en, hi) => (st.lang === "hi" ? hi : en);
function langSwitch() {
  return `<div class="options language" role="group" aria-label="Guide language">${[
    ["en", "English"],
    ["hi", "Hinglish"],
  ]
    .map(
      ([val, title]) =>
        `<button aria-pressed="${st.lang === val}" data-action="changeLang:${val}">${title}</button>`,
    )
    .join("")}</div>`;
}
function before(e) {
  return briefings[e.id]?.[st.lang === "hi" ? 2 : 0];
}
function safeSummary(e) {
  if (!st.protect || done(e)) return e.connection;
  return (
    before(e) ||
    titleInfo[e.id]?.[0] ||
    spotlights.find((s) => s[0] === e.id)?.[2] ||
    `${names[e.kind]} · ${C[e.chapter - 1].name}. ${e.links.length ? "Background viewing is available." : "No background titles listed."}`
  );
}
function recap(e) {
  const show = done(e) || !st.protect;
  return `<details class="recap" ${show ? "open" : ""}><summary>${show ? tr("After watching", "Dekhne ke baad") : tr("Reveal recap · Contains spoilers", "Recap dekho · Spoilers hain")}</summary><p>${esc(briefings[e.id][st.lang === "hi" ? 3 : 1])}</p></details>`;
}
function learningCard(e) {
  let text = before(e);
  if (!text)
    return `<details class="reading"><summary>Story context${!done(e) && st.protect ? " · Possible spoilers" : ""}</summary><p>${esc(e.connection)}</p><p>${e.links.length ? "Suggested background · " + e.links.map((i) => esc(short(entry(i)))).join(" / ") : "No earlier story listed."}</p>${btn("Beginner guide", "nav:guide", "link")}</details>`;
  return `<div class="reading"><div class="rowhead"><h3>${tr("Before watching", "Dekhne se pehle")}</h3>${langSwitch()}</div><p>${text}</p>${recap(e)}</div>`;
}
function beginner() {
  const items = prep.map((r) => entry(r[0])),
    count = items.filter(done).length;
  return `<section class="introWorld">${img("cosmos", "", false)}<div class="eyebrow">${tr("Beginner guide", "Pehli baar")}</div><h1>${tr("The multiverse, explained", "Multiverse samjho")}</h1><p>${tr("Start with one Earth. Follow a choice, a different version of a hero and the moment two worlds collide.", "Ek Earth se shuru karo. Dekho kaise ek faisla ek kahaani badalta hai aur do duniyaon ko mila deta hai.")}</p>${langSwitch()}</section>
 ${section("", "The basics", "")}<div class="gloss">${vocabulary.map(([word, en, hi, id]) => `<details><summary>${word}</summary><p>${tr(en, hi)}</p>${btn(esc(short(entry(id))), "detail:" + id, "link")}</details>`).join("")}</div>
 ${section("", tr("Six stories to follow", "Chhe kahaaniyaan"), tr("These picks build on Infinity War. The recaps open automatically when you mark a title watched.", "Pehle Infinity War dekho. Kisi title ko watched mark karte hi uska recap khul jaayega."))}
 <div class="actions">${btn("Infinity War", "detail:54", "link")}<span>${count} / 6 · ${fmt(timeLeft(items))} ${tr("left", "baaki")}</span>${btn("Plan dates", "planPrep", "secondary")}</div>
 <div class="lessons">${prep
   .map(([id, t], i) => {
     const e = entry(id);
     return `<article><button data-action="detail:${id}" aria-label="Details for ${esc(short(e))}">${img(poster(e), short(e))}</button><div><div class="eyebrow">${two(i + 1)} / ${t}</div><h3>${esc(short(e))}</h3><p>${before(e)}</p>${recap(e)}<div class="actions">${btn(done(e) ? icon("check") + " Watched" : "Mark watched", "toggle:" + id, done(e) ? "primary" : "secondary")}${btn("Details", "detail:" + id, "link")}</div></div></article>`;
   })
   .join("")}</div>
 <div class="actions">${btn("Road to Doomsday", "nav:road", "primary")}${btn("Explore the map", "nav:map")}</div>`;
}
function roadIntro() {
  return `<section class="comicNotes"><div class="rowhead"><h2>Doom &amp; Secret Wars</h2>${langSwitch()}</div><p>${tr("These stories come from the comics. The films can take a different path.", "Yeh kahaaniyaan comics ki hain. Films mein kahaani badal sakti hai.")}</p><div class="gloss">${comicBriefs.map(([word, en, hi]) => `<details><summary>${word}</summary><p>${tr(en, hi)}</p></details>`).join("")}</div><div class="actions">${btn("Beginner guide", "nav:guide", "primary")}${btn("Reading sources", "nav:credits", "link")}</div></section>`;
}
const traits = {
  31: [
    "Powered armour, engineering",
    "A suit needs power and repairs",
    "Rhodey, Pepper Potts",
  ],
  12: [
    "Spider-sense, webs and agility",
    "Protecting loved ones while keeping a secret",
    "MJ, Ned Leeds",
  ],
  16: [
    "Enhanced strength, shield tactics",
    "A strong moral code can divide allies",
    "Bucky Barnes, Sam Wilson",
  ],
  24: [
    "Portals, spells and relics",
    "Powerful spells can have unintended effects",
    "Wong, the Ancient One",
  ],
  13: [
    "Lightning, strength and enchanted weapons",
    "Acting before he knows the whole story",
    "Loki, Valkyrie",
  ],
  27: [
    "Chaos magic, telekinesis",
    "Grief can cloud her judgement",
    "Vision, Pietro",
  ],
  28: [
    "Enhanced senses and a vibranium suit",
    "Balancing duty to Wakanda with helping others",
    "Shuri, Okoye",
  ],
  11: [
    "Espionage, field tactics",
    "Human limits against superhuman opponents",
    "Clint Barton, Yelena",
  ],
  17: [
    "Extraordinary strength and durability",
    "Banner and the Hulk can disagree",
    "Natasha, Thor",
  ],
  18: [
    "Piloting, blasters and improvisation",
    "Emotion can override a careful plan",
    "Gamora, Rocket",
  ],
  52: [
    "Flight, energy blasts",
    "Understanding a past shaped by other people",
    "Maria Rambeau, Fury",
  ],
  26: [
    "Phasing, flight, changing density",
    "Protecting a powerful energy source",
    "Wanda, the Avengers",
  ],
  14: [
    "Metal arm and elite field training",
    "Recovering from years of manipulation",
    "Steve Rogers, Sam Wilson",
  ],
  15: [
    "Aerial rescue, mechanical wings",
    "Human endurance and equipment limits",
    "Bucky Barnes, Steve Rogers",
  ],
  29: [
    "Vibranium engineering and invention",
    "Balancing the lab with royal responsibilities",
    "T’Challa, Ramonda",
  ],
  32: [
    "Heavy armour and military tactics",
    "Reliance on suit systems",
    "Tony Stark, the Avengers",
  ],
  20: [
    "Engineering and plant growth",
    "Two very different ways of communicating",
    "Peter Quill, Mantis",
  ],
  23: [
    "Cybernetic upgrades and combat",
    "Learning to trust her allies",
    "Gamora, Rocket",
  ],
  22: [
    "Sensing and altering emotions",
    "Usually needs physical contact",
    "Drax, Peter Quill",
  ],
  21: [
    "Strength and close combat",
    "Takes figurative language literally",
    "Mantis, Gamora",
  ],
};
function traitList(i) {
  return `<dl class="traits">${traits[i].map((v, n) => `<div><dt>${["Abilities", "Challenge", "Connections"][n]}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}
function traitsCard(i) {
  return (
    traitList(i) +
    btn("Compare with another character", "versus:" + i, "secondary")
  );
}
let pairIDs = [31, 12];
function comparePage() {
  let chosen = pairIDs.map((id) => characters.find((c) => c[0] === id)),
    shared = chosen[0][4].filter((i) => chosen[1][4].includes(i));
  return (
    header(
      "Character files",
      "Side by side",
      "Choose two characters to see what they can do and where their watch paths meet.",
    ) +
    `<div class="match">${chosen.map(([id, n, a, b, ids], idx) => `<article class="panel"><select aria-label="Character ${idx + 1}" data-pair="${idx}">${characters.map((c) => `<option value="${c[0]}" ${id === c[0] ? "selected" : ""} ${pairIDs[1 - idx] === c[0] ? "disabled" : ""}>${esc(c[1])}</option>`).join("")}</select><div class="rowhead"><button data-action="person:${id}" aria-label="Explore ${n}">${img(id === 52 ? "f52" : "h" + id, n, false)}</button><div><h3>${a}</h3><small>${ids.length} titles · ${hours(sum(ids.map(entry)))}</small></div></div>${traitList(id)}${btn("View profile", "person:" + id, "link")}</article>`).join("")}</div>${section("", "Shared stories", shared.length ? shared.length + " titles on both paths" : "No shared titles in these two watch paths.")}<div class="grid movies">${shared.map((i) => card(entry(i))).join("")}</div>`
  );
}
let zoomValue = 1,
  worldPair = [0, 1];
function worldComparison() {
  return `<div class="match">${worldPair.map((ix, i) => `<div class="panel"><select data-world="${i}" aria-label="World ${i + 1}">${branches.map(([n], j) => `<option ${ix === j ? "selected" : ""} ${worldPair[1 - i] === j ? "disabled" : ""} value="${j}">${n}</option>`).join("")}</select><h3>${branches[ix][1]}</h3><p>${branches[ix][3]}</p>${btn("Locate on map", "locate:" + ix, "link")}</div>`).join("")}</div>`;
}
function mapBindings() {
  const sky = $(".sky"),
    frame = document.createElement("div");
  frame.className = "mapScroll";
  frame.tabIndex = 0;
  frame.setAttribute("aria-label", "Map viewport. Scroll to pan when zoomed.");
  sky.before(frame);
  frame.append(sky);
  $(".map").insertAdjacentHTML(
    "beforebegin",
    `<div class="actions mapControls">${tool("minus", "Zoom out", "zoom:-1")}<b id="zoomPercent"></b>${tool("plus", "Zoom in", "zoom:1")}${btn("Reset", "zoom:0", "link")}${btn("Compare worlds", "worlds", "secondary")}</div>`,
  );
  $(".map").insertAdjacentHTML(
    "afterend",
    '<div id="worldCompare" hidden></div>',
  );
  orbitControls();
  zoomMap(0, true);
}
function zoomMap(delta, restore = false) {
  if (!restore)
    zoomValue = delta ? Math.min(2.5, Math.max(1, zoomValue + delta * 0.5)) : 1;
  const frame = $(".mapScroll"),
    sky = $(".sky");
  sky.style.width = zoomValue * 100 + "%";
  sky.style.height = zoomValue * 100 + "%";
  $("#zoomPercent").textContent = Math.round(zoomValue * 100) + "%";
  $('[data-action="zoom:-1"]').disabled = zoomValue === 1;
  $('[data-action="zoom:1"]').disabled = zoomValue === 2.5;
  const node = sky.querySelectorAll(".orb")[branch];
  const [x, y] = [parseFloat(node.style.left), parseFloat(node.style.top)];
  frame.scrollLeft = (sky.offsetWidth * x) / 100 - frame.clientWidth / 2;
  frame.scrollTop = (sky.offsetHeight * y) / 100 - frame.clientHeight / 2;
}

// Perspective projection of the illustrated index, in scene units.
// A camera orbits a tilted ring. Labels stay upright at every viewing angle.
let spatial = false,
  azimuth = 0;
function projectRing() {
  const sky = $(".mapScroll .sky");
  if (!sky) return;
  const theta = (azimuth * Math.PI) / 180,
    tilt = 0.73,
    distance = 5.6;
  const points = branches.map((_, i) => {
    if (i === 0) return [50, 49, 1];
    const t = ((i - 1) * Math.PI * 2) / 7 + theta;
    const x = 2.05 * Math.sin(t),
      y = 2.05 * Math.cos(t),
      z0 = 0.16 * Math.sin(((i - 1) * Math.PI * 4) / 7);
    const z = -y * Math.sin(tilt) + z0 * Math.cos(tilt);
    const scale = distance / (distance - z);
    return [
      50 + 16.6 * x * scale,
      43 - 18 * (y * Math.cos(tilt) + z0 * Math.sin(tilt)) * scale,
      scale,
    ];
  });
  sky.querySelectorAll(".orb").forEach((el, i) => {
    const [x, y, depth] = points[i];
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.transform =
      "translate(-50%,-50%) scale(" + Math.min(1.06, depth * 0.94) + ")";
    el.style.zIndex = String(Math.round(depth * 10));
    el.style.filter = "brightness(" + Math.min(1.12, depth) + ")";
  });
  sky.querySelectorAll("svg path").forEach((el, i) => {
    let [x, y] = points[i + 1];
    el.setAttribute("d", "M50 49 L" + x + " " + y);
    if (i + 1 === branch) el.classList.add("selected");
  });
}
function orbitControls() {
  const sky = $(".mapScroll .sky"),
    controls = $(".mapControls");
  controls.insertAdjacentHTML(
    "afterbegin",
    `<button class="secondary" aria-pressed="${spatial}" data-action="spatial">${icon("compass")} ${spatial ? "Flat map" : "3D orbit"}</button>`,
  );
  if (!spatial) return;
  sky.classList.add("ring");
  sky.querySelector(":scope > img").src = src("cosmos");
  controls.insertAdjacentHTML(
    "afterend",
    `<label class="orbitRange">Rotate view<input id="azimuth" type="range" min="-180" max="180" step="1" value="${azimuth}"><output>${azimuth}°</output></label>`,
  );
  const range = $("#azimuth");
  function rotate(n) {
    azimuth = n;
    range.value = n;
    $(".orbitRange output").textContent = n + "°";
    projectRing();
  }
  range.oninput = () => rotate(+range.value);
  let start = null;
  sky.onpointerdown = (ev) => {
    if (ev.target.closest("button") || ev.button !== 0) return;
    start = { x: ev.clientX, y: azimuth };
    sky.setPointerCapture(ev.pointerId);
  };
  sky.onpointermove = (ev) => {
    if (!start) return;
    let n = Math.round(
      start.y + ((ev.clientX - start.x) / sky.clientWidth) * 260,
    );
    rotate(((n + 540) % 360) - 180);
  };
  sky.onpointerup = sky.onpointercancel = () => {
    start = null;
  };
  projectRing();
}

;
// personal.js
const themeNames = {
  red: "Crimson",
  cosmic: "Cosmic",
  tva: "TVA amber",
  doom: "Doom",
  wakanda: "Wakanda",
  infinity: "Infinity",
  comic: "Comic ink",
};
function readProfiles() {
  try {
    let x = JSON.parse(localStorage.getItem(baseKey + "/profiles"));
    if (
      Array.isArray(x?.names) &&
      x.names.length > 0 &&
      x.names.length <= 8 &&
      x.names.every((n) => typeof n === "string" && n.length <= 28) &&
      Number.isInteger(x.current) &&
      x.names[x.current]
    )
      return x;
  } catch {}
  return { names: ["Viewer 1"], current: 0 };
}
function profileKey(i) {
  return baseKey + (i ? "/viewer/" + i : "");
}
function profiles() {
  openDialog(
    `<h2>Who's watching?</h2><p>These profiles are stored on this browser. Everyone on this device can open them.</p><div class="viewerList">${profileInfo.names.map((n, i) => `<button data-action="viewer:${i}" aria-pressed="${i === profileInfo.current}"><b>${esc(n)}</b>${i === profileInfo.current ? icon("check") : ""}</button>`).join("")}</div><div class="viewerEdit"><label for="vName">Profile name</label><input id="vName" placeholder="Enter a nickname" maxlength="28" autocomplete="off"><div class="actions">${profileInfo.names.length < 8 ? btn("Create profile", "newViewer", "primary") : ""}${btn("Rename current", "renameViewer")}</div></div>`,
  );
}
function switchUser(i, mode) {
  const data = { current: i, names: profileInfo.names.slice() };
  if (mode) {
    const name = $("#vName").value.trim();
    if (
      !name ||
      data.names.some(
        (n, j) => j !== i && n.toLowerCase() === name.toLowerCase(),
      )
    )
      return toast("Enter a unique nickname");
    data.names[i] = name;
  }
  try {
    const nextKey = profileKey(i),
      loaded = JSON.parse(localStorage.getItem(nextKey) || "{}");
    if (i !== profileInfo.current) {
      save();
      if (!storageOK) return;
    }
    localStorage.setItem(baseKey + "/profiles", JSON.stringify(data));
    if (i !== profileInfo.current) {
      st = { ...defaults(), ...clean(loaded) };
      key = nextKey;
    }
    profileInfo = data;
    document.body.dataset.type = st.type;
    document.body.dataset.theme = st.theme;
    save();
    filter = emptyFilter();
    tabId = 0;
    night.choice = 1;
    closeDialog();
    go("home");
    toast("Viewing as " + data.names[i]);
  } catch {
    toast("This browser could not switch profiles. Check local storage.");
  }
}
function preferences() {
  return `<div class="settingrow"><label>Viewer</label>${btn(esc(profileInfo.names[profileInfo.current]) + " · Switch profile", "profiles")}</div><div class="settingrow"><label>Guide language</label>${langSwitch()}</div>
 <div class="settingrow"><label>Reading &amp; sound</label><div class="actions">${btn("Spoiler guard " + (st.protect ? "on" : "off"), "guard", st.protect ? "primary" : "secondary")}${btn("UI sounds " + (st.sound ? "on" : "off"), "audio", st.sound ? "primary" : "secondary")}</div><p>Guard hides unwatched recaps and catalogue notes. Artwork, trailers and character profiles can still give clues.</p></div>
 <div class="settingrow"><label>Offline access</label>${offlineControl()}<p id="offlineNote" role="status">Downloads the guide and its artwork to this browser. External trailers still need internet access.</p></div>`;
}
let ctxAudio;
function cue() {
  try {
    ctxAudio ??= new AudioContext();
    const ac = ctxAudio,
      osc = ac.createOscillator(),
      gain = ac.createGain(),
      t = ac.currentTime;
    osc.frequency.value = 520;
    osc.frequency.exponentialRampToValueAtTime(740, t + 0.07);
    gain.gain.setValueAtTime(0.028, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(gain).connect(ac.destination);
    osc.start();
    osc.stop(t + 0.11);
  } catch {}
}
function suggestions(q) {
  q = q.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (q.length < 3 || q.length > 36) return [];
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let row = [i];
      for (let j = 1; j <= b.length; j++)
        row[j] = Math.min(
          row[j - 1] + 1,
          prev[j] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      prev = row;
    }
    return prev[b.length];
  }
  return E.map((e) => {
    let words = short(e)
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
    let a = words.concat(words.join(""), words.slice(0, 2).join(""));
    return [e, Math.min(...a.map((t) => distance(q, t)))];
  })
    .filter((x) => x[1] <= (q.length >= 5 ? 2 : 1))
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5)
    .map((x) => x[0]);
}
function sharePanel() {
  if (!st.favorites.length) return "";
  return `<div class="panel sharePanel"><h3>Share saved titles</h3><p>Anyone with the link can see these ${st.favorites.length} titles. Your ratings, progress and notes stay here.</p>${btn(icon("share") + " Create link", "share", "secondary")}<div id="sharedURL"></div></div>`;
}
function makeLink() {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "shared?ids=" + st.favorites.join(",");
  if (location.protocol === "file:")
    return toast("Open the hosted Atlas to share a link");
  $("#sharedURL").innerHTML =
    '<label for="copyUrl">Read-only list link</label><input id="copyUrl" readonly>' +
    btn("Copy link", "copy", "link");
  $("#copyUrl").value = url.href;
  $("#copyUrl").select();
}
function sharedPage() {
  const a = [
    ...new Set(
      (new URLSearchParams(location.hash.split("?")[1] || "").get("ids") || "")
        .slice(0, 800)
        .split(",")
        .map(Number)
        .filter((id) => Number.isInteger(id) && entry(id)),
    ),
  ];
  return (
    header(
      "Shared collection",
      "Shared picks",
      a.length
        ? "Choose a bookmark to add a title to your own list."
        : "This link has no valid titles.",
    ) +
    `<div class="grid movies">${a.map((i) => card(entry(i))).join("")}</div>`
  );
}
const localDay = (d) =>
  [d.getFullYear(), two(d.getMonth() + 1), two(d.getDate())].join("-");
let planChoice = "prep",
  planDate = "",
  interval = 1;
function planRows() {
  const list = (
    planChoice === "prep"
      ? prep.map((v) => entry(v[0]))
      : planChoice === "list"
        ? st.favorites.map(entry)
        : route()
  ).filter((e) => !e.mature && !done(e));
  return list
    .flatMap((e) => {
      let eps = units(e);
      return eps.length
        ? eps
            .filter((v) => !watchedParts(e).includes(v))
            .map((n) => [
              short(e) + " · " + epLabel(e) + " " + n,
              Math.round(e.minutes / eps.length),
              e.id,
            ])
        : [[short(e), e.minutes, e.id]];
    })
    .map(([name, min, id], i) => {
      const date = new Date(planDate + "T12:00:00");
      date.setDate(date.getDate() + i * interval);
      return { date, name, min, id };
    });
}
function planPreview() {
  const list = planRows(),
    date = (d) =>
      d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
  if (!list.length)
    return '<p class="callout">No remaining unflagged titles here. Choose another set or add titles to My list.</p>';
  if (!Number.isFinite(list.at(-1).date.getTime()))
    return "<p>Choose a valid start date.</p>";
  return `<div class="planMeta"><b>${list.length} sessions</b> · Finish by ${date(list.at(-1).date)}</div><div class="sessions">${list.map((r) => `<button data-action="detail:${r.id}"><small>${date(r.date)}</small><b>${esc(r.name)}</b><span>${fmt(r.min)}</span></button>`).join("")}</div>${btn(icon("calendar") + " Download calendar", "calendar", "primary")}`;
}
function planner() {
  const watched = E.filter(done),
    rated = Object.values(st.ratings),
    best = C.map((c) => [
      c.name,
      watched.filter((e) => e.chapter === c.id).length,
    ]).sort((a, b) => b[1] - a[1])[0];
  return (
    section("", "Watch stats", "Across all routes on this profile") +
    `<div class="stats">${[
      [st.watched.length, "Titles watched"],
      [hours(sum(E) - timeLeft(E)), "Time logged · est."],
      [
        rated.length
          ? (rated.reduce((x, y) => x + y, 0) / rated.length).toFixed(1) +
            " / 5"
          : "—",
        "Average rating",
      ],
      [best[1] ? esc(best[0]) : "—", "Top chapter"],
    ]
      .map(([v, k]) => `<div><small>${k}</small><b>${v}</b></div>`)
      .join("")}</div>
 <section id="plan">${section("", "Watch calendar", "One film or episode per viewing day. Completed and flagged titles are skipped. Episode lengths are estimates.")}
 <div class="dateFields"><label>Collection<select id="planSet">${[
   ["prep", "Road to Doomsday"],
   ["route", "My route"],
   ["list", "My list"],
 ]
   .map(
     ([v, t]) =>
       `<option value="${v}" ${v === planChoice ? "selected" : ""}>${t}</option>`,
   )
   .join("")}</select></label>
 <label>Starting on<input type="date" id="planDay" value="${esc(planDate)}"></label><label>Frequency<select id="planGap">${[1, 2, 7].map((v, i) => `<option value="${v}" ${interval === v ? "selected" : ""}>${["Daily", "Every other day", "Weekly"][i]}</option>`).join("")}</select></label></div><div id="planResults" aria-live="polite">${planPreview()}</div></section>`
  );
}
function downloadCalendar() {
  const day = (d) => localDay(d).replaceAll("-", ""),
    now = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d+Z/, "Z");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Multiverse Atlas//Watch plan//EN",
    "CALSCALE:GREGORIAN",
  ];
  function fold(s) {
    let result = "",
      n = 0;
    for (const ch of s) {
      let len = new TextEncoder().encode(ch).length;
      if (n + len > 74) {
        result += "\r\n ";
        n = 1;
      }
      result += ch;
      n += len;
    }
    return result;
  }
  for (const [i, r] of planRows().entries()) {
    let end = new Date(r.date);
    end.setDate(end.getDate() + 1);
    lines.push(
      "BEGIN:VEVENT",
      "UID:atlas-" + day(r.date) + "-" + r.id + "-" + i + "@multiverse.local",
      "DTSTAMP:" + now,
      "DTSTART;VALUE=DATE:" + day(r.date),
      "DTEND;VALUE=DATE:" + day(end),
      "TRANSP:TRANSPARENT",
      fold("SUMMARY:" + r.name.replace(/([,;\\])/g, "\\$1")),
      "DESCRIPTION:Estimated duration " + r.min + " minutes",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  const a = document.createElement("a");
  a.download = "Marvel-watch-calendar.ics";
  a.href = URL.createObjectURL(
    new Blob([lines.join("\r\n") + "\r\n"], {
      type: "text/calendar;charset=utf-8",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
let planScroll = false,
  offlineReady = false,
  offlineSaving = false,
  servicePromise;
function offlineControl() {
  return !servicePromise
    ? "<p>Offline saving requires a compatible browser on HTTPS.</p>"
    : btn(
        offlineSaving
          ? "Saving…"
          : offlineReady
            ? "Saved · Refresh offline files"
            : "Save offline",
        "offline",
      );
}
async function saveOffline() {
  if (offlineSaving || !servicePromise) return;
  offlineSaving = true;
  const trigger = $('[data-action="offline"]');
  if (trigger) {
    trigger.disabled = true;
    trigger.textContent = "Saving…";
  }
  const message = (s) => {
    if ($("#offlineNote")) $("#offlineNote").textContent = s;
  };
  const finish = (ok) => {
    offlineSaving = false;
    offlineReady = ok;
    if ($('[data-action="offline"]'))
      $('[data-action="offline"]').disabled = false;
    let s = ok
      ? "Offline files saved. You can reopen this page without internet."
      : "Offline files could not be saved. Check your connection and available storage.";
    message(s);
    toast(s);
    if ($('[data-action="offline"]'))
      $('[data-action="offline"]').textContent = ok
        ? "Saved · Refresh offline files"
        : "Retry offline save";
  };
  try {
    const reg = await servicePromise;
    if (!reg) throw Error();
    message("Preparing offline files…");
    const activeSW = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, fail) => setTimeout(fail, 15000)),
    ]);
    const mc = new MessageChannel();
    mc.port1.onmessage = (ev) => {
      if (ev.data.status) message(ev.data.status);
      else finish(!!ev.data.done);
    };
    activeSW.active.postMessage("saveAtlas", [mc.port2]);
  } catch {
    finish(false);
  }
}
function editionAction(k, v) {
  switch (k) {
    case "offline":
      saveOffline();
      break;
    case "pickset":
      selectedSet = v;
      document
        .querySelectorAll(".premier .options button")
        .forEach((b) =>
          b.setAttribute("aria-pressed", b.dataset.action === "pickset:" + v),
        );
      $("#selections").innerHTML = homeSets[v]
        .map((i) => card(entry(i)))
        .join("");
      $("#selections").scrollLeft = 0;
      railState($("#selections"));
      break;
    case "browseSet":
      filter = {
        ...emptyFilter(),
        kind: { Films: "FILM", Series: "MCU TV", Specials: "SHORT" }[
          selectedSet
        ],
      };
      sort = "order";
      go("watch");
      break;
    case "changeLang": {
      st.lang = v;
      save();
      const note = $("#note")?.value,
        y = dialog.scrollTop;
      refresh();
      if (dialog.open && view) {
        show(view, false);
        if ($("#note") && note !== undefined) $("#note").value = note;
        dialog.scrollTop = y;
      }
      break;
    }
    case "audio":
      st.sound = !st.sound;
      if (st.sound) cue();
      save();
      settings();
      break;
    case "guard":
      st.protect = !st.protect;
      save();
      refresh();
      settings();
      break;
    case "profiles":
      show("profiles");
      break;
    case "viewer":
      switchUser(+v);
      break;
    case "newViewer":
      switchUser(profileInfo.names.length, "new");
      break;
    case "renameViewer":
      switchUser(profileInfo.current, "rename");
      break;
    case "versus":
      pairIDs = [+v, +v === 12 ? 31 : 12];
      go("compare");
      break;
    case "share":
      makeLink();
      break;
    case "copy":
      $("#copyUrl").select();
      if (navigator.clipboard?.writeText)
        navigator.clipboard.writeText($("#copyUrl").value).then(
          () => toast("Link copied"),
          () => toast("Select and copy the link above"),
        );
      else toast("Select and copy the link above");
      break;
    case "spatial":
      spatial = !spatial;
      zoomValue = 1;
      refresh();
      break;
    case "zoom":
      if (+v === 0 && spatial) {
        azimuth = 0;
        $("#azimuth").value = 0;
        projectRing();
        $(".orbitRange output").textContent = "0°";
      }
      zoomMap(+v);
      break;
    case "worlds": {
      const d = $("#worldCompare");
      d.hidden = !d.hidden;
      if (!d.hidden) {
        worldPair = [branch, branch === 0 ? 1 : 0];
        d.innerHTML = worldComparison();
        d.scrollIntoView({ block: "nearest" });
      }
      break;
    }
    case "locate":
      branch = +v;
      render();
      $(".map").scrollIntoView({ block: "start" });
      break;
    case "planPrep":
      planChoice = "prep";
      planScroll = true;
      go("journey");
      break;
    case "calendar":
      downloadCalendar();
      break;
    default:
      return false;
  }
  return true;
}
function bootAtlas() {
  planDate = localDay(new Date());
  const updateBar = () =>
    $("#mast").classList.toggle("solid", window.scrollY > 36);
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("[data-pair]")) {
      pairIDs[+t.dataset.pair] = +t.value;
      render();
      document
        .querySelectorAll("[data-pair]")
        [+t.dataset.pair].focus({ preventScroll: true });
    }
    if (t.matches("[data-world]")) {
      worldPair[+t.dataset.world] = +t.value;
      $("#worldCompare").innerHTML = worldComparison();
      document
        .querySelectorAll("[data-world]")
        [+t.dataset.world].focus({ preventScroll: true });
    }
    if (t.closest(".dateFields")) {
      planDate = $("#planDay").value;
      planChoice = $("#planSet").value;
      interval = +$("#planGap").value;
      $("#planResults").innerHTML = planPreview();
    }
  });
  window.addEventListener("hashchange", () => {
    if (planScroll) {
      planScroll = false;
      requestAnimationFrame(() => $("#plan")?.scrollIntoView());
    }
  });
  if (
    "serviceWorker" in navigator &&
    /^https?:/.test(location.protocol) &&
    window.isSecureContext
  ) {
    servicePromise = navigator.serviceWorker
      .register("./sw.js", { scope: "./", updateViaCache: "none" })
      .catch(() => null);
  }
}

;
// stories.js
const titleInfo = {
 "1": [
  "Weapons designer Tony Stark survives an ambush only to discover his captors are using his own products. A fellow prisoner helps him build a way out of their mountain hideout.",
  "Jon Favreau",
  "Robert Downey Jr., Gwyneth Paltrow, Jeff Bridges, Terrence Howard",
  "Listen for the hammer on metal in the cave, then compare it with the sounds of Tony’s workshop.",
  "https://en.wikipedia.org/wiki/Iron_Man_(2008_film)"
 ],
 "2": [
  "Bruce Banner has built a quiet life in Brazil around a single rule. He must keep his pulse under control while he searches for a way to reverse a gamma experiment.",
  "Louis Leterrier",
  "Edward Norton, Liv Tyler, Tim Roth, William Hurt",
  "Watch how a tiny drop of blood changes the scale of the bottling factory scene.",
  "https://en.wikipedia.org/wiki/The_Incredible_Hulk_(film)"
 ],
 "3": [
  "Tony Stark has gone public as Iron Man. While Washington demands his armour, a physicist in Moscow builds a rival device and Tony hides a medical crisis from his friends.",
  "Jon Favreau",
  "Robert Downey Jr., Gwyneth Paltrow, Don Cheadle, Mickey Rourke",
  "Look at the tools on Ivan Vanko’s workbench and the scraps he uses to build his own reactor.",
  "https://en.wikipedia.org/wiki/Iron_Man_2"
 ],
 "4": [
  "On the drive to New Mexico, Phil Coulson pulls over to buy petrol and a snack. Two armed robbers pick the very same moment to visit the shop.",
  "Leythum",
  "Clark Gregg, Jessica Manuel",
  "Follow Coulson’s eyes as he sizes up the shop from the snack aisle.",
  "https://en.wikipedia.org/wiki/Marvel_One-Shots"
 ],
 "5": [
  "A reckless raid costs Thor his place in Asgard. Stranded in a small New Mexico town, the prince meets Jane Foster, a scientist whose instruments have picked up something extraordinary.",
  "Kenneth Branagh",
  "Chris Hemsworth, Natalie Portman, Tom Hiddleston, Anthony Hopkins",
  "Notice how often the camera tilts the horizon, even in the quiet scenes on Earth.",
  "https://en.wikipedia.org/wiki/Thor_(film)"
 ],
 "6": [
  "The World Security Council wants Emil Blonsky on the Avengers roster. Over a meal, Coulson and Jasper Sitwell try to work out how to follow an order they both oppose.",
  "Leythum",
  "Clark Gregg, Maximiliano Hernández",
  "Revisit the conversation with General Ross at the end of The Incredible Hulk after this short.",
  "https://en.wikipedia.org/wiki/Marvel_One-Shots"
 ],
 "7": [
  "Steve Rogers keeps trying to enlist during World War II despite repeated medical rejections. A scientist sees something in the Brooklyn volunteer that the recruitment forms have missed.",
  "Joe Johnston",
  "Chris Evans, Hayley Atwell, Sebastian Stan, Hugo Weaving",
  "Watch Steve at the flagpole during training. How does he approach a problem the other recruits tackle with strength?",
  "https://en.wikipedia.org/wiki/Captain_America:_The_First_Avenger"
 ],
 "8": [
  "Loki steals a powerful energy source and leaves Nick Fury scrambling for a defence. Fury brings six exceptional people together on a flying command ship with barely a plan for managing their egos.",
  "Joss Whedon",
  "Robert Downey Jr., Chris Evans, Scarlett Johansson, Chris Hemsworth",
  "Follow the camera as it travels between teammates in New York, turning separate fights into one coordinated manoeuvre.",
  "https://en.wikipedia.org/wiki/The_Avengers_(2012_film)"
 ],
 "9": [
  "Claire and Bennie salvage an alien weapon from the wreckage in New York. A string of bank robberies puts the couple on the radar of two agents tasked with collecting the debris.",
  "Louis D’Esposito",
  "Lizzy Caplan, Jesse Bradford, Maximiliano Hernández, Titus Welliver",
  "Notice the gap between how the couple handles the device and how the agents catalogue it.",
  "https://en.wikipedia.org/wiki/Item_47"
 ],
 "10": [
  "Tony spends sleepless nights building suits after the battle in New York. A wave of mysterious explosions brings the threat of a figure called the Mandarin close to home.",
  "Shane Black",
  "Robert Downey Jr., Gwyneth Paltrow, Don Cheadle, Guy Pearce",
  "Keep track of the ordinary hardware Tony picks up and see how many items he puts to use.",
  "https://en.wikipedia.org/wiki/Iron_Man_3"
 ],
 "11": [
  "After the war, Peggy Carter’s superiors keep handing her paperwork while her colleagues take the field assignments. One late phone call gives Peggy a chance to investigate a lead herself.",
  "Louis D’Esposito",
  "Hayley Atwell, Bradley Whitford, Dominic Cooper",
  "Listen for the recommended number of agents on the call and count who actually goes.",
  "https://en.wikipedia.org/wiki/Agent_Carter_(film)"
 ],
 "12": [
  "Phil Coulson assembles an airborne team to investigate strange events after the Battle of New York. An outspoken hacker called Skye has a few questions about who gets to keep those discoveries secret.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Ming-Na Wen, Brett Dalton",
  "Explore the layout of the Bus. The lab, cockpit and cargo hold tell you how differently these agents work.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_1"
 ],
 "13": [
  "Jane Foster investigates a strange gravitational disturbance in London that draws her into an ancient conflict. Thor has to consider whether he can trust his brother with the safety of nine worlds.",
  "Alan Taylor",
  "Chris Hemsworth, Natalie Portman, Tom Hiddleston, Christopher Eccleston",
  "Remember where objects reappear in the abandoned building. The same rules matter when the action speeds up.",
  "https://en.wikipedia.org/wiki/Thor:_The_Dark_World"
 ],
 "14": [
  "Clearing debris from Thor’s battle in London leads the agents to a dangerous Asgardian relic. Meanwhile, the hunt for a figure called the Clairvoyant starts to overlap with Coulson’s missing memories.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Ming-Na Wen, Iain De Caestecker",
  "In episode 13, watch how the same train journey changes when the story switches between pairs of agents.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_1"
 ],
 "15": [
  "Trevor Slattery has found a captive audience in Seagate Prison. When a documentary crew arrives, the actor happily revisits his career for an interviewer with unusually specific questions.",
  "Drew Pearce",
  "Ben Kingsley, Scoot McNairy, Lester Speight",
  "Watch how Trevor shifts his voice and posture whenever he senses a chance to perform.",
  "https://en.wikipedia.org/wiki/All_Hail_the_King"
 ],
 "16": [
  "Steve Rogers is settling into Washington when an attack puts him at odds with his own agency. Natasha Romanoff and veteran Sam Wilson join him in tracing a conspiracy through the capital.",
  "Anthony Russo, Joe Russo",
  "Chris Evans, Scarlett Johansson, Anthony Mackie, Sebastian Stan",
  "Count the silent clues Steve picks up in the lift before anyone makes a move.",
  "https://en.wikipedia.org/wiki/Captain_America:_The_Winter_Soldier"
 ],
 "17": [
  "The events of The Winter Soldier reach Coulson’s plane in midair. With orders coming from different directions and no reliable chain of command, the agents must decide whose instructions to follow.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Brett Dalton, Elizabeth Henstridge",
  "Notice which questions draw a pause during the lie detector interviews at Providence.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_1"
 ],
 "18": [
  "Peter Quill steals an orb he expects to sell for a tidy profit. When a pair of bounty hunters and an assassin come after it, surviving the chase means striking a deal with his rivals.",
  "James Gunn",
  "Chris Pratt, Zoe Saldaña, Dave Bautista, Bradley Cooper",
  "Listen for the moments when Peter’s mixtape becomes music the other characters can hear too.",
  "https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_(film)"
 ],
 "19": [
  "Coulson recruits new agents to rebuild his organisation on a shoestring. The search for an object recovered during World War II draws the team into a race with a formidable collector.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Ming-Na Wen, Chloe Bennet, Nick Blood",
  "Trace the repeating carved symbols across different surfaces, especially the back of a painting.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_2"
 ],
 "20": [
  "In 1946 New York, someone is selling weapons stolen from Howard Stark’s vault. Peggy Carter quietly investigates with Stark’s meticulous butler, Edwin Jarvis, while her own agency treats Stark as a suspect.",
  "Christopher Markus, Stephen McFeely",
  "Hayley Atwell, James D’Arcy, Enver Gjokaj, Chad Michael Murray",
  "Listen to the fictional Captain America radio serial and compare its version of Peggy’s job with her actual work.",
  "https://en.wikipedia.org/wiki/Agent_Carter_season_1"
 ],
 "21": [
  "The team returns from Puerto Rico with unanswered questions about what happened underground. As Skye tries to understand the changes around her, a rival group challenges Coulson’s right to lead.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Chloe Bennet, Clark Gregg, Ming-Na Wen, Edward James Olmos",
  "Pay attention to how May reacts when other agents use her nickname. Episode 17 revisits its origins.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_2"
 ],
 "22": [
  "Two young lawyers open a practice in Hell’s Kitchen. One of them, Matt Murdock, spends his nights in a mask investigating the forces behind a neighbourhood redevelopment scheme.",
  "Drew Goddard",
  "Charlie Cox, Vincent D’Onofrio, Deborah Ann Woll, Elden Henson",
  "In the second episode’s corridor fight, watch how often Matt has to stop to catch his breath.",
  "https://en.wikipedia.org/wiki/Daredevil_season_1"
 ],
 "23": [
  "Tony Stark and Bruce Banner hope an artificial intelligence can guard Earth between Avengers missions. Their creation, Ultron, develops a disturbing interpretation of what it would take to keep the peace.",
  "Joss Whedon",
  "Robert Downey Jr., Mark Ruffalo, James Spader, Elizabeth Olsen",
  "At the party, watch Thor’s face as each guest tries to lift his hammer.",
  "https://en.wikipedia.org/wiki/Avengers:_Age_of_Ultron"
 ],
 "24": [
  "After the Avengers’ mission in Sokovia, Coulson’s team faces a delicate first meeting with a secluded community. Skye has ties to both sides and good reason to worry about the negotiations.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Ming-Na Wen, Dichen Lachman",
  "Look for the flashback that explains where a piece of rescue equipment in Age of Ultron came from.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_2"
 ],
 "25": [
  "News presenter Christine Everhart revisits a notorious break-in at VistaCorp. These five fictional broadcasts introduce Scott Lang through surveillance footage and interviews before he gets to tell his side in Ant-Man.",
  "",
  "Leslie Bibb, Paul Rudd, Corey Stoll",
  "Compare the language in the news headlines with Scott’s own description of the burglary.",
  "https://en.wikipedia.org/wiki/WHIH_Newsfront"
 ],
 "26": [
  "Fresh out of prison, Scott Lang wants a steady job and more time with his daughter. Scientist Hank Pym has a different offer involving a shrinking suit and one astonishingly small burglary.",
  "Peyton Reed",
  "Paul Rudd, Evangeline Lilly, Michael Douglas, Corey Stoll",
  "Listen to the change in volume when the camera pulls back from the model railway.",
  "https://en.wikipedia.org/wiki/Ant-Man_(film)"
 ],
 "27": [
  "People around the world are waking up with powers they cannot control. Daisy tries to reach them before a government task force does, while Fitz investigates the disappearance of a teammate.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Chloe Bennet, Clark Gregg, Iain De Caestecker, Elizabeth Henstridge",
  "In episode five, follow the changing uses of a phone as its battery runs down.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_3"
 ],
 "28": [
  "New York private investigator Jessica Jones accepts a missing person case that feels painfully familiar. Finding a young woman may mean facing Kilgrave, a man whose voice can take away someone’s free will.",
  "Melissa Rosenberg",
  "Krysten Ritter, David Tennant, Rachael Taylor, Mike Colter",
  "Watch for purple light creeping into ordinary rooms before Jessica can explain what frightens her.",
  "https://en.wikipedia.org/wiki/Jessica_Jones_season_1"
 ],
 "29": [
  "An inexplicably frozen body draws Peggy Carter to sunny Los Angeles. The investigation connects a research laboratory, a film star and an experiment involving a substance known as Zero Matter.",
  "Christopher Markus, Stephen McFeely",
  "Hayley Atwell, James D’Arcy, Wynn Everett, Enver Gjokaj",
  "Compare how Peggy and Whitney Frost handle rooms full of men who underestimate them.",
  "https://en.wikipedia.org/wiki/Agent_Carter_season_2"
 ],
 "30": [
  "A case in Colombia brings the team into contact with an unusual speedster. Back home, growing hostility towards Inhumans tests Daisy’s effort to bring several new recruits together.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Chloe Bennet, Henry Simmons, Clark Gregg, Natalia Cordova-Buckley",
  "In episode 15, compare the team’s rehearsal with the events they are trying to prevent.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_3"
 ],
 "31": [
  "A new vigilante called the Punisher brings a lethal approach to the streets Matt protects. Then Elektra, a woman with intimate knowledge of Matt’s past, returns with a dangerous proposition.",
  "Drew Goddard",
  "Charlie Cox, Jon Bernthal, Élodie Yung, Deborah Ann Woll",
  "Listen to how Frank and Matt each define a second chance during their rooftop argument.",
  "https://en.wikipedia.org/wiki/Daredevil_season_2"
 ],
 "32": [
  "Christine Everhart and political correspondent Will Adams put the cost of Avengers missions under the microscope. Their fictional reports follow the argument over superhero oversight from the studio to the White House.",
  "",
  "Leslie Bibb, Al Madrigal, William Sadler",
  "Listen for how Everhart and Adams assign responsibility for the same damage to different people.",
  "https://en.wikipedia.org/wiki/WHIH_Newsfront"
 ],
 "33": [
  "A mission in Lagos prompts a proposal to place the Avengers under international supervision. Steve Rogers and Tony Stark come down on opposite sides just as a familiar face returns to the headlines.",
  "Anthony Russo, Joe Russo",
  "Chris Evans, Robert Downey Jr., Sebastian Stan, Chadwick Boseman",
  "During the airport confrontation, listen for the teammates still checking whether their friends are all right.",
  "https://en.wikipedia.org/wiki/Captain_America:_Civil_War"
 ],
 "34": [
  "The Sokovia Accords reach S.H.I.E.L.D. as General Talbot asks Coulson to register his powered agents. Meanwhile the team races to stop Hive from extending his influence far beyond the base.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Brett Dalton, Henry Simmons",
  "Follow a small cross between characters. The editing keeps inviting you to reconsider what it means.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_3"
 ],
 "35": [
  "While his fellow Avengers argue, Thor settles into an Australian flat with an office worker called Darryl. A mock documentary crew follows the thunder god’s attempts to keep up with the news.",
  "Taika Waititi",
  "Chris Hemsworth, Daley Pearson, Mark Ruffalo",
  "Pause on Thor’s investigation board to see how he thinks the Infinity Stones fit together.",
  "https://en.wikipedia.org/wiki/Team_Thor"
 ],
 "36": [
  "In Los Angeles, Daisy tracks a black muscle car linked to a string of strange deaths. Its driver, Robbie Reyes, has a family to protect and a frightening passenger to explain.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Chloe Bennet, Gabriel Luna, Clark Gregg, Ming-Na Wen",
  "Compare the sound of Robbie’s engine with the way he speaks to his younger brother.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_4"
 ],
 "37": [
  "Luke Cage works two jobs in Harlem and tries to keep his remarkable strength a secret. A conflict spilling out of a local nightclub makes staying anonymous increasingly difficult.",
  "Cheo Hodari Coker",
  "Mike Colter, Mahershala Ali, Simone Missick, Alfre Woodard",
  "Listen for the live performances at Harlem’s Paradise and how the music carries into the street scenes.",
  "https://en.wikipedia.org/wiki/Luke_Cage_season_1"
 ],
 "38": [
  "A car crash leaves neurosurgeon Stephen Strange searching for a way to steady his hands again. His search takes him to Kathmandu, where a teacher challenges his understanding of the physical world.",
  "Scott Derrickson",
  "Benedict Cumberbatch, Tilda Swinton, Chiwetel Ejiofor, Rachel McAdams",
  "Watch how often hands and watches share the frame, even before Stephen begins his training.",
  "https://en.wikipedia.org/wiki/Doctor_Strange_(2016_film)"
 ],
 "39": [
  "Elena Rodríguez has a personal score to settle with an arms dealer. In six short chapters, she has to decide what signing the Sokovia Accords would mean for her pursuit of justice.",
  "",
  "Natalia Cordova-Buckley, Chloe Bennet, Clark Gregg, Henry Simmons",
  "Follow the director’s credentials through the base and see who notices when they go missing.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D.:_Slingshot"
 ],
 "40": [
  "A project to create lifelike replacements for agents makes every familiar face a potential security risk. The team’s investigation leads to a virtual world built around the choices people most regret.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Elizabeth Henstridge, Iain De Caestecker, Chloe Bennet, Mallory Jansen",
  "In episode 15, listen for the personal details the agents use to establish each other’s identities.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_4"
 ],
 "41": [
  "Darryl needs someone to split the rent and help with the cleaning. His Asgardian flatmate has plenty of ideas about both, but very few of them translate into Australian dollars.",
  "Taika Waititi",
  "Chris Hemsworth, Daley Pearson",
  "Watch Darryl’s expression when Thor explains what he thinks his share of the rent is worth.",
  "https://en.wikipedia.org/wiki/Team_Thor"
 ],
 "42": [
  "Fifteen years after a plane crash, Danny Rand walks into his family’s New York headquarters. Proving his identity is only the first obstacle to reconciling his inheritance with his martial arts training.",
  "Scott Buck",
  "Finn Jones, Jessica Henwick, Tom Pelphrey, Jessica Stroup",
  "Look at the episode titles. Their names come from martial arts techniques and hint at the action ahead.",
  "https://en.wikipedia.org/wiki/Iron_Fist_season_1"
 ],
 "43": [
  "A job protecting valuable batteries puts the Guardians on the wrong side of a powerful client. A stranger’s arrival gives Peter Quill a rare chance to ask questions about the father he never knew.",
  "James Gunn",
  "Chris Pratt, Zoe Saldaña, Kurt Russell, Michael Rooker",
  "During the opening credits, look past the dancer to see who keeps checking on him.",
  "https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_Vol._2"
 ],
 "44": [
  "Back in Queens after an Avengers adventure, Peter Parker finds school life painfully slow. A trail of unusual weapons gives him a local case and a chance to impress Tony Stark.",
  "Jon Watts",
  "Tom Holland, Michael Keaton, Jacob Batalon, Marisa Tomei",
  "Watch how Peter adapts when a neighbourhood has plenty of open ground and nowhere tall to anchor a web.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Homecoming"
 ],
 "45": [
  "A missing architect, an unexplained tremor and a job gone wrong put four New Yorkers on the trail of the Hand. Sharing a city turns out to be easier than sharing a plan.",
  "Douglas Petrie, Marco Ramirez",
  "Charlie Cox, Krysten Ritter, Mike Colter, Finn Jones",
  "Follow the red, blue, yellow and green lighting as the four investigations start to overlap.",
  "https://en.wikipedia.org/wiki/The_Defenders_(miniseries)"
 ],
 "46": [
  "A revolt in Attilan scatters Black Bolt and his royal family across Hawaii. Separated from their allies and conspicuous among humans, the Inhumans have to find one another before they can think about going home.",
  "Scott Buck",
  "Anson Mount, Serinda Swan, Iwan Rheon, Ken Leung",
  "Black Bolt can level buildings with his voice. Watch how much he says with his hands.",
  "https://en.wikipedia.org/wiki/Inhumans_(TV_series)"
 ],
 "47": [
  "Hela has her sights on Asgard, and Thor is stranded on a planet where the local ruler collects gladiators. His best chance of escape may be the opponent walking into the arena.",
  "Taika Waititi",
  "Chris Hemsworth, Tom Hiddleston, Cate Blanchett, Tessa Thompson",
  "Notice how long Thor lets his grand speeches run before someone punctures the moment.",
  "https://en.wikipedia.org/wiki/Thor:_Ragnarok"
 ],
 "48": [
  "Frank Castle has traded his old life for a construction job and a borrowed name. A stranger called Micro has footage from Frank’s military service that makes anonymity impossible to keep.",
  "Steve Lightfoot",
  "Jon Bernthal, Ebon Moss-Bachrach, Amber Rose Revah, Ben Barnes",
  "Compare the way Frank acts in a room full of veterans with how he behaves around Micro.",
  "https://en.wikipedia.org/wiki/The_Punisher_season_1"
 ],
 "49": [
  "Six childhood friends reunite in Los Angeles during their parents’ annual charity meeting. A secret passage gives them a view of the meeting that changes everything they know about their families.",
  "Josh Schwartz, Stephanie Savage",
  "Rhenzy Feliz, Lyrica Okano, Virginia Gardner, Ariela Barer",
  "The first two episodes visit the same evening from opposite sides of the generation gap.",
  "https://en.wikipedia.org/wiki/Runaways_(TV_series)"
 ],
 "50": [
  "Coulson and his agents wake up aboard a space station where the Kree hold power over a dwindling human population. Getting their bearings means working out both where they are and when.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Ming-Na Wen, Chloe Bennet, Elizabeth Henstridge",
  "Notice who gets to move freely through the Lighthouse and who has to earn the right.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_5"
 ],
 "51": [
  "T’Challa returns to Wakanda to take the throne just as a stolen artefact draws him overseas. A challenger with a claim on the country’s history demands an answer about whom Wakanda should protect.",
  "Ryan Coogler",
  "Chadwick Boseman, Michael B. Jordan, Lupita Nyong’o, Danai Gurira",
  "At the waterfall ceremony, patterns and colours distinguish Wakanda’s tribes before anyone introduces them.",
  "https://en.wikipedia.org/wiki/Black_Panther_(film)"
 ],
 "52": [
  "With Thor gone, Darryl needs someone to share the rent in Los Angeles. His only applicant is the Grandmaster, whose idea of living together involves a startling amount of unpaid personal assistance.",
  "Taika Waititi",
  "Daley Pearson, Jeff Goldblum",
  "Watch Darryl’s face in the interviews as he tries to describe cosmic entitlement in polite terms.",
  "https://en.wikipedia.org/wiki/Team_Thor#Team_Darryl_(2018)"
 ],
 "53": [
  "Trish urges Jessica to reopen the case she has spent years avoiding. An investigation into the medical organisation IGH could explain what happened between her childhood accident and the appearance of her powers.",
  "Melissa Rosenberg",
  "Krysten Ritter, Rachael Taylor, Eka Darville, Carrie-Anne Moss",
  "Compare Trish’s confidence behind a radio microphone with her impatience when Jessica controls the investigation.",
  "https://en.wikipedia.org/wiki/Jessica_Jones_season_2"
 ],
 "54": [
  "Thanos is hunting six stones that would let him alter life across the universe. Heroes scattered between Earth and deep space rush to defend the stones while knowing very little about one another’s battles.",
  "Anthony and Joe Russo",
  "Robert Downey Jr., Chris Hemsworth, Zoe Saldaña, Josh Brolin",
  "Keep track of which stones Thanos uses by watching the individual colours light up on his gauntlet.",
  "https://en.wikipedia.org/wiki/Avengers:_Infinity_War"
 ],
 "55": [
  "An alien ship appears above the Lighthouse demanding gravitonium. As the base goes into lockdown, the agents have four episodes to confront competing ideas about what it will take to protect Earth.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Chloe Bennet, Ming-Na Wen, Henry Simmons",
  "Listen for an offhand remark about New York that hints at the timing of Infinity War.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_5"
 ],
 "56": [
  "Years after a disaster off the Louisiana coast, Tandy Bowen crosses paths with Tyrone Johnson again. A touch unleashes strange abilities that link their separate searches for answers across New Orleans.",
  "Joe Pokaski",
  "Olivia Holt, Aubrey Joseph, Emma Lahana",
  "Follow the cuts between Tandy and Tyrone as the same city offers each of them different kinds of shelter.",
  "https://en.wikipedia.org/wiki/Cloak_%26_Dagger_(TV_series)"
 ],
 "57": [
  "Luke has become Harlem’s most recognisable resident. The arrival of Bushmaster, a formidable newcomer with a long memory, turns a struggle over Mariah Dillard’s empire into a public test of Luke’s reputation.",
  "Cheo Hodari Coker",
  "Mike Colter, Simone Missick, Mustafa Shakir, Alfre Woodard",
  "Listen to the performers at Harlem’s Paradise and how often their songs comment on the business upstairs.",
  "https://en.wikipedia.org/wiki/Luke_Cage_season_2"
 ],
 "58": [
  "Scott Lang has almost finished his house arrest when a strange vision gives Hope and Hank a new lead. Their rescue mission needs a mobile laboratory that several other people would like to steal.",
  "Peyton Reed",
  "Paul Rudd, Evangeline Lilly, Michael Douglas, Hannah John-Kamen",
  "Count the ordinary objects that change jobs when the Wasp starts playing with their size.",
  "https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp"
 ],
 "59": [
  "Danny Rand works for a moving company by day and patrols Chinatown at night. While rival gangs edge towards war, his childhood companion Davos arrives convinced that Danny carries a power he never earned.",
  "Scott Buck",
  "Finn Jones, Jessica Henwick, Sacha Dhawan, Alice Eve",
  "Watch Colleen Wing’s footwork and the way she uses the space around her in close quarters.",
  "https://en.wikipedia.org/wiki/Iron_Fist_season_2"
 ],
 "60": [
  "Matt Murdock is recovering in an unexpected refuge when news of Wilson Fisk’s deal with the FBI reaches him. Karen and Foggy start asking questions that could put them on Fisk’s radar.",
  "Drew Goddard",
  "Charlie Cox, Deborah Ann Woll, Elden Henson, Vincent D’Onofrio",
  "Episode four stages a lengthy prison sequence in one continuous shot. Watch how the camera negotiates the doors.",
  "https://en.wikipedia.org/wiki/Daredevil_season_3"
 ],
 "61": [
  "On their own in Los Angeles, the six teenagers need food, shelter and a way to keep their parents from tracking them. A discovery beneath the city offers a possible home base.",
  "Josh Schwartz, Stephanie Savage",
  "Rhenzy Feliz, Lyrica Okano, Gregg Sulkin, Allegra Acosta",
  "Watch how Chase and Gert tackle the very practical problem of getting the electricity working.",
  "https://en.wikipedia.org/wiki/Runaways_(TV_series)"
 ],
 "62": [
  "A stop at a roadside bar draws Frank Castle into a teenager’s desperate attempt to escape her pursuers. His plans for a quiet life collide with unfinished business waiting back in New York.",
  "Steve Lightfoot",
  "Jon Bernthal, Giorgia Whigham, Ben Barnes, Josh Stewart",
  "Pay attention to what Frank and Amy each choose to tell strangers about their relationship.",
  "https://en.wikipedia.org/wiki/The_Punisher_season_2"
 ],
 "63": [
  "A Kree soldier pursuing shapeshifting enemies lands in California in 1995. Familiar sights stir memories she cannot place, and a young agent named Nick Fury becomes her unlikely guide through Earth’s recent past.",
  "Anna Boden, Ryan Fleck",
  "Brie Larson, Samuel L. Jackson, Ben Mendelsohn, Lashana Lynch",
  "See how the video store, public phones and painfully slow computers shape the pace of the investigation.",
  "https://en.wikipedia.org/wiki/Captain_Marvel_(film)"
 ],
 "64": [
  "Tandy and Tyrone take different approaches to protecting New Orleans. A trail of missing young women draws them into the same investigation and a confrontation with someone who has her own idea of justice.",
  "Joe Pokaski",
  "Olivia Holt, Aubrey Joseph, Emma Lahana, Brooklyn McLinn",
  "Listen for the way jazz and recurring fragments of music connect places across the city.",
  "https://en.wikipedia.org/wiki/Cloak_%26_Dagger_(TV_series)"
 ],
 "65": [
  "In the aftermath of Thanos’s campaign, the Avengers are scattered and exhausted. An unexpected visitor brings a possibility worth investigating, but the team must first decide how much more they can risk.",
  "Anthony and Joe Russo",
  "Robert Downey Jr., Chris Evans, Scarlett Johansson, Mark Ruffalo",
  "Look for familiar scenes shown from unfamiliar angles and consider who might have been just outside the original frame.",
  "https://en.wikipedia.org/wiki/Avengers:_Endgame"
 ],
 "66": [
  "Mack’s agents investigate a string of impossible arrivals on Earth while Daisy and Simmons cross deep space looking for Fitz. A stranger with an unnervingly familiar face complicates the search for answers.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Henry Simmons, Chloe Bennet, Elizabeth Henstridge, Clark Gregg",
  "Watch how a perfectly ordinary truck becomes one of the strangest pieces of equipment on Earth.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_6"
 ],
 "67": [
  "An attack at Jessica’s apartment pulls her into a battle of wits with Gregory Sallinger. Trish is pursuing her own version of justice, and the two women can barely agree on the rules.",
  "Melissa Rosenberg",
  "Krysten Ritter, Rachael Taylor, Jeremy Bobb, Benjamin Walker",
  "The second episode revisits events from Trish’s perspective. Jessica’s actor Krysten Ritter directed it.",
  "https://en.wikipedia.org/wiki/Jessica_Jones_season_3"
 ],
 "68": [
  "Peter wants a school trip through Europe and a quiet moment with MJ. Nick Fury has other plans for him, starting with a mysterious visitor who seems to know how to fight the Elementals.",
  "Jon Watts",
  "Tom Holland, Zendaya, Samuel L. Jackson, Jake Gyllenhaal",
  "Keep track of who is holding a camera whenever the new hero makes an entrance.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Far_From_Home"
 ],
 "69": [
  "Peter has a passport to collect, a trip to pack for and a little neighbourhood crime to sort out. These scenes follow his last scramble around New York before the class leaves for Europe.",
  "",
  "Tom Holland, Hemky Madera",
  "Spot Mr Delmar from Homecoming in this collection of scenes cut from the theatrical feature.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Far_From_Home#Home_media"
 ],
 "70": [
  "J. Jonah Jameson puts his own spin on Spider-Man’s European adventure in six short news clips. Start these after Far From Home to see how the Bugle edits eyewitness accounts into a case against him.",
  "",
  "J. K. Simmons, Tony Revolori",
  "Compare Flash’s phone footage of Tower Bridge with the event as it appears in the film.",
  "https://en.wikipedia.org/wiki/The_Daily_Bugle_(web_series)#Spider-Man:_Far_From_Home_campaign_(2019)"
 ],
 "71": [
  "The Runaways have to find missing friends while working out who can be trusted at home. Nico’s growing connection to magic puts the group within reach of the sorceress Morgan le Fay.",
  "Josh Schwartz, Stephanie Savage",
  "Lyrica Okano, Virginia Gardner, Rhenzy Feliz, Elizabeth Hurley",
  "Watch the changes in light and shadow whenever Nico reaches for the Staff of One.",
  "https://en.wikipedia.org/wiki/Runaways_(TV_series)"
 ],
 "72": [
  "The agents land in 1931 New York in pursuit of the Chronicoms. Their enemies are rewriting S.H.I.E.L.D. history, and protecting the future may mean keeping some very dangerous people safe.",
  "Joss Whedon, Jed Whedon, Maurissa Tancharoen",
  "Clark Gregg, Ming-Na Wen, Chloe Bennet, Elizabeth Henstridge",
  "The opening titles borrow from the era of each mission, including noir and vintage science fiction.",
  "https://en.wikipedia.org/wiki/Agents_of_S.H.I.E.L.D._season_7"
 ],
 "73": [
  "Daimon teaches ethics and Ana runs an auction house. When the siblings’ mother begins showing disturbing signs at a psychiatric hospital, their separate encounters with the supernatural lead back to the same family history.",
  "Paul Zbyszewski",
  "Tom Austen, Sydney Lemmon, Elizabeth Marvel, Robert Wisdom",
  "Listen to the switches in tone when Victoria speaks to different members of her family.",
  "https://en.wikipedia.org/wiki/Helstrom_(TV_series)"
 ],
 "74": [
  "Wanda and Vision want to fit in with the neighbours in Westview. A surprise dinner, a talent show and other sitcom rituals get stranger as the couple’s little suburb moves through decades of television.",
  "Jac Schaeffer",
  "Elizabeth Olsen, Paul Bettany, Teyonah Parris, Kathryn Hahn",
  "Pay attention to the commercials between scenes. The products change with the decade, but a few faces keep returning.",
  "https://en.wikipedia.org/wiki/WandaVision"
 ],
 "75": [
  "Sam Wilson is weighing the responsibility behind Captain America’s shield while Bucky Barnes works through an unfinished list. A group called the Flag Smashers gives the two men a reason to travel together.",
  "Malcolm Spellman",
  "Anthony Mackie, Sebastian Stan, Wyatt Russell, Erin Kellyman",
  "Notice who gets to hold the shield in public and what people expect from them.",
  "https://en.wikipedia.org/wiki/The_Falcon_and_the_Winter_Soldier"
 ],
 "76": [
  "A version of Loki who escaped New York in 2012 finds himself under arrest for disrupting time. Agent Mobius offers him a peculiar job investigating someone who thinks much like he does.",
  "Michael Waldron",
  "Tom Hiddleston, Owen Wilson, Sophia Di Martino, Gugu Mbatha-Raw",
  "Look at the paper forms, desk lamps and dated monitors inside an agency that can visit any era.",
  "https://en.wikipedia.org/wiki/Loki_season_1"
 ],
 "77": [
  "On the run after Civil War, Natasha receives a package that leads her back to Yelena. A mission against the Red Room forces both women to revisit a childhood spent under cover.",
  "Cate Shortland",
  "Scarlett Johansson, Florence Pugh, David Harbour, Rachel Weisz",
  "Watch how Yelena copies Natasha’s landing pose and turns a familiar superhero image into a family joke.",
  "https://en.wikipedia.org/wiki/Black_Widow_(2021_film)"
 ],
 "78": [
  "The Watcher introduces alternate histories in which a single decision changes an entire adventure. The first follows Peggy Carter into a wartime experiment that was originally meant for Steve Rogers.",
  "A. C. Bradley",
  "Jeffrey Wright, Hayley Atwell, Chadwick Boseman",
  "Look for familiar shots from the films with a different character standing at the centre.",
  "https://en.wikipedia.org/wiki/What_If...%3F_season_1"
 ],
 "79": [
  "Shaun parks cars in San Francisco with his best friend Katy. A fight on their morning bus exposes years of secret training and sends him to Macau to warn his sister about their father’s plans.",
  "Destin Daniel Cretton",
  "Simu Liu, Awkwafina, Meng’er Zhang, Tony Leung Chiu-wai",
  "Compare the circular movements of the opening duel with the cramped, improvisational fighting on the bus.",
  "https://en.wikipedia.org/wiki/Shang-Chi_and_the_Legend_of_the_Ten_Rings"
 ],
 "80": [
  "Ten immortal protectors have lived among humans for thousands of years. When creatures known as Deviants reappear, Sersi and her companions must find the others and ask why their ancient mission has resumed.",
  "Chloé Zhao",
  "Gemma Chan, Richard Madden, Kumail Nanjiani, Salma Hayek",
  "Look for the repeated golden patterns linking the Eternals’ powers, clothing and spacecraft across different centuries.",
  "https://en.wikipedia.org/wiki/Eternals_(film)"
 ],
 "81": [
  "Clint Barton plans to spend Christmas with his children until a familiar costume resurfaces in New York. An enthusiastic young archer named Kate Bishop has just attracted the attention of the Tracksuit Mafia.",
  "Jonathan Igla",
  "Jeremy Renner, Hailee Steinfeld, Alaqua Cox, Vera Farmiga",
  "Notice when the soundtrack drops away to put you on Clint’s side of a conversation.",
  "https://en.wikipedia.org/wiki/Hawkeye_(miniseries)"
 ],
 "82": [
  "A school visit to a genetics lab leaves Peter Parker with extraordinary reflexes and a new way to get around Queens. While Peter tests his limits, Norman Osborn takes a gamble in his own laboratory.",
  "Sam Raimi",
  "Tobey Maguire, Kirsten Dunst, Willem Dafoe, James Franco",
  "Listen for Norman’s changes of voice when he faces a mirror and begins talking to himself.",
  "https://en.wikipedia.org/wiki/Spider-Man_(2002_film)"
 ],
 "83": [
  "Peter is falling behind on rent, classes and promises to Mary Jane. A promising encounter with physicist Otto Octavius turns dangerous when the scientist unveils a fusion experiment and four mechanical arms.",
  "Sam Raimi",
  "Tobey Maguire, Kirsten Dunst, Alfred Molina, James Franco",
  "Watch the four mechanical claws respond independently, especially when Octavius appears to be thinking aloud.",
  "https://en.wikipedia.org/wiki/Spider-Man_2"
 ],
 "84": [
  "New York loves Spider-Man, and Peter is beginning to enjoy the attention. A strange black substance changes his suit just as Harry Osborn and a man made of sand give him fresh reasons to be angry.",
  "Sam Raimi",
  "Tobey Maguire, Kirsten Dunst, James Franco, Thomas Haden Church",
  "Look at how Flint Marko tries to pick up a locket while learning to hold his shape.",
  "https://en.wikipedia.org/wiki/Spider-Man_3"
 ],
 "85": [
  "A briefcase left by his father sends Peter Parker to Oscorp and the laboratory of Dr Curt Connors. Peter’s search for answers brings him closer to Gwen Stacy and into the path of a dangerous experiment.",
  "Marc Webb",
  "Andrew Garfield, Emma Stone, Rhys Ifans, Denis Leary",
  "Watch Peter build and test his mechanical web shooters using bits of technology he finds at Oscorp.",
  "https://en.wikipedia.org/wiki/The_Amazing_Spider-Man_(film)"
 ],
 "86": [
  "Graduation leaves Peter and Gwen facing decisions about their future. Meanwhile, a lonely engineer at Oscorp has a life-changing accident, and Peter’s childhood friend Harry returns to New York with an urgent request.",
  "Marc Webb",
  "Andrew Garfield, Emma Stone, Jamie Foxx, Dane DeHaan",
  "Listen for the voices in Electro’s score during the confrontation in Times Square.",
  "https://en.wikipedia.org/wiki/The_Amazing_Spider-Man_2"
 ],
 "87": [
  "Reporter Eddie Brock loses his job after challenging a powerful biotech executive. A second chance to investigate the Life Foundation leaves him sharing his body with an opinionated alien and an alarming new appetite.",
  "Ruben Fleischer",
  "Tom Hardy, Michelle Williams, Riz Ahmed",
  "Watch Eddie head for the restaurant’s lobster tank. Tom Hardy suggested the idea after seeing the set.",
  "https://en.wikipedia.org/wiki/Venom_(2018_film)"
 ],
 "88": [
  "Eddie Brock and Venom can barely agree on breakfast when an imprisoned serial killer requests an interview. Their uneasy living arrangement faces a much bigger problem when a new symbiote emerges.",
  "Andy Serkis",
  "Tom Hardy, Woody Harrelson, Naomie Harris, Michelle Williams",
  "Watch the breakfast scene for the way Venom uses several kitchen utensils at once.",
  "https://en.wikipedia.org/wiki/Venom:_Let_There_Be_Carnage"
 ],
 "89": [
  "Teenage reporter Betty Brant joins the Daily Bugle as Spider-Man becomes a fixture on the news. These short broadcasts show how Peter’s classmates and the public encounter the story.",
  "",
  "Angourie Rice, J. K. Simmons",
  "Listen for the moment Jameson interrupts Betty as she tries to explain what Peter is like in person.",
  "https://en.wikipedia.org/wiki/The_Daily_Bugle_(web_series)"
 ],
 "90": [
  "When everyone learns who Spider-Man is, even a college application becomes a problem for Peter and his friends. He asks Doctor Strange for a spell that might give them their privacy back.",
  "Jon Watts",
  "Tom Holland, Zendaya, Benedict Cumberbatch, Jacob Batalon",
  "Follow the geometry of the Mirror Dimension chase and see how Peter’s classroom skills come in handy.",
  "https://en.wikipedia.org/wiki/Spider-Man:_No_Way_Home"
 ],
 "91": [
  "Michael Morbius has spent his career searching for a treatment for the blood disorder he shares with his childhood friend Milo. A breakthrough involving vampire bats leaves Michael with a frightening new hunger.",
  "Daniel Espinosa",
  "Jared Leto, Matt Smith, Adria Arjona",
  "Watch how coloured trails and ripples turn the sounds Michael hears into a map of the room.",
  "https://en.wikipedia.org/wiki/Morbius_(film)"
 ],
 "92": [
  "Brooklyn teenager Miles Morales has barely settled into a new school when a spider bite upends his life. A collision between dimensions brings him a most unexpected set of teachers.",
  "Bob Persichetti, Peter Ramsey, Rodney Rothman",
  "Shameik Moore, Jake Johnson, Hailee Steinfeld",
  "Look for the comic lettering that gives away what Miles is thinking when he can barely speak.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Into_the_Spider-Verse"
 ],
 "93": [
  "Peter Porker is ready for a quiet lunch when Doctor Crawdaddy interrupts. The cartoon pig has to contend with a mad scientist and the very real possibility of losing his hot dog.",
  "Miguel Jiron",
  "John Mulaney, Aaron LaPlante",
  "Keep an eye on the hot dog as the action gets increasingly ridiculous around it.",
  "https://en.wikipedia.org/wiki/Spider-Ham:_Caught_in_a_Ham"
 ],
 "94": [
  "A visit from Gwen Stacy introduces Miles to a society of Spider-People who police the multiverse. Their leader has firm ideas about what every Spider-Man must endure, and Miles has questions.",
  "Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",
  "Shameik Moore, Hailee Steinfeld, Oscar Isaac, Jason Schwartzman",
  "Watch the watercolour backgrounds in Gwen’s world shift with the mood of a conversation.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Across_the_Spider-Verse"
 ],
 "95": [
  "After a demanding day of school and patrols, Miles wants a quiet evening at home. In his bedroom, the pressures he has kept to himself begin to take unsettling forms.",
  "Jarelle Dampier",
  "Shameik Moore, Brian Tyree Henry",
  "Listen to the sounds of the room as Miles’s familiar surroundings start to feel strange.",
  "https://en.wikipedia.org/wiki/The_Spider_Within:_A_Spider-Verse_Story"
 ],
 "96": [
  "New York paramedic Cassie Webb starts seeing emergencies before they happen. A vision on a train puts her in the path of three teenage girls and a stranger determined to find them.",
  "S. J. Clarkson",
  "Dakota Johnson, Sydney Sweeney, Isabela Merced, Celeste O’Connor",
  "Notice which details change each time Cassie experiences a possible version of the same event.",
  "https://en.wikipedia.org/wiki/Madame_Web_(film)"
 ],
 "97": [
  "Eddie Brock and Venom are fugitives again. A cross-country trip takes a dangerous turn when a military unit and a creature from beyond Earth start tracking the unlikely travelling companions.",
  "Kelly Marcel",
  "Tom Hardy, Chiwetel Ejiofor, Juno Temple",
  "Look for the different ways Venom moves as he tries out some distinctly nonhuman hosts.",
  "https://en.wikipedia.org/wiki/Venom:_The_Last_Dance"
 ],
 "98": [
  "Sergei Kravinoff grows up under a crime boss who believes compassion is a weakness. Years later, a threat to his brother drags the gifted hunter back into his father’s world.",
  "J. C. Chandor",
  "Aaron Taylor-Johnson, Ariana DeBose, Fred Hechinger, Russell Crowe",
  "Listen for the distant sounds Sergei picks out long before the camera reveals their source.",
  "https://en.wikipedia.org/wiki/Kraven_the_Hunter_(film)"
 ],
 "99": [
  "A runaway called Rogue meets a travelling fighter with metal claws. Their search for safety takes them to a school where Professor Xavier teaches young mutants how to live with their abilities.",
  "Bryan Singer",
  "Hugh Jackman, Anna Paquin, Patrick Stewart, Ian McKellen",
  "Pay attention to the precautions Rogue takes before even an ordinary moment of physical contact.",
  "https://en.wikipedia.org/wiki/X-Men_(film)"
 ],
 "100": [
  "An attack on the US president puts Xavier’s students in danger. As a military commander targets the school, Wolverine sees a chance to learn who turned his skeleton into a weapon.",
  "Bryan Singer",
  "Hugh Jackman, Patrick Stewart, Halle Berry, Ian McKellen",
  "Follow Nightcrawler through the White House by listening for the sound that punctuates each jump.",
  "https://en.wikipedia.org/wiki/X2_(film)"
 ],
 "101": [
  "A company offers mutants a way to give up their powers. The announcement divides Xavier’s students and sparks a public fight over who gets to decide what counts as a cure.",
  "Brett Ratner",
  "Hugh Jackman, Halle Berry, Ian McKellen, Famke Janssen",
  "Compare Rogue’s reaction to the proposed treatment with Storm’s, keeping their very different powers in mind.",
  "https://en.wikipedia.org/wiki/X-Men:_The_Last_Stand"
 ],
 "102": [
  "Brothers Logan and Victor have spent generations fighting side by side. Their paths begin to diverge when a military officer recruits them for a covert unit of mutants.",
  "Gavin Hood",
  "Hugh Jackman, Liev Schreiber, Danny Huston",
  "Track the brothers’ changing uniforms in the opening montage as entire wars pass in a few cuts.",
  "https://en.wikipedia.org/wiki/X-Men_Origins:_Wolverine"
 ],
 "103": [
  "In 1962, a telepath studying mutation and a man hunting a Nazi war criminal find a common enemy. Charles Xavier and Erik Lehnsherr begin recruiting young mutants as the Cold War escalates.",
  "Matthew Vaughn",
  "James McAvoy, Michael Fassbender, Jennifer Lawrence, Rose Byrne",
  "Watch the small metal objects Erik handles before the film shows what he can do on a much larger scale.",
  "https://en.wikipedia.org/wiki/X-Men:_First_Class"
 ],
 "104": [
  "A man Logan once saved invites him to Japan with an extraordinary offer. A dispute over the family’s future soon leaves Logan protecting an heiress while his own healing powers falter.",
  "James Mangold",
  "Hugh Jackman, Tao Okamoto, Rila Fukushima, Hiroyuki Sanada",
  "During the bullet train sequence, watch how Logan uses the rush of air to time his movements.",
  "https://en.wikipedia.org/wiki/The_Wolverine_(film)"
 ],
 "105": [
  "Machines called Sentinels are hunting mutants into extinction. The survivors send Wolverine’s consciousness back to 1973, where he must persuade two estranged friends to help prevent the catastrophe.",
  "Bryan Singer",
  "Hugh Jackman, James McAvoy, Michael Fassbender, Jennifer Lawrence",
  "Notice how much Quicksilver can rearrange in a kitchen while a single song plays.",
  "https://en.wikipedia.org/wiki/X-Men:_Days_of_Future_Past"
 ],
 "106": [
  "An ancient mutant awakens in the 1980s and sets out to recruit four followers. At Xavier’s school, a new generation is still learning to control the powers it may soon need.",
  "Bryan Singer",
  "James McAvoy, Michael Fassbender, Jennifer Lawrence, Oscar Isaac",
  "Watch how each recruit’s introduction reveals what Apocalypse can offer that person in particular.",
  "https://en.wikipedia.org/wiki/X-Men:_Apocalypse"
 ],
 "107": [
  "A rescue in orbit exposes Jean Grey to a powerful cosmic force. Back at the school, she begins to question what she remembers about childhood and what Charles has kept from her.",
  "Simon Kinberg",
  "Sophie Turner, James McAvoy, Michael Fassbender, Jessica Chastain",
  "During the shuttle rescue, follow the instructions Charles gives from Earth and the risks his team can see in orbit.",
  "https://en.wikipedia.org/wiki/Dark_Phoenix_(film)"
 ],
 "108": [
  "After a disaster at home, Dani Moonstar wakes up in a remote hospital with four other young mutants. Their doctor promises safety, but the patients start encountering things they know from their nightmares.",
  "Josh Boone",
  "Blu Hunt, Maisie Williams, Anya Taylor-Joy, Charlie Heaton",
  "Follow the security cameras through the corridors and notice how rarely the teenagers have any privacy.",
  "https://en.wikipedia.org/wiki/The_New_Mutants_(film)"
 ],
 "109": [
  "Reed Richards takes a team into orbit to study a cosmic storm. Unexpected changes follow everyone back to Earth, and Reed’s best friend Ben wants to know when he can go home looking like himself.",
  "Tim Story",
  "Ioan Gruffudd, Jessica Alba, Chris Evans, Michael Chiklis",
  "Notice how much effort Ben has to put into everyday tasks once his hands turn to stone.",
  "https://en.wikipedia.org/wiki/Fantastic_Four_(2005_film)"
 ],
 "110": [
  "Reed and Sue are trying to get married when strange weather and enormous craters start appearing around the globe. A gleaming figure on a flying board links the disturbances.",
  "Tim Story",
  "Ioan Gruffudd, Jessica Alba, Chris Evans, Michael Chiklis",
  "Watch Johnny’s confidence change during a chase that takes the Human Torch far beyond his usual altitude.",
  "https://en.wikipedia.org/wiki/Fantastic_Four:_Rise_of_the_Silver_Surfer"
 ],
 "111": [
  "A homemade teleportation project earns young Reed Richards a place at the Baxter Foundation. The scientists there have their sights set on an expedition to a place they call Planet Zero.",
  "Josh Trank",
  "Miles Teller, Kate Mara, Michael B. Jordan, Jamie Bell",
  "Compare the rough machinery of Reed’s childhood experiment with the huge device built at the foundation.",
  "https://en.wikipedia.org/wiki/Fantastic_Four_(2015_film)"
 ],
 "112": [
  "Blade walks in daylight and hunts vampires after dark. When a doctor named Karen Jenson gets caught in his fight, she discovers a hidden society on the verge of a power struggle.",
  "Stephen Norrington",
  "Wesley Snipes, N’Bushe Wright, Stephen Dorff, Kris Kristofferson",
  "Watch the nightclub crowd in the opening scene to see who senses danger first.",
  "https://en.wikipedia.org/wiki/Blade_(1998_film)"
 ],
 "113": [
  "A new breed of predator hunts vampires and humans alike. To track the creatures through Prague, Blade must work with an elite vampire squad originally trained to kill him.",
  "Guillermo del Toro",
  "Wesley Snipes, Kris Kristofferson, Ron Perlman, Leonor Varela",
  "Look at the way light picks out the edges of the hunters’ armour in the underground passages.",
  "https://en.wikipedia.org/wiki/Blade_II"
 ],
 "114": [
  "A public frame-up puts the authorities on Blade’s trail. Two younger vampire hunters offer their help as an enemy from the oldest stories about vampires returns to the world.",
  "David S. Goyer",
  "Wesley Snipes, Jessica Biel, Ryan Reynolds, Dominic Purcell",
  "Notice when Abigail starts her music and how it sets the pace of her fights.",
  "https://en.wikipedia.org/wiki/Blade:_Trinity"
 ],
 "115": [
  "Blind lawyer Matt Murdock spends his nights patrolling Hell’s Kitchen as Daredevil. A chance meeting with Elektra brings his private life dangerously close to his pursuit of a crime boss.",
  "Mark Steven Johnson",
  "Ben Affleck, Jennifer Garner, Michael Clarke Duncan, Colin Farrell",
  "Watch how the film uses falling rain to show the shapes Matt can hear.",
  "https://en.wikipedia.org/wiki/Daredevil_(film)"
 ],
 "116": [
  "Elektra takes a job on a quiet island and befriends a father and daughter living nearby. When the Hand comes looking for them, she has to reconsider the assignment.",
  "Rob Bowman",
  "Jennifer Garner, Goran Višnjić, Kirsten Prout, Will Yun Lee",
  "Look for the small gestures that suggest how closely Abby has been studying Elektra.",
  "https://en.wikipedia.org/wiki/Elektra_(2005_film)"
 ],
 "117": [
  "London museum worker Steven Grant keeps waking up in places he cannot remember visiting. A stranger’s voice and a mysterious Egyptian artefact offer clues to the life he shares with Marc Spector.",
  "Jeremy Slater",
  "Oscar Isaac, May Calamawy, Ethan Hawke, F. Murray Abraham",
  "Notice how Oscar Isaac changes his posture and rhythm of speech when the perspective switches.",
  "https://en.wikipedia.org/wiki/Moon_Knight_(miniseries)"
 ],
 "118": [
  "A teenager who can cross between universes lands in New York with a monster on her trail. Stephen Strange recognises her from a dream and sets out to learn who wants her power.",
  "Sam Raimi",
  "Benedict Cumberbatch, Xochitl Gomez, Elizabeth Olsen, Benedict Wong",
  "During the rapid trip across universes, look for a world where even human bodies turn into paint.",
  "https://en.wikipedia.org/wiki/Doctor_Strange_in_the_Multiverse_of_Madness"
 ],
 "119": [
  "Jersey City teenager Kamala Khan is building a Captain Marvel costume for a fan convention. An heirloom from her grandmother gives her a new power and a reason to investigate her family history.",
  "Bisha K. Ali",
  "Iman Vellani, Matt Lintz, Yasmeen Fletcher, Zenobia Shroff",
  "Look at the walls and shop signs around Kamala when her friends send her messages.",
  "https://en.wikipedia.org/wiki/Ms._Marvel_(miniseries)"
 ],
 "120": [
  "Thor’s search for a quieter life is interrupted by Gorr, who has sworn to destroy the gods. In New Asgard, Thor encounters an old friend wielding a very familiar hammer.",
  "Taika Waititi",
  "Chris Hemsworth, Natalie Portman, Christian Bale, Tessa Thompson",
  "Watch the colours drain from the screen as Thor’s party approaches the Shadow Realm.",
  "https://en.wikipedia.org/wiki/Thor:_Love_and_Thunder"
 ],
 "121": [
  "Baby Groot explores the limits of life outside a flowerpot. In five miniature adventures, he makes an unexpected discovery under a stone, follows a mysterious trail and attempts a family art project.",
  "Kirsten Lepore",
  "Vin Diesel, Bradley Cooper",
  "Notice what goes missing around the ship as Groot gathers supplies for his masterpiece.",
  "https://en.wikipedia.org/wiki/I_Am_Groot#Season_1_(2022)"
 ],
 "122": [
  "Jennifer Walters is a lawyer trying to build her career when an accident gives her the ability to Hulk out. Her new speciality brings clients with superpowers straight to her desk.",
  "Jessica Gao",
  "Tatiana Maslany, Ginger Gonzaga, Jameela Jamil, Mark Ruffalo",
  "Listen for the moments when Jen interrupts the action to give you her own version of events.",
  "https://en.wikipedia.org/wiki/She-Hulk:_Attorney_at_Law"
 ],
 "123": [
  "At the estate of a celebrated monster hunter, rivals gather to compete for a powerful relic. They must enter a maze after dark, where one hunter has a secret reason for joining the chase.",
  "Michael Giacchino",
  "Gael García Bernal, Laura Donnelly, Harriet Sansom Harris",
  "In the original black-and-white edition, look for the single object that glows a vivid red.",
  "https://en.wikipedia.org/wiki/Werewolf_by_Night_(TV_special)"
 ],
 "124": [
  "Wakanda faces growing demands for access to vibranium while the royal family mourns. A discovery on the ocean floor brings Queen Ramonda and Shuri into contact with another nation protecting its secrets.",
  "Ryan Coogler",
  "Letitia Wright, Angela Bassett, Tenoch Huerta Mejía, Danai Gurira",
  "Listen to how the music and voices change as the story moves beneath the water.",
  "https://en.wikipedia.org/wiki/Black_Panther:_Wakanda_Forever"
 ],
 "125": [
  "Peter Quill is missing the comforts of home at Christmas. Mantis and Drax take a trip to Earth to find the one present they think could cheer him up, a Hollywood actor.",
  "James Gunn",
  "Pom Klementieff, Dave Bautista, Chris Pratt, Kevin Bacon",
  "Listen to the opening band’s lyrics for clues about how the residents of Knowhere understand Santa.",
  "https://en.wikipedia.org/wiki/The_Guardians_of_the_Galaxy_Holiday_Special"
 ],
 "126": [
  "Cassie Lang builds a device to send signals into the Quantum Realm. When a signal comes back, three generations of her family find themselves stranded in a civilisation Janet remembers all too well.",
  "Peyton Reed",
  "Paul Rudd, Evangeline Lilly, Kathryn Newton, Michelle Pfeiffer",
  "Try to pick out which parts of the city are buildings and which seem to be alive.",
  "https://en.wikipedia.org/wiki/Ant-Man_and_the_Wasp:_Quantumania"
 ],
 "127": [
  "The Guardians have made a home on Knowhere when an attack leaves Rocket in urgent need of help. To save their friend, the team has to trace the experiments that shaped his childhood.",
  "James Gunn",
  "Bradley Cooper, Chris Pratt, Zoe Saldaña, Chukwudi Iwuji",
  "Notice how the opening song follows Rocket through the neighbourhood and introduces the team from his perspective.",
  "https://en.wikipedia.org/wiki/Guardians_of_the_Galaxy_Vol._3"
 ],
 "128": [
  "Nick Fury returns to Earth to investigate a rebellion among the Skrulls. With his old ally Talos, he tries to determine which people in positions of power have been replaced by impostors.",
  "Kyle Bradstreet",
  "Samuel L. Jackson, Ben Mendelsohn, Kingsley Ben-Adir, Olivia Colman",
  "Watch how old friends use the details of shared memories to test each other’s identities.",
  "https://en.wikipedia.org/wiki/Secret_Invasion_(miniseries)"
 ],
 "129": [
  "Baby Groot’s next five adventures involve an alien hatchling, a snowy landscape and a passing ice cream spaceship. Even a cosmic observer takes an interest in what this tiny tree gets up to.",
  "Kirsten Lepore",
  "Vin Diesel, Jeffrey Wright",
  "Listen for the Watcher’s usually measured narration to change as Groot goes about his business.",
  "https://en.wikipedia.org/wiki/I_Am_Groot#Season_2_(2023)"
 ],
 "130": [
  "Loki is slipping between different moments in the history of the Time Variance Authority. While Mobius seeks help from a resourceful technician, the growing number of timelines threatens to overwhelm the agency.",
  "Michael Waldron",
  "Tom Hiddleston, Owen Wilson, Sophia Di Martino, Ke Huy Quan",
  "Look around the repair workshop for the elaborate machinery behind the TVA’s deceptively simple gadgets.",
  "https://en.wikipedia.org/wiki/Loki_season_2"
 ],
 "131": [
  "Carol Danvers, Monica Rambeau and Kamala Khan start trading places whenever their powers interact. An investigation into damaged jump points turns into a crash course in working together across enormous distances.",
  "Nia DaCosta",
  "Brie Larson, Teyonah Parris, Iman Vellani, Zawe Ashton",
  "Track who is fighting whom each time a superhero suddenly appears in the Khan family living room.",
  "https://en.wikipedia.org/wiki/The_Marvels"
 ],
 "132": [
  "The Watcher opens nine more windows into alternate histories. A detective investigates a case on Xandar, Captain Carter takes on a new mission and a young Mohawk woman named Kahhori discovers an extraordinary world.",
  "A. C. Bradley",
  "Jeffrey Wright, Hayley Atwell, Devery Jacobs, Cate Blanchett",
  "Listen to the language in Kahhori’s episode and notice whose perspective guides the story.",
  "https://en.wikipedia.org/wiki/What_If...%3F_season_2"
 ],
 "133": [
  "Maya Lopez returns to Oklahoma with enemies from New York on her trail. Back among her Choctaw relatives, she has to decide how much of Wilson Fisk’s influence she wants to keep.",
  "Marion Dayre, Amy Rardin",
  "Alaqua Cox, Chaske Spencer, Devery Jacobs, Vincent D’Onofrio",
  "Listen for the soundtrack falling away as action shifts into Maya’s point of view.",
  "https://en.wikipedia.org/wiki/Echo_(miniseries)"
 ],
 "134": [
  "A teenager called Jubilee draws the attention of giant robots that hunt mutants. Her new friends at Xavier’s school are already divided over how to protect people who fear them.",
  "Mark Edward Edens, Sidney Iwanter, Eric Lewald",
  "Alyson Court, Norm Spencer, Cal Dodd, Lenore Zann",
  "Follow Jubilee through the first mission and see who takes time to explain the rules to her.",
  "https://en.wikipedia.org/wiki/X-Men:_The_Animated_Series"
 ],
 "135": [
  "The X-Men are trying to keep Xavier’s school together without their usual leader. As the search for a missing mutant turns dangerous, an old adversary arrives with a surprising claim.",
  "Beau DeMayo",
  "Ray Chase, Jennifer Hale, Alison Sealy-Smith, Cal Dodd",
  "Check the opening credits each week for changes to the team roster and flashes of earlier adventures.",
  "https://en.wikipedia.org/wiki/X-Men_%2797_season_1"
 ],
 "136": [
  "In this Apple Vision Pro experience, the Watcher pulls you into a series of alternate realities. You learn spells and use Infinity Stones as you encounter familiar faces in unfamiliar roles.",
  "Dave Bushore",
  "",
  "Watch how the story uses your hands to carry a spell from your room into another world.",
  "https://en.wikipedia.org/wiki/What_If...%3F_(TV_series)#What_If...%3F_%E2%80%93_An_Immersive_Story"
 ],
 "137": [
  "Mercenary Wade Wilson takes a chance on an experimental treatment after a cancer diagnosis. He comes out of it with a remarkable ability to heal and a score to settle with Ajax.",
  "Tim Miller",
  "Ryan Reynolds, Morena Baccarin, Ed Skrein",
  "Count how often Wade interrupts his own freeway ambush to fill you in on the past.",
  "https://en.wikipedia.org/wiki/Deadpool_(film)"
 ],
 "138": [
  "Wade Wilson spots a mugging and ducks into a phone booth to change into his Deadpool suit. Getting dressed turns out to be the toughest part of the rescue.",
  "David Leitch",
  "Ryan Reynolds, Stan Lee",
  "Look beyond the phone booth for signs of the movie this short originally played alongside.",
  "https://en.wikipedia.org/wiki/No_Good_Deed_(2017_film)"
 ],
 "139": [
  "In 2029, a weary Logan drives a limousine to pay for Charles Xavier’s care. A stranger asks him to escort a young mutant named Laura across the country, with armed pursuers close behind.",
  "James Mangold",
  "Hugh Jackman, Patrick Stewart, Dafne Keen",
  "Notice how much effort simple tasks cost Logan before he even has to fight.",
  "https://en.wikipedia.org/wiki/Logan_(film)"
 ],
 "140": [
  "A soldier from the future has his sights set on Russell, a teenager with explosive powers. Wade Wilson decides the boy deserves a second chance and recruits a decidedly unconventional rescue team.",
  "David Leitch",
  "Ryan Reynolds, Josh Brolin, Julian Dennison, Zazie Beetz",
  "Keep an eye on the edges of the frame whenever Domino puts her luck to work.",
  "https://en.wikipedia.org/wiki/Deadpool_2"
 ],
 "141": [
  "The Time Variance Authority brings Wade Wilson some alarming news about his world. His plan to save it requires a Wolverine from another reality, and this one wants very little to do with Wade.",
  "Shawn Levy",
  "Ryan Reynolds, Hugh Jackman, Emma Corrin, Matthew Macfadyen",
  "Watch how long Jackman can hold a silence while Reynolds fills every available second.",
  "https://en.wikipedia.org/wiki/Deadpool_%26_Wolverine"
 ],
 "142": [
  "Agatha Harkness needs a coven to reach the legendary Witches’ Road and reclaim her magic. Her most enthusiastic recruit is a mysterious teenager whose name she cannot hear.",
  "Jac Schaeffer",
  "Kathryn Hahn, Joe Locke, Patti LuPone, Aubrey Plaza",
  "Listen for changes in the ballad as different witches bring their own histories to the tune.",
  "https://en.wikipedia.org/wiki/Agatha_All_Along"
 ],
 "143": [
  "The Watcher surveys a last set of unusual realities. One puts the Avengers inside giant machines to battle monsters, while another sends Agatha Harkness to work in Hollywood’s golden age.",
  "A. C. Bradley",
  "Jeffrey Wright, Anthony Mackie, Mark Ruffalo, Kathryn Hahn",
  "Compare the scale of the opening monster battle with the choreography of Agatha’s musical numbers.",
  "https://en.wikipedia.org/wiki/What_If...%3F_season_3"
 ],
 "144": [
  "Peter Parker is just getting used to swinging through New York when Norman Osborn takes an interest in his talents. In this timeline, the young hero’s first big opportunity comes from Oscorp.",
  "Jeff Trammell",
  "Hudson Thames, Colman Domingo, Grace Song, Zeno Robinson",
  "Look at Peter’s homemade equipment before Oscorp enters the picture and starts offering upgrades.",
  "https://en.wikipedia.org/wiki/Your_Friendly_Neighborhood_Spider-Man"
 ],
 "145": [
  "President Ross invites Sam Wilson to the White House during negotiations over a rare metal. When the meeting erupts into chaos, Captain America and Joaquin Torres follow a trail that leads far beyond Washington.",
  "Julius Onah",
  "Anthony Mackie, Harrison Ford, Danny Ramirez, Carl Lumbly",
  "Watch how Sam combines the shield and his wings to change direction in midair.",
  "https://en.wikipedia.org/wiki/Captain_America:_Brave_New_World"
 ],
 "146": [
  "Matt Murdock tries to build a life around his legal practice as Wilson Fisk campaigns for mayor. Both men say they want a safer New York, and both have pasts that could derail those plans.",
  "Dario Scardapane, Matt Corman, Chris Ord",
  "Charlie Cox, Vincent D’Onofrio, Margarita Levieva, Deborah Ann Woll",
  "Listen to New Yorkers speaking directly to the camera about who they trust to protect them.",
  "https://en.wikipedia.org/wiki/Daredevil:_Born_Again_season_1"
 ],
 "147": [
  "Yelena Belova arrives at a remote facility for what should be a routine assignment. The other operatives she finds there have orders of their own and precious little reason to trust one another.",
  "Jake Schreier",
  "Florence Pugh, Sebastian Stan, Wyatt Russell, Lewis Pullman",
  "Notice who first treats the bewildered man named Bob as someone worth listening to.",
  "https://en.wikipedia.org/wiki/Thunderbolts*"
 ],
 "148": [
  "Back home in Chicago, Riri Williams needs money to keep building her latest suit. A job with Parker Robbins introduces the young engineer to a kind of power her tools cannot explain.",
  "Chinaka Hodge",
  "Dominique Thorne, Anthony Ramos, Lyric Ross",
  "Look for the everyday materials Riri repurposes when she has to improvise away from the MIT labs.",
  "https://en.wikipedia.org/wiki/Ironheart_(miniseries)"
 ],
 "149": [
  "The Fantastic Four are already celebrities on a futuristic version of 1960s Earth. When the Silver Surfer announces that Galactus is coming, the family must work out how to protect an entire planet.",
  "Matt Shakman",
  "Pedro Pascal, Vanessa Kirby, Ebon Moss-Bachrach, Joseph Quinn",
  "Look for the same space-age design ideas in the family kitchen and aboard their spacecraft.",
  "https://en.wikipedia.org/wiki/The_Fantastic_Four:_First_Steps"
 ],
 "150": [
  "Across centuries, Wakandan agents venture abroad to recover missing vibranium objects. Their assignments bring them into contact with pirates, warriors and entire societies that know very little about Wakanda.",
  "Todd Harris",
  "Winnie Harlow, Cress Williams, Jona Xiao",
  "Track the changing uses of vibranium from one era to the next, starting in ancient Crete.",
  "https://en.wikipedia.org/wiki/Eyes_of_Wakanda"
 ],
 "151": [
  "Years after a zombie outbreak, Kamala Khan, Kate Bishop and Riri Williams survive together in New York. An unusual discovery gives them a reason to risk leaving their shelter.",
  "Bryan Andrews, Zeb Wells",
  "Iman Vellani, Hailee Steinfeld, Dominique Thorne",
  "Notice how quickly a familiar hero’s signature ability becomes a problem for the survivors.",
  "https://en.wikipedia.org/wiki/Marvel_Zombies_(TV_series)"
 ],
 "152": [
  "Simon Williams dreams of playing his favourite superhero in a Hollywood remake. He befriends fellow actor Trevor Slattery while hiding a secret that could ruin his career before the audition.",
  "Destin Daniel Cretton, Andrew Guest",
  "Yahya Abdul-Mateen II, Ben Kingsley, X Mayo",
  "Watch Simon and Trevor rehearse together and see how quickly the roles of teacher and student switch.",
  "https://en.wikipedia.org/wiki/Wonder_Man_(TV_series)"
 ],
 "153": [
  "Mayor Fisk’s task force is hunting masked vigilantes across New York. Matt Murdock needs allies to fight back, but everyone who helps Daredevil risks becoming a target themselves.",
  "Dario Scardapane, Matt Corman, Chris Ord",
  "Charlie Cox, Vincent D’Onofrio, Deborah Ann Woll, Margarita Levieva",
  "Follow Karen Page’s work behind the scenes as Matt tries to organise resistance on the streets.",
  "https://en.wikipedia.org/wiki/Daredevil:_Born_Again_season_2"
 ],
 "154": [
  "Frank Castle has tried to leave the Punisher behind, but memories of his past still intrude on his daily life. Crime boss Ma Gnucci threatens his fragile attempt at peace.",
  "Reinaldo Marcus Green",
  "Jon Bernthal, Judith Light, Jason R. Moore, Deborah Ann Woll",
  "Watch how Frank reacts to everyday reminders of his family while trying to move forward.",
  "https://en.wikipedia.org/wiki/The_Punisher:_One_Last_Kill"
 ],
 "155": [
  "The X-Men are stranded in different eras, from ancient Egypt to a distant future. Bishop and Forge set out to bring their scattered friends home as Apocalypse looms over the team.",
  "Beau DeMayo",
  "Ray Chase, Jennifer Hale, Alison Sealy-Smith, Cal Dodd",
  "Compare what the two groups learn about Apocalypse by encountering his world thousands of years apart.",
  "https://en.wikipedia.org/wiki/X-Men_%2797_season_2"
 ],
 "156": [
  "Peter Parker has devoted nearly every waking hour to protecting New York. When his own abilities begin to change, the hero who has managed alone for years needs answers about what is happening to him.",
  "Destin Daniel Cretton",
  "Tom Holland, Zendaya, Jacob Batalon, Sadie Sink",
  "Watch how Peter’s daily patrol routine changes as his senses become harder to manage.",
  "https://en.wikipedia.org/wiki/Spider-Man:_Brand_New_Day"
 ],
 "157": [
  "Vision seeks clues to his identity by talking to the artificial minds inside his own programming. A bounty on his head forces him out of hiding with an unexpected travelling companion.",
  "Terry Matalas",
  "Paul Bettany, James Spader, Ruaridh Mollica",
  "Listen for the different ways the voices in Vision’s programming describe his past.",
  "https://en.wikipedia.org/wiki/VisionQuest"
 ],
 "158": [
  "A strange experiment yanks Howard out of his apartment on Duckworld and drops him in Cleveland. Rock singer Beverly Switzler takes him in while a lab assistant tries to work out how to send him home.",
  "Willard Huyck",
  "Lea Thompson, Tim Robbins, Jeffrey Jones",
  "Scan Howard’s apartment in the opening scene for the duck versions of everyday Earth objects.",
  "https://en.wikipedia.org/wiki/Howard_the_Duck_(film)"
 ],
 "159": [
  "Former detective Frank Castle has spent years dismantling organised crime from a hideout beneath the city. When a rival gang kidnaps the children of mob families, his enemies need his help.",
  "Mark Goldblatt",
  "Dolph Lundgren, Louis Gossett Jr., Jeroen Krabbé, Kim Miyori",
  "Look closely at Frank’s throwing knives for the skull emblem usually found on his chest.",
  "https://en.wikipedia.org/wiki/The_Punisher_(1989_film)"
 ],
 "160": [
  "A wartime experiment turns Steve Rogers into Captain America and pits him against the Red Skull. Decades later, Steve wakes from the ice to find his old enemy still influential and the American president in danger.",
  "Albert Pyun",
  "Matt Salinger, Scott Paulin, Ronny Cox",
  "Follow the scientist who links the Red Skull’s childhood in Italy to Steve’s transformation in America.",
  "https://en.wikipedia.org/wiki/Captain_America_(1990_film)"
 ],
 "161": [
  "A laboratory accident brings out a frightening side of scientist Bruce Banner. As Betty Ross tries to understand his transformations, Bruce’s estranged father returns with unsettling knowledge of his son’s childhood.",
  "Ang Lee",
  "Eric Bana, Jennifer Connelly, Nick Nolte, Sam Elliott",
  "Watch the screen break into moving comic panels that show several reactions at once.",
  "https://en.wikipedia.org/wiki/Hulk_(film)"
 ],
 "162": [
  "Frank Castle’s last undercover assignment brings a powerful businessman’s anger down on his family. With little prospect of help from his former colleagues, Frank begins to study Howard Saint’s inner circle.",
  "Jonathan Hensleigh",
  "Thomas Jane, John Travolta, Will Patton, Rebecca Romijn-Stamos",
  "Pay attention to how Frank’s new neighbours slowly draw him into their shared apartment life.",
  "https://en.wikipedia.org/wiki/The_Punisher_(2004_film)"
 ],
 "163": [
  "Years after making a desperate bargain to save his father, stunt rider Johnny Blaze learns that Mephistopheles has come to collect. His new assignment is to track down a demon called Blackheart.",
  "Mark Steven Johnson",
  "Nicolas Cage, Eva Mendes, Wes Bentley, Sam Elliott",
  "Compare the crowd’s view of Johnny’s spectacular jumps with the private cost of his bargain.",
  "https://en.wikipedia.org/wiki/Ghost_Rider_(2007_film)"
 ],
 "164": [
  "A raid on a mob operation goes terribly wrong for Frank Castle. With a family now in danger and a new enemy calling himself Jigsaw, Frank must confront the consequences of his methods.",
  "Lexi Alexander",
  "Ray Stevenson, Dominic West, Julie Benz, Colin Salmon",
  "Look for pools of intense green, red and blue that divide the city into distinct territories.",
  "https://en.wikipedia.org/wiki/Punisher:_War_Zone"
 ],
 "165": [
  "Johnny Blaze has gone into hiding in Eastern Europe to keep the Rider under control. A monk offers him a way out of his curse if he can protect a boy named Danny.",
  "Mark Neveldine, Brian Taylor",
  "Nicolas Cage, Idris Elba, Violante Placido, Ciarán Hinds",
  "Notice what happens to the machinery the Rider touches, especially the vehicles he commandeers.",
  "https://en.wikipedia.org/wiki/Ghost_Rider:_Spirit_of_Vengeance"
 ],
 "166": [
  "Psychiatrist Stephen Strange starts sharing the nightmares of a patient named Clea Lake. A stranger carrying a familiar symbol believes the doctor could inherit a dangerous responsibility for protecting Earth.",
  "Philip DeGuere",
  "Peter Hooten, Jessica Walter, John Mills, Clyde Kusatsu",
  "Compare the design on Strange’s ring with the mark on Thomas Lindmer’s calling card.",
  "https://en.wikipedia.org/wiki/Dr._Strange_(1978_film)"
 ],
 "167": [
  "Steve Rogers is a travelling artist and former Marine whose father worked for the government. An attack brings Steve into contact with an experimental serum and a chance to carry on his father’s work.",
  "Rod Holcomb",
  "Reb Brown, Len Birman, Heather Menzies",
  "Watch Steve sketch his idea of a hero before he gets the costume and motorcycle.",
  "https://en.wikipedia.org/wiki/Captain_America_(1979_film)"
 ],
 "168": [
  "Steve Rogers investigates a missing scientist whose research can speed up ageing. A man calling himself General Miguel intends to use that discovery to hold an entire American city to ransom.",
  "Ivan Nagy",
  "Reb Brown, Christopher Lee, Connie Sellecca, Len Birman",
  "Watch how an ordinary portrait sitting leads Steve to his first case of the film.",
  "https://en.wikipedia.org/wiki/Captain_America_II:_Death_Too_Soon"
 ],
 "169": [
  "David Banner is close to finishing a machine that might prevent his transformations. His former student Donald Blake arrives with a remarkable discovery of his own, a hammer that can summon a Viking warrior.",
  "Nicholas Corea",
  "Bill Bixby, Lou Ferrigno, Steve Levitt, Eric Allan Kramer",
  "Notice how Donald Blake and Thor argue with each other as two very separate people.",
  "https://en.wikipedia.org/wiki/The_Incredible_Hulk_Returns"
 ],
 "170": [
  "After intervening in an attack on a train, David Banner lands in jail. His lawyer, Matt Murdock, is pursuing a case against crime boss Wilson Fisk and has a secret of his own.",
  "Bill Bixby",
  "Bill Bixby, Lou Ferrigno, Rex Smith, John Rhys-Davies",
  "Look at the improvised black outfit Daredevil wears on his first live-action outing.",
  "https://en.wikipedia.org/wiki/The_Trial_of_the_Incredible_Hulk"
 ],
 "171": [
  "David Banner takes a cleaning job at a genetics laboratory so he can study a scientist’s research after hours. Someone else is interested in the work, and an espionage plot threatens his search for a cure.",
  "Bill Bixby",
  "Bill Bixby, Lou Ferrigno, Elizabeth Gracen, Philip Sterling",
  "Follow the small corrections David leaves overnight and how Dr Pratt figures out someone is helping.",
  "https://en.wikipedia.org/wiki/The_Death_of_the_Incredible_Hulk"
 ],
 "172": [
  "Jubilee and Skin enrol at a school where young mutants can practise using their abilities. Even their dreams offer little privacy once a former colleague of headmistress Emma Frost takes an interest in them.",
  "Jack Sholder",
  "Finola Hughes, Matt Frewer, Jeremy Ratchford, Heather McComb",
  "Compare Emma Frost and Sean Cassidy’s teaching styles as the new students test their powers.",
  "https://en.wikipedia.org/wiki/Generation_X_(film)"
 ],
 "173": [
  "Retired spy Nick Fury has found peace in the Yukon until his old agency comes calling. A new generation of Hydra leaders is threatening Manhattan and knows precisely which old grudges to exploit.",
  "Rod Hardy",
  "David Hasselhoff, Lisa Rinna, Sandra Hess, Neil Roberts",
  "Watch how quickly Fury and Val slip back into old habits when they work together.",
  "https://en.wikipedia.org/wiki/Nick_Fury:_Agent_of_S.H.I.E.L.D._(film)"
 ],
 "174": [
  "David Haller has spent years trying to make sense of voices and visions. A meeting with another patient named Syd opens up a new possibility about his mind and the people trying to control it.",
  "Noah Hawley",
  "Dan Stevens, Rachel Keller, Aubrey Plaza, Jean Smart",
  "Notice when a change in colour or music gives away a shift in David’s perception.",
  "https://en.wikipedia.org/wiki/Legion_(TV_series)"
 ],
 "175": [
  "Reed Strucker has made a career prosecuting mutants. When his own children reveal extraordinary abilities, he and his wife Caitlin must ask an underground network of mutants to help their family escape.",
  "Matt Nix",
  "Stephen Moyer, Amy Acker, Natalie Alyn Lind, Percy Hynes White",
  "Track the different ways Lauren and Andy use their powers when the family is under pressure.",
  "https://en.wikipedia.org/wiki/The_Gifted_(American_TV_series)"
 ]
};
const heroInfo = {
 "11": [
  "Natasha spends part of her childhood in Ohio, where a team of undercover operatives plays the part of a family. After years of training in the Red Room, she gets an unexpected way out when a S.H.I.E.L.D. agent sent after her offers her a job.",
  "Yelena Belova remembers their time as sisters differently, forcing Natasha to reconsider what their childhood cover story meant.",
  "Scarlett Johansson",
  "https://marvelcinematicuniverse.fandom.com/wiki/Black_Widow",
  "https://en.wikipedia.org/wiki/Natasha_Romanoff_(Marvel_Cinematic_Universe)"
 ],
 "12": [
  "Peter balances patrols in Queens with academic decathlon practice at Midtown. When weapons made from salvaged alien technology start turning up in his neighbourhood, he has to chase a lead while his classmates prepare for a competition in Washington.",
  "Ned Leeds helps Peter investigate alien technology while trying to keep the most exciting secret he’s ever learned.",
  "Tom Holland",
  "https://marvelcinematicuniverse.fandom.com/wiki/Spider-Man",
  "https://en.wikipedia.org/wiki/Peter_Parker_(Marvel_Cinematic_Universe)"
 ],
 "13": [
  "A raid on Jotunheim puts Asgard’s fragile peace with the Frost Giants at risk. Odin sends Thor to Earth, where an astrophysicist in New Mexico is recording unusual storms. To her research team, the stranger who falls from the sky could explain years of data.",
  "Jane Foster takes Thor’s stories seriously enough to test them against her research, giving him a friend during his exile.",
  "Chris Hemsworth",
  "https://marvelcinematicuniverse.fandom.com/wiki/Thor",
  "https://en.wikipedia.org/wiki/Thor_(Marvel_Cinematic_Universe)"
 ],
 "14": [
  "Bucky serves with the 107th Infantry Regiment before joining the Howling Commandos during the Second World War. Decades of Hydra conditioning leave him with extraordinary combat skills and little say in how he uses them. Recovering his own memories becomes an act of resistance.",
  "Steve Rogers remembers the friend who protected him in Brooklyn, even when Bucky struggles to recognise that version of himself.",
  "Sebastian Stan",
  "https://marvelcinematicuniverse.fandom.com/wiki/Winter_Soldier",
  "https://en.wikipedia.org/wiki/Bucky_Barnes_(Marvel_Cinematic_Universe)"
 ],
 "15": [
  "Sam grew up in a Louisiana fishing family and tested a prototype wingsuit in Air Force rescue missions. After leaving the service, he helps veterans talk through their experiences. Both jobs call for the same instinct to notice when someone needs a hand.",
  "Steve Rogers meets Sam on a morning run in Washington and discovers someone who understands the difficulty of coming home.",
  "Anthony Mackie",
  "https://marvelcinematicuniverse.fandom.com/wiki/Falcon",
  "https://en.wikipedia.org/wiki/Sam_Wilson_(Marvel_Cinematic_Universe)"
 ],
 "16": [
  "Steve keeps trying to enlist despite repeated medical rejections. Dr Abraham Erskine gives him a chance through Project Rebirth, but his first assignment as Captain America is selling war bonds. A report about missing soldiers in Italy gives him a reason to leave the stage.",
  "Peggy Carter takes Steve’s plan to rescue the missing soldiers seriously and helps him get behind enemy lines.",
  "Chris Evans",
  "https://marvelcinematicuniverse.fandom.com/wiki/Steve_Rogers",
  "https://en.wikipedia.org/wiki/Steve_Rogers_(Marvel_Cinematic_Universe)"
 ],
 "17": [
  "An experiment tied to the super soldier programme exposes Bruce to gamma radiation. He spends time treating patients in Kolkata while trying to stay out of sight. When the Tesseract goes missing, its radiation signature makes Bruce precisely the scientist S.H.I.E.L.D. needs.",
  "Natasha Romanoff seeks out Bruce for his scientific expertise, giving him a reason to risk coming out of hiding.",
  "Edward Norton, Mark Ruffalo",
  "https://marvelcinematicuniverse.fandom.com/wiki/Hulk",
  "https://en.wikipedia.org/wiki/Bruce_Banner_(Marvel_Cinematic_Universe)"
 ],
 "18": [
  "Peter grows up aboard a Ravager ship under Yondu’s watch. On Morag, he recovers an orb from a ruined temple and decides to sell it himself. Yondu responds by putting a price on Peter’s head.",
  "Yondu taught Peter the tricks of the salvage trade and takes it personally when Peter uses them against him.",
  "Chris Pratt",
  "https://marvelcinematicuniverse.fandom.com/wiki/Star-Lord",
  "https://en.wikipedia.org/wiki/Peter_Quill_(Marvel_Cinematic_Universe)"
 ],
 "20": [
  "On Xandar, Rocket spots a bounty on Peter Quill and sends Groot after him. Gamora gets in the way, and the job lands them all in the Kyln. A prison full of spare parts gives Rocket a chance to show what he can build.",
  "Rocket hears whole conversations in Groot’s three familiar words, although even he struggles to get Groot to follow a plan.",
  "Bradley Cooper (Rocket), Vin Diesel (Groot)",
  "https://marvelcinematicuniverse.fandom.com/wiki/Rocket_Raccoon",
  "https://en.wikipedia.org/wiki/Rocket_(Marvel_Cinematic_Universe)"
 ],
 "21": [
  "Drax arrives at the Kyln determined to find Ronan, the warlord who attacked his family. A new prisoner with ties to Ronan catches his attention. Peter Quill has to persuade Drax that keeping a potential enemy close could help him reach his target.",
  "Mantis can sense the grief behind Drax’s jokes, even when his expression gives the rest of the team few clues.",
  "Dave Bautista",
  "https://marvelcinematicuniverse.fandom.com/wiki/Drax_the_Destroyer",
  "https://en.wikipedia.org/wiki/Drax_(Marvel_Cinematic_Universe)"
 ],
 "22": [
  "Mantis grows up on Ego’s planet, where she uses her abilities to help him sleep. Meeting the Guardians brings a social puzzle. She can tell exactly what someone is feeling but has very little practice deciding which feelings are best kept private.",
  "Drax speaks so plainly that Mantis rarely has to guess what he means, making him an unexpectedly reassuring friend.",
  "Pom Klementieff",
  "https://marvelcinematicuniverse.fandom.com/wiki/Mantis",
  "https://en.wikipedia.org/wiki/Mantis_(Marvel_Cinematic_Universe)"
 ],
 "23": [
  "Every time Nebula lost a training bout to her sister, Thanos replaced part of her body with machinery. By the time he sends her to help Ronan recover an orb, she has learned to treat even a family reunion as a contest.",
  "Gamora remembers being forced to fight for survival, while Nebula remembers how much she wanted her sister on her side.",
  "Karen Gillan",
  "https://marvelcinematicuniverse.fandom.com/wiki/Nebula",
  "https://en.wikipedia.org/wiki/Nebula_(Marvel_Cinematic_Universe)"
 ],
 "24": [
  "A man who recovered from a spinal injury points Strange towards Kamar-Taj. The Ancient One introduces him to dimensions he can barely comprehend. His extraordinary memory helps him race through the library, where a few missing pages turn out to matter more than entire books.",
  "Wong guards the library and makes sure Strange understands the risks that come with his appetite for shortcuts.",
  "Benedict Cumberbatch",
  "https://marvelcinematicuniverse.fandom.com/wiki/Doctor_Strange",
  "https://en.wikipedia.org/wiki/Stephen_Strange_(Marvel_Cinematic_Universe)"
 ],
 "26": [
  "Ultron commissions a vibranium body for himself. Tony Stark and Bruce Banner have a different use for it, drawing on the surviving code of Tony’s assistant J.A.R.V.I.S. The being who wakes up has to decide for himself what deserves protecting.",
  "Wanda’s company gives Vision room to explore ordinary human rituals, including the surprisingly complicated business of cooking dinner.",
  "Paul Bettany",
  "https://marvelcinematicuniverse.fandom.com/wiki/Vision",
  "https://en.wikipedia.org/wiki/Vision_(Marvel_Cinematic_Universe)"
 ],
 "27": [
  "In Sokovia, Wanda and her twin Pietro practise English by watching American sitcoms with their parents. Years later, the twins volunteer for experiments involving a mysterious sceptre. Those evenings in front of the television help explain why particular images of home mean so much to Wanda.",
  "Pietro remembers the same childhood, including two terrifying days beside an unexploded missile bearing the Stark name.",
  "Elizabeth Olsen",
  "https://marvelcinematicuniverse.fandom.com/wiki/Scarlet_Witch",
  "https://en.wikipedia.org/wiki/Wanda_Maximoff_(Marvel_Cinematic_Universe)"
 ],
 "28": [
  "T’Challa has already served as the Black Panther when he faces the challenge of becoming king. A stolen Wakandan artefact turns up for sale in South Korea, drawing him into a pursuit that tests how far his protection should extend.",
  "Nakia’s work beyond Wakanda’s borders gives her firsthand reasons to challenge T’Challa about who deserves the country’s help.",
  "Chadwick Boseman",
  "https://marvelcinematicuniverse.fandom.com/wiki/Black_Panther",
  "https://en.wikipedia.org/wiki/T%27Challa_(Marvel_Cinematic_Universe)"
 ],
 "29": [
  "In her Wakandan laboratory, Shuri designs a suit that absorbs the force of an impact and can release it later. Her favourite way to demonstrate the upgrade is to let her brother hit it. She also takes her inventions into the field by remote control.",
  "T’Challa trusts his younger sister with his safety, even when he suspects she is recording the demonstration for a laugh.",
  "Letitia Wright",
  "https://marvelcinematicuniverse.fandom.com/wiki/Shuri",
  "https://en.wikipedia.org/wiki/Shuri_(Marvel_Cinematic_Universe)"
 ],
 "31": [
  "Tony grows up in the shadow of his father Howard, whose weapons business he eventually runs. In a cave in Afghanistan, Tony and fellow prisoner Ho Yinsen shrink an arc reactor to power the device keeping shrapnel away from Tony’s heart.",
  "Pepper Potts knows how Stark Industries works and what Tony overlooks, which makes her a natural choice to run it.",
  "Robert Downey Jr.",
  "https://marvelcinematicuniverse.fandom.com/wiki/Iron_Man",
  "https://en.wikipedia.org/wiki/Tony_Stark_(Marvel_Cinematic_Universe)"
 ],
 "32": [
  "Rhodey’s job as Air Force liaison to Stark Industries gets complicated when a mysterious suit of armour crosses paths with military jets. He recognises the pilot’s handiwork long before the public does. Soon his superiors want him to secure the technology for them.",
  "Tony trusts Rhodey with his secrets, which makes it especially difficult when military orders put the two friends at odds.",
  "Terrence Howard, Don Cheadle",
  "https://marvelcinematicuniverse.fandom.com/wiki/War_Machine",
  "https://en.wikipedia.org/wiki/James_Rhodes_(Marvel_Cinematic_Universe)"
 ],
 "52": [
  "On the Kree world of Hala, Carol answers to Vers and trains with a military unit called Starforce. A mission goes wrong, leaving her stranded in Los Angeles in 1995. The longer she spends on Earth, the more familiar her surroundings seem.",
  "Fellow pilot Maria Rambeau remembers Carol’s life before Starforce and can fill in gaps that official records leave open.",
  "Brie Larson",
  "https://marvelcinematicuniverse.fandom.com/wiki/Captain_Marvel",
  "https://en.wikipedia.org/wiki/Carol_Danvers_(Marvel_Cinematic_Universe)"
 ]
};
const redditNotes = {
 "1": [
  "A rewatch prompted one fan to give Pepper, Rhodey, Yinsen and Coulson some of the credit for making Tony’s first outing so memorable.",
  "https://www.reddit.com/r/marvelstudios/comments/1trm6wh/rewatching_iron_man_2008_makes_me_realize_how/"
 ],
 "2": [
  "One viewer picked the chase in Brazil for its double bind. Bruce has to outrun his pursuers while keeping his heart rate down.",
  "https://www.reddit.com/r/marvelstudios/comments/1w1braw/the_incredible_hulk_2008_chase_scene/"
 ],
 "3": [
  "Asked for an overlooked scene, a commenter picked the Senate hearing for the contrast between Tony’s confidence and Justin Hammer’s nerves.",
  "https://www.reddit.com/r/ironman/comments/1jtqtw1"
 ],
 "5": [
  "Several viewers singled out the tension between Odin and his sons. One credited Kenneth Branagh’s Shakespearean approach for giving that rivalry such staying power.",
  "https://www.reddit.com/r/marvelstudios/comments/1nhp7o7"
 ],
 "7": [
  "In the anniversary discussion, viewers pointed to the grenade drill as a way to understand Steve’s courage long before the serum.",
  "https://www.reddit.com/r/marvelstudios/comments/hvmb6h"
 ],
 "8": [
  "One fan loved how the Avengers bounce off each other but thought Steve seemed surprisingly stiff compared with his solo appearances.",
  "https://www.reddit.com/r/marvelstudios/comments/nexnwf/avengers_2012_aged_very_well_except_i_think_it/"
 ],
 "10": [
  "In a debate about Tony’s best appearance, a case for this film rested on how often he has to improvise without his armour.",
  "https://www.reddit.com/r/marvelstudios/comments/m5xd8p"
 ],
 "12": [
  "One viewer returning to the opening episodes found Coulson and May surprisingly reserved around each other, especially compared with their easy rapport in later seasons.",
  "https://www.reddit.com/r/shield/comments/sl0cea/rewatching_season_1_noticed_how_coulson_and_may/"
 ],
 "13": [
  "Asked to name something they enjoyed here, one viewer gave Loki the credit. They felt he practically takes over his brother’s film.",
  "https://www.reddit.com/r/marvelstudios/comments/s5z9ex"
 ],
 "16": [
  "A fan arguing for this as Marvel’s best film praised the spy story and singled out the tight confines of the elevator fight.",
  "https://www.reddit.com/r/marvelstudios/comments/1sd2qvi/captain_america_the_winter_soldier_is_the_best/"
 ],
 "18": [
  "One fan traced a lifelong favourite song back to this movie. Their pick was Blue Swede’s recording of “Hooked on a Feeling.”",
  "https://www.reddit.com/r/marvelstudios/comments/nim9sa/favorite_song_in_the_guardians_of_the_galaxy/"
 ],
 "20": [
  "A first-time viewer enjoyed seeing how Peggy’s sense of humour changes around Jarvis, Howard and Angie.",
  "https://www.reddit.com/r/marvelstudios/comments/i1exhp"
 ],
 "22": [
  "What makes the corridor fight convincing? One commenter pointed to how exhausted Matt looks long before the fight is over.",
  "https://www.reddit.com/r/TwoBestFriendsPlay/comments/i8r6yb"
 ],
 "23": [
  "The party sequence won over a rewatching fan because the Avengers rarely get time to enjoy one another’s company between missions.",
  "https://www.reddit.com/r/marvelstudios/comments/psz726"
 ],
 "26": [
  "In a discussion about which Marvel film made people laugh the most, one reply put Scott’s first adventure at the top.",
  "https://www.reddit.com/r/marvelstudios/comments/emddep"
 ],
 "28": [
  "One reason viewers found Kilgrave so unnerving was the familiar behaviour behind his extraordinary ability. They recognised the tactics of a controlling ex.",
  "https://www.reddit.com/r/marvelstudios/comments/11nv0n6"
 ],
 "33": [
  "A rewatch thread framed the disagreement as a choice. How much freedom should the Avengers give up in exchange for someone holding them accountable?",
  "https://www.reddit.com/r/marvelstudios/comments/ow3j71"
 ],
 "37": [
  "A discussion about the opening theme turned to the role of Harlem. One viewer felt the neighbourhood had as much presence as a member of the cast.",
  "https://www.reddit.com/r/Defenders/comments/1w0j46o/can_we_just_take_a_minute_to_appreciate_the_luke/"
 ],
 "38": [
  "When asked to choose between the two Strange films on visuals alone, a viewer picked this one for the first trip through the Mirror Dimension.",
  "https://www.reddit.com/r/marvelstudios/comments/11ek99u"
 ],
 "43": [
  "One reading of the rivalry between Gamora and Nebula focuses on the ordinary thing missing from their childhood. Neither got much chance to simply be a sister.",
  "https://www.reddit.com/r/marvelstudios/comments/dydcly"
 ],
 "44": [
  "Fans defending this film picked out Michael Keaton’s Vulture and a version of Peter whose school problems feel as urgent as his superhero work.",
  "https://www.reddit.com/r/marvelstudios/comments/1yjf1hd/i_do_like_brand_new_day_but_homecoming_is_still/"
 ],
 "45": [
  "Matt and Jessica were a favourite pairing in one thread. Another viewer was just as excited to see Karen, Trish and Foggy share scenes.",
  "https://www.reddit.com/r/Defenders/comments/1x67jg0/what_was_your_favorite_moment_or_character/"
 ],
 "47": [
  "In a debate about Thor’s funniest outings, one fan thought Hemsworth was at his best when Thor had no idea he was being funny.",
  "https://www.reddit.com/r/marvelstudios/comments/vsqr36"
 ],
 "48": [
  "Even a viewer who had reservations about the season picked Frank and Micro’s chemistry as a reason to keep watching.",
  "https://www.reddit.com/r/Defenders/comments/nqsgk7"
 ],
 "51": [
  "In a retrospective discussion, a fan described how costume design, music and Boseman’s performance worked together to make Wakanda feel inhabited.",
  "https://www.reddit.com/r/marvelstudios/comments/lkvbjo"
 ],
 "54": [
  "One rewatch focused on the film’s changing moods. Rocket’s dry humour stood out to the writer because of how much tension surrounds him.",
  "https://www.reddit.com/r/marvelstudios/comments/1jiywoz"
 ],
 "58": [
  "A viewer called this a comfort watch, picking out Hope’s inventive fights and the moments when Scott gets to spend time with Cassie.",
  "https://www.reddit.com/r/marvelstudios/comments/1yljvun/antman_and_the_wasp_is_my_comfort_watch_movie/"
 ],
 "60": [
  "A thread about the season’s best moments drew votes for Karen’s nerve in a conversation with Fisk, alongside Matt’s more physical confrontations.",
  "https://www.reddit.com/r/Daredevil/comments/13363ap"
 ],
 "63": [
  "A rewatch thread singled out Carol and Fury as a double act. One fan loved how their growing trust comes across in the jokes they trade.",
  "https://www.reddit.com/r/marvelstudios/comments/c0rukp"
 ],
 "65": [
  "A reader choosing a favourite Marvel moment focused on how awkward Tony can sound around family. His usual quick answers suddenly desert him.",
  "https://www.reddit.com/r/marvelstudios/comments/1q79u3s/favourite_marvel_scene_of_all_time/"
 ],
 "68": [
  "For a Mysterio fan, the illusion sequence translated the experience of reading his comics especially well. Even the viewer has to question what looks solid.",
  "https://www.reddit.com/r/Spiderman/comments/wctksg"
 ],
 "74": [
  "One fan missed the week between episodes almost as much as the series. Trading theories about each new clue became part of the viewing experience.",
  "https://www.reddit.com/r/marvelstudios/comments/1smtgrb/i_really_miss_the_wandavision_era_of_marvel/"
 ],
 "75": [
  "Several replies picked out Sam and Bucky’s growing friendship as the part of the series they wanted to see more of.",
  "https://www.reddit.com/r/marvelstudios/comments/mxyyvg/what_was_everyones_thoughts_on_the_falcon_and/"
 ],
 "76": [
  "Fans discussing the duo loved how Owen Wilson and Tom Hiddleston trade lines. Beneath the teasing, they saw two people starting to care about one another.",
  "https://www.reddit.com/r/LokiTV/comments/178gle2"
 ],
 "77": [
  "A viewer made a case for Florence Pugh’s performance as a younger sister. Another picked the family dinner as the scene worth revisiting.",
  "https://www.reddit.com/r/marvelstudios/comments/1bgmb62"
 ],
 "78": [
  "When viewers compared stories across the anthology, several returned to the first season’s Doctor Strange episode.",
  "https://www.reddit.com/r/marvelstudios/comments/1hqm0gu/best_what_if_episode/"
 ],
 "79": [
  "Two fights divided the favourites in one discussion. Some chose the cramped bus, while another preferred the almost dance-like meeting in the forest.",
  "https://www.reddit.com/r/marvelstudios/comments/pj5r5n"
 ],
 "80": [
  "Could the Eternals have used a full season? Some fans wanted more time with each member, while others argued that the landscapes deserved a cinema screen.",
  "https://www.reddit.com/r/marvelstudios/comments/zrvsir"
 ],
 "81": [
  "Viewers returning to the show enjoyed both the uneasy partnership between Clint and Kate and the way Kate plays off Yelena.",
  "https://www.reddit.com/r/marvelstudios/comments/18dqwol"
 ],
 "82": [
  "One viewer who revisited all the Spider-Man films came back to the small changes in Tobey Maguire’s delivery as a reason to favour his first outing.",
  "https://www.reddit.com/r/Spiderman/comments/qzo41k/raimis_spiderman_2002_is_the_purest_and_best/"
 ],
 "83": [
  "A fan’s favourite part of the train sequence was the response of ordinary New Yorkers to the person who helps them.",
  "https://www.reddit.com/r/Spiderman/comments/1qng5t5/whats_your_favorite_scene_from_the_tobey_maguire/"
 ],
 "87": [
  "Some commenters thought the jokes felt forced, while others enjoyed the comic timing Tom Hardy found in Eddie’s arguments with Venom.",
  "https://www.reddit.com/r/Spiderman/comments/docg3k"
 ],
 "90": [
  "In a thread on the most moving scenes, viewers kept returning to quieter exchanges, including one in a coffee shop.",
  "https://www.reddit.com/r/Marvel/comments/1wjoqd2/top_3_scene_in_the_mcu_spiderman_nwh_really_got/"
 ],
 "92": [
  "Several responses chose Miles’s leap of faith as the moment when the film’s animation and his confidence finally move in step.",
  "https://www.reddit.com/r/Spiderman/comments/cck6sk"
 ],
 "94": [
  "Commenters following Gwen’s story read the shifts in colour as clues to what she finds difficult to say out loud.",
  "https://www.reddit.com/r/SpiderGwen/comments/16ylwqq"
 ],
 "99": [
  "One viewer thought Jackman came especially close to the comics in his early scenes with Rogue. Logan still seems dangerous even when he offers help.",
  "https://www.reddit.com/r/Wolverine/comments/1vvsrn5/people_who_saw_xmen_1_in_theaters_what_were_your/"
 ],
 "103": [
  "A discussion of Charles and Erik’s closeness drew different readings, from an intense friendship to a relationship with romantic subtext.",
  "https://www.reddit.com/r/xmen/comments/o6ilpb/what_do_you_guys_think_about_professor_x_and/"
 ],
 "105": [
  "One anniversary post singled out two ways the film plays with time, from Quicksilver’s Pentagon sequence to the cutting between past and future.",
  "https://www.reddit.com/r/MarvelatFox/comments/1cyplau"
 ],
 "112": [
  "Fans revisiting the club opening years later remembered how quickly it sets the mood. A rewatch even turned up unsettling background clues on the way in.",
  "https://www.reddit.com/r/horror/comments/1vy4xa5/blade_1998_gave_us_the_best_opening_scene_of_all/"
 ],
 "117": [
  "One viewer singled out episode five for the way Oscar Isaac makes Steven and Marc feel like two distinct scene partners.",
  "https://www.reddit.com/r/MoonKnight/comments/ufir5e"
 ],
 "118": [
  "Some viewers approached the film as a Sam Raimi horror picture. That made his sudden camera moves and visual tricks a particular pleasure.",
  "https://www.reddit.com/r/horror/comments/14l3go0"
 ],
 "119": [
  "A first-time viewer credited Iman Vellani and the attention given to Kamala’s family, faith and community for making this coming-of-age story feel personal.",
  "https://www.reddit.com/r/marvelstudios/comments/1xdmcrr/road_to_avengers_doomsday_ms_marvel/"
 ],
 "120": [
  "A viewer who warmed to the film on a rewatch still felt the jokes competed with Christian Bale’s genuinely frightening performance.",
  "https://www.reddit.com/r/marvelstudios/comments/1vq4gcv/thor_love_and_thunder_is_honestly_an_awesome/"
 ],
 "121": [
  "The five shorts drew different reactions. A few viewers enjoyed spending time with Baby Groot again, while one found the movement surprisingly stiff.",
  "https://www.reddit.com/r/MarvelStudiosSpoilers/comments/wkqfbl"
 ],
 "122": [
  "When early footage showed Jen addressing the audience, replies welcomed the idea and expressed confidence in Tatiana Maslany’s comic timing.",
  "https://www.reddit.com/r/marvelstudios/comments/wckyx4"
 ],
 "123": [
  "One viewer recommended starting with the monochrome cut for anyone who loves the atmosphere of early monster films.",
  "https://www.reddit.com/r/marvelstudios/comments/1asy40b"
 ],
 "124": [
  "A commenter chose Shuri when asked which character grew most in a single film. They appreciated that she was allowed to be angry as she grieved.",
  "https://www.reddit.com/r/marvelstudios/comments/1ir4n66"
 ],
 "125": [
  "A fan of Drax and Mantis credited their odd-couple chemistry for making a holiday errand entertaining enough to carry a whole special.",
  "https://www.reddit.com/r/Marvel/comments/1qa0548/i_really_liked_this_conversation_between_drax_and/"
 ],
 "126": [
  "A fan imagined a version of the film with Luis trying to keep up with instructions from the Quantum Realm. It is a fan rewrite of the story.",
  "https://www.reddit.com/r/marvelstudios/comments/11fs7ko"
 ],
 "127": [
  "For one viewer, Rocket’s choices late in the film carry extra weight if you remember the bounty hunter we first met on Xandar.",
  "https://www.reddit.com/r/marvelstudios/comments/13dzyv2/most_heartwrenching_scene_in_guardians_vol_3/"
 ],
 "128": [
  "Olivia Colman drew particular praise for making Sonya sound perfectly cheerful during some very uncomfortable conversations.",
  "https://www.reddit.com/r/marvelstudios/comments/15b586k"
 ],
 "130": [
  "A viewer singled out the TVA’s offices. Even the furniture and machines seem to belong to a bureaucracy with its own long history.",
  "https://www.reddit.com/r/marvelstudios/comments/17x3skz"
 ],
 "131": [
  "One discussion praised the rhythm between the three leads. Other replies wished Carol had received more room to develop over her appearances.",
  "https://www.reddit.com/r/marvelstudios/comments/1hn7ir9"
 ],
 "133": [
  "Viewers noticed who makes the effort to learn sign language for Maya. That small difference gave them a way to read the relationships around her.",
  "https://www.reddit.com/r/marvelstudios/comments/192wceg"
 ],
 "135": [
  "A viewer who missed the original run still singled out episode five as one they wished they could experience for the first time again.",
  "https://www.reddit.com/r/xmen/comments/1c10fhy"
 ],
 "137": [
  "In a comparison of all three opening sequences, one fan admired the scale of the third film but kept a soft spot for the original credits.",
  "https://www.reddit.com/r/deadpool/comments/1eja4tl"
 ],
 "139": [
  "One reply called it a Western. That reading makes the long journey, exhausted travellers and short spells of shelter worth another look.",
  "https://www.reddit.com/r/MovieSuggestions/comments/x6k292"
 ],
 "141": [
  "Some viewers put Jackman’s performance here alongside his work in Logan. The discussion drew an interesting distinction between their favourite performance and his most accomplished one.",
  "https://www.reddit.com/r/marvelstudios/comments/1fyqlz7/deadpool_wolverine_is_my_favorite_of_hughs/"
 ],
 "142": [
  "While the thread started with plot twists, the conversation kept drifting back to how difficult it was to get the ballad out of your head.",
  "https://www.reddit.com/r/marvelstudios/comments/1hqljml"
 ],
 "144": [
  "A viewer defending the animation liked the way the screen sometimes divides into panels, inviting you to read a scene like a comic.",
  "https://www.reddit.com/r/marvelstudios/comments/1idiybu"
 ],
 "145": [
  "Fans debating Sam’s decision about the serum pointed to what a pilot with his training can already do with a set of wings.",
  "https://www.reddit.com/r/marvelstudios/comments/1gt0gmx"
 ],
 "146": [
  "A commenter read the diner conversation through body language. Matt looks agitated to them, while Fisk seems unusually careful with his words.",
  "https://www.reddit.com/r/Daredevil_Born_Again/comments/1j51xcc"
 ],
 "147": [
  "A fan singled out a glance from Yelena towards Walker. They read sympathy in a moment when they expected her to make a joke.",
  "https://www.reddit.com/r/marvelstudios/comments/1ydru2r/yelenas_reaction_to_hearing_the_truth_is_such_a/"
 ],
 "148": [
  "Before the show aired, one fan wondered what kind of shortcut magic might offer a gifted engineer. It was a prediction about Riri’s choices.",
  "https://www.reddit.com/r/marvelstudios/comments/1l7g81r"
 ],
 "149": [
  "One viewer saw Jack Kirby’s influence in the design of this world, particularly in how its version of the 1960s imagines the future.",
  "https://www.reddit.com/r/marvelstudios/comments/1y98o9z/road_to_avengers_doomsday_the_fantastic_four/"
 ],
 "150": [
  "A discussion about the anthology drew a vote for the story set in Troy. The replies also show just how differently viewers responded to the series as a whole.",
  "https://www.reddit.com/r/Marvel/comments/1o7e4mg"
 ],
 "151": [
  "One viewer enjoyed the inventive uses of Kamala’s powers, even as they wished the later episodes had more time to breathe.",
  "https://www.reddit.com/r/MarvelZombiesReddit/comments/1xnjshs/disney_marvel_zombies_appreciation_post/"
 ],
 "152": [
  "One reviewer found Simon and Trevor’s friendship convincing. A reply took a different view of the show’s pacing and wanted the story to move faster.",
  "https://www.reddit.com/r/marvelstudios/comments/1t7uvez/my_review_of_wonder_man/"
 ],
 "153": [
  "Episode five prompted a discussion about mercy and forgiveness, two ideas one viewer felt were essential to the appeal of Daredevil.",
  "https://www.reddit.com/r/marvelstudios/comments/1tmj52t/ddba_s2e5_is_the_best_daredevil_has_ever_been_on/"
 ],
 "155": [
  "A viewer who loved episode four felt that the later standalone adventures changed the season’s rhythm more than they expected.",
  "https://www.reddit.com/r/Xmen97/comments/1ykq4z1/the_second_half_of_season_2_felt_like_a/"
 ],
 "156": [
  "One contributor ranked this outing near the top of the Spider-Man films for the small details of Peter’s life.",
  "https://www.reddit.com/r/marvelstudios/comments/1xb4zru/where_would_you_rank_brand_new_day_in_all_of_the/"
 ],
 "157": [
  "A thread devoted to the seventh episode singled out Paul Bettany’s acting as the highlight.",
  "https://www.reddit.com/r/visionquest/comments/1xnnp3j/paul_bettany_in_ep_7/"
 ],
 "neb": [
  "A viewer felt that Karen Gillan gets to reveal something new about Nebula with each appearance, particularly in the third Guardians film.",
  "https://www.reddit.com/r/marvelstudios/comments/15fk2lu"
 ],
 "rhodes": [
  "One commenter came to the films with little interest in War Machine and found that Don Cheadle’s timing won them over.",
  "https://www.reddit.com/r/marvelstudios/comments/bvzsfx"
 ],
 "drax": [
  "A fan chose a quiet balcony conversation with Mantis as the moment that best reveals the emotions behind Drax’s blunt jokes.",
  "https://www.reddit.com/r/marvelstudios/comments/drqcnt"
 ]
};
const wikiDetails = {
 "12": [
  "Peter had spent roughly six months experimenting with his powers before Tony visited Queens.",
  "https://drawittoo.com/index.php/2019/07/04/how-to-draw-spider-man-stealth-suit-spider-man-far-from-home-drawing-tutorial/"
 ],
 "14": [
  "The army assigned Barnes to the 107th Infantry Regiment in 1943.",
  "https://drawittoo.com/index.php/2020/06/17/how-to-draw-the-winter-soldier-avengers-drawing-tutorial/"
 ],
 "16": [
  "The Strategic Scientific Reserve was the wartime organisation behind Erskine’s serum programme.",
  "https://drawittoo.com/index.php/2019/05/04/how-to-draw-captain-america-avengers-endgame-drawing-tutorial/"
 ],
 "17": [
  "Banner’s research spans biochemistry, nuclear physics and the study of gamma rays.",
  "https://drawittoo.com/index.php/2019/05/12/how-to-draw-the-hulk-avengers-endgame-drawing-tutorial/"
 ],
 "23": [
  "Nebula belongs to a species called the Luphomoids. Gamora is her sister by adoption.",
  "https://drawittoo.com/index.php/2019/04/21/how-to-draw-nebula-avengers-endgame-drawing-tutorial/"
 ],
 "27": [
  "The twins’ experiments with the sceptre took place under Wolfgang von Strucker in Sokovia.",
  "https://drawittoo.com/index.php/2019/05/01/how-to-draw-scarlet-witch-marvel-cinematic-universe-drawing-tutorial/"
 ],
 "28": [
  "T’Challa is the elder of T’Chaka and Ramonda’s two children. Shuri is his younger sister.",
  "https://drawittoo.com/index.php/2020/09/10/how-to-draw-king-tchalla-black-panther-drawing-tutorial/"
 ],
 "29": [
  "Shuri heads the Wakandan Design Group. Her team works on generations of suits known as Panther Habits.",
  "https://drawittoo.com/index.php/2020/04/22/how-to-draw-shuri-black-panther-drawing-tutorial/"
 ],
 "31": [
  "The name on the factory came first. Howard Stark founded the company that Tony would later run.",
  "https://drawittoo.com/index.php/2019/06/08/how-to-draw-iron-man-mark-85-avengers-endgame-drawing-tutorial/"
 ],
 "32": [
  "When Tony went missing, Rhodey led the rescue effort himself.",
  "https://drawittoo.com/index.php/2019/04/25/how-to-draw-war-machine-avengers-endgame-drawing-tutorial/"
 ]
};

;
// insights.js
// Story pages use the catalogue's existing IDs, including its individual episode ranges.
const characterThreads = {11:77,12:90,13:47,14:75,15:145,16:7,17:2,18:18,
  20:127,21:'drax',22:125,23:'neb',24:38,26:74,27:74,28:51,29:124,31:1,32:'rhodes',52:63};
const creditLabel = (e) => ({
  133:'Head writers',134:'Developed by',144:'Showrunner',136:'Directed by',
  138:'Directed by',154:'Directed by'
})[e.id] || (isShow(e) ? 'Series created by' : 'Directed by');
function isShow(e) {
  return e.kind.includes('TV') || [134,135,144,155].includes(e.id);
}
function wikiLink(url, name) {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;
}
function readings(info, extra = '') {
  return `<div class="sourceGroup"><div class="sourceWords">Further reading <small>External pages may contain spoilers.</small></div><div class="sourceLinks">${wikiLink(info[4], 'Wikipedia')}${extra}</div></div>`;
}
function fandomSearch(e) {
  let q = short(e).replace(/ S\d.*$/, '').replace(/\s*\(.*$/, '');
  let branch = ['ALT ANI','ALT FILM'].includes(e.kind) || e.id >= 158 || [70,89].includes(e.id);
  let url = 'https://' + (branch?'marvel':'marvelcinematicuniverse') + '.fandom.com/wiki/Special:Search?query=' + encodeURIComponent(q);
  return wikiLink(url, 'Find on Fandom');
}
function fanNote(key,term) {
  const thread = redditNotes[key];
  const disclaimer = `<p class="discussionNote">Reddit links open community posts that may include spoilers.</p>`;
  if (!thread) {
    let link='https://www.reddit.com/search/?q='+encodeURIComponent('Marvel "'+term+'" discussion');
    return `<section class="fanText"><h3>Find a conversation</h3><p>Search Reddit for discussions about ${esc(term)}.</p>${wikiLink(link,'Search Reddit')}${disclaimer}</section>`;
  }
  const [text,url] = thread, sub = 'r/'+url.split('/')[4];
  return `<section class="fanText"><div class="fanBy"><span class="threadIcon">${chatIcon()}</span><div><b>${esc(sub)}</b><small>Fan opinion · Paraphrased</small></div></div>
    <p>${esc(text)}</p>${wikiLink(url, 'Read the Reddit thread')}${disclaimer}</section>`;
}
function chatIcon() {
  return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20 12a8 8 0 0 1-8 8 10 10 0 0 1-4-.85L3 21l1.7-5A8 8 0 1 1 20 12Z"/><path d="M8.5 10h7M8.5 14h4"/></svg>';
}
function readTabs(panels, defaultTab=0) {
  return `<div class="dossierTabs" role="group" aria-label="Detail sections">${panels.map(([title],i)=>`<button type="button" data-action="readtab:${i}" aria-controls="dossier${i}" aria-pressed="${defaultTab===i}">${title}</button>`).join('')}</div>${panels.map(([title,html],i)=>`<section id="dossier${i}" class="dossierPanel" aria-label="${title}" ${i===defaultTab?'':'hidden'}>${html}</section>`).join('')}`;
}
function switchReading(i) {
  dialog.querySelectorAll('.dossierTabs button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
  dialog.querySelectorAll('.dossierPanel').forEach((p,n)=>p.hidden=n!==i);
}
function keepTab(key) {
  const current=dialog.querySelector('.dossierTabs [aria-pressed=true]');
  if (!dialog.open || !current || dialog.querySelector('.profileHead')?.dataset.key!==key) return 0;
  return +current.dataset.action.split(':')[1];
}
function quickFact(label,text) {
  return text?`<div class="factLine"><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`:'';
}
function matchingTitles(q) {
  const norm = s=>s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g,"");
  let needle=norm(q);
  return E.filter(e=>[1,2].some(idx=>norm(titleInfo[e.id][idx]).includes(needle)));
}
function creditsLine(label,text) {
  if (!text) return '';
  const people = text.split(/, (?!Jr\.|Sr\.)/g);
  return `<div class="factLine"><dt>${esc(label)}</dt><dd>${people.map(p=>matchingTitles(p).length>1?
    `<button class="nameLink" data-action="filmography:${esc(encodeURIComponent(p))}">${esc(p)}</button>`:esc(p)).join(', ')}</dd></div>`;
}
function filmography(value) {
  let actor=decodeURIComponent(value), results=matchingTitles(actor);
  openDialog(`<div class="eyebrow">Selected credits</div><h2>${esc(actor)}</h2><p>${results.length} entries in this catalogue</p>${results.map(story).join('')}`);
}
function heroFile(i) {
  const [,name,alias,bio,ids]=characters.find(c=>c[0]===i);
  const info=heroInfo[i], [history,connection,playedBy,wiki]=info;
  const key='hero'+i, tab=keepTab(key), watched=ids.filter(n=>done(entry(n))).length;
  let extras=wikiLink(wiki,i===20?'Fandom · Rocket':'Fandom · MCU Wiki');
  if(i===20) extras+=wikiLink('https://en.wikipedia.org/wiki/Groot_(Marvel_Cinematic_Universe)','Wikipedia · Groot')+wikiLink('https://marvelcinematicuniverse.fandom.com/wiki/Groot','Fandom · Groot');
  const lore=wikiDetails[i];
  const overview=`<div class="profileCopy"><h3>Origins</h3><p>${esc(history)}</p><h3>Key relationship</h3><p>${esc(connection)}</p></div>
    ${traitList(i)}${lore?`<div class="spotNote"><b>From the fan wiki</b><p>${esc(lore[0])}</p>${wikiLink(lore[1],'MCU Wiki via Draw It, Too!')}</div>`:''}
    ${readings(info,extras)}`;
  const path=`<h3>Character watch path</h3><p>${watched} of ${ids.length} watched · ${hours(sum(ids.map(entry)))}</p>${bar(watched,ids.length)}${ids.map(n=>story(entry(n))).join('')}`;
  const talk=fanNote(characterThreads[i],name);
  openDialog(`<div class="profileHead isCharacter" data-key="${key}">${img(art(entry(ids[0])),'',false,'scenery')}
    <div class="profilePicture">${img(i===52?'f52':'h'+i, name,false)}</div>
    <div class="profileTitle"><div class="eyebrow">${esc(alias)}</div><h2>${esc(name)}</h2>
      <div class="actorCredit">${i===20?'Voices':'Played by'} · ${esc(playedBy)}</div><p>${esc(bio)}</p>
    </div></div>
    <div class="profileButtons">${btn('Watch path · '+ids.length,'readtab:1','primary')}${btn('Compare characters','versus:'+i)}</div>
    ${readTabs([['Profile',overview],['Watch path',path],['Fan views',talk]],tab)}`);
}
function titleFile(id,initial) {
  const e=entry(id);
  if (!e) return;
  const info=titleInfo[id], [summary,credit,cast,cue]=info;
  const key='film'+id, tab=initial??keepTab(key);
  const featured=spotlights.find(s=>s[0]===id);
  const here=characters.filter(c=>c[4].includes(id));
  const links=e.links.map(entry).filter(Boolean);
  const related=E.filter(y=>y.links.includes(id)&&!e.links.includes(y.id)).slice(0,5);
  const saved=faved(e), watched=done(e), isSeries=isShow(e);
  const pics=galleries[id]?`<h3>Film gallery</h3><div class="stills">${galleries[id].map((a,i)=>`<button aria-label="${esc(a)}" data-action="photo:${id},${i}">${img((id===54?'g':'e')+i,a)}</button>`).join('')}</div>`:'';
  const connected=here.length?`<h3>Character paths</h3><div class="castTrack">${here.map(([n,name])=>`<button data-action="person:${n}">${img(n===52?'f52':'h'+n)}${esc(name)}</button>`).join('')}</div>`:'';
  const overview=`<dl class="storyFacts">${creditsLine(creditLabel(e),credit)}${creditsLine('Cast',cast)}
    ${quickFact('Chapter',C[e.chapter-1].name)}${units(e).length?quickFact('Watch time',Math.round(e.minutes/units(e).length)+' min per '+epLabel(e).toLowerCase()+' on average') : ''}</dl>
    <div class="spotNote"><b>What to watch for</b><p>${esc(cue)}</p></div>${connected}${pics}
    ${readings(info,fandomSearch(e))}`;
  const guidePanel=`${episodePanel(e)}${learningCard(e)}
    ${links.length?'<h3>Before this story</h3>'+links.map(story).join(''):''}
    ${related.length?'<h3>Where it leads</h3>'+related.map(story).join(''):''}
    ${!links.length&&!related.length&&id<175?'<h3>Next in watch order</h3>'+story(entry(id+1)):''}`;
  const talk=fanNote(id,short(e)+" "+e.year);
  const panels=[['Overview',overview],[units(e).length?'Episodes':'Watch guide',guidePanel],[redditNotes[id]?'Fan views':'Discussion',talk]];
  openDialog(`<div class="profileHead" data-key="${key}">${img(art(e),'',false,'scenery')}
    <div class="profilePicture">${cover(e)}</div>
    <div class="profileTitle"><div class="eyebrow">${esc(names[e.kind])}</div><h2>${esc(short(e))}</h2>
      <div class="filmMeta">${esc(e.year)} <i></i> ${fmt(e.minutes)} ${units(e).length?' <i></i> '+units(e).length+' '+epLabel(e).toLowerCase()+'s':''}</div>
      <p>${esc(summary)}</p>
      ${featured?`<a class="playTrailer" href="https://www.youtube.com/watch?v=${featured[3]}" target="_blank" rel="noopener noreferrer">${icon('play')} Watch trailer</a>`:''}
      ${!poster(e)?btn('AI artwork · Credits','nav:credits','link'):''}
    </div></div>
    ${e.mature?'<div class="matureLine">Mature themes · Check your local age rating.</div>':''}
    <div class="profileButtons">${btn(icon('check')+(watched?'Watched · Undo':'Mark watched'),'detailtoggle:'+id,'primary')}${btn(icon(saved?'check':'plus')+(saved?'In my list':'My list'),'detailfavorite:'+id)}</div>
    ${readTabs(panels,tab)}
    ${ratePanel(e)}
    <label for="note">Personal notes</label><textarea id="note" rows="3" maxlength="10000" placeholder="What stood out to you?">${esc(st.notes[id]||'')}</textarea>
    <div class="actions">${btn('Save note','note:'+id,'secondary')}${id>1?btn(icon('left')+' Previous','detail:'+(id-1),'link'):''}${id<175?btn('Next '+icon('right'),'detail:'+(id+1),'link'):''}</div>`);
}
const discussionPicks = [[1,'How much does Tony owe his supporting cast?'],[74,'The week between episodes'],[149,'Tomorrow, as seen from the sixties']];
function fanShelf() {
  return `<section class="discussionShelf">${section('', 'Fan discussions','',btn('View all','nav:discussions','link'))}
  <div class="discussionRow">${discussionPicks.map(([id,title])=>`<button data-action="thread:${id}">${img(art(entry(id)))}<div>
    <small>${chatIcon()} ${esc(short(entry(id)))}</small><b>${esc(title)}</b></div></button>`).join('')}</div></section>`;
}
let fanFilter='All';
function discussionPage() {
  const rows=E.filter(e=>redditNotes[e.id]&&(fanFilter==='All'||(fanFilter==='Series'?isShow(e):!isShow(e))));
  return header('From Reddit','Fan discussions','Selected opinions from individual threads. Open a title to read a fan perspective and find the original discussion.')+
  `<div class="discussControls"><div class="options">${['All','Films & specials','Series'].map((v,n)=>`<button data-action="fanfilter:${n}" aria-pressed="${fanFilter===v}">${v}</button>`).join('')}</div><span>${rows.length} titles</span></div>
  <div class="threadGrid">${rows.map(e=>`<button data-action="thread:${e.id}"><div>${cover(e)}</div><span><small>${esc(e.year)} · ${esc(names[e.kind])}</small><b>${esc(short(e))}</b><em>${esc(redditNotes[e.id][0])}</em></span></button>`).join('')}</div>`;
}
function editorialCredits() {
  return section('','Stories & community','Film and character notes are written for this guide. Wikipedia articles are linked on each overview. Fandom is a community resource. Selected character facts credit MCU Wiki material quoted by Draw It, Too! Individual Reddit views are paraphrased and linked to their original threads. They reflect the writers’ opinions, not a vote or an official explanation.')+
    `<div class="refLinks">${wikiLink('https://en.wikipedia.org/wiki/List_of_Marvel_Cinematic_Universe_films','Wikipedia · MCU films')}${wikiLink('https://marvelcinematicuniverse.fandom.com/wiki/Marvel_Cinematic_Universe_Wiki','MCU Wiki · Fandom')}${wikiLink('https://marvel.fandom.com/wiki/Marvel_Database','Marvel Database · Fandom')}<a href="#discussions" data-page="discussions">Reddit discussions</a></div>`;
}

;
// app.js
"use strict";
const {
  entries: E,
  chapters: C,
  archive: A,
  future: F,
  cuts: U,
  sources: S,
} = window.ATLAS;
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const baseKey =
  "multiverse-atlas-v1@" + location.pathname.replace(/index[.]html$/, "");
let profileInfo = readProfiles(),
  key = profileKey(profileInfo.current);
const defaults = () => ({
  type: "cinema",
  lang: "en",
  protect: true,
  sound: false,
  ratings: {},
  parts: {},
  watched: [],
  favorites: [],
  notes: {},
  route: "modern",
  theme: "red",
  hours: 1,
  secret: false,
  quiz: {},
  dateLog: {},
});
let st = defaults(),
  storageOK = true;
try {
  const x = JSON.parse(
    localStorage.getItem(key) ||
      (profileInfo.current === 0 && location.pathname === "/"
        ? localStorage.getItem("multiverse-atlas-v1")
        : null) ||
      "null",
  );
  if (x) st = { ...st, ...clean(x) };
} catch (e) {
  storageOK = false;
}
function clean(x) {
  const ids = (a) =>
    Array.isArray(a)
      ? [...new Set(a.filter((i) => Number.isInteger(i) && i >= 1 && i <= 175))]
      : [];
  let n = {};
  for (const [k, v] of Object.entries(x.notes || {}))
    if (/^\d+$/.test(k) && typeof v === "string") n[k] = v.slice(0, 10000);
  return {
    ...cleanedExtras(x, E),
    watched: ids(x.watched),
    favorites: ids(x.favorites),
    notes: n,
    route: ["modern", "films", "defenders", "connected", "full"].includes(
      x.route,
    )
      ? x.route
      : "modern",
    lang: x.lang === "hi" ? "hi" : "en",
    protect: x.protect !== false,
    sound: x.sound === true,
    theme: Object.keys(themeNames).includes(x.theme) ? x.theme : "red",
    hours: Math.min(8, Math.max(0.25, Number(x.hours) || 1)),
    secret: x.secret === true,
    quiz: x.quiz && typeof x.quiz === "object" ? x.quiz : {},
    dateLog: x.dateLog && typeof x.dateLog === "object" ? x.dateLog : {},
  };
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(st));
    storageOK = true;
  } catch (e) {
    storageOK = false;
    toast("Local storage unavailable. Export a backup before closing.");
  }
}
const routes = [
  ["films", "MCU films only", (e) => e.kind === "FILM"],
  ["modern", "Modern MCU", (e) => ["FILM", "MCU TV", "SHORT"].includes(e.kind)],
  [
    "defenders",
    "Modern + Defenders",
    (e) => ["FILM", "MCU TV", "SHORT", "DEF TV"].includes(e.kind),
  ],
  ["connected", "Interconnected multiverse", (e) => e.chapter <= 10],
  ["full", "Full timed catalogue", (e) => true],
];
const names = {
  FILM: "MCU film",
  SHORT: "Story short / special",
  "MCU TV": "MCU series",
  "DEF TV": "Defenders TV",
  "LEG TV": "Legacy TV",
  "ALT FILM": "Alternate film",
  "ALT ANI": "Alternate animation",
  EXTRA: "Bonus / promo",
};
const route = (r = st.route) => E.filter(routes.find((x) => x[0] === r)[2]),
  sum = (a) => a.reduce((x, e) => x + e.minutes, 0),
  done = (e) => st.watched.includes(e.id),
  faved = (e) => st.favorites.includes(e.id),
  fmt = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`,
  hours = (m) => (m / 60).toFixed(1) + "h",
  pad = (i) => String(i).padStart(3, "0"),
  entry = (i) => E.find((e) => e.id === +i),
  pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const bar = (a, b) =>
  `<div class="progress" role="progressbar" aria-valuenow="${pct(a, b)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct(a, b)}%"></span></div>`;
const label = (s) => `<span class="tag">${esc(s)}</span>`;
const btn = (text, action, extra = "") =>
  `<button class="${extra || "secondary"}" data-action="${action}">${text}</button>`;
let filter = {
    q: "",
    kind: "all",
    chapter: "all",
    status: "all",
    routeOnly: false,
    page: 1,
  },
  archiveQ = "",
  active = "home",
  lastFocus = null,
  toastTimer;
const dialog = $("#dialog"),
  main = $("#main");
document.body.dataset.theme = st.theme;
document.body.dataset.type = st.type;
function toast(t) {
  if (dialog.open) dialog.append($("#toast"));
  else document.body.append($("#toast"));
  $("#toast").textContent = t;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 3000);
}
const icons = {
  ...v4Icons,
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  play: '<path fill="currentColor" stroke="none" d="M5 3.6Q5 2 6.5 2.9l14 8.1q1.6 1 0 2l-14 8.1Q5 22 5 20.4Z"/>',
  save: '<path d="M5 21V4q0-1 1-1h12q1 0 1 1v17l-7-4.5Z"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.6"/><path d="m16 16 5 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
};
const icon = (k) =>
  `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const tool = (name, title, act, cls = "circle") =>
  `<button class="${cls}" aria-label="${esc(title)}" title="${esc(title)}" data-action="${act}">${icon(name)}</button>`;
const aliases = {
  14: 12,
  17: 12,
  19: 12,
  21: 12,
  24: 12,
  27: 12,
  29: 20,
  30: 12,
  31: 22,
  32: 25,
  34: 12,
  36: 12,
  40: 12,
  50: 12,
  53: 28,
  55: 12,
  57: 37,
  59: 42,
  60: 22,
  61: 49,
  62: 48,
  64: 56,
  66: 12,
  67: 28,
  71: 49,
  72: 12,
  89: 70,
  129: 121,
  130: 76,
  132: 78,
  143: 78,
  153: 146,
  155: 135,
};
const poster = (e) => {
  const n = "p" + (aliases[e.id] || e.id);
  return media.includes(n) ? n : null;
};
const art = (e) =>
  [70, 89].includes(e.id)
    ? "b68"
    : e.id === 136
      ? "b135"
      : media.includes("b" + (aliases[e.id] || e.id))
        ? "b" + (aliases[e.id] || e.id)
        : chapterImages[e.chapter - 1];
const short = (e) => e.title.replace(/ \(\d+ (episodes|clips|shorts).*?\)/, "");
const two = (n) => String(n).padStart(2, "0");
const pageNames = {
  home: "Home",
  watch: "Watch order",
  chapters: "Chapters",
  characters: "Characters",
  map: "Multiverse",
  road: "Doomsday",
  future: "Release calendar",
  archive: "Deep archive",
  vault: "Collector’s vault",
  journey: "My progress",
  list: "My list",
  credits: "Art & credits",
  discussions: "Fan discussions",
  night: "Movie night",
  guide: "Beginner guide",
  compare: "Compare characters",
  trailers: "Trailer room",
  shared: "Shared picks",
};
const pages = Object.keys(pageNames);
let slide = 0,
  branch = 0,
  layout = "grid",
  sort = "order",
  heroTouch = null,
  back = [],
  view = null;
const link = (k) => `<a href="#${k}" data-page="${k}">${pageNames[k]}</a>`;
$("#mast").innerHTML = masthead();
$("#mobileNav").innerHTML = mobileNav();
$(".burger").setAttribute("aria-controls", "more");
$(".burger").setAttribute("aria-expanded", "false");
$("#closeDialog").innerHTML = icon("close");
function menus(id) {
  for (let el of document.querySelectorAll(".dropdown")) {
    el.hidden = el.id !== id || !el.hidden;
    document
      .querySelectorAll('[aria-controls="' + el.id + '"]')
      .forEach((t) => t.setAttribute("aria-expanded", !el.hidden));
  }
}
function go(p) {
  menus();
  if (dialog.open) closeDialog();
  if (location.hash === "#" + p) {
    render();
    window.scrollTo(0, 0);
  } else location.hash = p;
}
function header(k, title, desc) {
  return `<div class="pagehead"><div class="eyebrow">${k}</div><h1>${title}</h1><p>${desc}</p></div>`;
}
function section(k, title, desc = "", right = "") {
  return `<div class="sectionhead"><div><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>${right}</div>`;
}
function rail(title, content, to, id, cls = "") {
  return `<section class="shelf" aria-label="${title}">${section("", title, "", `<div class="controls">${to ? btn("View all", "nav:" + to, "link") : ""}${tool("left", "Previous " + title, "scroll:-" + id)}${tool("right", "Next " + title, "scroll:" + id)}</div>`)}<div id="${id}" class="rail ${cls}">${content}</div></section>`;
}
function chapterCards(a) {
  return a
    .map((c) => {
      const rows = E.filter((e) => e.chapter === c.id),
        n = rows.filter(done).length;
      return `<button class="chapter ch${c.id}" data-action="chapter:${c.id}" aria-label="Chapter ${c.id} ${c.name}, ${n} of ${rows.length} watched">${img(chapterImages[c.id - 1])}<span class="chbody"><small>Chapter ${two(c.id)}</small><b>${esc(c.name)}</b><span class="sub">${rows.length} titles · ${hours(sum(rows))}</span>${bar(n, rows.length)}</span></button>`;
    })
    .join("");
}
function personCard([id, name, alias]) {
  return `<button class="person" data-action="person:${id}">${img(id === 52 ? "f52" : "h" + id)}<span><b>${esc(name)}</b><small>${esc(alias)}</small></span></button>`;
}
function bookmark(e) {
  return `<button class="pin ${faved(e) ? "saved" : ""}" data-action="favorite:${e.id}" aria-label="${faved(e) ? "Remove from" : "Add to"} my list · ${esc(e.title)}" aria-pressed="${faved(e)}">${icon("save")}</button>`;
}
function cover(e) {
  if ([70, 89, 136].includes(e.id))
    return `<span class="fanPoster fp${e.id}"><strong>${e.id === 136 ? "What If…?" : "The Daily Bugle"}<small>${e.id === 136 ? "An immersive story" : e.id === 70 ? "Season one" : "Season two"}</small></strong></span>`;
  return poster(e)
    ? img(poster(e))
    : `<span class="noart">${img(art(e))}<strong>${esc(short(e))}</strong></span>`;
}
function card(e, number = false) {
  return `<article class="movie"><button data-action="detail:${e.id}"><span class="poster">${cover(e)}${st.ratings[e.id] ? `<span class="rated">★ ${st.ratings[e.id]}</span>` : ""}${done(e) ? '<span class="seen">' + icon("check") + " Watched</span>" : ""}</span><b>${number ? "<em>" + pad(e.id) + "</em> " : ""}${esc(short(e))}</b><small>${esc(e.year)} · ${fmt(e.minutes)}${e.mature ? " · Rating check" : ""}</small>${partialLine(e)}</button>${bookmark(e)}</article>`;
}
function dots() {
  return spotlights
    .map(
      ([id], i) =>
        `<button data-action="slide:${i}" aria-label="Show ${esc(entry(id).title)}" aria-pressed="${i === slide}"></button>`,
    )
    .join("");
}
function showSlide(i) {
  slide = (i + spotlights.length) % spotlights.length;
  $(".scene").innerHTML = slides();
  if (window.scrollY > 0 && window.scrollY < innerHeight) window.scrollTo(0, 0);
  document
    .querySelectorAll(".dots button")
    .forEach((b, n) => b.setAttribute("aria-pressed", n === slide));
  document
    .querySelectorAll(".previews button")
    .forEach((b, n) => b.setAttribute("aria-pressed", n === slide));
  $("#count").textContent = two(slide + 1);
}
function roadBanner() {
  return `<section class="promo">${img("bdoom")}<div><div class="eyebrow">Multiverse primer</div><h2>Road to Doomsday</h2><p>Six stories that explain variants, incursions and the worlds on a collision course.</p>${btn("Explore the guide ", "nav:road", "primary")}</div></section>`;
}
function routePage() {
  let a = route(),
    d = a.filter(done),
    rem = a.filter((e) => !done(e)),
    next =
      rem.find((e) => underway(e) && !e.mature) || rem.find((e) => !e.mature);
  return (
    header(
      "Personal atlas",
      "My progress",
      "Select a viewing route and plan at your own pace. Progress carries across routes.",
    ) +
    `<div class="pair"><div class="panel"><div class="eyebrow">${esc(routes.find((r) => r[0] === st.route)[1])}</div><h2>${pct(d.length, a.length)}% complete</h2>${bar(d.length, a.length)}<p>${d.length} of ${a.length} titles · ${hours(sum(a) - timeLeft(a))} watched · ${hours(timeLeft(a))} left</p>
 ${next ? "<h3>Up next</h3>" + story(next) : "<p>No unflagged titles remaining.</p>"}
 <div class="actions">${btn("My route ", "filterroute:" + st.route, "primary")}${btn("Watched titles", "saved:watched")}</div></div>
 <div class="panel"><h3>Watch routes</h3>${routes.map((r) => `<button class="route-option ${st.route === r[0] ? "active" : ""}" data-action="route:${r[0]}"><span>${esc(r[1])}</span><span>${hours(sum(route(r[0])))}</span></button>`).join("")}
 <div class="planner"><label for="daily">Hours per day</label><input id="daily" type="number" min="0.25" max="8" step="0.25" value="${st.hours}"><strong id="days">${Math.ceil(timeLeft(a) / 60 / st.hours)} days</strong></div></div></div>
 <div class="callout">Time estimates assume equal episode lengths within each entry. Up next skips flagged titles. Check local age ratings.</div><div class="actions">${btn("My list", "nav:list")}${btn("Personal notes", "saved:notes")}${btn("Settings & backup", "settings")}</div>`
  );
}
function watch() {
  const options = (id, values, description) =>
    `<select aria-label="${description}" id="${id}">${values.map(([k, v]) => `<option value="${k}" ${(id === "sort" ? sort : filter[id]) === String(k) ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
  return (
    header(
      "175 titles · 11 chapters",
      "Watch order",
      "Follow the numbered path or narrow it down by chapter, format and progress.",
    ) +
    `<div class="chiprow">${btn("All titles", "allroute", !filter.routeOnly ? "chip active" : "chip")}${routes.map((r) => btn(esc(r[1]), "filterroute:" + r[0], filter.routeOnly && st.route === r[0] ? "chip active" : "chip")).join("")}</div><div class="filters"><input id="q" type="search" placeholder="Search the catalogue" aria-label="Search watch order" value="${esc(filter.q)}">
 ${options("kind", [["all", "All formats"], ...Object.entries(names)], "Format")}
 ${options("chapter", [["all", "All chapters"], ...C.map((c) => [c.id, c.id + ". " + c.name])], "Chapter")}
 ${options(
   "status",
   [
     ["all", "Any status"],
     ["unwatched", "Unwatched"],
     ["partial", "In progress"],
     ["rated", "Rated"],
     ["watched", "Watched"],
     ["favorites", "My list"],
     ["notes", "With notes"],
   ],
   "Status",
 )}
 ${options(
   "sort",
   [
     ["order", "Story order"],
     ["year", "Release year"],
     ["short", "Shortest first"],
     ["alpha", "Title A–Z"],
     ["stars", "My top rated"],
   ],
   "Sort order",
 )}</div><div id="tableZone"></div>
 <div class="callout">Some entries are for reference only. Check local age ratings. This fan watch order includes several separate continuities.</div>`
  );
}
function filtered() {
  let q = filter.q.toLowerCase().trim();
  return (filter.routeOnly ? route() : E).filter(
    (e) =>
      (!q || matches(`${e.title} ${e.year} ${e.connection} ${pad(e.id)} ${titleInfo[e.id][1]} ${titleInfo[e.id][2]}`, q)) &&
      (filter.kind === "all" || e.kind === filter.kind) &&
      (filter.chapter === "all" || String(e.chapter) === filter.chapter) &&
      (filter.status === "all" ||
        (filter.status === "watched" && done(e)) ||
        (filter.status === "unwatched" && !done(e)) ||
        (filter.status === "favorites" && faved(e)) ||
        (filter.status === "rated" && st.ratings[e.id]) ||
        (filter.status === "partial" && underway(e)) ||
        (filter.status === "notes" && st.notes[e.id])),
  );
}
function story(e) {
  return `<button class="story" data-action="detail:${e.id}">${poster(e) ? img(poster(e)) : cover(e)}<span><b>${esc(short(e))}</b><small>${esc(e.year)} · ${fmt(e.minutes)}${e.mature ? " · Rating check" : ""}</small>${partialLine(e)}</span>${icon(done(e) ? "check" : "right")}</button>`;
}
function row(e) {
  return `<article class="row">${tool("check", done(e) ? "Undo watched" : "Mark watched", "toggle:" + e.id, "check " + (done(e) ? "on" : ""))}<em>${pad(e.id)}</em>${story(e)}<p>${esc(safeSummary(e))}</p>${bookmark(e)}</article>`;
}
function tableRender() {
  const a = filtered();
  if (sort !== "order")
    a.sort(
      {
        year: (x, y) => parseInt(x.year) - parseInt(y.year),
        short: (x, y) => x.minutes - y.minutes,
        stars: (x, y) => (st.ratings[y.id] || 0) - (st.ratings[x.id] || 0),
        alpha: (x, y) => x.title.localeCompare(y.title),
      }[sort],
    );
  const pages = Math.max(1, Math.ceil(a.length / 24));
  filter.page = Math.max(1, Math.min(filter.page, pages));
  const rows = a.slice(24 * (filter.page - 1), 24 * filter.page);
  $("#tableZone").innerHTML =
    `<div class="filterline"><span>${a.length} results · ${hours(sum(a))} · ${a.filter(done).length} watched</span>${btn("Clear filters", "clear", "link")}${["grid", "list"].map((k) => tool(k, k + " view", "layout:" + k, "plain " + (layout === k ? "chosen" : ""))).join("")}</div>
 ${rows.length ? (layout === "grid" ? `<div class="grid movies">${rows.map((e) => card(e, true)).join("")}</div>` : rows.map(row).join("")) : '<p class="empty">No matches. Try another title or clear your filters.</p>'}
 ${pages > 1 ? `<div class="pagination"><button class="secondary" data-action="page:-1" ${filter.page === 1 ? "disabled" : ""}>Previous</button> ${filter.page} / ${pages} <button class="secondary" data-action="page:1" ${filter.page === pages ? "disabled" : ""}>Next</button></div>` : ""}`;
}
function mapPage() {
  let [name, tag, bg, desc, ids] = branches[branch];
  return (
    header(
      "Multiverse map",
      "Explore universes",
      "Choose a world or story branch to see how it connects to the others.",
    ) +
    `<div class="map"><div class="sky"><button data-action="secret" class="signal" aria-label="Hidden portal signal">616</button>${img("portal")}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${branches
      .slice(1)
      .map((b, i) => `<path d="M50 50 L${coords(i + 1).join(" ")}"/>`)
      .join("")}</svg>
 ${branches.map(([n, t, k], i) => `<button class="orb" data-action="branch:${i}" aria-pressed="${i === branch}" style="left:${coords(i)[0]}%;top:${coords(i)[1]}%">${img(k)}<span>${n}</span></button>`).join("")}</div>
 <div class="panel" aria-live="polite"><div class="eyebrow">${tag}</div><h2>${name}</h2><p>${desc}</p><div class="mini">${ids.map((i) => story(entry(i))).join("")}</div></div></div><div class="callout">The map groups stories for navigation. Street-level stories, for example, can take place on the same Earth as the Avengers.</div>
 ${section("", "Crossover gateways", "See the background stories for each crossover.")}<div class="grid movies">${[90, 118, 130, 135, 141, 157].map((i) => card(entry(i))).join("")}</div>`
  );
}
function coords(n) {
  let angle = ((n - 1) * 2 * Math.PI) / 7;
  return n ? [50 + 37 * Math.sin(angle), 48 - 36 * Math.cos(angle)] : [50, 48];
}
function road() {
  return (
    `<section class="promo feature">${img("bdoom", "", false)}<div><h1>${img("ldoom", "Avengers: Doomsday", false)}</h1><a class="secondary" href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noopener noreferrer">Official trailers</a></div></section>` +
    header(
      "Six stops · " +
        prep.filter(([i]) => done(entry(i))).length +
        " complete",
      "Road to Doomsday",
      "New to the multiverse? These six picks explain the big ideas. This is a fan guide, with no predictions about the plot.",
    ) +
    `<div class="steps">${prep.map(([i, t, p], n) => `<article><button data-action="detail:${i}">${img(poster(entry(i)))}<div><div class="eyebrow">${two(n + 1)} / ${t}</div><h3>${esc(short(entry(i)))}</h3><p>${p}</p></div></button>${tool("check", done(entry(i)) ? "Undo watched" : "Mark watched", "toggle:" + i, "check " + (done(entry(i)) ? "on" : ""))}</article>`).join("")}</div><div class="actions">${btn("Explore universes ", "nav:map", "primary")}${btn("Release calendar", "nav:future")}</div>`
  );
}
function futurePage() {
  return (
    header(
      "Release calendar",
      "Release calendar",
      "Catalogue snapshot from 17 December 2026. Check local listings for current dates and availability.",
    ) +
    F.map(
      ([t, date, copy], i) =>
        `<article class="futurecard panel">${img(["p176", "p144", "p146", "p177", "b65", "p135"][i])}<div><div class="eyebrow">${esc(date)}</div><h3>${esc(t)}</h3><p>${esc(copy)}</p>${!i ? btn("Road to Doomsday ", "nav:road", "link") : ""}</div></article>`,
    ).join("") +
    "<p>Related artwork illustrates entries without a dedicated poster. Future releases are excluded from watch totals.</p>"
  );
}
function archivePage() {
  return (
    header(
      "Deep archive",
      "Beyond the timeline",
      "Explore older TV, animated universes, promotional features and alternate cuts. These are not required for MCU continuity.",
    ) +
    `<div class="archive-search"><input id="archiveSearch" type="search" placeholder="Search archive titles…" aria-label="Search archive" value="${esc(archiveQ)}"></div><div id="archiveResults"></div>`
  );
}
function archiveRender() {
  let q = archiveQ.toLowerCase();
  let groups = [...A, { name: "ALTERNATE CUTS / OPTIONAL REVISITS", items: U }];
  $("#archiveResults").innerHTML = `<div class="archivegrid">${
    groups
      .map((g) => {
        let a = g.items.filter(
          (x) =>
            x.toLowerCase().includes(q) || g.name.toLowerCase().includes(q),
        );
        return a.length
          ? `<section class="panel"><div class="eyebrow">${a.length} catalogue groups</div><h3 style="margin-top:6px">${esc(g.name)}</h3><ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>`
          : "";
      })
      .join("") || "<p>No matching archive items.</p>"
  }</div><div class="callout">Curated archive, not every episode, commercial, game, dub or fan edit. No archive runtimes are included in the 679.9-hour total. Some titles have mature ratings.</div>`;
}
const stones = [
  ["Space", "#56b9ff", 8],
  ["Mind", "#ffc84c", 23],
  ["Reality", "#ff596c", 13],
  ["Power", "#be82f7", 18],
  ["Time", "#58d7a6", 38],
  ["Soul", "#ff9c57", 54],
];
const quizzes = [
  [
    "Which character is associated with the Time Stone?",
    ["Doctor Strange", "Ant-Man", "Hawkeye"],
    0,
  ],
  ["Which organization appears in Loki?", ["S.W.O.R.D.", "TVA", "Oscorp"], 1],
  [
    "Which team appears in the first Guardians film?",
    ["The Defenders", "Fantastic Four", "Guardians of the Galaxy"],
    2,
  ],
  [
    "Which movie follows Infinity War as an Avengers film?",
    ["Endgame", "Age of Ultron", "Civil War"],
    0,
  ],
];
function vault() {
  let n = st.watched.length;
  let achievements = [
    ["✧", "Initiate", "Mark your first title watched.", n >= 1],
    [
      "◈",
      "Infinity collector",
      "Collect all six stones.",
      stones.every((x) => st.watched.includes(x[2])),
    ],
    [
      "◎",
      "Assembler",
      "Complete chapter 1.",
      E.filter((e) => e.chapter === 1).every(done),
    ],
    ["★", "Archivist", "Save five favourites.", st.favorites.length >= 5],
    [
      "⌁",
      "Story keeper",
      "Write a personal note.",
      Object.values(st.notes).some((x) => x.trim()),
    ],
    ["◇", "Hidden signal", "Discover the portal signal.", st.secret],
  ];
  return (
    header(
      "My collection",
      "Your collector’s vault",
      "Optional milestones and spoiler-light trivia. Enjoy the journey—there is no timer or viewing streak requirement.",
    ) +
    section(
      "ARTIFACTS",
      "Infinity stone collection",
      "Stones unlock from related entries marked watched.",
    ) +
    `<div class="stonegrid">${stones.map((x) => `<div class="stone ${st.watched.includes(x[2]) ? "unlocked" : ""}"><div class="gem" style="--gem:${x[1]}"></div><b>${x[0]}</b><span class="muted">${st.watched.includes(x[2]) ? "Collected" : "Not collected"}</span></div>`).join("")}</div>` +
    section("MILESTONES", "Achievements") +
    `<div class="badgegrid">${achievements.map((x) => `<div class="panel ${x[3] ? "" : "locked"}"><span class="symbol">${x[0]}</span><h3>${x[1]}</h3><p class="muted">${x[2]}</p><span class="tag" style="margin-top:8px">${x[3] ? "UNLOCKED" : "LOCKED"}</span></div>`).join("")}</div>` +
    section(
      "TRIVIA",
      "Marvel knowledge check",
      "Four optional questions. No plot-ending spoilers.",
    ) +
    `<div class="archivegrid">${quizzes.map((q, i) => `<div class="panel"><h3>${esc(q[0])}</h3><div class="quiz">${q[1].map((a, j) => `<button class="secondary ${st.quiz[i] === j ? (j === q[2] ? "correct" : "wrong") : ""}" data-action="quiz:${i},${j}">${esc(a)}</button>`).join("")}</div><p class="muted" style="margin-top:10px">${st.quiz[i] === undefined ? "Choose an answer." : st.quiz[i] === q[2] ? "Correct!" : "Try another answer."}</p></div>`).join("")}</div>` +
    section("PERSONAL COLLECTION", "Favourites & notes") +
    `<div class="actions">${btn("My list", "saved:favorites")}${btn("✎ Open notes", "saved:notes")}</div>`
  );
}
function settings() {
  openDialog(
    `<h2>Settings & backup</h2><p>Your progress stays in this browser. Local storage does not sync between browsers, devices or localhost ports.</p>${preferences()}${typeSelector()}<div class="settingrow"><label>Theme</label><div class="actions">${Object.entries(
      themeNames,
    )
      .map(([k, n]) =>
        btn(n, "theme:" + k, st.theme === k ? "primary" : "secondary"),
      )
      .join(
        "",
      )}</div></div><div class="settingrow"><label>Backup your journey</label><div class="actions">${btn("Export JSON", "export")}${btn("Import JSON", "import")}<input type="file" id="importFile" accept="application/json,.json" hidden></div><p class="muted">Export regularly. Import replaces existing local progress after confirmation.</p></div><div class="settingrow">${btn("Reset all progress", "reset")}</div><div class="callout">Profiles share this browser. Anyone using it can switch profiles. Backups cover the selected profile. If you publish to GitHub Pages, the website files are public. Your saved browser progress remains local. Do not commit your backup.</div>`,
  );
  $("#importFile").addEventListener("change", async (e) => {
    try {
      let f = e.target.files[0];
      if (!f) return;
      if (f.size > 15000000) throw Error("Backup too large");
      let x = JSON.parse(await f.text());
      if (x.version !== 1 || !x.state || typeof x.state !== "object")
        throw Error("Invalid backup format");
      if (confirm("Replace current progress with this backup?")) {
        st = { ...defaults(), ...clean(x.state) };
        document.body.dataset.theme = st.theme;
        document.body.dataset.type = st.type;
        save();
        render();
        settings();
        toast("Backup imported");
      }
    } catch (err) {
      toast("Import failed: " + err.message);
    }
  });
}
function credits() {
  const external = (url, title) =>
    `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)}</a>`;
  const groups = {
    Posters: [],
    Backdrops: [],
    "Title treatments": [],
    "Character portraits": [],
    "Film stills": [],
    "Logos and other artwork": [],
  };
  for (const [key, url] of Object.entries(creditLinks)) {
    const m = /^([pblhfge])(\d+)$/.exec(key);
    let group = "Logos and other artwork",
      name = {
        brand: "Marvel logo",
        studios: "Marvel Studios logo",
        bdoom: "Doomsday backdrop",
        ldoom: "Doomsday logo",
        icon: "Iron Man profile icon",
      }[key];
    if (m) {
      let [, k, n] = m;
      n = +n;
      group = {
        p: "Posters",
        b: "Backdrops",
        l: "Title treatments",
        h: "Character portraits",
        f: "Character portraits",
        g: "Film stills",
        e: "Film stills",
      }[k];
      name = ["g", "e"].includes(k)
        ? (k === "g" ? "Infinity War" : "Endgame") +
          " · " +
          galleries[k === "g" ? 54 : 65][n]
        : ["h", "f"].includes(k)
          ? characters.find((c) => c[0] === n)[1]
          : n > 175
            ? F[n === 176 ? 0 : 3][0]
            : entry(n).title;
    }
    const host = new URL(url).hostname;
    groups[group].push([name, url, host]);
  }
  return (
    header(
      "Behind the atlas",
      "Art & credits",
      "This is a personal fan guide. Marvel and its studio partners own their characters, logos and film artwork. No affiliation or endorsement is implied.",
    ) +
    `<section class="artCredits"><div class="threeArt">${[70, 89, 136].map((n) => `<button data-action="detail:${n}" aria-label="${esc(entry(n).title)}">${cover(entry(n))}</button>`).join("")}</div>
 <div><div class="eyebrow">AI poster series</div><h2>Three windows</h2><p>One illustration, three covers. A press camera and a radio microphone tell the two sides of The Daily Bugle. A fractured skyline opens the door to What If…?</p><p>Created with OpenAI image generation for this atlas. Select any cover to visit its entry. The branching sky in the V4 guide and orbit view was created with OpenAI image generation. The original atlas also supplied the AI portal behind the universe map.</p></div></section>
 <div class="pair creditCards"><div class="panel"><div class="eyebrow">Space photography</div>${img("earth", "Earth from space")}<h3>The Blue Marble</h3><p>Apollo 17 crew, NASA. The Earth photograph marks the main MCU on the universe map.</p>${external("https://www.nasa.gov/image-article/blue-marble-image-of-earth-from-apollo-17/", "NASA image record")}</div>
 <div class="panel"><div class="eyebrow">Open fonts</div><h3>Anton & Manrope</h3><p>Anton, Manrope, Barlow Condensed and Inter are credited to their respective project authors under the SIL Open Font License.</p>${external("font-licenses.txt", "Font licences")}</div></div>
 ${editorialCredits()}
 ${section("", "Artwork sources", "Artwork is credited by source. Studio images are included for personal reference. Their redistribution rights have not been verified.")}
 <input id="creditQ" type="search" aria-label="Filter image sources" placeholder="Find a title, character or source…">
 <div id="creditRows">${Object.entries(groups)
   .map(
     ([label, list]) =>
       `<details><summary>${label} <small>${list.length}</small></summary>${list
         .sort(([a], [b]) => a.localeCompare(b))
         .map(
           ([n, url, h]) =>
             `<div class="sourceLine">${external(url, n)}<small>${esc(h)}</small></div>`,
         )
         .join("")}</details>`,
   )
   .join("")}</div><p id="noCredit" hidden>No matching sources.</p>
 ${section("", "Watch guide & trailers", "The watch order and running times come from the original atlas dated 17 December 2026. Some season lengths are estimates. Character paths and the six-stop Doomsday primer are fan selections.")}
 <div class="refLinks">${briefingSources.map(([t, url]) => external(url, t)).join(" ")}${S.map((u, i) => external(u, ["Disney+ release order", "MCU movie list", "Runtime guide", "Digital Spy chronology", "Timeline reference", "Release calendar"][i])).join("")}${spotlights.map(([id, , , video]) => external("https://www.youtube.com/watch?v=" + video, entry(id).title + " trailer")).join("")}${external("https://movies.disney.com/avengers-doomsday", "Doomsday on Disney Movies")}</div>`
  );
}
function filterCredits(ev) {
  let q = ev.target.value.trim();
  let total = 0;
  document.querySelectorAll("#creditRows details").forEach((d) => {
    let n = 0;
    d.querySelectorAll(".sourceLine").forEach((el) => {
      el.hidden = !matches(el.textContent, q);
      if (!el.hidden) n++;
    });
    d.open = !!q;
    d.hidden = !n;
    d.querySelector("summary small").textContent = n;
    total += n;
  });
  $("#noCredit").hidden = !!total;
}
function toggle(id) {
  if (!entry(id)) return;
  delete st.parts[id];
  let yes = st.watched.includes(id);
  st.watched = yes ? st.watched.filter((x) => x !== id) : [...st.watched, id];
  if (yes) delete st.dateLog[id];
  else st.dateLog[id] = new Date().toISOString();
  save();
  toast(yes ? "Marked unwatched" : "Progress saved");
}
function favorite(id) {
  if (!entry(id)) return;
  st.favorites = st.favorites.includes(id)
    ? st.favorites.filter((x) => x !== id)
    : [...st.favorites, id];
  save();
  toast("My list updated");
}
function openDialog(html) {
  if (!dialog.open) lastFocus = document.activeElement;
  dialog.classList.toggle("dossier",html.includes('class="profileHead'));
  $("#dialogBody").innerHTML =
    (back.length ? btn(icon("left") + " Back", "back", "goBack") : "") + html;
  dialog.setAttribute("aria-label",$("#dialogBody h2")?.textContent || "Atlas");
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("modal");
}
function closeDialog() {
  if (dialog.contains($("#toast"))) document.body.append($("#toast"));
  dialog.close();
  if (/^#(watch|characters)\?(title|hero)=/.test(location.hash)) {
    history.replaceState(null,"",location.hash.split("?")[0]);
  }
  document.body.classList.remove("modal");
  back = [];
  view = null;
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
}
function person(i) { heroFile(i); }
function gallery(id, i) {
  const a = galleries[id];
  i = (i + a.length) % a.length;
  openDialog(
    `<div class="lightbox">${img((id === 54 ? "g" : "e") + i, a[i], false)}<div class="controls">${tool("left", "Previous image", "photo:" + id + "," + (i - 1))}<span>${esc(a[i])} · ${i + 1} / ${a.length}</span>${tool("right", "Next image", "photo:" + id + "," + (i + 1))}</div></div>`,
  );
}
function detail(id) { titleFile(id); }
let searchTerm = "";
function searchOpen() {
  openDialog(
    `<h2>Search the atlas</h2><input id="searchInput" type="search" autocomplete="off" aria-label="Search atlas" placeholder="Try Spider-Man, Tom Holland or Jon Favreau…" value="${esc(searchTerm)}"><div id="results"></div>`,
  );
  const el = $("#searchInput");
  el.focus();
  el.oninput = () => {
    searchTerm = el.value;
    searchRender();
  };
  searchRender();
}
const matches = (s, q) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .includes(q.toLowerCase().replace(/[^a-z0-9]/g, ""));
function searchRender() {
  let q = searchTerm.trim(),
    ch = characters.filter((c) => matches(c[1] + c[2] + heroInfo[c[0]][2], q)).slice(0, 4),
    chap = C.filter((c) => matches(c.name + c.subtitle, q)).slice(0, 3);
  let results = q
    ? E.filter((e) =>
        matches([e.title, safeSummary(e), e.year, pad(e.id), ...titleInfo[e.id].slice(0,3)].join(" "), q),
      ).sort(
        (a, b) => Number(matches(b.title, q)) - Number(matches(a.title, q)),
      )
    : [54, 1, 76, 90, 149].map(entry);
  let suggested = q && !results.length ? suggestions(q) : [];
  $("#results").innerHTML =
    (suggested.length
      ? "<h3>Did you mean…</h3>" + suggested.map(story).join("")
      : "") +
    (q
      ? `<div class="chiprow">${ch.map((c) => btn(esc(c[1]), "person:" + c[0], "chip")).join("")}${chap.map((c) => btn("Ch. " + two(c.id) + " · " + esc(c.name), "chapter:" + c.id, "chip")).join("")}</div>`
      : "") +
    `<h3>${q ? results.length + " matching titles" : "Featured titles"}</h3>` +
    results.map(story).join("");
}
function show(a, remember = true) {
  if (remember && view && view !== a && !view.startsWith("photo:"))
    back.push(view);
  view = a;
  let [k, v] = a.split(":");
  let id = +v;
  switch (k) {
    case "filmography":
      filmography(v);
      break;
    case "person":
      person(id);
      break;
    case "photo":
      gallery(...v.split(",").map(Number));
      break;
    case "detail":
      detail(id);
      break;
    case "profiles":
      profiles();
      break;
    case "settings":
      settings();
      break;

    case "search":
      searchOpen();
      break;
  }
}
function render() {
  let p = location.hash.slice(1).split("?")[0];
  active = pages.includes(p) ? p : "home";
  document.body.dataset.page = active;
  $(".userLabel").textContent =
    profileInfo.names[profileInfo.current] + " · Switch profile";
  document.title = pageNames[active] + " | Marvel Multiverse Atlas";
  document.querySelectorAll("[data-page]").forEach((el) => {
    if (el.dataset.page === active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  document
    .querySelector("nav button")
    .classList.toggle(
      "active",
      !navSections.includes(active) && active !== "list",
    );
  const page = {
    home,
    watch,
    journey: routePage,
    chapters: () =>
      header(
        "The full timeline",
        "Saga chapters",
        "Select a chapter to browse its titles in story order.",
      ) +
      '<div class="grid chapters">' +
      chapterCards(C) +
      "</div>",
    characters: () =>
      header(
        "20 paths",
        "Characters",
        "Choose a character to follow their story across movies and series.",
      ) +
      '<div class="grid people">' +
      characters.map(personCard).join("") +
      "</div>",
    road,
    guide: beginner,
    compare: comparePage,
    trailers: trailerPage,
    shared: sharedPage,
    map: mapPage,
    credits,
    discussions: discussionPage,
    list: libraryPage,
    night: cinema,
    archive: archivePage,
    future: futurePage,
    vault,
  }[active]();
  main.innerHTML =
    active === "home"
      ? page
      : `<div class="wrap page ${active}Page">${page}</div>`;
  if (active === "journey")
    main.querySelector(".page").insertAdjacentHTML("beforeend", planner());
  if (active === "list")
    main.querySelector(".page").insertAdjacentHTML("beforeend", sharePanel());
  if (active === "characters")
    main
      .querySelector(".pagehead")
      .insertAdjacentHTML(
        "beforeend",
        btn("Compare characters", "nav:compare", "secondary"),
      );
  if (active === "road")
    main.querySelector(".feature").insertAdjacentHTML("afterend", roadIntro());
  if (active === "map") mapBindings();
  if (active === "night") nightBindings();
  if (active === "watch") tableRender();
  if (active === "credits") $("#creditQ").oninput = filterCredits;
  if (active === "archive") archiveRender();
  $("#daily")?.addEventListener("change", (e) => {
    st.hours = Math.min(8, Math.max(0.25, Number(e.target.value) || 1));
    e.target.value = st.hours;
    save();
    $("#days").textContent =
      Math.ceil(timeLeft(route()) / 60 / st.hours) + " days";
  });
  $("#q")?.addEventListener("input", (e) => {
    filter.q = e.target.value;
    filter.page = 1;
    tableRender();
  });
  for (let id of ["kind", "chapter", "status", "sort"])
    $("#" + id)?.addEventListener("change", (e) => {
      if (id === "sort") sort = e.target.value;
      else filter[id] = e.target.value;
      filter.page = 1;
      tableRender();
    });
  $("#archiveSearch")?.addEventListener("input", (e) => {
    archiveQ = e.target.value;
    archiveRender();
  });
  document.querySelectorAll(".rail").forEach((el) => {
    el.onscroll = () => railState(el);
    railState(el);
  });
}
function railState(el) {
  const a = el.parentNode.querySelectorAll(".controls .circle");
  a[0].disabled = el.scrollLeft < 2;
  a[1].disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
}
function refresh() {
  let positions = [...document.querySelectorAll(".rail,.sky")].map((el) => [
    el.id,
    el.scrollLeft,
  ]);
  const y = window.scrollY;
  render();
  for (let [id, x] of positions)
    if (id && document.getElementById(id))
      document.getElementById(id).scrollLeft = x;
  window.scrollTo(0, y);
}
const emptyFilter = () => ({
  q: "",
  kind: "all",
  chapter: "all",
  status: "all",
  routeOnly: false,
  page: 1,
});
function handle(a) {
  let [k, v] = a.split(":"),
    id = +v;
  if (!["menu", "profile"].includes(k)) menus();
  if (st.sound && k !== "audio") cue();
  if (k === "readtab") {
    switchReading(id);
    if (document.activeElement?.closest(".profileButtons")) {
      dialog.querySelector(".dossierTabs [aria-pressed=true]")?.focus({preventScroll:true});
    }
    return;
  }
  if (k === "thread") {
    show("detail:"+id);
    switchReading(2);
    return;
  }
  if (k==="fanfilter") {
    fanFilter=["All","Films & specials","Series"][id];
    render();
    document.querySelector(".discussControls [aria-pressed=true]")?.focus({preventScroll:true});
    return;
  }
  if (k==="filmography") { show(a); return; }
  if (editionAction(k, v)) return;
  switch (k) {
    case "nav":
      if (v === "watch") {
        filter = emptyFilter();
        sort = "order";
      }
      go(v);
      break;
    case "menu":
      menus("more");
      break;
    case "episode":
    case "rate":
      editStory(k, v);
      break;
    case "savetab":
      tabId = id;
      render();
      break;
    case "type":
      st.type = v;
      document.body.dataset.type = v;
      save();
      settings();
      break;
    case "nightReset":
      night = { time: 150, group: "all", unseen: night.unseen, choice: 1 };
      updatePick();
      break;
    case "shuffle":
      updatePick(true);
      break;
    case "collection":
      night.group = v;
      updatePick(true);
      document
        .querySelector(".nightFilters")
        .scrollIntoView({ block: "start" });
      break;
    case "profile":
      menus("profile");
      break;
    case "close":
      closeDialog();
      break;
    case "back":
      show(back.pop(), false);
      break;
    case "search":
      searchTerm = "";
      show(a);
      break;
    case "settings":
    case "photo":
    case "detail":
    case "person":
      show(a);
      break;
    case "prev":
      showSlide(slide - 1);
      break;
    case "next":
      showSlide(slide + 1);
      break;
    case "slide":
      showSlide(id);
      break;
    case "scroll": {
      let rail = document.getElementById(v.replace("-", ""));
      rail.scrollBy({
        left: rail.clientWidth * (v.startsWith("-") ? -1 : 1),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      break;
    }
    case "layout":
      layout = v;
      tableRender();
      break;
    case "branch":
      branch = id;
      render();
      if (innerWidth < 850) $(".map .panel").scrollIntoView({ block: "start" });
      break;
    case "toggle":
      toggle(id);
      refresh();
      break;
    case "favorite":
      favorite(id);
      refresh();
      break;
    case "detailtoggle":
    case "detailfavorite": {
      const note = $("#note").value,
        y = dialog.scrollTop;
      k === "detailtoggle" ? toggle(id) : favorite(id);
      refresh();
      detail(id);
      $("#note").value = note;
      dialog.scrollTop = y;
      break;
    }
    case "note":
      st.notes[id] = $("#note").value.trim();
      save();
      toast("Note saved");
      refresh();
      break;
    case "route":
      st.route = v;
      save();
      render();
      break;
    case "filterroute":
      st.route = v;
      filter.routeOnly = true;
      filter.page = 1;
      save();
      if (active !== "watch") {
        filter = { ...emptyFilter(), routeOnly: true };
        sort = "order";
        go("watch");
      } else render();
      break;
    case "allroute":
      filter.routeOnly = false;
      filter.page = 1;
      render();
      break;
    case "chapter":
      filter = { ...emptyFilter(), chapter: String(id) };
      sort = "order";
      go("watch");
      break;
    case "saved":
      filter = { ...emptyFilter(), status: v };
      go("watch");
      break;
    case "clear":
      filter = emptyFilter();
      sort = "order";
      render();
      break;
    case "page":
      filter.page += id;
      tableRender();
      $("#tableZone").scrollIntoView();
      break;
    case "secret":
      st.secret = true;
      save();
      openDialog(
        '<div class="eyebrow">SIGNAL DECRYPTED</div><h2>Reality 616 acknowledged.</h2><p>You found the hidden portal signal. A new achievement has been added to the Collector’s Vault.</p>' +
          btn("Open vault", "nav:vault", "primary"),
      );
      break;
    case "quiz": {
      let [i, j] = v.split(",").map(Number);
      st.quiz[i] = j;
      save();
      render();
      break;
    }
    case "theme":
      st.theme = v;
      document.body.dataset.theme = v;
      save();
      settings();
      break;
    case "export": {
      const a = document.createElement("a");
      const url = URL.createObjectURL(
        new Blob([JSON.stringify({ version: 1, state: st }, null, 2)], {
          type: "application/json",
        }),
      );
      a.href = url;
      a.download = "multiverse-atlas-backup.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Backup exported");
      break;
    }
    case "import":
      $("#importFile").click();
      break;
    case "reset":
      if (
        confirm(
          "Erase this profile’s local progress, favourites, notes and achievements? Export a backup first if needed.",
        )
      ) {
        let { theme, type } = st;
        st = { ...defaults(), theme, type };
        save();
        render();
        settings();
        toast("Progress reset");
      }
      break;
  }
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("[data-action]");
  if (b && !b.disabled) {
    handle(b.dataset.action);
    return;
  }
  if (e.target.closest('a[data-page="list"]')) {
    tabId = 0;
    if (active === "list") render();
  }
  if (e.target.closest(".skip")) {
    e.preventDefault();
    main.focus();
    return;
  }
  if (e.target.closest('a[data-page="watch"]')) {
    filter = emptyFilter();
    sort = "order";
    if (active === "watch") render();
  }
  if (!e.target.closest(".dropdown")) menus();
});
document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
    if (e.target.id === "searchInput" && e.key === "Enter")
      $("#results .story")?.click();
    return;
  }
  if (e.key === "Escape") menus();
  if (e.key === "/" && !dialog.open) {
    e.preventDefault();
    handle("search");
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const left = e.key === "ArrowLeft";
    if (dialog.open && view?.startsWith("photo:"))
      $(".lightbox .controls").querySelectorAll("button")[left ? 0 : 1].click();
    else if (
      !dialog.open &&
      active === "home" &&
      scrollY < 180 &&
      !e.target.closest(".rail")
    )
      handle(left ? "prev" : "next");
  }
});
window.addEventListener("resize", () =>
  document.querySelectorAll(".rail").forEach(railState),
);
window.addEventListener("hashchange", () => {
  if (dialog.open) closeDialog();
  menus();
  render();
  fromStoryLink();
  window.scrollTo(0, 0);
});
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeDialog();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeDialog();
  }
});
main.addEventListener(
  "touchstart",
  (e) => {
    heroTouch = e.target.closest(".hero") ? e.touches[0] : null;
  },
  { passive: true },
);
main.addEventListener(
  "touchend",
  (e) => {
    if (!heroTouch) return;
    let dx = e.changedTouches[0].clientX - heroTouch.clientX,
      dy = e.changedTouches[0].clientY - heroTouch.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
      showSlide(slide + (dx < 0 ? 1 : -1));
    heroTouch = null;
  },
  { passive: true },
);
function fromStoryLink() {
  const query = new URLSearchParams(location.hash.split("?")[1]||"");
  const n=Number(query.get("title")), h=Number(query.get("hero"));
  if(entry(n)) show("detail:"+n);
  else if (characters.some(c=>c[0]===h)) show("person:"+h);
}
bootAtlas();
render();
fromStoryLink();

