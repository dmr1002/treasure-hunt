/* English alphabet + letter helpers for the English puzzles (same shape as js/data/he/letters.js). */
(function(TH){
const D=TH.data.en=TH.data.en||{};
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const FIN={};
const norm=c=>String(c).toUpperCase();
const isL=c=>/[A-Za-z]/.test(c);
const letters=s=>[...String(s)].filter(isL).map(norm);
function wordsOf(text){return String(text).split(' ').filter(Boolean)}
const SYMS='★●▲■◆♥♣♠☀☾☂✿✈☺♪✚✦✪☘⚑♦○△□◇♡'.split('');
const GV=Object.fromEntries(AB.map((l,i)=>[l,i+1]));
const MORSE={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
const PHONE={2:'ABC',3:'DEF',4:'GHI',5:'JKL',6:'MNO',7:'PQRS',8:'TUV',9:'WXYZ'};
Object.assign(D,{AB,FIN,norm,isL,letters,wordsOf,SYMS,GV,MORSE,PHONE});
})(window.TH);
