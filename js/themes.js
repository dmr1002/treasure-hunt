/* Theme and story registries.
   TH.themes.register({id, label, short?, chip, deco, who, pw, intro, end, palette?, hero?, resolve?(st)})
     hero = {title, open, oath, ch[], sc[], hd[], end}: the story used when story = 'auto'.
     resolve(st) lets a theme build its texts from the state (the free-text "other" theme does).
   TH.stories.register({id, label, title, open, ch[], hd[], end}): stand-alone stories for the story select.
   Content lives per language in js/data/<lang>/themes.js and stories.js. */
(function(TH){
TH.themes=TH.registry('theme');
TH.stories=TH.registry('story');
const FALLBACK_HERO='other';

// the effective theme for a state: {deco, who, pw, intro, end, name?}
TH.themes.forState=function(st){
 const d=TH.themes.get(st.theme);
 if(d&&d.resolve)return d.resolve(st);
 return (d&&d.deco?d:null)||TH.themes.get('none');
};
// the story for a state, or null
TH.stories.forState=function(st){
 if(st.story==='auto'){
  if(st.theme==='none')return null;
  const d=TH.themes.get(st.theme);
  if(d&&d.resolveHero){const h=d.resolveHero(st);if(h)return h}
  return (d&&d.hero)||TH.themes.get(FALLBACK_HERO).hero;
 }
 return TH.stories.get(st.story)||null;
};
// print colours for the notes
TH.themes.RAINBOW=['#e0452b','#1f6fd1','#138a4f','#d98a00','#8a3fb3','#d6336c','#0f8a8a'];
TH.themes.paletteFor=function(st){
 if(st.ink==='bw')return null;
 const d=TH.themes.get(st.theme);
 if(st.ink==='theme'&&d&&d.resolve){const r=d.resolve(st);if(r.palette)return r.palette}
 return st.ink==='theme'&&d&&d.palette?d.palette:TH.themes.RAINBOW;
};
})(window.TH);
