/* English content banks the engine and the puzzles draw from (picture words, riddles, trivia, story twists, …).
   Same shapes as js/data/he/banks.js, written fresh in English.
   Tokens the engine replaces in the long messages: {מקום} = the hiding place, {מילה} = a word to remember,
   {מי} = the team (long secret message only). They stay in Hebrew because the engine looks for exactly these. */
(function(TH){
const D=TH.data.en=TH.data.en||{}, {norm}=D;

// keyword -> emoji, also used to find the keyword in a free-text place (lowercase, singular; specific things before rooms)
const EMO=[['sofa','🛋️'],['couch','🛋️'],['armchair','🛋️'],['cushion','🛋️'],['bed','🛏️'],['pillow','🛏️'],['blanket','🛏️'],['duvet','🛏️'],
 ['shoe','👟'],['boot','🥾'],['sock','🧦'],['wardrobe','🚪'],['closet','🚪'],['cupboard','🚪'],['door','🚪'],['fridge','🧊'],['freezer','🧊'],['table','🍽️'],['chair','🪑'],['stool','🪑'],['bench','🪑'],
 ['bathtub','🛁'],['bath','🛁'],['shower','🚿'],['toilet','🚽'],['sink','🚰'],['tap','🚰'],['towel','🧻'],['tv','📺'],['television','📺'],['computer','💻'],['laptop','💻'],
 ['keyboard','⌨️'],['printer','🖨️'],['toy','🧸'],['teddy','🧸'],['book','📚'],['bookcase','📚'],['bookshelf','📚'],['shelf','📚'],
 ['plant','🪴'],['pot','🪴'],['piano','🎹'],['clock','⏰'],['mirror','🪞'],['window','🪟'],['curtain','🪟'],['oven','🍳'],['stove','🍳'],['microwave','🍳'],['kettle','☕'],['mug','☕'],['cup','☕'],['coffee','☕'],
 ['tree','🌳'],['car','🚗'],['coat','🧥'],['jacket','🧥'],['hat','🧢'],['bag','🎒'],['backpack','🎒'],['pocket','👖'],['drawer','🗄️'],['desk','🗄️'],['cabinet','🗄️'],['laundry','🧺'],['basket','🧺'],
 ['bin','🗑️'],['umbrella','☂️'],['bike','🚲'],['bicycle','🚲'],['ball','⚽'],['picture','🖼️'],['painting','🖼️'],['lamp','💡'],['phone','📱'],['guitar','🎸'],['suitcase','🧳'],['box','📦'],
 ['rug','🧶'],['carpet','🧶'],['mat','🧶'],['dog','🐕'],['cat','🐈'],['aquarium','🐠'],['fishbowl','🐠'],['whiteboard','📋'],['board','📋'],['fan','🌀'],['radio','📻'],['globe','🌍'],
 ['bucket','🪣'],['broom','🧹'],['candle','🕯️'],['stair','🏠'],['kitchen','🍳'],['garden','🌳'],['yard','🌳'],['balcony','🪴'],['garage','🚗'],['hall','🏠'],['attic','🏠']];

// letter -> two riddles whose answers start with it
const RID={
 A:[['ant','I am tiny, I march in long lines, and I can carry a crumb bigger than my head.'],['apple','I crunch when you bite me, I grow on a tree, and I come in red or green.']],
 B:[['banana','I wear a yellow jacket that you peel off before you eat me.'],['bee','I buzz from flower to flower and make something sweet for your toast.']],
 C:[['cat','I purr when I\'m happy, I sleep most of the day, and I nearly always land on my feet.'],['clock','I have hands but no fingers, and a face but no nose.']],
 D:[['duck','I paddle on the pond and say quack.'],['drum','Hit me with a stick and I go boom.']],
 E:[['egg','A hen lays me, you crack me, and sometimes I end up scrambled.'],['elephant','I have a trunk, but I never pack it.']],
 F:[['frog','I start life as a tadpole and end up hopping and croaking.'],['feather','Birds are covered in me, and I tickle if you brush me under your nose.']],
 G:[['goat','I have a little beard, I nibble almost anything, and I say maaa.'],['glove','I have five fingers but no bones, and I keep your hand warm.']],
 H:[['horse','You can ride me, I have a long mane, and I can sleep standing up.'],['hat','I sit on your head and keep off the sun or the rain.']],
 I:[['igloo','I am a round house built from blocks of snow.'],['ice','I am water that got so cold it went hard. Leave me in the sun and I disappear.']],
 J:[['juice','Squeeze an orange hard enough and out I come.'],['jigsaw','I arrive in a box in a hundred pieces, and you put me back together.']],
 K:[['kite','I fly on a string, but only when the wind joins in.'],['key','I am small and made of metal. Without me, the door stays locked.']],
 L:[['lion','I have a shaggy mane and the loudest roar on the plains.'],['lemon','I am yellow and so sour I make your whole face scrunch up.']],
 M:[['moon','I shine at night. Some nights I am round, some nights I am thin as a fingernail.'],['mouse','I am small, I love cheese, and I keep well away from cats.']],
 N:[['nest','Birds build me out of twigs and lay their eggs in me.'],['nose','You have one in the middle of your face, and it knows when dinner is ready.']],
 O:[['owl','I stay up all night and say hoo-hoo.'],['orange','I am a fruit and a colour at the same time.']],
 P:[['penguin','I am a bird who can\'t fly, but I swim beautifully, and I always look dressed for a wedding.'],['pizza','I am round, I get cut into triangles, and I am covered in cheese.']],
 Q:[['queen','I wear a crown and sit on a throne next to the king.'],['quilt','I am a warm blanket sewn together from lots of little squares.']],
 R:[['rainbow','I show up after the rain, wearing seven colours.'],['rabbit','I have long ears and a fluffy tail, and I would do anything for a carrot.']],
 S:[['snail','I go very slowly and carry my house on my back.'],['sun','I am hot and bright, and I come up every morning without being asked.']],
 T:[['tiger','I am a very big cat with orange fur and black stripes.'],['train','I run on tracks, I pull carriages, and I stop at every station.']],
 U:[['umbrella','Open me when it rains and I keep you dry.'],['unicorn','I look like a white horse with one horn, and I only live in stories.']],
 V:[['violin','I have four strings, and you play me with a bow.'],['volcano','I am a mountain with fire inside, and every so often I erupt.']],
 W:[['whale','I am the biggest animal in the sea, and I blow water out of the top of my head.'],['watch','I sit on your wrist and tell you the time.']],
 X:[['xylophone','Tap my wooden bars with little hammers and I play a tune.'],['x-ray','A photo the doctor takes that shows your bones.']],
 Y:[['yo-yo','I drop down on a string and climb back up to your hand.'],['yolk','I am the yellow middle of an egg.']],
 Z:[['zebra','I look like a horse in black-and-white pyjamas.'],['zip','I run up and down your coat and close it with my little teeth.']]
};

// letter -> two acrostic poem lines starting with it (pictures only: the lines never hint at the trick)
const ACR={
 A:['A lamp is still on in the hall,','All the clocks agree for once,'],
 B:['Behind the house the wind picks up,','Boots are lined up by the door,'],
 C:['Clouds are drifting over the roof,','Crumbs on the table tell a story,'],
 D:['Down the stairs a floorboard creaks,','Dust is dancing in the light,'],
 E:['Every cupboard holds its breath,','Early birds are on the fence,'],
 F:['Footsteps pad across the rug,','Far away a dog is barking,'],
 G:['Grandpa\'s chair is rocking slowly,','Green leaves tap against the glass,'],
 H:['Half a sandwich, left behind,','Hats are hanging on their hooks,'],
 I:['In the garden, someone whistles,','It is quieter than usual,'],
 J:['Jars of buttons line the shelf,','Just a whisper in the kitchen,'],
 K:['Keys are jingling in a pocket,','Kettles hum before they sing,'],
 L:['Light is slipping under the door,','Long shadows stretch across the floor,'],
 M:['Maps are rolled up on the desk,','Mud is drying on the step,'],
 N:['Nobody has touched the biscuits,','Night is folding up the street,'],
 O:['Over the fence a cat is watching,','Old coats smell of rain and pine,'],
 P:['Puddles shine along the path,','Pencils rattle in a tin,'],
 Q:['Quietly a page is turned,','Quick as a sparrow, someone passes,'],
 R:['Rain is drumming on the window,','Round the corner, footsteps stop,'],
 S:['Somebody left the radio on,','Slippers wait beside the bed,'],
 T:['The curtains twitch, then settle down,','Toast is cooling on a plate,'],
 U:['Up in the attic, boxes wait,','Under the stairs it smells of polish,'],
 V:['Voices drift in from the garden,','Very softly, the clock ticks on,'],
 W:['Wind is rattling the letterbox,','Warm socks hang above the heater,'],
 X:['X marks a spot on an old, creased map,','Xylophone notes float down the hall,'],
 Y:['Yesterday\'s paper is on the mat,','Yellow light spills from the kitchen,'],
 Z:['Zigzag footprints cross the snow,','Zips and buttons in a jar,']
};

// long secret message (the "longc" note): {מי} = the team, {מקום} = the place
const LONGT=['Well done, {מי}. You have cracked a long secret message, which most people give up on. Your next note is waiting {מקום}. Off you go.','Top secret: the treasure is close now. To carry on with the mission, look {מקום}. Good luck.','Only the sharpest {מי} make it this far. Your next stop is {מקום}. Tell nobody.'];

// long game: a short sentence around the place (the engine puts the place where {מקום} is). Keep these short: some ciphers allow 40 letters in all.
const LONGS=['Your next note is {מקום}','The next clue is hiding {מקום}','Nice work. Now look {מקום}','Go and check {מקום}','One step closer. Look {מקום}'];
// long messages: the hiding place always ends the sentence, so the last words are the answer
const LONGS_L=['You cracked it. Whoever reads this should go straight {מקום}','Sharp work. Someone left you an important clue. It is waiting {מקום}','Top secret. Only a real codebreaker would think to look {מקום}','Stop and listen. The treasure is close, and your next step is {מקום}','Good. Take a breath, look around, then find the next clue {מקום}'];
// messages that plant a word the players need at the very end (cross-note clue)
const LONGS_M=['Remember the word {מילה}. You need it at the end. Now look {מקום}','A small secret: {מילה} opens the last lock. Your next note is {מקום}','Write down {מילה} and tell nobody. Then hurry {מקום}'];
const RECALL=['blue','gold','owl','star','diamond','tiger','cloud','lemon','dolphin','rainbow','lantern','fox'];

// [tier, answer, question]  tier 1 = young kids, 2-3 = older kids, 4 = teens and adults
const TRIV=[
 [1,'dog','Which animal barks and wags its tail?'],[1,'cat','Which animal says miaow?'],[1,'cow','Which animal gives us milk?'],[1,'green','What colour is grass?'],
 [1,'blue','What colour is the sky on a clear day?'],[1,'yellow','What colour is a banana?'],[1,'red','What colour is a ripe tomato?'],[1,'sun','What shines in the sky during the day?'],
 [1,'moon','What shines in the sky at night?'],[1,'honey','What do bees make?'],[1,'egg','What does a hen lay?'],[1,'winter','Which season is the coldest?'],
 [1,'summer','Which season is the hottest, when people go to the beach?'],[1,'seven','How many days are there in a week? (in words)'],[1,'ten','How many fingers are there on two hands? (in words)'],
 [1,'ear','What do you hear with?'],[1,'nose','What do you smell with?'],[1,'book','What do you borrow from a library?'],[1,'rain','What falls from the clouds and gets everyone wet?'],
 [1,'elephant','Which animal has a trunk?'],[1,'carrot','Which orange vegetable do rabbits love?'],[1,'bread','What does a baker bake?'],
 [1,'zebra','Which animal has black and white stripes?'],[1,'fox','Which orange animal has a bushy tail and lives in a den?'],[1,'queen','Who wears a crown and is married to the king?'],
 [1,'juice','What do you get when you squeeze an orange?'],[1,'six','How many legs does an insect have? (in words)'],[1,'five','How many fingers are on one hand? (in words)'],
 [1,'kitten','What do you call a baby cat?'],[1,'puppy','What do you call a baby dog?'],[1,'snow','What is cold, white and good for making a snowman?'],
 [1,'milk','What white drink comes from a cow?'],[1,'owl','Which bird stays awake at night and says hoo-hoo?'],[1,'frog','Which green animal hops and croaks?'],
 [1,'jam','What sweet spread is made from fruit and goes on toast?'],[1,'violin','Which instrument do you play with a bow?'],[1,'box','What do you put a present in before you wrap it?'],
 [1,'water','What comes out of a tap?'],[1,'pink','What colour do you get when you mix red and white?'],
 [2,'camel','Which desert animal has a hump?'],[2,'London','What is the capital of England?'],[2,'Rome','What is the capital of Italy?'],[2,'Paris','What is the capital of France?'],
 [2,'Mars','Which planet is called the Red Planet?'],[2,'Nile','Which long river flows through Egypt?'],[2,'Africa','On which continent do lions and zebras live in the wild?'],
 [2,'ant','Which tiny, hard-working insect carries crumbs back to its nest?'],[2,'dolphin','Which clever mammal swims in the sea and leaps over waves?'],
 [2,'spider','Which creature has eight legs and spins a web?'],[2,'caterpillar','What was a butterfly before it was a butterfly?'],[2,'plane','What do you fly in to go abroad?'],
 [2,'September','In which month does the school year usually start?'],[2,'football','Which game do you play by kicking a ball into a goal?'],[2,'piano','Which instrument has black and white keys?'],
 [2,'guitar','Which instrument usually has six strings?'],[2,'north','Which way does a compass needle point?'],[2,'kangaroo','Which Australian animal hops and carries its baby in a pouch?'],
 [2,'Mexico','Which country is just south of the United States?'],[2,'pizza','Which Italian dish is round and covered in tomato and cheese?'],[2,'Jupiter','Which is the biggest planet?'],
 [2,'square','What shape has four equal sides?'],[2,'Noah','Who built an ark and filled it with animals, two by two?'],[2,'January','What is the first month of the year?'],
 [2,'oxygen','Which gas do we need to breathe?'],[2,'Wednesday','Which day comes in the middle of the week?'],[2,'volcano','What do you call a mountain that can erupt?'],
 [2,'rainbow','What appears in the sky when sunshine and rain meet?'],[2,'hive','Where do bees live?'],[2,'twelve','How many months are in a year? (in words)'],
 [3,'Berlin','What is the capital of Germany?'],[3,'Madrid','What is the capital of Spain?'],[3,'Tokyo','What is the capital of Japan?'],[3,'Cairo','What is the capital of Egypt?'],[3,'Athens','What is the capital of Greece?'],
 [3,'zebra','Which African animal has stripes, and no two of them have the same pattern?'],[3,'telescope','What do you look through to see faraway stars?'],
 [3,'triangle','What is a shape with three sides called?'],[3,'magnet','What pulls iron nails towards it?'],[3,'compass','What tool tells you which way is north?'],
 [3,'dinosaur','What do we call the giant reptiles that lived millions of years ago?'],[3,'Asia','Which is the biggest continent?'],[3,'hundred','How many centimetres are in a metre? (in words)'],
 [3,'pyramid','What is the ancient Egyptian building with four triangular sides called?'],[3,'Venice','Which Italian city has canals instead of streets?'],[3,'Saturn','Which planet has big, beautiful rings?'],
 [3,'tadpole','What is a frog called when it is very young?'],[3,'equator','What is the imaginary line around the middle of the Earth called?'],[3,'Brazil','Which is the biggest country in South America?'],
 [3,'Amazon','Which river runs through the biggest rainforest in the world?'],[3,'aquarium','What do you call a glass tank for keeping fish?'],[3,'Iceland','Which island country is famous for its geysers, glaciers and volcanoes?'],
 [3,'Everest','What is the highest mountain in the world?'],[3,'skeleton','What do all the bones in your body make up together?'],[3,'quarter','What do you call one of four equal parts?'],
 [3,'hexagon','What is a shape with six sides called?'],[3,'Wales','Which country has a red dragon on its flag?'],[3,'Venus','Which planet is closest in size to Earth?'],
 [3,'yolk','What is the yellow part of an egg called?'],[3,'Arctic','Which ocean is at the North Pole?'],[3,'squid','Which sea creature has ten arms and squirts ink?'],
 // tier 4: teens from 15 and adults
 [4,'Canberra','What is the capital of Australia?'],[4,'Ottawa','What is the capital of Canada?'],[4,'Lisbon','What is the capital of Portugal?'],[4,'Vienna','What is the capital of Austria?'],[4,'Warsaw','What is the capital of Poland?'],
 [4,'Budapest','What is the capital of Hungary?'],[4,'Helsinki','What is the capital of Finland?'],[4,'Nairobi','What is the capital of Kenya?'],[4,'Reykjavik','What is the capital of Iceland?'],[4,'Kathmandu','What is the capital of Nepal?'],
 [4,'Venus','Which is the hottest planet in the solar system?'],[4,'mercury','Which metal is liquid at room temperature?'],[4,'diamond','What is the hardest natural material?'],[4,'helium','Which gas makes balloons float?'],
 [4,'photosynthesis','What is the process by which plants make food from sunlight?'],[4,'gravity','What force keeps your feet on the ground?'],[4,'Einstein','Who came up with the theory of relativity?'],
 [4,'Newton','Who set out the laws of motion, supposedly after an apple fell on him?'],[4,'Copernicus','Who argued that the Earth goes round the Sun, not the other way round?'],
 [4,'Shakespeare','Who wrote Romeo and Juliet?'],[4,'Dickens','Who wrote Oliver Twist?'],[4,'Austen','Who wrote Pride and Prejudice?'],[4,'Orwell','Who wrote Nineteen Eighty-Four?'],
 [4,'Beethoven','Which composer kept writing music after he went deaf?'],[4,'Picasso','Who painted Guernica?'],[4,'Vermeer','Who painted Girl with a Pearl Earring?'],
 [4,'Sahara','What is the largest hot desert in the world?'],[4,'Antarctica','Which continent is almost entirely covered in ice?'],[4,'Pacific','Which is the largest ocean?'],
 [4,'Olympics','Which sporting event is held every four years and has five rings as its symbol?'],[4,'marathon','What is a race of 42.195 kilometres called?'],[4,'chess','Which game has a king, a queen, rooks and knights?'],
 [4,'Titanic','Which ship sank on its first voyage in 1912?'],[4,'France','Which country gave the United States the Statue of Liberty?'],[4,'yen','What is the currency of Japan?'],[4,'zloty','What is the currency of Poland?'],
 [4,'Stonehenge','Which ancient stone circle stands on Salisbury Plain?'],[4,'Hamlet','Which Danish prince asks, "To be, or not to be"?'],[4,'Magellan','Whose expedition was the first to sail all the way round the world?'],
 [4,'quartz','Which crystal keeps time in most cheap watches?'],[4,'oxygen','Which element has the chemical symbol O?'],[4,'zinc','Which metal is used to galvanise steel?'],
 [4,'Jupiter','Which planet has a storm called the Great Red Spot?'],[4,'Pluto','Which former planet was reclassified as a dwarf planet in 2006?'],[4,'Mozart','Which composer wrote The Magic Flute?'],
 [4,'Gutenberg','Who brought the printing press to Europe?'],[4,'Mandela','Who became South Africa\'s president after 27 years in prison?'],[4,'Amundsen','Who led the first expedition to reach the South Pole?'],
 [4,'Mexico','In which country are the ancient Maya city of Chichen Itza and the city of Cancun?'],[4,'Kyiv','What is the capital of Ukraine?'],[4,'haiku','What is a Japanese poem of three lines and seventeen syllables?'],
 [4,'saxophone','Which brass-bodied instrument is played with a reed?'],[4,'Pythagoras','Who gave his name to the theorem about right-angled triangles?'],[4,'Wellington','What is the capital of New Zealand?']
];
function triviaFor(l,lv){const lo=lv<=1?1:lv-1;return TRIV.filter(([m,a])=>m>=lo&&m<=Math.max(lv,1)&&[...a].map(norm).includes(l))}

// first-sound pictures per letter
const SND={A:[['apple','🍎'],['ant','🐜'],['ambulance','🚑']],B:[['banana','🍌'],['balloon','🎈'],['bee','🐝']],C:[['cat','🐈'],['cake','🎂'],['car','🚗']],
 D:[['dog','🐕'],['duck','🦆'],['drum','🥁']],E:[['egg','🥚'],['elephant','🐘'],['envelope','✉️']],F:[['fish','🐟'],['frog','🐸'],['fox','🦊']],
 G:[['goat','🐐'],['grapes','🍇'],['guitar','🎸']],H:[['hat','🎩'],['horse','🐴'],['house','🏠']],I:[['ice','🧊'],['ice cream','🍦'],['island','🏝️']],
 J:[['juice','🧃'],['jeans','👖'],['jigsaw','🧩']],K:[['key','🔑'],['kite','🪁'],['kangaroo','🦘']],L:[['lemon','🍋'],['lion','🦁'],['leaf','🍃']],
 M:[['moon','🌙'],['mouse','🐭'],['milk','🥛']],N:[['nose','👃'],['nest','🪺'],['nut','🥜']],O:[['octopus','🐙'],['orange','🍊'],['owl','🦉']],
 P:[['pizza','🍕'],['penguin','🐧'],['pig','🐷']],Q:[['queen','👸'],['question mark','❓']],R:[['rabbit','🐇'],['rainbow','🌈'],['robot','🤖']],
 S:[['sun','☀️'],['snail','🐌'],['sock','🧦']],T:[['tiger','🐯'],['train','🚂'],['tomato','🍅']],U:[['umbrella','☂️'],['unicorn','🦄']],
 V:[['violin','🎻'],['volcano','🌋'],['van','🚐']],W:[['whale','🐋'],['watch','⌚'],['window','🪟']],X:[['x-ray','🩻']],
 Y:[['yo-yo','🪀'],['yarn','🧶'],['yacht','🛥️']],Z:[['zebra','🦓'],['zero','0️⃣']]};

// decoy hiding places (wrong answers in multiple choice)
const DIST=['on the bookshelf','under the rug','by the window','inside the wardrobe','behind the curtain','next to the plant pot','under the table','in the laundry basket','by the front door','under the pillow','on the armchair','by the mirror'];
// short words for word searches
const WS_W=['cat','dog','fish','tree','sun','moon','rain','cloud','apple','bread','milk','horse','bear','frog','duck','book','pen','star','ship','sand','fox','owl','cake','key','map','lamp','bell','kite','nest','leaf','snow','hat','egg','bee','goat','lion'];
// smallest to largest
const SIZE_A=[['🐜','ant'],['🐭','mouse'],['🐇','rabbit'],['🐈','cat'],['🐕','dog'],['🐎','horse'],['🦒','giraffe'],['🐘','elephant'],['🐋','whale']];
const NUMQ=[['How many legs does a dog have?',4],['How many colours are in a rainbow?',7],['How many days are in a week?',7],['How many legs does a spider have?',8],['How many fingers are on one hand?',5],
 ['How many wheels does a bicycle have?',2],['How many seasons are in a year?',4],['How many wings does a bird have?',2],['How many legs does an insect have?',6],['How many sides does a triangle have?',3],
 ['How many sides does a square have?',4],['What is 3 plus 6?',9],['What is 10 take away 9?',1],['How many eyes do most people have?',2],['What is 2 plus 2 plus 2?',6]];
const MOVES=[['🐸','Hop like a frog'],['🦩','Lift one leg like a flamingo'],['👏','Clap your hands'],['🐘','Stomp like an elephant'],['🌀','Spin round on the spot'],['🦘','Jump high like a kangaroo'],['🐢','Take a slow tortoise step on your hands and knees'],['🦁','Roar like a lion']];
// the three guards in the logic puzzle (lowercase "the ...": capitalise at the start of a sentence)
const ANI=[['🐶','the dog'],['🐱','the cat'],['🐰','the rabbit'],['🦊','the fox'],['🐻','the bear']];
const POSL=['on the right','in the middle','on the left'];

// picture passwords for little players (6 and under): three pictures from the theme's world
const PICPW={pirates:[['⚓','anchor'],['🦜','parrot'],['💰','gold']],space:[['🚀','rocket'],['🌙','moon'],['⭐','star']],dinos:[['🦖','dinosaur'],['🥚','egg'],['🌋','volcano']],
 ocean:[['🐟','fish'],['🐚','shell'],['🐙','octopus']],birthday:[['🎂','cake'],['🎈','balloon'],['🎁','present']],jungle:[['🐒','monkey'],['🦁','lion'],['🍌','banana']],
 fairy:[['👑','crown'],['🏰','castle'],['🐉','dragon']],football:[['⚽','ball'],['🥅','goal'],['🏆','cup']],magic:[['🎩','hat'],['🐇','rabbit'],['⭐','star']],
 heroes:[['🦸','hero'],['⚡','lightning'],['🛡️','shield']],detectives:[['🔍','magnifying glass'],['🔑','key'],['🐾','paw prints']],office:[['💼','briefcase'],['☕','coffee'],['📎','paper clip']],
 travel:[['✈️','plane'],['🧳','suitcase'],['🗺️','map']],none:[['🗝️','key'],['🗺️','map'],['💎','diamond']],other:[['🗝️','key'],['🗺️','map'],['💎','diamond']],'':[['🗝️','key'],['🗺️','map'],['💎','diamond']]};
// the word to remember (planted in a long message, asked for on the last note), per theme
const RECALL_T={pirates:['parrot','anchor','compass','cutlass'],space:['comet','orbit','rocket','meteor'],detectives:['footprint','alibi','lantern','badge'],birthday:['candle','balloon','ribbon','sprinkles'],
 dinos:['fossil','claw','swamp','roar'],heroes:['cape','mask','shield','thunder'],fairy:['crown','tower','dragon','acorn'],ocean:['pearl','coral','shell','dolphin'],football:['whistle','trophy','corner','net'],
 magic:['wand','potion','cloak','owl'],jungle:['vine','tiger','parrot','mango'],office:['stapler','espresso','lanyard','memo'],travel:['passport','compass','postcard','ticket'],
 none:['lantern','compass','chest','torch'],other:['lantern','compass','chest','torch']};
// number questions that belong to the theme (the combination lock)
const NUMQ_T={birthday:[['How many legs does a chair have?',4],['How many candles go on a cake for a child who is turning 3?',3],['There were 9 balloons and 2 popped. How many are left?',7],['How many days are in a week?',7]],
 pirates:[['How many legs does an octopus have?',8],['A pirate wears a patch over one eye. How many eyes can he still see with?',1],['How many days are in a week?',7]],
 space:[['How many moons does the Earth have?',1],['An alien has 3 pairs of legs. How many legs is that?',6],['How many colours are in a rainbow?',7]],
 dinos:[['How many horns does a triceratops have?',3],['How many legs does a T. rex walk on?',2],['How many legs does a diplodocus walk on?',4]],
 ocean:[['How many arms does an octopus have?',8],['How many arms does a starfish usually have?',5],['How many days are in a week?',7]],
 football:[['How many players does a football team have on the pitch?',11],['How many goals are on a football pitch?',2],['How many halves are in a football match?',2]]};
// characters from each theme's world (the logic puzzle's guards)
const CAST={pirates:[['🦜','the parrot'],['🐒','the monkey'],['🦀','the crab']],space:[['🤖','the robot'],['👽','the alien'],['🛰️','the satellite']],dinos:[['🦖','the T. rex'],['🦕','the diplodocus'],['🐊','the crocodile']],
 detectives:[['🕵️','the detective'],['👮','the constable'],['🐕','the sniffer dog']],fairy:[['🐸','the frog'],['🦄','the unicorn'],['🐉','the dragon']],ocean:[['🐠','the fish'],['🐙','the octopus'],['🦀','the crab']],
 jungle:[['🐒','the monkey'],['🦁','the lion'],['🐘','the elephant']],magic:[['🧙','the wizard'],['🦉','the owl'],['🐈‍⬛','the black cat']],heroes:[['🦸','the hero'],['🤖','the robot'],['🦅','the eagle']],
 football:[['⚽','the striker'],['🧤','the goalkeeper'],['📣','the coach']],birthday:[['🎈','the balloon'],['🧸','the teddy'],['🤡','the clown']]};
// picture words from each theme's world, preferred by the rebus puzzle when one starts with the needed letter
const SND_T={pirates:[['anchor','⚓'],['parrot','🦜'],['ship','⛵'],['map','🗺️'],['gold','💰'],['fish','🐟'],['shark','🦈'],['wave','🌊'],['sun','☀️'],['monkey','🐒'],['crab','🦀'],['canoe','🛶'],['flag','🏴‍☠️'],['dagger','🗡️'],['island','🏝️'],['cyclone','🌀'],['treasure','💰']],
 space:[['moon','🌙'],['star','⭐'],['rocket','🚀'],['alien','👽'],['robot','🤖'],['sun','☀️'],['satellite','🛰️'],['ufo','🛸'],['comet','☄️'],['astronaut','🧑‍🚀'],['galaxy','🌌'],['planet','🪐'],['telescope','🔭']],
 dinos:[['egg','🥚'],['bone','🦴'],['volcano','🌋'],['dinosaur','🦖'],['crocodile','🐊'],['leaf','🍃'],['palm','🌴'],['rock','🪨'],['lizard','🦎'],['turtle','🐢'],['tooth','🦷'],['foot','🦶'],['flower','🌺'],['fern','🌿']],
 birthday:[['balloon','🎈'],['cake','🎂'],['present','🎁'],['candle','🕯️'],['party','🥳'],['clown','🤡'],['confetti','🎊'],['chocolate','🍫'],['ice cream','🍦'],['sweet','🍬'],['teddy','🧸'],['pizza','🍕'],['dance','💃'],['fireworks','🎆'],['popper','🎉']],
 detectives:[['magnifying glass','🔍'],['key','🔑'],['telephone','📞'],['dog','🐕'],['police','👮'],['lock','🔒'],['pencil','✏️'],['footprints','👣'],['torch','🔦'],['notebook','📓'],['hat','🎩'],['envelope','✉️']],
 ocean:[['fish','🐟'],['whale','🐋'],['octopus','🐙'],['crab','🦀'],['shark','🦈'],['turtle','🐢'],['wave','🌊'],['dolphin','🐬'],['shell','🐚'],['oyster','🦪'],['coral','🪸'],['jellyfish','🪼']],
 jungle:[['monkey','🐒'],['lion','🦁'],['elephant','🐘'],['tiger','🐯'],['parrot','🦜'],['snake','🐍'],['banana','🍌'],['zebra','🦓'],['giraffe','🦒'],['palm','🌴'],['frog','🐸'],['hippo','🦛']],
 magic:[['wand','🪄'],['hat','🎩'],['rabbit','🐇'],['owl','🦉'],['crystal ball','🔮'],['wizard','🧙'],['star','⭐'],['book','📖'],['key','🔑'],['cat','🐈'],['candle','🕯️'],['moon','🌙']],
 fairy:[['castle','🏰'],['crown','👑'],['dragon','🐉'],['unicorn','🦄'],['fairy','🧚'],['frog','🐸'],['flower','🌸'],['wand','🪄'],['key','🔑'],['princess','👸'],['goblet','🏆'],['rose','🌹']],
 football:[['ball','⚽'],['cup','🏆'],['goal','🥅'],['medal','🏅'],['megaphone','📣'],['boot','👟'],['shirt','👕'],['star','⭐'],['flag','🚩'],['stopwatch','⏱️'],['water','💧'],['whistle','📯']],
 heroes:[['cape','🦸'],['shield','🛡️'],['lightning','⚡'],['robot','🤖'],['eagle','🦅'],['star','⭐'],['mask','🎭'],['rocket','🚀'],['magnet','🧲'],['crown','👑'],['torch','🔦'],['watch','⌚']]};

// plot twists, about two-thirds of the way through a story: something the players believed turns out to be wrong
const TWIST={pirates:['The map you have been following is a fake. The captain swapped it last night while everyone slept. From here on, trust only the notes.','The captain\'s parrot has flown up to the crow\'s nest and is shrieking your names across the whole bay. The captain knows you\'re coming. Keep it quiet from here on.','The lookout dug up the chest on the beach. It was full of sand. Someone moved the real treasure, and they left in a hurry.'],
 space:['A comet storm has scrambled the radar, and Mission Control can no longer see the ship. The notes are the only way to it now.','Mission Control has picked up a second signal, and it isn\'t ours. Someone else is looking for Starling 7, and they\'re listening to every word.','The ship was never lost. Someone switched off its beacon on purpose, from the inside.'],
 birthday:['Whoever hid the surprise heard you coming and moved it. They were in such a rush that they dropped this note.','Someone has already had a go at the cake. There\'s a trail of crumbs, and it points to the next clue.','The present you were sure was the big one turns out to be a box of socks. The real one is still out there.'],
 detectives:['A note tells you to search the cellar, but the handwriting is wrong. The thief planted it to throw you off. Ignore it: this is the real clue.','A new witness says the thief left the house carrying an empty bag. Which means the crown never left the building.','The fingerprint on the last note belongs to the thief. So the thief was here, and not long ago.'],
 dinos:['The egg has started to wobble. It could hatch at any minute, and nobody knows which way the baby will run.','The ground is shaking. A hungry allosaurus has smelled the egg too, and it\'s heading this way.','There is a cracked shell on the path. Either someone got here first, or the egg you\'re chasing is not the only one.'],
 fairy:['The witch felt something change and muddled every path in the kingdom. Don\'t trust the signposts any more.','The castle guards have fallen under the spell as well. Nobody is coming to help. It\'s up to you now.','The dragon everyone warned you about is not the villain. It has been guarding the key from the witch all along.'],
 magic:['The Great Wizard sneezed again, and this time the sneeze blew the next clue somewhere else entirely.','The rabbit has escaped from the hat and taken the spell book with it. Its paw prints lead onward.','The spell ran backwards: everything in plain sight vanished, and everything hidden appeared. That\'s how this note turned up.'],
 ocean:['A strong current swept the next clue away. A dolphin caught it at the last second and brought it back in its mouth.','The octopus has squirted ink all over your map. Only part of it can still be read.','A crab whispers that the octopus moved the pearl this morning. Wherever you thought it was, it isn\'t there any more.'],
 jungle:['A downpour starts out of nowhere, and the monkey uses the noise to move the next clue.','Someone turned the trail markers round in the night. Trust the notes, not the arrows.','The parrot swoops back with a crumpled note in its beak. The monkey hasn\'t been working alone.'],
 football:['The referee says the final is delayed by fifteen minutes. That\'s all the time you have to find the cup.','The other team\'s goalkeeper was seen creeping into the changing room. Maybe he knows where the trophy is.','The trophy in the glass cabinet is a fake. The real one is still hidden.'],
 heroes:['The villain has found out your plan and changed every password in the city. Good thing you have the notes.','The Baron has started a countdown. When it reaches zero, the power core shuts down for good.','One of the villain\'s robots broke down and left behind a part with an address stamped on it. That\'s the next clue.'],
 office:['The meeting room has just been booked for two o\'clock. Whatever is hidden in there has to be found before then.','The email that sent you this way did not come from IT. Someone in the building wants you looking in the wrong place.','The prize everyone assumed was in the stationery cupboard was moved last night. The cleaner saw who did it.'],
 travel:['The flight has moved to another gate, and the map in your hand is out of date.','Your suitcase came round the carousel with someone else\'s luggage tag on it. Inside was this note.','The guide who was meant to meet you never turned up, but left a message at the front desk.'],
 '':['Whoever hid the treasure heard you coming and moved it. In the rush, they left another note behind.','This note is in different handwriting. Someone else is looking for the treasure too.','The ink on this note isn\'t dry yet. Whoever hid the treasure was here a moment ago.']};

// the sample hiding spots shown before the user types their own, and the office version (engine.js OFFICE_PLACES)
const DEFAULT_PLACES='under the [sofa]\nin the fridge\nby the shoes at the front door\nunder the [pillow] on the bed\nin the toy box\nbehind the [curtain] in the living room';
const OFFICE_PLACES='next to the [printer]\nby the [coffee] machine in the kitchen\nunder a [keyboard]\nin the top [drawer]\nby the [whiteboard] in the meeting room\nbehind the [plant] at reception';

Object.assign(D,{TWIST,SND_T,NUMQ_T,CAST,PICPW,RECALL_T,LONGS,LONGS_L,LONGS_M,RECALL,EMO,RID,ACR,LONGT,TRIV,triviaFor,SND,DIST,WS_W,SIZE_A,NUMQ,MOVES,ANI,POSL,DEFAULT_PLACES,OFFICE_PLACES});
D.READY=true;
})(window.TH);
