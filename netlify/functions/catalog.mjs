const languageNames = {por:'Português', eng:'Inglês', spa:'Espanhol', fre:'Francês', ger:'Alemão', ita:'Italiano'};

export default async request => {
  const q = new URL(request.url).searchParams;
  const title = q.get('title')?.trim().slice(0,200);
  const author = q.get('author')?.trim().slice(0,150);
  const linked = q.get('work');
  if (!title && !/^OL\d+W$/.test(linked || '')) return Response.json({books:[]});
  try {
    const works = /^OL\d+W$/.test(linked || '') ? [{key:'/works/'+linked,author_name:[author]}] :
      (await fetchJson('https://openlibrary.org/search.json?'+new URLSearchParams({
        title, ...(author?{author}:{}), limit:'2', fields:'key,author_name'
      }))).docs;
    const groups = await Promise.all(works.filter(w=>/^\/works\/OL\d+W$/.test(w.key)).map(async work=>{
      const data=await fetchJson('https://openlibrary.org'+work.key+'/editions.json?limit=100');
      return data.entries.filter(e=>/^\/books\/OL\d+M$/.test(e.key)).map(e=>{
        const lang=e.languages?.[0]?.key?.split('/').pop();
        const cover=e.covers?.find(id=>Number.isInteger(id)&&id>0);
        return {title:e.title,author:work.author_name?.[0]||author||'',language:languageNames[lang]||lang||'',
          cover:cover?'https://covers.openlibrary.org/b/id/'+cover+'-M.jpg?default=false':'',
          work:work.key.split('/').pop(),catalogId:e.key.split('/').pop()};
      });
    }));
    const books=groups.flatMap(group=>{
      const preferred=group.filter(b=>b.language==='Português').slice(0,2);
      const others=group.filter(b=>b.language!=='Português');
      const matching=others.filter(b=>b.title?.toLowerCase()===title?.toLowerCase());
      return [...new Set([...matching.slice(0,4),...preferred,...others.filter(b=>b.cover).slice(0,6),...others.slice(0,2)])].slice(0,10);
    });
    return Response.json({books}, {headers:{'Cache-Control':'public, max-age=300'}});
  } catch {
    return Response.json({error:'O catálogo está indisponível agora. Tenta de novo ou preenche manualmente.'},{status:502});
  }
};

async function fetchJson(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(9000)});
  if(!response.ok)throw new Error('Open Library indisponível');
  return response.json();
}
