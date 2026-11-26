// Local, ungraded transfer prompts. Review one previously completed lesson at a time.
const recallDay = 24 * 60 * 60 * 1000;
function reviewQueue(now=Date.now()) {
  return course.lessons.filter(l=>l.retrieval && items(l).every(done) &&
    (st.reviewDates?.[l.id]??0)<=now)
    .sort((a,b)=>(st.reviewDates?.[a.id]??0)-(st.reviewDates?.[b.id]??0));
}
function scheduleNewReview(slide) {
  const l=lesson(slide.lid);
  st.reviewDates ||= {};
  if (l.retrieval && items(l).every(done) && !Object.hasOwn(st.reviewDates,l.id)) {
    st.reviewDates[l.id]=Date.now()+2*recallDay;
  }
}
function reviewCard(){
  const l=reviewQueue()[0];if(!l)return '';
  return `<section class="panel review-call"><h3>${ui("Ripasso a distanza")}</h3><p>${ui("Un caso dalle lezioni già completate.")}</p>`+btn(ui("Prova un caso nuovo"),'review:'+l.id,'ghost')+'</section>';
}
function openReview(lid){
  const l=lesson(lid);if(!l?.retrieval)return;
  modal(`<h2 class="dialogtitle">${ui("Un caso da risolvere")}</h2><p class="lead">`+esc(l.retrieval.prompt)+`</p><label class="thought"><span>${ui("Come risponderesti?")}</span>`+
    '<textarea rows="3" maxlength="1600" data-review="'+esc(lid)+'">'+esc(st.reviewDrafts?.[lid]||'')+'</textarea></label>'+
    `<details class="scene-solution"><summary>${ui("Confronta la spiegazione")}</summary><p>`+esc(l.retrieval.explanation)+`</p><p class="small">${ui("Dalla lezione «")}`+esc(l.title)+ui("»")+
    '</p><div class="actions">'+btn(ui("Riprova domani"),'reviewsoon:'+l.id,'ghost')+
    btn(ui("Rivedi fra una settimana"),'reviewlater:'+l.id,'primary')+'</div></details>');
}
function postponeReview(lid,days){
  if(!lesson(lid)?.retrieval)return;
  if(st.reviewDrafts)delete st.reviewDrafts[lid];
  st.reviewDates ||= {};st.reviewDates[lid]=Date.now()+days*recallDay;saveState();render();
}

document.addEventListener('input',event=>{
  const lid=event.target.dataset.review;
  if(lid&&lesson(lid)){st.reviewDrafts||={};st.reviewDrafts[lid]=event.target.value.slice(0,1600);saveState()}
});
