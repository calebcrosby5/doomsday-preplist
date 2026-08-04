const databaseInfo = {

    name:"S.H.I.E.L.D Marvel Archive",

    version:"1.0",

    target:"Avengers: Doomsday"

};

const marvelProjects = [

/*
================================================
INFINITY SAGA
PHASE ONE
================================================
*/

{
id:"captain-america-the-first-avenger",
title:"Captain America: The First Avenger",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"July 22, 2011",
year:2011,
runtime:124,
poster:"posters/captain-america-first-avenger.jpg",
timeline:1,
achievement:"I Could Do This All Day"
},

{
id:"the-incredible-hulk",
title:"The Incredible Hulk",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"June 13, 2008",
year:2008,
runtime:112,
poster:"posters/incredible-hulk.jpg",
timeline:2,
achievement:"Mission Logged"
},

{
id:"iron-man",
title:"Iron Man",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"May 2, 2008",
year:2008,
runtime:126,
poster:"posters/iron-man.jpg",
timeline:3,
achievement:"I Am Iron Man"
},

{
id:"iron-man-2",
title:"Iron Man 2",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"May 7, 2010",
year:2010,
runtime:124,
poster:"posters/iron-man-2.jpg",
timeline:4,
achievement:"Who Made World Peace?"
},

{
id:"thor",
title:"Thor",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"May 6, 2011",
year:2011,
runtime:115,
poster:"posters/thor.jpg",
timeline:5,
achievement:"Mission Logged"
},

{
id:"the-avengers",
title:"The Avengers",
saga:"Infinity Saga",
phase:"Phase One",
type:"Movie",
category:"movie",
release:"May 4, 2012",
year:2012,
runtime:143,
poster:"posters/avengers.jpg",
timeline:6,
achievement:"Avengers Assemble"
},


/*
================================================
PHASE TWO
================================================
*/


{
id:"iron-man-3",
title:"Iron Man 3",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"May 3, 2013",
year:2013,
runtime:130,
poster:"posters/iron-man-3.jpg",
timeline:7,
achievement:"Mission Logged"
},

{
id:"thor-the-dark-world",
title:"Thor: The Dark World",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"November 8, 2013",
year:2013,
runtime:112,
poster:"posters/thor-dark-world.jpg",
timeline:8,
achievement:"Mission Logged"
},

{
id:"captain-america-the-winter-soldier",
title:"Captain America: The Winter Soldier",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"April 4, 2014",
year:2014,
runtime:136,
poster:"posters/winter-soldier.jpg",
timeline:9,
achievement:"Then Finish It..."
},

{
id:"guardians-of-the-galaxy",
title:"Guardians of the Galaxy",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"August 1, 2014",
year:2014,
runtime:121,
poster:"posters/guardians.jpg",
timeline:10,
achievement:"Dance Party"
},

{
id:"avengers-age-of-ultron",
title:"Avengers: Age of Ultron",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"May 1, 2015",
year:2015,
runtime:141,
poster:"posters/age-of-ultron.jpg",
timeline:11,
achievement:"Mission Logged"
},

{
id:"ant-man",
title:"Ant-Man",
saga:"Infinity Saga",
phase:"Phase Two",
type:"Movie",
category:"movie",
release:"July 17, 2015",
year:2015,
runtime:117,
poster:"posters/ant-man.jpg",
timeline:12,
achievement:"Mission Logged"
},


/*
================================================
PHASE THREE
================================================
*/


{
id:"captain-america-civil-war",
title:"Captain America: Civil War",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"May 6, 2016",
year:2016,
runtime:147,
poster:"posters/civil-war.jpg",
timeline:13,
achievement:"Mission Logged"
},

{
id:"doctor-strange",
title:"Doctor Strange",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"November 4, 2016",
year:2016,
runtime:115,
poster:"posters/doctor-strange.jpg",
timeline:14,
achievement:"Mission Logged"
},

{
id:"guardians-of-the-galaxy-vol-2",
title:"Guardians of the Galaxy Vol. 2",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"May 5, 2017",
year:2017,
runtime:136,
poster:"posters/guardians-2.jpg",
timeline:15,
achievement:"Mission Logged"
},

{
id:"spider-man-homecoming",
title:"Spider-Man: Homecoming",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"July 7, 2017",
year:2017,
runtime:133,
poster:"posters/homecoming.jpg",
timeline:16,
achievement:"Come On Spider-Man"
},

{
id:"thor-ragnarok",
title:"Thor: Ragnarok",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"November 3, 2017",
year:2017,
runtime:130,
poster:"posters/ragnarok.jpg",
timeline:17,
achievement:"Mission Logged"
},

{
id:"black-panther",
title:"Black Panther",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"February 16, 2018",
year:2018,
runtime:134,
poster:"posters/black-panther.jpg",
timeline:18,
achievement:"Wakanda Forever!"
},

{
id:"avengers-infinity-war",
title:"Avengers: Infinity War",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"April 27, 2018",
year:2018,
runtime:149,
poster:"posters/infinity-war.jpg",
timeline:19,
achievement:"Where'd Everybody Go?"
},

{
id:"ant-man-and-the-wasp",
title:"Ant-Man and the Wasp",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"July 6, 2018",
year:2018,
runtime:118,
poster:"posters/ant-man-wasp.jpg",
timeline:20,
achievement:"Mission Logged"
},

{
id:"captain-marvel",
title:"Captain Marvel",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"March 8, 2019",
year:2019,
runtime:124,
poster:"posters/captain-marvel.jpg",
timeline:21,
achievement:"Mission Logged"
},

{
id:"avengers-endgame",
title:"Avengers: Endgame",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"April 26, 2019",
year:2019,
runtime:181,
poster:"posters/endgame.jpg",
timeline:22,
achievement:"I am Iron Man..."

},

{
id:"spider-man-far-from-home",
title:"Spider-Man: Far From Home",
saga:"Infinity Saga",
phase:"Phase Three",
type:"Movie",
category:"movie",
release:"July 2, 2019",
year:2019,
runtime:129,
poster:"posters/far-from-home.jpg",
timeline:23,
achievement:"Mission Logged"
},

// more projects will be added here
/*
================================================
MULTIVERSE SAGA
PHASE FOUR
================================================
*/

{
id:"wandavision",
title:"WandaVision",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"January 15, 2021",
year:2021,
runtime:350,
poster:"posters/wandavision.jpg",
timeline:24,
achievement:"Mission Logged"
},

{
id:"the-falcon-and-the-winter-soldier",
title:"The Falcon and the Winter Soldier",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"March 19, 2021",
year:2021,
runtime:300,
poster:"posters/falcon-winter-soldier.jpg",
timeline:25,
achievement:"Mission Logged"
},

{
id:"loki-season-1",
title:"Loki Season 1",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"June 9, 2021",
year:2021,
runtime:280,
poster:"posters/loki-season-1.jpg",
timeline:26,
achievement:"Mission Logged"
},

{
id:"black-widow",
title:"Black Widow",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"July 9, 2021",
year:2021,
runtime:134,
poster:"posters/black-widow.jpg",
timeline:20,
achievement:"Mission Logged"
},

{
id:"what-if-season-1",
title:"What If...? Season 1",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"August 11, 2021",
year:2021,
runtime:270,
poster:"posters/what-if-season-1.jpg",
timeline:27,
achievement:"Mission Logged"
},

{
id:"shang-chi-and-the-legend-of-the-ten-rings",
title:"Shang-Chi and the Legend of the Ten Rings",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"September 3, 2021",
year:2021,
runtime:132,
poster:"posters/shang-chi.jpg",
timeline:28,achievement:"Mission Logged"
},

{
id:"eternals",
title:"Eternals",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"November 5, 2021",
year:2021,
runtime:157,
poster:"posters/eternals.jpg",
timeline:29,
achievement:"Mission Logged"
},

{
id:"hawkeye",
title:"Hawkeye",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"November 24, 2021",
year:2021,
runtime:290,
poster:"posters/hawkeye.jpg",
timeline:30,
achievement:"Mission Logged"
},

{
id:"spider-man-no-way-home",
title:"Spider-Man: No Way Home",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"December 17, 2021",
year:2021,
runtime:148,
poster:"posters/no-way-home.jpg",
timeline:31,
achievement:"Three is A Magic Number"
},

{
id:"moon-knight",
title:"Moon Knight",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"March 30, 2022",
year:2022,
runtime:290,
poster:"posters/moon-knight.jpg",
timeline:32,
achievement:"Mission Logged"
},

{
id:"doctor-strange-in-the-multiverse-of-madness",
title:"Doctor Strange in the Multiverse of Madness",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"May 6, 2022",
year:2022,
runtime:126,
poster:"posters/doctor-strange-2.jpg",
timeline:33,
achievement:"Mission Logged"
},

{
id:"ms.-marvel",
title:"Ms. Marvel",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"June 8, 2022",
year:2022,
runtime:270,
poster:"posters/ms-marvel.jpg",
timeline:34,
achievement:"Mission Logged"
},

{
id:"thor-love-and-thunder",
title:"Thor: Love and Thunder",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"July 8, 2022",
year:2022,
runtime:119,
poster:"posters/thor-love-thunder.jpg",
timeline:35,
achievement:"Mission Logged"
},

{
id:"she-hulk-attorney-at-law",
title:"She-Hulk: Attorney at Law",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Series",
category:"series",
release:"August 18, 2022",
year:2022,
runtime:320,
poster:"posters/she-hulk.jpg",
timeline:36,
achievement:"Mission Logged"
},

{
id:"werewolf-by-night",
title:"Werewolf by Night",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Special",
category:"special",
release:"October 7, 2022",
year:2022,
runtime:55,
poster:"posters/werewolf.jpg",
timeline:37,
achievement:"Mission Logged"
},

{
id:"black-panther-wakanda-forever",
title:"Black Panther: Wakanda Forever",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Movie",
category:"movie",
release:"November 11, 2022",
year:2022,
runtime:161,
poster:"posters/wakanda-forever.jpg",
timeline:38,
achievement:"Mission Logged"
},

{
id:"guardians-of-the-galaxy-holiday-special",
title:"Guardians of the Galaxy Holiday Special",
saga:"Multiverse Saga",
phase:"Phase Four",
type:"Special",
category:"special",
release:"November 25, 2022",
year:2022,
runtime:44,
poster:"posters/guardians-holiday.jpg",
timeline:39,
achievement:"Mission Logged"
},


/*
================================================
PHASE FIVE
================================================
*/


{
id:"ant-man-and-the-wasp-quantumania",
title:"Ant-Man and the Wasp: Quantumania",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"February 17, 2023",
year:2023,
runtime:124,
poster:"posters/quantumania.jpg",
timeline:40,
achievement:"Mission Logged"
},

{
id:"guardians-of-the-galaxy-vol-3",
title:"Guardians of the Galaxy Vol. 3",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"May 5, 2023",
year:2023,
runtime:150,
poster:"posters/guardians-3.jpg",
timeline:41,
achievement:"Well I Didn't Ask To Get Made:("
},

{
id:"secret-invasion",
title:"Secret Invasion",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"June 21, 2023",
year:2023,
runtime:260,
poster:"posters/secret-invasion.jpg",
timeline:42,
achievement:"Mission Logged"
},

{
id:"loki-season-2",
title:"Loki Season 2",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"October 5, 2023",
year:2023,
runtime:300,
poster:"posters/loki-season-2.jpg",
timeline:43,
achievement:"Glorious Purpose Restored"
},

{
id:"the-marvels",
title:"The Marvels",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"November 10, 2023",
year:2023,
runtime:105,
poster:"posters/the-marvels.jpg",
timeline:44,
achievement:"Mission Logged"
},

{
id:"what-if-season-2",
title:"What If...? Season 2",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"December 22, 2023",
year:2023,
runtime:180,
poster:"posters/what-if-season-2.jpg",
timeline:45,
achievement:"Mission Logged"
},

{
id:"echo",
title:"Echo",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"January 9, 2024",
year:2024,
runtime:220,
poster:"posters/echo.jpg",
timeline:46,
achievement:"Mission Logged"
},

{
id:"x-men-'97",
title:"X-Men '97",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Animated Series",
category:"series",
release:"March 20, 2024",
year:2024,
runtime:300,
poster:"posters/x-men-97.jpg",
timeline:47,
achievement:"Mission Logged"
},

{
id:"deadpool-and-wolverine",
title:"Deadpool & Wolverine",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"July 26, 2024",
year:2024,
runtime:128,
poster:"posters/deadpool-wolverine.jpg",
timeline:48,
achievement:"Good Riddance"
},

{
id:"agatha-all-along",
title:"Agatha All Along",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"September 18, 2024",
year:2024,
runtime:360,
poster:"posters/agatha.jpg",
timeline:49,
achievement:"Mission Logged"
},

{
id:"your-friendly-neighborhood-spider-man",
title:"Your Friendly Neighborhood Spider-Man",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Animated Series",
category:"series",
release:"January 2025",
year:2025,
runtime:250,
poster:"posters/your-friendly-neighborhood.jpg",
timeline:50,
achievement:"Mission Logged"
},

{
id:"captain-america-brave-new-world",
title:"Captain America: Brave New World",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"February 14, 2025",
year:2025,
runtime:118,
poster:"posters/brave-new-world.jpg",
timeline:51,
achievement:"Mission Logged"
},

{
id:"daredevil_born-again",
title:"Daredevil: Born Again",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"March 2025",
year:2025,
runtime:540,
poster:"posters/daredevil-born-again.jpg",
timeline:52,
achievement:"Mission Logged"
},

{
id:"thunderbolts",
title:"Thunderbolts*",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Movie",
category:"movie",
release:"May 2025",
year:2025,
runtime:127,
poster:"posters/thunderbolts.jpg",
timeline:53,
achievement:"Mission Logged"
},

{
id:"ironheart",
title:"Ironheart",
saga:"Multiverse Saga",
phase:"Phase Five",
type:"Series",
category:"series",
release:"June 2025",
year:2025,
runtime:300,
poster:"posters/ironheart.jpg",
timeline:54,
achievement:"Mission Logged"
},


/*
================================================
PHASE SIX
LEADING INTO DOOMSDAY
================================================
*/


{
id:"the-fantastic-four-first-steps",
title:"The Fantastic Four: First Steps",
saga:"Multiverse Saga",
phase:"Phase Six",
type:"Movie",
category:"movie",
release:"July 25, 2025",
year:2025,
runtime:130,
poster:"posters/fantastic-four.jpg",
timeline:55,
achievement:"Mission Logged"
},

{
id:"spider-man-brand-new-day",
title: "Spider-Man: Brand New Day",
saga:"Multiverse Saga",
phase:"Phase Six",
type:"Movie",
category:"movie",
release:"July 31, 2026",
year:2026,
runtime:145,
poster:"posters/spiderman-brand-new-day.jpg",
timeline:56,
achievement:"Peter?"
},

{
id:"avengers-doomsday",
title:"Avengers: Doomsday",
saga:"Multiverse Saga",
phase:"Phase Six",
type:"Movie",
category:"movie",
release:"December 18, 2026",
year:2026,
runtime:0,
poster:"posters/doomsday.jpg",
timeline:57,
achievement:"We Are Here!!"
}

];

const releaseOrder = [...marvelProjects];


const chronologicalOrder = [...marvelProjects]
.sort((a,b)=>{

return a.timeline - b.timeline;

});


const sagaOrder = {

"Infinity Saga":1,

"Multiverse Saga":2

};

const defaultPoster =
"posters/default.jpg";

