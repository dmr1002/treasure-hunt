/* Start the app (last script). Inside claude.ai the host may hand back a saved state. */
(function(TH){
const start=TH.app.start;
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});
})(window.TH);
