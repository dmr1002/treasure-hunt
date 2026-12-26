/* Shared English content and helpers for the English puzzle types (js/puzzles/en/*.js).
   Loaded after js/puzzles/kit.js and before the English types. Everything here is written in English,
   not translated: word banks, riddles, trivia, decoy places, arithmetic by school year. */
(function(TH){
const {shuffle}=TH.util;
const EN=TH.data.en;
const norm=c=>String(c).toUpperCase();

/* ---------- first-letter pictures (rebus, sound) ----------
   Single letters: the word is spelled with that letter AND starts with its plain sound.
   Digraph keys (CH, SH) are only for the "first sound" puzzle. Q and X are left out on purpose:
   no picture says "Q" or "X" to a five-year-old without an argument. */
const SND={
 A:[['apple','🍎'],['ant','🐜'],['anchor','⚓']],
 B:[['banana','🍌'],['bee','🐝'],['balloon','🎈'],['bear','🐻']],
 C:[['cat','🐈'],['carrot','🥕'],['cake','🎂'],['cow','🐄']],
 D:[['dog','🐕'],['duck','🦆'],['drum','🥁'],['dolphin','🐬']],
 E:[['egg','🥚'],['elephant','🐘'],['eagle','🦅']],
 F:[['fish','🐟'],['frog','🐸'],['fox','🦊'],['flower','🌸']],
 G:[['grapes','🍇'],['goat','🐐'],['guitar','🎸'],['gift','🎁']],
 H:[['hat','🎩'],['horse','🐎'],['heart','❤️'],['hedgehog','🦔']],
 I:[['ice cream','🍦'],['island','🏝️'],['igloo','🛖']],
 J:[['juice','🧃'],['jeans','👖'],['jellyfish','🪼']],
 K:[['kite','🪁'],['key','🔑'],['kangaroo','🦘'],['koala','🐨']],
 L:[['lion','🦁'],['lemon','🍋'],['ladybird','🐞'],['leaf','🍃']],
 M:[['moon','🌙'],['mouse','🐭'],['monkey','🐒'],['mushroom','🍄']],
 N:[['nose','👃'],['nest','🪺'],['nut','🌰']],
 O:[['owl','🦉'],['octopus','🐙'],['orange','🍊']],
 P:[['pig','🐖'],['pizza','🍕'],['penguin','🐧'],['pear','🍐']],
 R:[['rabbit','🐇'],['rainbow','🌈'],['robot','🤖'],['rocket','🚀']],
 S:[['sun','☀️'],['snake','🐍'],['sock','🧦'],['snail','🐌']],
 T:[['tiger','🐅'],['tree','🌳'],['tomato','🍅'],['train','🚂']],
 U:[['umbrella','☂️'],['unicorn','🦄']],
 V:[['violin','🎻'],['volcano','🌋'],['van','🚐']],
 W:[['whale','🐋'],['watermelon','🍉'],['watch','⌚'],['wolf','🐺']],
 Y:[['yo-yo','🪀'],['yarn','🧶']],
 Z:[['zebra','🦓'],['zombie','🧟']],
 CH:[['cheese','🧀'],['chicken','🐔'],['cherries','🍒']],
 SH:[['sheep','🐑'],['shoe','👟'],['shell','🐚'],['ship','🚢']]
};
// the spoken first sound of a word, as a SND key, or null when English spelling would make it a trick question
function soundKey(w){
 w=String(w||'').toLowerCase();if(!w)return null;
 const two=w.slice(0,2);
 if(two==='ch')return 'CH';if(two==='sh')return 'SH';
 if(['th','ph','wh','kn','wr','gn'].includes(two))return null;
 if(w[0]==='c'&&/[eiy]/.test(w[1]))return null;// soft c (circle)
 if(w[0]==='g'&&/[eiy]/.test(w[1]))return null;// soft g (giraffe)
 if(/[aeiou]/.test(w[0]))return null;// vowels sound different in every word (apple / acorn / arm)
 return norm(w[0]);
}

/* ---------- riddles for little readers (levels 1-2), two per letter ---------- */
const RID={
 A:[['apple','I am red or green, I crunch when you bite me, and I grow on a tree.'],['ant','I am tiny, I work all day, and I can carry a crumb bigger than me.']],
 B:[['banana','I am yellow and bendy, and monkeys peel me for lunch.'],['bed','You get into me every night and out of me every morning.']],
 C:[['cat','I purr when I am happy, and I always land on my feet.'],['cake','I have candles on top on your birthday.']],
 D:[['duck','I swim in the pond and say quack.'],['door','You knock on me before you come in.']],
 E:[['egg','A hen lays me. Drop me and I break.'],['elephant','I am grey and huge, and my nose is so long I can drink with it.']],
 F:[['fish','I live in water, I have fins, and I never close my eyes.'],['frog','I am green, I hop, and I say ribbit.']],
 G:[['goat','I have a little beard and I will try to eat anything, even your hat.'],['grapes','We grow in bunches, green or purple, and we turn into raisins when we dry.']],
 H:[['hat','I sit on your head on a sunny day.'],['horse','I gallop, I neigh, and you can ride on my back.']],
 I:[['ice','I am water that got too cold.'],['igloo','I am a round house made of snow.']],
 J:[['jelly','I wobble on your plate.'],['juice','Squeeze an orange and here I am.']],
 K:[['key','I am small and I open locked doors.'],['kite','I fly on a long string when the wind blows.']],
 L:[['lion','I have a big mane and the loudest roar in the jungle.'],['lemon','I am yellow and very, very sour.']],
 M:[['moon','I light up the sky at night, and every week I change my shape.'],['milk','I am white, I come from a cow, and I go on your cereal.']],
 N:[['nest','Birds build me out of twigs and lay their eggs in me.'],['nose','I sit in the middle of your face and I can smell biscuits baking.']],
 O:[['owl','I stay awake all night and say hoo-hoo.'],['orange','I am a fruit and a colour, both at once.']],
 P:[['pig','I am pink, I say oink, and I love rolling in mud.'],['pizza','I am round, I have cheese on top, and you eat me in slices.']],
 Q:[['queen','I wear a crown and I rule next to the king.'],['quiet','Shhh! In a library you must be very…']],
 R:[['rain','I fall from the clouds and make puddles.'],['rainbow','I show up when sun and rain meet, and I have seven colours.']],
 S:[['sun','I shine all day and go to sleep at night.'],['snake','I have no legs, I slither, and I say ssss.']],
 T:[['tree','I have a trunk but I am not an elephant, and leaves but I am not a book.'],['teeth','You brush us every morning and every night.']],
 U:[['umbrella','Open me when it rains and you will stay dry.'],['unicorn','I look like a horse, but I have one horn and I live in fairy tales.']],
 V:[['van','I look like a car, only bigger, and I carry boxes.'],['violin','I am played with a bow, under the chin.']],
 W:[['water','You drink me when you are thirsty, and fish live in me.'],['window','I am made of glass and you look through me.']],
 X:[['xylophone','Hit my wooden bars with little sticks and I play a tune.'],['x-ray','A photo of your bones that the doctor takes.']],
 Y:[['yellow','The colour of a banana and of a duckling.'],['yo-yo','I go down and up on a string.']],
 Z:[['zebra','I look like a horse in black-and-white pyjamas.'],['zoo','A place full of animals you can visit.']]
};

/* ---------- acrostic lines: two per letter. Each line stands alone and ends with a comma ---------- */
const ACR={
 A:['All the house is holding its breath,','Around the corner something waits,'],
 B:['Behind the quiet, a secret hums,','Bright as a coin in a dark drawer,'],
 C:['Clocks tick slower when you are close,','Creep like a cat and make no sound,'],
 D:['Dust remembers every step,','Don\'t trust the shadows in the hall,'],
 E:['Even the walls are keeping score,','Every clue is a door ajar,'],
 F:['Footsteps fade along the floor,','Follow the hush, not the noise,'],
 G:['Golden light slips under doors,','Guess too fast and you will miss it,'],
 H:['Hidden things are never far,','Hold your breath and count to three,'],
 I:['In a place you pass each day,','If you listen, the house will tell,'],
 J:['Just a whisper, just a hint,','Jars and boxes keep their secrets,'],
 K:['Keep your eyes on what stays still,','Knock twice softly. No one answers,'],
 L:['Look where nobody ever looks,','Long ago a promise was made,'],
 M:['Midnight keeps its secrets well,','Maybe here, or maybe there,'],
 N:['Nothing moves, yet something calls,','Near enough to touch, almost,'],
 O:['Only the patient find the way,','Over the rug the moonlight spills,'],
 P:['Patience is the oldest key,','Paper rustles in the dark,'],
 Q:['Quiet now, the trail runs on,','Questions lead you, one by one,'],
 R:['Round and round the riddle goes,','Rain taps out a coded tune,'],
 S:['Silence knows where secrets sleep,','Slowly, slowly, turn your head,'],
 T:['Tiptoe past the sleeping chair,','Time is short, the trail is warm,'],
 U:['Under the stairs the dark is deep,','Up on a shelf, a box is waiting,'],
 V:['Very close, and closer still,','Voices hush as you come near,'],
 W:['Wind is drumming on the glass,','Wait. Did something creak just then,'],
 X:['X marks a spot you almost missed,','Xs and Os on a fogged-up pane,'],
 Y:['Yesterday it wasn\'t there,','You have come so very far,'],
 Z:['Zigzag through the sleeping house,','Zero hour is almost here,']
};

/* ---------- trivia: [tier, answer, question]. tier 1 ages 6-7, 2 ages 8-9, 3 ages 10-14, 4 teens 15+ and adults ---------- */
const TRIV=[
 [1,'dog','Which pet barks when someone knocks?'],[1,'cat','Which pet purrs and says meow?'],[1,'cow','Which farm animal says moo?'],[1,'pig','Which farm animal says oink?'],
 [1,'duck','Which bird says quack?'],[1,'owl','Which bird hoots at night?'],[1,'fox','Which orange animal has a big bushy tail?'],[1,'frog','Which green animal hops and says ribbit?'],
 [1,'lion','Which big cat has a mane and a huge roar?'],[1,'zebra','Which animal looks like a horse with black and white stripes?'],[1,'zoo','Where can you go to see lions and penguins?'],
 [1,'green','What colour is grass?'],[1,'blue','What colour is the sky on a sunny day?'],[1,'yellow','What colour is a banana?'],[1,'red','What colour is a ripe strawberry?'],
 [1,'sun','What shines in the sky in the daytime?'],[1,'moon','What shines in the sky at night?'],[1,'snow','What cold white stuff falls in winter?'],[1,'rain','What falls from clouds and makes puddles?'],
 [1,'honey','What sweet thing do bees make?'],[1,'egg','What does a hen lay?'],[1,'milk','What white drink comes from a cow?'],[1,'juice','What do you get when you squeeze an orange?'],[1,'jam','What sweet, sticky fruit spread goes on toast?'],
 [1,'two','How many wheels does a bike have? (write the word)'],[1,'five','How many fingers are on one hand? (write the word)'],[1,'ten','How many toes do you have? (write the word)'],[1,'seven','How many days are in a week? (write the word)'],[1,'six','What number comes after five? (write the word)'],
 [1,'bed','Where do you sleep at night?'],[1,'book','What has pages and a story inside?'],[1,'kite','What flies on a string on a windy day?'],[1,'queen','Who wears a crown and sits next to the king?'],[1,'vet','Who is the doctor for animals?'],
 [1,'box','What do you put a present in before you wrap it?'],[1,'apple','Which red or green fruit grows on trees and crunches?'],[1,'hat','What do you wear on your head to keep the sun off?'],
 [2,'eight','How many legs does a spider have? (write the word)'],[2,'six','How many legs does an insect have? (write the word)'],[2,'twelve','How many months are in a year? (write the word)'],[2,'zero','What number comes just before one? (write the word)'],
 [2,'winter','In which season does it snow?'],[2,'summer','In which season are the long school holidays?'],[2,'autumn','In which season do the leaves fall?'],[2,'spring','In which season do flowers start to bloom?'],
 [2,'penguin','Which black-and-white bird cannot fly but swims brilliantly?'],[2,'octopus','Which sea animal has eight arms?'],[2,'camel','Which desert animal stores fat in its hump?'],[2,'giraffe','Which animal has the longest neck?'],
 [2,'kangaroo','Which animal carries its baby in a pouch?'],[2,'squirrel','Which bushy-tailed animal hides nuts for the winter?'],[2,'whale','What is the biggest animal in the sea?'],[2,'wolf','Which wild animal howls at the moon?'],
 [2,'rainbow','What appears in the sky when sunshine meets rain?'],[2,'thunder','What do you hear after a flash of lightning?'],[2,'ice','What does water turn into when it freezes?'],[2,'volcano','Which mountain can spit out hot lava?'],
 [2,'piano','Which instrument has black and white keys?'],[2,'violin','Which instrument do you play with a bow, under your chin?'],[2,'square','Which shape has four equal sides?'],[2,'circle','Which shape has no corners at all?'],
 [2,'yolk','What is the yellow part of an egg called?'],[2,'desert','What do we call a hot, dry place full of sand?'],[2,'jungle','A thick, steamy forest full of monkeys and parrots is called a…'],[2,'xylophone','Which instrument has wooden bars you hit with little sticks?'],
 [3,'jupiter','Which is the biggest planet in our solar system?'],[3,'saturn','Which planet is famous for its rings?'],[3,'mars','Which planet is called the Red Planet?'],[3,'oxygen','Which gas do we need to breathe?'],
 [3,'compass','Which instrument always points north?'],[3,'pyramid','What did the ancient Egyptians build as tombs for their pharaohs?'],[3,'venice','Which Italian city has canals instead of streets?'],[3,'tadpole','What is a baby frog called?'],
 [3,'hexagon','Which six-sided shape do bees use for their honeycomb cells?'],[3,'paris','In which city is the Eiffel Tower?'],[3,'asia','What is the largest continent?'],[3,'pacific','What is the largest ocean?'],
 [3,'century','What do we call a hundred years?'],[3,'skeleton','What do all your bones make together?'],[3,'everest','What is the tallest mountain on Earth?'],[3,'equator','What is the imaginary line around the middle of the Earth called?'],
 [3,'squid','Which ten-armed sea creature squirts ink to escape?'],[3,'quiver','What is the name of an archer\'s bag for arrows?'],[3,'zeus','Who was king of the ancient Greek gods?'],[3,'jaguar','Which spotted big cat prowls the Amazon rainforest?'],
 [3,'dozen','Which word means twelve of something?'],[3,'kilogram','What do we call a thousand grams?'],[3,'glacier','What is a huge, slow-moving river of ice called?'],[3,'antarctica','Which is the coldest continent?'],
 [3,'mozart','Which Austrian composer was writing music at the age of five?'],[3,'olympics','Which games are held every four years under five rings?'],[3,'tokyo','What is the capital of Japan?'],[3,'wax','What are candles and crayons made from?'],
 [4,'canberra','What is the capital of Australia?'],[4,'ottawa','What is the capital of Canada?'],[4,'lisbon','What is the capital of Portugal?'],[4,'vienna','What is the capital of Austria?'],
 [4,'warsaw','What is the capital of Poland?'],[4,'budapest','Which capital is split by the Danube into Buda and Pest?'],[4,'helsinki','What is the capital of Finland?'],[4,'nairobi','What is the capital of Kenya?'],
 [4,'quito','What is the capital of Ecuador?'],[4,'zagreb','What is the capital of Croatia?'],[4,'jakarta','What is the capital of Indonesia?'],[4,'wellington','What is the capital of New Zealand?'],
 [4,'venus','Which planet is the hottest in the solar system, even though Mercury is closer to the Sun?'],[4,'mercury','Which metal is liquid at room temperature?'],[4,'tungsten','Which metal has the chemical symbol W?'],[4,'xenon','Which noble gas has the symbol Xe?'],
 [4,'darwin','Who wrote On the Origin of Species?'],[4,'newton','Who is said to have been inspired by a falling apple?'],[4,'picasso','Who painted Guernica?'],[4,'vermeer','Who painted Girl with a Pearl Earring?'],
 [4,'hemingway','Who wrote The Old Man and the Sea?'],[4,'beethoven','Which composer wrote his Ninth Symphony while almost completely deaf?'],[4,'kepler','Which astronomer showed that planets move in ellipses?'],[4,'galileo','Who was put on trial for saying the Earth moves round the Sun?'],
 [4,'yangtze','What is the longest river in Asia?'],[4,'kilimanjaro','What is the highest mountain in Africa?'],[4,'phoenix','Which mythical bird is reborn from its own ashes?'],[4,'sphinx','Which riddle-asking creature guarded the road to Thebes?'],
 [4,'qatar','Which Gulf country hosted the 2022 football World Cup?'],[4,'oxford','Which is the oldest university in the English-speaking world?'],[4,'haiku','What is a Japanese poem of 5, 7 and 5 syllables called?'],[4,'byzantium','What was Istanbul called before it was Constantinople?']
];
function triviaFor(l,lv){const lo=lv<=1?1:lv-1;return TRIV.filter(([m,a])=>m>=lo&&m<=Math.max(lv,1)&&[...a].map(norm).includes(l))}

/* ---------- small word lists ---------- */
const WS_W=['cat','dog','sun','moon','star','tree','rain','fish','bird','cake','milk','bell','frog','lamp','rose','boat','kite','nest','sock','ring','drum','corn','gold','map','owl','hat','pen','cup','egg','bus','fox','pig','key','ice','sea','web'];
const SIZE_A=[['🐜','ant'],['🐭','mouse'],['🐇','rabbit'],['🐈','cat'],['🐕','dog'],['🐎','horse'],['🦒','giraffe'],['🐘','elephant'],['🐋','whale']];
const MOVES=[['🐸','Hop like a frog'],['🦩','Lift one leg like a flamingo'],['👏','Clap your hands'],['🐘','Stomp like an elephant'],['🌀','Spin round on the spot'],['🦘','Jump high like a kangaroo'],['🐢','Take a slow tortoise step on your hands and knees'],['🦁','Roar like a lion']];
const NUMQ=[['How many legs does a dog have?',4],['How many colours are in a rainbow?',7],['How many days are in a week?',7],['How many legs does a spider have?',8],['How many fingers are on one hand?',5],['How many wheels does a bike have?',2],['How many seasons are in a year?',4],['How many wings does a bird have?',2],['How many legs does a chicken have?',2],['How many sides does a triangle have?',3],['How many legs does a ladybird have?',6],['How many eyes does an owl have?',2],['How many sides does a square have?',4],['How many arms does an octopus have?',8],['How many wheels does a tricycle have?',3],['How many points does a star usually have?',5]];
// three suspects for the logic puzzle, by theme
const ANI=[['🐶','the dog'],['🐱','the cat'],['🐰','the rabbit'],['🦊','the fox'],['🐻','the bear']];
const CAST={pirates:[['🦜','the parrot'],['🐒','the monkey'],['🦀','the crab']],space:[['🤖','the robot'],['👽','the alien'],['🛰️','the satellite']],dinos:[['🦖','the T. rex'],['🦕','the brontosaurus'],['🐊','the crocodile']],
 detectives:[['🕵️','the detective'],['👮','the constable'],['🐕','the sniffer dog']],fairy:[['🐸','the frog'],['🦄','the unicorn'],['🐉','the dragon']],ocean:[['🐠','the clownfish'],['🐙','the octopus'],['🦀','the crab']],
 jungle:[['🐒','the monkey'],['🦁','the lion'],['🐘','the elephant']],magic:[['🧙','the wizard'],['🦉','the owl'],['🐈‍⬛','the black cat']],heroes:[['🦸','the hero'],['🤖','the robot'],['🦅','the eagle']]};
const LONGT=['Well done, {who}. You have cracked a long secret message, which most people give up on. The next note is waiting {place}. Off you go.',
 'Top secret: the treasure is close now. To carry on with the mission, search {place}. Good luck, {who}.',
 'Only the sharpest {who} ever get this far. Your next stop is {place}. Tell no one.',
 'This message will not self-destruct, but hurry anyway. Look {place}, and keep your voices down.',
 'If you can read this, the code is broken and the trail is yours. Go {place} and see what is hiding there.'];

/* ---------- decoy hiding places (lock, logic) ---------- */
const DIST=['on the bookshelf','under the rug','by the window','inside the wardrobe','behind the curtain','next to the plant pot','under the dining table','in the laundry basket','by the front door','under a cushion','on the armchair','beside the mirror','in the shoe rack','behind the television','on top of the fridge','in the toy box'];
const STOPW=new Set(['the','a','an','in','on','under','behind','next','to','by','inside','near','of','at','top','bottom','between','beside','above','below','my','your','our','big','small','little','front','back','room','left','right','into','from','with']);
const keyW=t=>String(t).toLowerCase().split(/\s+/).map(w=>w.replace(/[^a-z]/g,'').replace(/(?<=[^s])s$/,'')).filter(w=>w.length>=2&&!STOPW.has(w));
// decoys never share a key word with any real hiding place of this hunt, so a decoy door is never secretly right
function distPlaces(p,r,n){
 const own=(TH.pz.huntPlaces||[]).concat(p.text);const ow=new Set(own.flatMap(keyW));
 const bank=(EN.DIST&&EN.DIST.length>=n+2?EN.DIST:DIST);
 return shuffle(r,bank.filter(d=>!keyW(d).some(w=>ow.has(w)))).slice(0,n);
}

/* ---------- arithmetic by school year (1..6): an exercise whose answer is v (1..26) ---------- */
function mathEx(v,grade,r){
 const ri=(a,b)=>a+Math.floor(r()*(b-a+1));
 const g=Math.max(1,Math.min(6,grade|0)),o=[];
 if(g===1){if(v>=2&&v<=10){const a=ri(1,v-1);o.push(`${a} + ${v-a}`)}if(v<=20){const b=ri(1,Math.max(1,20-v));o.push(`${v+b} − ${b}`)}if(v>10){const a=ri(v-10,10);o.push(`${a} + ${v-a}`)}}
 if(g===2){const b=ri(11,70);o.push(`${v+b} − ${b}`);const a=ri(1,v),c=ri(2,9);o.push(`${a+c} + ${v-a} − ${c}`);if(v%2===0)o.push(`${v/2} + ${v/2}`)}
 if(g===3){for(let a=2;a<=10;a++)if(v%a===0&&v/a>=2&&v/a<=10){o.push(`${a} × ${v/a}`);break}const d=ri(2,9);o.push(`${v*d} ÷ ${d}`);const a=ri(2,5),b=Math.floor((v-1)/a);if(b>=2)o.push(`${a} × ${b} + ${v-a*b}`)}
 if(g===4){const d=ri(6,12);o.push(`${v*d} ÷ ${d}`);const a=ri(3,9),b=ri(3,9),c=a*b-v;if(c>0)o.push(`${a} × ${b} − ${c}`);const e=ri(11,19);o.push(`${v*e} ÷ ${e}`)}
 if(g===5){o.push(`½ of ${2*v}`);o.push(`⅓ of ${3*v}`);if(v%3===0)o.push(`¾ of ${v/3*4}`);o.push(`0.5 × ${2*v}`);const d=ri(3,12);o.push(`${v*d} ÷ ${d}`)}
 if(g===6){o.push(`25% of ${4*v}`);o.push(`10% of ${10*v}`);o.push(`20% of ${5*v}`);if([1,4,9,16,25].includes(v))o.push(`${Math.sqrt(v)}²`);const a=ri(2,15);o.push(`(−${a}) + ${v+a}`);if(v%3===0)o.push(`0.75 × ${v/3*4}`)}
 return o.length?o[Math.floor(r()*o.length)]:String(v);
}

const theme=ctx=>{try{return ctx&&ctx.st?TH.themes.alias(ctx.st).theme:''}catch(e){return ''}};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];

TH.pzEn={SND,soundKey,RID,ACR,TRIV,triviaFor,WS_W,SIZE_A,MOVES,NUMQ,ANI,CAST,LONGT,DIST,distPlaces,mathEx,theme,cap,words};
})(window.TH);
