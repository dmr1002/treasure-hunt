/* English stand-alone stories (the "story" select). title/open/ch (chapter per note)/hd (note headlines)/end.
   {מי} is replaced by the theme's `who` (a lowercase plural noun), so it never starts a sentence. */
(function(TH){
TH.stories.register({
  id:"mystery",
  lang:"en",
  label:"Mystery",
  title:"The Case of the Vanishing Treasure",
  open:"Something strange happened here last night: the family treasure is gone! Whoever took it left a trail of coded notes behind. Only the sharpest {מי} can follow the clues, one step at a time, and find out where it went. Ready? The mystery starts now.",
  ch:["Small footprints lead onward. Someone was here only a minute ago!","You've found a strange fingerprint. Whose could it be?","Somebody heard a creak on the stairs. The next clue is close.","The suspect left another message, certain you can't decode it.","You're closing in, and the suspect is starting to panic.","One more piece of the puzzle. The picture is getting clearer.","Hold on. This handwriting looks familiar..."],
  hd:["Fresh Footprints","A Strange Fingerprint","A Creak on the Stairs","A Message from the Suspect","The Suspect Panics","The Picture Clears","Familiar Handwriting"],
  end:"Mystery solved! The treasure was never stolen at all. It was just waiting for the best detectives around."
});
TH.stories.register({
  id:"funny",
  lang:"en",
  label:"Funny",
  title:"The Cat Who Hid the Treasure",
  open:"Breaking news: a very bored cat has hidden the treasure! It scattered notes everywhere, written in the messiest handwriting in the world. Your job, {מי}, is to find the treasure before the cat accidentally eats it.",
  ch:["The cat left one hair and one very smelly sock here. Yuck! But also a note.","The cat tried to eat this note. Apparently it was delicious.","Did you hear a \"meow\" from the next room? Neither did we.","The cat fell asleep halfway through writing this one and snored like a tractor.","The cat has just discovered it can't read. Luckily, you can.","Someone did a very strange dance here. Probably the cat.","The cat would like to announce that it regrets the whole thing."],
  hd:["A Smelly Sock","A Chewed Note","Meow from Next Door","The Cat Snores","The Cat Can't Read","A Strange Dance","The Cat Regrets Everything"],
  end:"Found it! The cat admits defeat and asks for just one thing in return: a really good chin scratch."
});
TH.stories.register({
  id:"adventure",
  lang:"en",
  label:"Adventure",
  title:"Journey to the Legendary Treasure",
  open:"Hundreds of years ago, a daring explorer hid a legendary treasure right here. The explorer left behind a torn map and a chain of riddles, so that only the worthy would ever find it. Today it's your turn, {מי}. Pack your courage.",
  ch:["The journey begins. The road is long, but you're tougher than it is.","You crossed a roaring river without getting a single toe wet.","Another piece of the torn map! The coastline is starting to make sense.","The trail splits in two, and only this riddle knows which way to go.","A fierce wind is blowing, but you lean into it and keep walking.","There's an ancient mark carved into the wall. The explorer passed this way!","You hear an echo far ahead. The treasure is close."],
  hd:["The Journey Begins","Crossing the River","Another Piece of the Map","The Trail Splits","Into the Wind","An Ancient Mark","An Echo Ahead"],
  end:"You've reached the end of the journey! The old explorer would be proud of you."
});
TH.stories.register({
  id:"magic",
  lang:"en",
  label:"Magic",
  title:"The Glitter Spell",
  open:"A mischievous witch has cast a spell, and the treasure vanished in a cloud of glitter! The only way to break it is to solve every enchanted riddle, one after another. You're our last hope, {מי}.",
  ch:["Part of the spell just snapped! A tiny sparkle lights up the air.","The wand is trembling. You're on the right track.","The witch is laughing somewhere far away, but she sounds a little nervous.","Another riddle solved, and the spell grows weaker.","A magic owl swoops low and whispers: keep going!","The glitter cloud is starting to drift apart.","Just a little more, and the spell will be gone for good."],
  hd:["A Crack in the Spell","The Wand Trembles","The Witch Gets Nervous","Another Riddle Solved","The Owl Whispers","The Cloud Drifts","Almost Free"],
  end:"You broke the spell! The treasure is back, and the witch promises to behave (until next time)."
});
})(window.TH);
