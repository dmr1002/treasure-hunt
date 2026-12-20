/* Hebrew alphabet + letter helpers used by the puzzles. Per-language data: an English pack would add js/data/en/letters.js. */
(function(TH){
const D=TH.data.he=TH.data.he||{};
const AB = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');
const FIN = {'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const norm = c => FIN[c] || c;
const isL = c => /[\u05D0-\u05EA]/.test(c);
const letters = s => [...s].filter(isL).map(norm);
function wordsOf(text){return text.split(' ').filter(Boolean)}
const SYMS = '★●▲■◆♥♣♠☀☾☂✿✈☺♪✚✦✪☘⚑♦○△□◇♡'.split('');
/* number / signal codes for the escape-room ciphers */
const GV={'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ל':30,'מ':40,'נ':50,'ס':60,'ע':70,'פ':80,'צ':90,'ק':100,'ר':200,'ש':300,'ת':400};
const MORSE={'א':'.-','ב':'-...','ג':'--.','ד':'-..','ה':'---','ו':'.','ז':'--..','ח':'....','ט':'..-','י':'..','כ':'-.-','ל':'.-..','מ':'--','נ':'-.','ס':'-.-.','ע':'.---','פ':'.--.','צ':'.--','ק':'--.-','ר':'.-.','ש':'...','ת':'-'};
const PHONE={2:'דהו',3:'אבג',4:'מנ',5:'יכל',6:'זחט',7:'רשת',8:'צק',9:'סעפ'};
Object.assign(D,{AB,FIN,norm,isL,letters,wordsOf,SYMS,GV,MORSE,PHONE});
})(window.TH);
