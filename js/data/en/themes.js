/* English themes. Same ids as the Hebrew themes (js/data/he/themes.js), so a game's settings carry over
   when the language changes. Each theme: chip + note decoration (deco/who/pw/intro/end), optional print
   palette, and an optional hero story (used when story = auto).
   Writing notes for whoever edits these:
   - {מי} in hero.open is replaced by `who` (lowercase plural noun), so it never starts a sentence.
   - Players aged 7 and under see only the FIRST sentence of each chapter line, and only the first two
     sentences of the opening: those sentences must carry the event on their own.
   - No abbreviations with a period ("Dr.", "T. rex") in story lines: the period is read as a sentence end.
   - pwKid is the short password for players aged 6 and under (one word, 3-5 letters). */
(function(TH){
const reg=d=>TH.themes.register(Object.assign({lang:'en'},d));

reg({
  id:"none",
  label:"No theme",
  chip:"✨",
  deco:"★",
  who:"treasure hunters",
  pw:"Open sesame",
  pwKid:"GOLD",
  intro:"Every note hides the spot where the next one is waiting. Solve them all and you'll reach the treasure.",
  end:"Well done! You made it all the way to the treasure."
});

reg({
  id:"pirates",
  label:"Pirates & Treasure",
  short:"Pirates",
  chip:"🏴‍☠️",
  deco:"⚓",
  who:"pirates",
  pw:"Yo ho ho",
  pwKid:"AHOY",
  intro:"Ahoy, crew! The captain has buried a treasure, and every note brings you one step closer to it.",
  end:"Ahoy! You've reached the treasure chest.",
  palette:["#8a4b1c","#0e6e8c"],
  hero:{
    title:"Captain Saltbeard's Curse",
    open:"Ahoy, {מי}! Captain Saltbeard has stolen the ship's treasure and put a curse on it: if nobody finds it by sunset, our proud ship turns into a rubber dinghy. This morning his letter washed up in a bottle, boasting that he'd hidden coded clues in every corner. He thinks no crew alive can crack them. He is about to be proved wrong.",
    oath:"We promise to stick together, crack every clue, and never be scared of a wave.",
    ch:[
      "Boot prints in the sand, and beside them the round dent of a wooden leg. The captain came this way only minutes ago.",
      "The captain's parrot lands on a barrel and screeches at you. \"You'll never solve it! Never!\" We'll see about that.",
      "A big wave rocks the ship, and something rolls out from under the deck boards.",
      "You've found half of a torn map, soggy at the edges. The other half is waiting at the next note.",
      "Word has reached the captain that you're cracking his clues one by one. He's tugging his beard so hard it hurts.",
      "Black clouds are piling up over the mast. Best finish this before the rain comes.",
      "Loud snoring drifts out of the captain's cabin. Quiet now: this is your chance to sneak in."
    ],
    sc:[
      "A hoarse voice growls from behind the mast: \"Nobody gets my treasure!\" It's the captain. He has no idea you're already two steps ahead of him.",
      "Under a loose plank you find a rusty key and a line scratched into the wood: \"Only those who never give up go further.\" Lucky, then, that giving up isn't in your nature."
    ],
    hd:["Prints in the Sand","The Parrot's Warning","The Ship Lurches","Half a Map","The Captain Sweats","Storm Clouds","Snores in the Cabin"],
    end:"The curse is broken! Captain Saltbeard admits defeat and names every one of you an Honorary Captain of the Seven Seas."
  }
});

reg({
  id:"space",
  label:"Space",
  chip:"🚀",
  deco:"✦",
  who:"astronauts",
  pw:"To the stars",
  pwKid:"STAR",
  intro:"Astronauts, the mission is go! Decode every message from the ship and you'll find your way to the treasure.",
  end:"Perfect landing! You've reached the treasure.",
  palette:["#3b2fa8","#0f6fa8","#7a2fb3"],
  hero:{
    title:"Rescue of the Starling 7",
    open:"Mission Control calling all {מי}. The spaceship Starling 7 has lost contact, and its computer has scattered itself across the base as coded notes. Put them back together and you can guide the ship home. The countdown has already started.",
    oath:"We promise to work as one crew, decode every signal, and bring Starling 7 home.",
    ch:[
      "The speaker crackles with a faint beep, then another. Starling 7 is still out there, still transmitting.",
      "A small meteor streaks past the base and leaves a smear of stardust on the window.",
      "The computer screen flickers on for one second, then goes dark again. One part is working.",
      "The aliens next door are flooding every channel with gibberish. Somewhere under the noise, the ship is still calling.",
      "Mission Control reports that Starling 7 has fuel for three more loops around the Moon. Not one more.",
      "The signal is loud and clear now. You can hear the pilot's voice through the static.",
      "The pilot sees you on the screen and waves. Starling 7 is ready to come home."
    ],
    sc:[
      "The base speaker wakes up: \"Starling 7 here! We're circling the Moon and can't find the way back. Keep decoding, please!\"",
      "A small green alien has left a note here in a very strange alphabet. It wants to help, but only if you can solve its puzzle first."
    ],
    hd:["First Signal","A Passing Meteor","One Part Fixed","Alien Mischief","Fuel Running Low","The Signal Gets Stronger","The Pilot Waves"],
    end:"Touchdown! Starling 7 is home because of you, and Mission Control pins a Space Crew Medal on every one of you."
  }
});

reg({
  id:"detectives",
  label:"Detectives",
  chip:"🔍",
  deco:"⌕",
  who:"detectives",
  pw:"Case closed",
  pwKid:"CLUE",
  intro:"Detectives, we have a mystery! Every note is a clue, and the answer is waiting at the end.",
  end:"Brilliant work, detectives! The mystery is solved.",
  palette:["#4a4a4a","#9a6b00"],
  hero:{
    title:"Case File 17: The Missing Crown",
    open:"Calling all {מי}. Last night the Silver Crown vanished from its glass case. The thief, known only as the Shadow, left nothing behind but a handful of notes in code. The Shadow is certain nobody can read them, and the police have already given up. The case is yours now.",
    oath:"We promise to check every clue, think before we guess, and catch the Shadow.",
    ch:[
      "Slipper prints lead in from the door. The Shadow was standing right here a moment ago.",
      "There's a fingerprint on the door handle. Someone tried to wipe it away and didn't quite manage.",
      "The neighbour upstairs leans over the railing and whispers: \"I saw someone in a black hat running this way.\"",
      "Another message from the Shadow. The handwriting is smug. This one, it says, will finally stump you.",
      "The Shadow is getting sloppy. That neat handwriting has started to wobble.",
      "Another clue goes up on the board at the station, and the red string now connects almost all of them.",
      "Wait. You've seen this handwriting somewhere before. The Shadow can't hide much longer."
    ],
    sc:[
      "Under the magnifying glass you spot a single biscuit crumb. The Shadow passed by only moments ago and still found time for a snack.",
      "The phone at the station rings. A disguised voice hisses, \"You'll never find me,\" and hangs up. Good detectives know that people who aren't worried don't phone."
    ],
    hd:["Fresh Prints","A Smudged Fingerprint","A Whisper Upstairs","Another Message","Getting Sloppy","The Red String","Familiar Handwriting"],
    end:"Case closed! The Shadow is caught, the Silver Crown is back on its cushion, and you are officially the best detectives in town."
  }
});

reg({
  id:"birthday",
  label:"Birthday",
  chip:"🎂",
  deco:"✿",
  who:"party guests",
  pw:"Happy birthday",
  pwKid:"CAKE",
  intro:"Happy birthday! A surprise is waiting, but first you have to solve every puzzle.",
  end:"You found the surprise! Happy birthday.",
  palette:["#d6336c","#e07b00","#1f6fd1"],
  hero:{
    title:"Operation Birthday Surprise",
    open:"Uh-oh, {מי}! Someone has hidden the birthday surprise and left a trail of coded notes in its place. Each note leads to the next, and the surprise is waiting at the very end. No surprise, no party.",
    oath:"We promise to solve every puzzle, help each other out, and keep smiling the whole way.",
    ch:[
      "Confetti all over the floor. Someone carried the surprise through here.",
      "A balloon pops all by itself, and everyone jumps a mile.",
      "Someone in the next room is humming \"Happy Birthday\" and goes quiet the second you get close.",
      "The smell of fresh cake drifts out of the kitchen, and somebody just shut a drawer in a hurry.",
      "The cake is on the table now, but there isn't a single candle on it. Someone took those too.",
      "Party hats are scattered across the table, and every one of them points a different way.",
      "Whispers and muffled giggles behind the door. Someone in there is waiting for you."
    ],
    sc:[
      "Next to the note sits a tiny party hat. Inside, in wobbly writing: \"Whoever makes it to the end gets the first wish.\" Somebody here is very confident.",
      "A blue balloon drifts slowly past, as if it knows the way. Balloons can't read, though. That part is up to you."
    ],
    hd:["Confetti on the Floor","Pop!","Humming Next Door","The Smell of Cake","Missing Candles","Party Hats","Giggles Behind the Door"],
    end:"You found the surprise! Now the party can really begin."
  }
});

reg({
  id:"dinos",
  label:"Dinosaurs",
  chip:"🦖",
  deco:"🦖",
  who:"dino explorers",
  pw:"Big dino roar",
  pwKid:"ROAR",
  intro:"Dino explorers, off you go! A dinosaur egg has gone missing, and every note brings you closer to it.",
  end:"You found the dinosaur egg!",
  palette:["#4a7a1f","#a0522d"],
  hero:{
    title:"The Lost Tyrannosaurus Egg",
    open:"Quick, {מי}! A rare tyrannosaurus egg has disappeared from the museum, and Mama Tyrannosaurus is furious. If it hatches before you find it, a baby dinosaur will be stomping down the hallway looking for breakfast. Whoever took it left clues behind, and the clock is ticking.",
    oath:"We promise to search every corner, stay brave when we hear a roar, and bring the egg back to its mother.",
    ch:[
      "Giant footprints across the floor, each one as big as a bathtub.",
      "A roar rolls in from far away. That's Mama Tyrannosaurus, and she's worried about her egg.",
      "You've found a tiny piece of shell. The egg has started to crack!",
      "A pterodactyl swoops overhead and dips one wing towards the way ahead.",
      "A huge brontosaurus has lain down right across the path, and it refuses to budge.",
      "Tap, tap, tap, from inside the egg. Someone in there wants out.",
      "The air here is warm, like standing next to a nest. The egg is very close."
    ],
    sc:[
      "Behind a giant leaf lies a bone with words scratched into it: \"Whoever understands puzzles understands dinosaurs.\" Somebody out there is on your side.",
      "The ground shakes a little. It's only a stegosaurus scratching its back against a tree, and it swishes its spiky tail towards the next clue."
    ],
    hd:["Giant Footprints","A Distant Roar","A Piece of Shell","The Pterodactyl's Signal","Brontosaurus Roadblock","Tap Tap Tap","A Warm Nest"],
    end:"You found the egg! It hatched safely back in the nest, and the baby's very first squeak sounded a lot like \"thank you.\""
  }
});

reg({
  id:"heroes",
  label:"Superheroes",
  chip:"🦸",
  deco:"★",
  who:"superheroes",
  pw:"Super powers",
  pwKid:"HERO",
  intro:"Superheroes, the city needs you! Complete every mission to reach the treasure.",
  end:"You saved the day! The treasure is yours.",
  palette:["#c62828","#1f4fbf","#d98a00"],
  hero:{
    title:"The City Needs You",
    open:"Suit up, {מי}! Baron Mayhem has taken over the city and hidden its power core. He's left a riddle on every corner, sure that nobody in town is clever enough to solve them. He just hasn't met you yet.",
    oath:"We promise to use our powers only for good and to save the city.",
    ch:[
      "Baron Mayhem left an enormous mess here. He also left a clue.",
      "Sirens are wailing all over the city, and every traffic light is stuck on amber.",
      "The Baron has cut the power on the high street, but your hero torches are still shining.",
      "Laughter echoes from a rooftop: \"You'll never make it!\" You already know you will.",
      "One of the Baron's robots has broken down in the middle of the road. The road is clear.",
      "People are stepping out onto their balconies to cheer you on.",
      "The power core is glowing just ahead of you."
    ],
    sc:[
      "A little Mayhem robot is rolling around here, beeping. When you get close it panics, zooms off, and drops the next note on its way out.",
      "Sprayed across the wall in giant letters: \"YOU HAVE NO CHANCE!\" And underneath, very small: \"unless you solve the puzzle.\" Careless, Baron."
    ],
    hd:["The Baron's Mess","Sirens in the City","Lights Out","The Villain Laughs","A Broken Robot","The City Cheers","The Power Core"],
    end:"You saved the city! Baron Mayhem says he's sorry and promises to go home and tidy his room."
  }
});

reg({
  id:"fairy",
  label:"Princesses & Knights",
  short:"Knights",
  chip:"👑",
  deco:"♛",
  who:"knights and princesses",
  pw:"Once upon a time",
  pwKid:"KING",
  intro:"Once upon a time, a magic treasure was hidden in a castle. Brave knights and princesses, your quest begins!",
  end:"You've reached the castle's treasure room!",
  palette:["#b0307a","#6a3fb3"],
  hero:{
    title:"The Spell on the Kingdom",
    open:"Hear ye, {מי}! A grumpy witch has cast a spell on the kingdom: every colour has drained away, and the King and Queen have fallen fast asleep. She hid the key that breaks the spell and scattered enchanted riddles all through the castle. Only the bravest knights and the cleverest princesses will find it.",
    oath:"We promise to be brave, to help anyone in need, and to break the spell.",
    ch:[
      "The castle's first gate swings open with a long, slow creak.",
      "A dragon is asleep by the stairs, and a puff of smoke curls out of its nose with every breath.",
      "In the castle garden, one flower has turned red again. The spell is starting to crack.",
      "The witch has sent crows to shout wrong answers at you. Don't listen to a word.",
      "Through the window you can see the tall tower now. The King and Queen are sleeping at the top.",
      "The Queen stirs in her sleep and smiles, as if she can hear you coming.",
      "Colour is creeping back onto the walls, one stone at a time. The spell is fading."
    ],
    sc:[
      "By the well sits a frog wearing a tiny crown. \"I used to be a prince,\" it croaks, \"and only someone who solves every riddle can save me too.\"",
      "The witch appears in a puff of purple smoke and cackles: \"That dragon only sleeps for ten more minutes!\" Then she's gone. Better hurry."
    ],
    hd:["The First Gate","The Sleeping Dragon","A Flower Turns Red","The Witch's Crows","A Tower in Sight","The Queen Stirs","The Spell Fades"],
    end:"The spell is broken! The colours are back, the King and Queen are awake, and you've been crowned the heroes of the kingdom."
  }
});

reg({
  id:"ocean",
  label:"Under the Sea",
  short:"Sea",
  chip:"🐠",
  deco:"≈",
  who:"divers",
  pw:"Deep blue sea",
  pwKid:"FISH",
  intro:"Divers, down into the deep! A treasure has sunk to the bottom of the sea, and every note takes you closer.",
  end:"You've reached the bottom of the sea!",
  palette:["#0e6e8c","#138a8a"],
  hero:{
    title:"The Sea King's Pearl",
    open:"Dive in, {מי}! The Sea King's magic pearl has disappeared, and without it the sea is slowly draining away. A sneaky octopus hid it and left messages in black ink all over the seabed. Masks on, take a deep breath, and down you go.",
    oath:"We promise to protect the sea and everything that lives in it, and to bring the pearl back to the King.",
    ch:[
      "A school of bright fish swims ahead of you, showing the way.",
      "You've found an empty shell, still warm. The pearl was here, and not long ago.",
      "A sleepy shark drifts past. Very quietly now.",
      "The octopus has squirted ink over this message. Lucky for you, it missed the important part.",
      "An old sea turtle nods slowly at you: \"You're on the right track.\"",
      "More and more bubbles are rising, and every one of them comes from the same rock.",
      "A message arrives from the palace: the Sea King himself is waiting for you."
    ],
    sc:[
      "A little seahorse clings to your arm and whispers: \"The octopus hid the next clue exactly where nobody would think to look. But you will.\"",
      "A dolphin leaps over the waves, laughing. It has a bottle in its mouth with the next note inside, and it will only hand it over once you've solved this one."
    ],
    hd:["A School of Fish","An Empty Shell","A Sleepy Shark","The Ink Blot","An Old Sea Turtle","Bubbles Everywhere","A Message from the Palace"],
    end:"You found the pearl! The sea is full again, and the Sea King invites you to a celebration in his underwater palace."
  }
});

reg({
  id:"football",
  label:"Football",
  chip:"⚽",
  deco:"●",
  who:"players",
  pw:"Winning goal",
  pwKid:"GOAL",
  intro:"Players, take the field! Every challenge is a pass, and the winning goal is waiting at the end.",
  end:"Final whistle! You won.",
  palette:["#138a4f","#333333"],
  hero:{
    title:"The Trophy That Vanished Before the Final",
    open:"Listen up, {מי}! An hour before the big final, the championship trophy vanished from the changing room. All the referee found was a stack of coded notes, and no trophy means no match. Coach is counting on you: solve every challenge, pass by pass, all the way to the winning goal.",
    oath:"We promise to play fair, pass to our teammates, and never give up before the final whistle.",
    ch:[
      "A clean first pass, right to your feet, just like in practice.",
      "The crowd in the stands is already chanting your name, and the match hasn't even started.",
      "The referee checks the clock and frowns. Kick-off is getting close, and the trophy is still missing.",
      "The other team has built a wall in front of you. This calls for a clever move, not a hard kick.",
      "In the warm-up your shot smacks the crossbar and bounces out. So close.",
      "Coach is smiling on the sideline and gives you a big thumbs-up.",
      "One minute to kick-off. The teams are lining up in the tunnel, and the trophy is almost in your hands."
    ],
    sc:[
      "In the changing room you find a single boot with a note tucked inside: \"Whoever wants the trophy has to be smart, not just fast.\"",
      "The team mascot, a big yellow bird, flaps its wings at you from the stands and points. Is that a clue, or is it just happy to see you?"
    ],
    hd:["First Pass","The Crowd Chants","The Referee Checks the Clock","The Wall","Off the Crossbar","Coach Smiles","One Minute Left"],
    end:"Goal! You found the trophy, the final can begin, and you're the stars of the match."
  }
});

reg({
  id:"magic",
  label:"Wizards",
  chip:"🪄",
  deco:"✧",
  who:"young wizards",
  pw:"Abracadabra",
  pwKid:"WAND",
  intro:"Young wizards, the secret spell has scattered all over the place! Gather it back, note by note.",
  end:"The spell is whole again!",
  palette:["#5b2a86","#9a6b00"],
  hero:{
    title:"The Scattered Spell",
    open:"Wands ready, {מי}! The Great Wizard sneezed right in the middle of a spell, and the words flew off in every direction. Without the whole spell, every wand has stopped working and not a single rabbit will come out of a hat. Gather the words note by note and bring the magic back.",
    oath:"We promise to use magic only for good and to gather every last word of the spell.",
    ch:[
      "A tiny spark pops out of the wand, then another. The magic is waking up.",
      "A white owl lands on the windowsill with a coded message tied to its leg.",
      "The spell book flips itself open to exactly the right page.",
      "A rabbit peeks out of the hat, stares at you for a moment, and ducks back inside.",
      "The potion in the cauldron has turned from grey to purple.",
      "The stars on the ceiling are shuffling into the shape of an arrow.",
      "The Great Wizard is holding the wand ready. Only the last few words are missing."
    ],
    sc:[
      "A scroll rolls to your feet and unfurls: \"One word of the spell is hiding here, and only sharp eyes will spot it.\" It seems the scroll was waiting for you.",
      "A black cat in a tiny pointed hat sits by the note, purring. Every time you solve a puzzle, its hat gives off a little sparkle."
    ],
    hd:["A Spark from the Wand","The Owl's Message","The Spell Book Opens","A Rabbit Peeks Out","The Potion Changes Colour","An Arrow of Stars","Almost Whole"],
    end:"The spell is whole! Every wand works again, and you've each earned an official Certificate of Magic."
  }
});

reg({
  id:"jungle",
  label:"Jungle",
  chip:"🌴",
  deco:"☘",
  who:"rangers",
  pw:"Roar of the lion",
  pwKid:"ROAR",
  intro:"Rangers, into the jungle! Follow the signs, and the treasure is yours at the end.",
  end:"You made it out of the jungle!",
  palette:["#2e7d32","#8d6e00"],
  hero:{
    title:"The Lion's Lost Crown",
    open:"Binoculars up, {מי}! The King of the Jungle has lost his crown, and now every animal is arguing over who should be king instead. Find the crown and you bring peace back to the jungle. The cheeky monkey has hidden clues among the trees, so grab your gear and let's go.",
    oath:"We promise to respect every animal, stay on the trails, and give the crown back to the lion.",
    ch:[
      "Fresh banana peels are scattered along the trail. The cheeky monkey came this way.",
      "A bright parrot flaps over your heads, squawking, \"Close! Close!\"",
      "A giant snake is asleep on a low branch. Tiptoe past.",
      "A friendly elephant lowers its head and offers you a ride on its back.",
      "A waterfall blocks the trail, and there's no bridge anywhere.",
      "A roar rumbles through the trees. The lion is waiting for his crown.",
      "Something golden is glinting between the leaves."
    ],
    sc:[
      "The monkey hangs upside down from a branch, giggling: \"You've only found some of my clues! You'll never find the rest!\" Then it accidentally drops the next note.",
      "A drowsy leopard lifts its head. \"I tried to find the crown too,\" it yawns. \"The riddles were too hard for me. Maybe not for you.\""
    ],
    hd:["Monkey Tracks","The Bright Parrot","Snake on a Branch","An Elephant Ride","The Waterfall","The Lion Roars","Gold Among the Leaves"],
    end:"You found the crown! The lion is king once more, and the whole jungle is celebrating in your honour."
  }
});

/* ---------- "other": the user's own theme, typed in English ---------- */
const WORK=/\b(office|team|teams|work|company|staff|conference|offsite|off-site|department|colleagues?|coworkers?|co-workers?|management|employees?|retreat|onboarding)\b/i;
const BDAY=/\bbirthday\b|\bbday\b/i;
// "Maya's birthday", "birthday party for Sam", "Sam's 7th birthday" -> the name, or ''
const bdayName=n=>{let m=n.match(/^(?:for\s+)?([A-Z][\w-]*(?:\s[A-Z][\w-]*)?)['’]s\b.*birthday/i);if(m)return m[1];m=n.match(/birthday(?:\s+party)?\s+(?:for|of)\s+([A-Za-z][\w-]*(?:\s[A-Z][\w-]*)?)/i);return m?m[1]:''};
const KNOWN=[['unicorn','🦄',300],['cat','🐱',30],['kitten','🐱',30],['dog','🐶',25],['puppy','🐶',25],['horse','🐴',28],['pony','🐴',28],['butterfl','🦋',280],['flower','🌸',330],['robot','🤖',200],['car','🚗',0],['race','🏎️',0],['train','🚂',10],['plane','✈️',205],['candy','🍭',320],['sweet','🍭',320],['ice cream','🍦',330],['chocolate','🍫',20],['halloween','🎃',28],['christmas','🎄',130],['easter','🐣',55],['thanksgiving','🦃',30],['sport','🏅',45],['basketball','🏀',25],['baseball','⚾',0],['tennis','🎾',75],['music','🎵',260],['art','🎨',310],['painting','🎨',310],['science','🔬',190],['circus','🎪',350],['winter','❄️',200],['snow','⛄',200],['summer','☀️',45],['beach','🏖️',195],['forest','🌲',120],['woods','🌲',120],['farm','🐄',95],['ninja','🥷',0],['dragon','🐉',130],['queen','👑',45],['king','👑',45],['castle','🏰',260],['police','👮',220],['firefight','🚒',5],['doctor','🩺',170],['cook','🍳',30],['baking','🧁',330],['fairy tale','📖',270],['book','📖',270],['mermaid','🧜',185],['camp','⛺',100],['paris','🗼',225],['france','🗼',225],['italy','🍕',140],['japan','🗾',355],['london','💂',0],['england','💂',0],['america','🗽',215],['new york','🗽',215],['egypt','🐫',38],['office','💼',210],['team','🤝',210]];
function hsl2hex(h,s,l){s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function look(n){
 if(!n)return {emoji:'✏️',hue:null,palette:null};
 const low=n.toLowerCase();
 const k=KNOWN.find(([w])=>new RegExp('(^|[^a-z])'+w+(/[a-z]$/.test(w)&&w.length>3?'':'(s|es)?(?![a-z])')).test(low));
 const hue=k?k[2]:(TH.util&&TH.util.hs?TH.util.hs(n):[...n].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7))%360;
 return {emoji:k?k[1]:'⭐',hue,palette:[hsl2hex(hue,62,36),hsl2hex((hue+40)%360,55,34),hsl2hex((hue+320)%360,50,38)]};
}
const text=st=>TH.cleanFree(st.themeOther).text;
// a short free text that names a built-in theme ("pirate", "Dinosaurs", "under the sea") plays that theme
const SAME=[['pirates',/\bpirates?\b|\btreasure island\b/],['space',/\bspace\b|\bastronauts?\b|\brockets?\b|\bplanets?\b/],['detectives',/\bdetectives?\b|\bmyster(y|ies)\b|\bspy\b|\bspies\b/],['dinos',/\bdino(saur)?s?\b/],['heroes',/\bsuper ?heroe?s?\b/],['fairy',/\bprincess(es)?\b|\bknights?\b|\bfairy ?tales?\b/],['ocean',/\bocean\b|\bunder ?(the )?sea\b|\bunderwater\b/],['football',/\bsoccer\b|\bfootball\b/],['magic',/\bmagic\b|\bwizards?\b|\bmagicians?\b/],['jungle',/\bjungle\b|\bsafari\b/]];
const same=n=>{if(!n||n.split(/\s+/).length>3)return null;const low=n.toLowerCase();const k=SAME.find(([,re])=>re.test(low));return k?TH.themes.getStrict(k[0],'en'):null};

reg({
  id:"other",
  label:"Other (your own theme)",
  short:"Other",
  chip:"✏️",
  hero:{
    title:"The Big Mission",
    open:"Listen carefully, {מי}. Something important has gone missing, and you're the only ones who can bring it back. Whoever took it couldn't resist leaving clues, each one in code and each one pointing to the next. Keep your wits about you.",
    oath:"We promise to solve every puzzle, help our team, and not give up until the very end.",
    ch:[
      "The first clue is cracked, and now you know where to start.",
      "You're heading the right way: there are more footprints on the floor.",
      "Something strange is going on. This note is in different handwriting.",
      "Another piece of the puzzle falls into place, and the picture is getting clearer.",
      "You're getting closer, and whoever scattered these notes is starting to worry.",
      "Almost there. The notes are getting shorter, as if the writer was in a hurry.",
      "The end is in sight."
    ],
    sc:[
      "Next to the note, someone has scribbled a mark in a hurry. They didn't expect you to get here this fast.",
      "A faint voice calls from somewhere down the hall: \"Keep going!\" Someone is counting on you."
    ],
    hd:["The First Clue","The Right Way","Something Strange","A Piece of the Puzzle","Someone's Worried","Almost There","The End in Sight"],
    end:"You did it! Mission complete, and you're the heroes of the day."
  },
  // free text: texts, emoji, colours and story are built from what the user typed
  resolve(st){const n=text(st);const c=look(n);
   if(n&&BDAY.test(n)){const b=TH.themes.getStrict&&TH.themes.getStrict('birthday','en');if(b)return {deco:b.deco,who:b.who,pw:b.pw,pwKid:b.pwKid,intro:b.intro,end:b.end,name:n,palette:b.palette,hue:330}}
   const t=same(n);if(t)return {deco:t.deco,who:t.who,pw:t.pw,pwKid:t.pwKid,intro:t.intro,end:t.end,name:n,palette:t.palette,hue:null};
   const work=WORK.test(n);
   const short=n&&!work&&n.replace(/[^A-Za-z]/g,'').length<=9&&n.split(/\s+/).length<=2;
   return {deco:c.hue==null?'★':c.emoji,who:work?'team':'heroes',pw:work?'Teamwork':(short?n+' treasure':'Our treasure'),pwKid:work?'TEAM':'GOLD',
    intro:work?'Every note leads to the next one, and at the end there is a locked box only the whole team can open.':(n?`Today's hunt: ${n}. `:'')+'Every note leads to the next one, and a treasure is waiting at the end.',
    end:n?(work?'Well done, team! The box is open.':`Well done! The ${n} mission is complete.`):'Well done! You made it to the treasure.',
    name:n,palette:c.palette,hue:c.hue}},
  resolveHero(st){const n=text(st);if(!n)return null;
   const sub=x=>x.replace(/\{theme\}/g,n);
   if(BDAY.test(n)){const b=TH.themes.getStrict&&TH.themes.getStrict('birthday','en');if(!b||!b.hero)return null;const who=bdayName(n);
    return who?Object.assign({},b.hero,{open:`Uh-oh, {מי}! Someone has hidden ${who}'s birthday surprise and left a trail of coded notes in its place. Each note leads to the next, and the surprise is waiting at the very end. No surprise, no party.`,end:`You found the surprise! Happy birthday, ${who}. Now the party can really begin.`}):b.hero}
   const t=same(n);if(t)return t.hero||null;
   if(WORK.test(n))return {title:'The Locked Box',
    open:'Right, {מי}. Someone has locked the surprise box and hidden the code in a string of encrypted notes around the office. Each note points to the next, and nobody will crack them all on their own. This one takes the whole team.',
    oath:'We promise to think together, listen to everyone, and not give up until the box is open.',
    ch:['The first note is open, and now you know where this starts.','Someone has left a small pencil mark on the edge of the page. That\'s a direction.','Somebody in this room knows more than they\'re letting on.','Another digit of the code is yours.','The box is close now. You can almost hear it rattle.','One more step.','The code is nearly complete. Whoever set this up is starting to sweat.'],
    sc:[],
    hd:['The Brief','A Pencil Mark','Someone Knows','Another Digit','Getting Warm','One More Step','Nearly Cracked'],
    end:'The box is open! That one took the whole team.'};
   const h={title:'Operation {theme}',
    open:'Here\'s the mission, {מי}. Someone has hidden a treasure, and the only way to it is a trail of coded notes, each one leading to the next. Today\'s theme: {theme}. Keep your eyes open and your wits sharp.',
    oath:'We promise to solve every puzzle, help our team, and bring the treasure back.',
    ch:['The first clue is cracked, and now you know where to start.','You\'re heading the right way: there are more footprints on the floor.','Something strange is going on. This note is in different handwriting.','You\'ve found the first piece of the treasure.','You\'re getting closer, and whoever hid the treasure is starting to worry.','Almost there. The notes are getting shorter, as if the writer was in a hurry.','The treasure is in sight.'],
    sc:['Next to the note, someone has scribbled a mark in a hurry. Whoever hid the treasure didn\'t expect you to get here this fast.','A faint voice calls from somewhere down the hall: "Keep going!" Someone is counting on you.'],
    hd:['The First Clue','The Right Way','Something Strange','A Piece of the Treasure','Someone\'s Worried','Almost There','Treasure in Sight'],
    end:'You did it! The treasure is back, and you\'re the heroes of the day.'};
   return {title:h.title.replace('{theme}',n.replace(/(^|\s)([a-z])/g,(m,a,b)=>a+b.toUpperCase())),open:sub(h.open),oath:sub(h.oath),ch:h.ch.map(sub),sc:h.sc.map(sub),hd:h.hd,end:sub(h.end)}}
});
})(window.TH);
