// Glossary annotations belong to the reading, never to graded questions or drafts.
(() => {
  let opener, tip, previousReading;
  const pick=(lang,it,en)=>lang==='en'?en:it;
  const make=(tag,cls,value)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(value)el.textContent=value;
    return el;
  };
  function dismiss(){if(tip?.open)tip.close()}
  function definition(target,id,lang,sid){
    const concept=atlasConcepts[id];
    if(!tip){
      tip=make('dialog','term-definition');
      tip.setAttribute('aria-labelledby','term-definition-title');
      tip.setAttribute('aria-describedby','term-definition-brief');
      document.body.append(tip);
      tip.addEventListener('close',()=>{
        if(opener?.isConnected){opener.setAttribute('aria-expanded','false');opener.focus({preventScroll:true})}
      });
      tip.addEventListener('click',event=>{
        if(event.target!==tip)return;
        const r=tip.getBoundingClientRect();
        if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dismiss();
      });
    }
    opener=target;target.setAttribute('aria-expanded','true');
    const head=make('header'),title=make('h2','',concept.names[lang][0]);
    title.id='term-definition-title';
    const close=make('button','term-dismiss','×');
    close.type='button';close.setAttribute('aria-label',pick(lang,'Chiudi definizione','Close definition'));close.onclick=dismiss;
    head.append(title,close);
    const brief=make('p','',concept.brief[lang]);brief.id='term-definition-brief';
    const link=make('a','term-more',concept.detail?pick(lang,'Approfondisci il concetto','Explore this concept'):pick(lang,'Nel glossario','Open in glossary'));
    link.href='concept.html?'+new URLSearchParams({term:id,lang,from:sid});
    tip.replaceChildren(head,brief,link);
    tip.style.removeProperty('left');tip.style.removeProperty('top');
    tip.showModal();
    if(window.innerWidth>600){
      const rect=target.getBoundingClientRect(),margin=12,bounds=tip.getBoundingClientRect();
      const y=rect.bottom+8+bounds.height<window.innerHeight-margin?rect.bottom+8:rect.top-bounds.height-8;
      tip.style.left=Math.max(margin,Math.min(rect.left,window.innerWidth-bounds.width-margin))+'px';
      tip.style.top=Math.max(margin,Math.min(y,window.innerHeight-bounds.height-margin))+'px';
    }
    close.focus({preventScroll:true});
  }
  function termButton(id,label,css,lang,sid){
    const btn=make('button',css,label);
    btn.type='button';btn.dataset.term=id;btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-label',pick(lang,'Definizione di ','Definition of ')+label);
    btn.onclick=event=>{
      const selection=window.getSelection();
      if(event.detail && selection && !selection.isCollapsed && selection.containsNode(btn,true))return;
      definition(btn,id,lang,sid);
    };
    return btn;
  }
  const escapeRE=value=>value.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
  const distinctive=/^(OLAP|OLTP|ETL|DBMS|SQL|DBSCAN|BM25|HDFS|MapReduce|CDC|2PC|2PL|WAL|FP-growth|Apriori|BSON|CNN|SVM|k-means|k-NN|data warehouse|data lake|data mining|data leakage|write-ahead logging|nested loop|inverted index|indice invertito|granularità|cardinalità|selectivity|selettività|clustering|throughput|buffer pool|checksum)$/i;
  function matchesFor(slide,lang,keywords){
    const chapter=slide.lid;
    const chapterIds=new Set(Object.entries(atlasSlideKeywords).filter(([sid])=>sid.startsWith(chapter+'-')).flatMap(([,ids])=>ids));
    for(const [id,term] of Object.entries(atlasConcepts)){
      if(term.reference.startsWith(chapter+'-')||term.otherChapters?.includes(chapter))chapterIds.add(id);
    }
    const aliases=new Map();
    for(const id of new Set([...keywords,...chapterIds,...Object.keys(atlasConcepts)])){
      for(const alias of atlasConcepts[id].names[lang]){
        if(!chapterIds.has(id)&&!distinctive.test(alias))continue;
        const key=alias.toLocaleLowerCase(lang);
        if(!aliases.has(key))aliases.set(key,id);
      }
    }
    for(const [short,acronym] of Object.entries(atlasAcronyms))aliases.set(short.toLocaleLowerCase(lang),acronym.id);
    const sorted=[...aliases.keys()].sort((a,b)=>b.length-a.length);
    const pattern=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+sorted.map(escapeRE).join('|')+')(?![\\p{L}\\p{N}_])','giu');
    return {aliases,pattern};
  }
  const shortForms=new Map(Object.entries(atlasAcronyms).map(([short,info])=>[short.toLowerCase(),{short,...info}]));
  function comparable(value){
    return value.toLowerCase().replace(/neighbou?r/g,'neighbor').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  function alreadySpelled(text,start,end,expansion){
    // Authors may introduce a term as "online analytical processing (OLAP)".
    const before=comparable(text.slice(0,start)),after=comparable(text.slice(end));
    const name=comparable(expansion);
    return before.endsWith(name)||after.startsWith(name);
  }
  function insideNotation(text,start,end){
    // Keep function calls, field access, and SQL operators copyable as written.
    return /[.$_:]$/.test(text.slice(0,start)) || /^(?:\.|\(|\[)[\p{L}\d_'*]/u.test(text.slice(end)) ||
      /(?:TABLE ACCESS BY INDEX |ORDER BY |PARTITION BY )$/i.test(text.slice(0,start));
  }
  function annotate(root,context,options){
    const {lang,sid,aliases,pattern,seen,emphasized,introduced,keywords}=context;
    const {body,acronymsOnly}=options;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode()){
      if(!walker.currentNode.parentElement.closest('button,a,code,pre,svg,script,style'))nodes.push(walker.currentNode);
    }
    for(const node of nodes){
      const original=node.nodeValue,fragment=document.createDocumentFragment();let end=0;
      for(const match of original.matchAll(pattern)){
        const label=match[0],key=label.toLocaleLowerCase(lang);
        const acronym=shortForms.get(key);
        const id=aliases.get(key);
        if(!id||insideNotation(original,match.index,match.index+label.length))continue;
        if(acronymsOnly&&!acronym)continue;
        const emphasis=body&&keywords.has(id)&&!emphasized.has(id);
        const firstAcronym=acronym&&!introduced.has(acronym.canonical||acronym.short);
        if(!emphasis&&!firstAcronym&&(seen.has(id)||acronymsOnly))continue;
        const btn=termButton(id,label,'inline-term',lang,sid);
        if(emphasis){btn.classList.add('reading-keyword');emphasized.add(id)}
        fragment.append(original.slice(end,match.index),btn);
        end=match.index+label.length;seen.add(id);
        if(firstAcronym){
          introduced.add(acronym.canonical||acronym.short);
          if(!alreadySpelled(original,match.index,end,acronym.expansion)){
            const inParens=/\(\s*$/.test(original.slice(0,match.index))&&/^\s*\)/.test(original.slice(end));
            fragment.append(document.createTextNode(inParens?', '+acronym.expansion:' ('+acronym.expansion+')'));
          }
        }
      }
      if(end){fragment.append(original.slice(end));node.replaceWith(fragment)}
    }
  }
  function studyContext(slide,lang,introduced = new Set()) {
    const keywords=new Set(atlasSlideKeywords[slide.sid]||[]);
    return {lang,sid:slide.sid,keywords,...matchesFor(slide,lang,keywords),seen:new Set(),emphasized:new Set(),introduced};
  }
  window.enhanceStudyPage=(slide,lang)=>{
    const content=document.querySelector('#slidecontent');
    if(!content||!slide||course.id!=='01SQJYG'||content.dataset.enhanced)return;
    content.dataset.enhanced='true';
    // Carry introductions forward only during uninterrupted reading in order.
    // A link, a resumed session or a different chapter supplies its own context.
    const position=flat.indexOf(slide);
    const same=previousReading?.sid===slide.sid;
    const next=previousReading?.chapter===slide.lid && previousReading.position+1===position;
    const before=same?previousReading.before:next?previousReading.after:new Set();
    const context=studyContext(slide,lang,new Set(before));
    previousReading={sid:slide.sid,chapter:slide.lid,position,before,after:context.introduced};
    for(const p of document.querySelectorAll('.chapter-opening h1,.chapter-opening p:not(.folio-label),.section-bridge')){
      annotate(p,context,{body:false,acronymsOnly:p.tagName==='H1'});
    }
    const heading=content.querySelector('h1,h2');
    if(heading)annotate(heading,context,{body:false,acronymsOnly:true});
    // A heading or table is never the sole marked occurrence of a slide keyword.
    for(const p of content.querySelectorAll(':scope > p,.reasoning-points li,.counterexample p')){
      annotate(p,context,{body:true,acronymsOnly:false});
    }
    const figure=window.renderStudyFigure?.(slide,lang);
    if(figure){
      const anchor=figure.dataset.position==='after-lead'?content.querySelector('.lead'):content.querySelector('.reasoning');
      (anchor||heading||content.lastElementChild)?.after(figure);
    }
  };
  window.enhancePracticeVocabulary=(slide,lang)=>{
    const prose=document.querySelectorAll('.practice-page .practice-question,.practice-page .exercise-solution:first-of-type > p');
    if(!slide||course.id!=='01SQJYG'||!prose.length)return;
    const context=studyContext(slide,lang);
    for(const p of prose)annotate(p,context,{body:false,acronymsOnly:true});
  };
  window.addEventListener('hashchange',()=>{
    dismiss();
    if(!/^#(?:read|resume|tutor)\//.test(location.hash))previousReading=null;
  });
})();
