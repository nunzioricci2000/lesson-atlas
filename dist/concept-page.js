(() => {
  const params=new URLSearchParams(location.search);
  let saved;try{saved=localStorage.getItem('atlante:language')}catch{}
  const lang=(params.get('lang')||saved)==='en'?'en':'it',english=lang==='en';
  const text=(it,en)=>english?en:it;
  const requested=params.get('term');
  const id=Object.hasOwn(atlasConcepts,requested)?requested:null;
  const from=params.get('from'),origin=Object.hasOwn(atlasSlideKeywords,from)?from:null;
  document.documentElement.lang=lang;
  try{localStorage.setItem('atlante:language',lang)}catch{}
  function pageLink(id,language=lang){
    const search=new URLSearchParams({lang:language});
    if(id)search.set('term',id);
    if(origin)search.set('from',origin);
    return 'concept.html?'+search;
  }
  const readerLink=sid=>'./?lang='+lang+'#read/'+encodeURIComponent(sid);
  const elem=(tag,label,cls)=>{const el=document.createElement(tag);if(label)el.textContent=label;if(cls)el.className=cls;return el};
  const link=(label,href)=>{const a=elem('a',label);a.href=href;return a};
  const home=document.querySelector('#course-return');
  home.href=origin?readerLink(origin):'./?lang='+lang+'#resources';
  home.querySelector('span').textContent=origin?text('Torna alla lettura','Back to reading'):text('Materiali del corso','Course materials');
  if(origin&&document.referrer){
    const ref=new URL(document.referrer);
    if(ref.origin===location.origin&&!ref.pathname.endsWith('concept.html')&&(!ref.searchParams.has('lang')||ref.searchParams.get('lang')===lang)){
      home.addEventListener('click',event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&history.length>1){event.preventDefault();history.back()}});
    }
  }
  for(const l of ['it','en']){const a=document.querySelector('#lang-'+l);a.href=pageLink(id,l);if(l===lang)a.setAttribute('aria-current','true')}
  const main=document.querySelector('#dictionary'), glossary=text('Glossario del corso','Course glossary');
  if(id){
    const concept=atlasConcepts[id], name=concept.names[lang][0], index=link(glossary,pageLink(null));
    index.className='concept-index-link';main.append(index,elem('h1',name),elem('p',concept.brief[lang],'concept-lead'));
    if(concept.detail)main.append(elem('h2',text('Come funziona','How it works')),elem('p',concept.detail[lang]),elem('h2',text('Un caso concreto','A concrete case')),elem('p',concept.example[lang]));
    const section=elem('section',null,'concept-references');
    section.append(elem('h2',text('Nel corso','In the course')),link(text('Leggi la scheda collegata','Read the associated passage'),readerLink(concept.reference)));
    main.append(section);document.title=name+' · '+glossary+' · Atlante';
  }else{
    main.append(elem('h1',glossary));
    const field=elem('input');field.type='search';field.id='find-concept';field.className='search';
    const label=elem('label',text('Cerca un termine','Find a term'));label.htmlFor=field.id;
    const results=elem('ul',null,'dictionary-list'),status=elem('p',null,'dictionary-count');status.setAttribute('role','status');
    main.append(label,field,status,results);
    const sorted=Object.entries(atlasConcepts).sort((a,b)=>a[1].names[lang][0].localeCompare(b[1].names[lang][0],lang));
    const normalize=value=>value.normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase(lang)
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    const spellings=new Map(sorted.map(([id,c])=>[id,[...c.names.it,...c.names.en]]));
    for(const [short,{id,expansion}] of Object.entries(atlasAcronyms)){
      spellings.get(id).push(short,expansion);
    }
    const searchable=new Map([...spellings].map(([id,names])=>[id,names.map(normalize)]));
    function filter(){
      const query=normalize(field.value);
      const hits=sorted.filter(([id])=>searchable.get(id).some(name=>name.includes(query)));
      results.replaceChildren();
      for(const [key,c] of hits){const row=elem('li');row.append(link(c.names[lang][0],pageLink(key)));results.append(row)}
      status.textContent=hits.length+' '+text(hits.length===1?'termine':'termini',hits.length===1?'term':'terms');
    }
    field.addEventListener('input',filter);filter();document.title=glossary+' · Atlante';
  }
})();
