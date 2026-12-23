/* Registro mensile A4 verticale, esportazione testuale. */
(function(root){
  'use strict';
  const supportsProtocol=type=>type==='MALATTIA'||type==='CONGEDO';
  const validProtocol=value=>!String(value||'').trim()||/^[A-Za-z0-9][A-Za-z0-9./_-]{0,63}$/.test(String(value).trim());
  const protocolPrefix='Protocollo INPS: ';
  function protocol(type,note){if(!supportsProtocol(type))return '';const first=String(note||'').split(/\r?\n/)[0],v=first.slice(protocolPrefix.length).trim();return first.startsWith(protocolPrefix)&&v&&validProtocol(v)?v:'';}
  function manualNote(type,note){const s=String(note||''),manual=protocol(type,s)?s.split(/\r?\n/).slice(1).join('\n'):s;return ['MALATTIA','FERIE','PERMESSO','CONGEDO'].includes(type)&&manual.trim()==='Giornata di '+type?'':manual;}
  function composeNote(type,code,note){const v=String(code||'').trim(),n=manualNote(type,note);return supportsProtocol(type)&&v&&validProtocol(v)?protocolPrefix+v+(n.trim()?'\n'+n:''):n;}
  const months=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
  const names=['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'];
  function parseDate(value){
    const s=String(value||'');let y,m,d;
    if(/^\d{4}-\d{2}-\d{2}$/.test(s))[y,m,d]=s.split('-').map(Number);
    else if(/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s))[d,m,y]=s.split('/').map(Number);
    else return null;
    const date=new Date(Date.UTC(y,m-1,d));
    return date.getUTCFullYear()===y&&date.getUTCMonth()===m-1&&date.getUTCDate()===d?date:null;
  }
  const pad=n=>String(n).padStart(2,'0');
  const iso=d=>d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate());
  function weekday(value,short=false){const d=parseDate(value);return d?(short?names[d.getUTCDay()].slice(0,3):names[d.getUTCDay()]):'';}
  function label(value,short=false){const d=parseDate(value);return d?weekday(value,short)+' '+pad(d.getUTCDate())+'/'+pad(d.getUTCMonth()+1)+'/'+d.getUTCFullYear():String(value||'');}
  function easter(y){
    const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;
    return new Date(Date.UTC(y,Math.floor(n/31)-1,n%31+1));
  }
  function holiday(d){
    const fixed={'1-1':'Capodanno','1-6':'Epifania','4-25':'Liberazione','5-1':'Festa del Lavoro','6-2':'Festa della Repubblica','8-15':'Ferragosto','11-1':'Ognissanti','12-8':'Immacolata','12-25':'Natale','12-26':'Santo Stefano'};
    const key=(d.getUTCMonth()+1)+'-'+d.getUTCDate(),y=d.getUTCFullYear();
    if(key==='10-4'&&y>=2026)return "San Francesco d'Assisi";
    if(fixed[key])return fixed[key];
    const p=easter(y);if(+d===+p)return 'Pasqua';if(+d===+p+86400000)return 'Pasquetta';
    return null;
  }
  function groupsFor(data){
    const parts=String(data.period||'').trim().split(/\s+/),y=Number(data.year??parts.at(-1)),m=Number(data.month??(months.indexOf(parts[0])+1));
    if(!Number.isInteger(y)||!Number.isInteger(m)||m<1||m>12||y<1900||y>9999)throw Error('Periodo non valido');
    const map=new Map();
    for(const r of data.rows||[]){
      const d=parseDate(r.date);if(!d||d.getUTCFullYear()!==y||d.getUTCMonth()+1!==m)throw Error('Rapportino con data fuori periodo');
      const key=iso(d);if(!map.has(key))map.set(key,[]);map.get(key).push(r);
    }
    const result=[];let normal=0;
    for(let n=1;n<=new Date(Date.UTC(y,m,0)).getUTCDate();n++){
      const d=new Date(Date.UTC(y,m-1,n)),rows=map.get(iso(d))||[],fest=holiday(d);
      if(!rows.length&&!fest)continue;
      const red=!!fest||[0,6].includes(d.getUTCDay());
      result.push({date:iso(d),rows,holiday:fest,red,shaded:red?false:normal++%2===1});
    }
    return result;
  }
  async function generate(data,lib=root.PDFLib){
    if(!lib)throw Error('Libreria PDF non disponibile. Riapri la PWA con la connessione attiva.');
    const {PDFDocument,StandardFonts,rgb}=lib;
    const doc=await PDFDocument.create(),regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
    const W=595.28,H=841.89,M=28,R=W-M,B=H-47,black=rgb(.08,.08,.08),red=rgb(.64,0,0),gray=rgb(.79,.81,.83),shade=rgb(.94,.95,.96),pink=rgb(1,.855,.855),white=rgb(1,1,1);
    const cols=[83,226,55,55,55,R-M-474],leading=12,size=9;
    const headers=['DATA','CLIENTE / CANTIERE / INT.','TOT H','ORD H','STRA H','SPESE €'];
    const clean=v=>String(v??'').replace(/\r\n?/g,'\n').replace(/[\x00-\x08\x0b-\x1f\x7f]/g,'').replace(/\t/g,' ');
    const amount=v=>Number.isFinite(Number(v))?Number(v):0;
    const num=v=>amount(v)===0?'—':amount(v).toFixed(2).replace('.',',');
    let page,y,table=true;
    const cache=new Map();
    function measure(text,font,s){
      try{return font.widthOfTextAtSize(text,s);}catch(_){
        if(!root.document)return Array.from(text).length*s*.65;
        const ctx=root.document.createElement('canvas').getContext('2d');ctx.font=(font===bold?'bold ':'')+s+'px Arial, sans-serif';return ctx.measureText(text).width;
      }
    }
    function wrap(value,width,font=regular,s=size){
      const out=[];
      for(const paragraph of clean(value).split('\n')){
        let line='';
        for(const word of paragraph.split(/\s+/).filter(Boolean)){
          if(line&&measure(line+' '+word,font,s)<=width){line+=' '+word;continue;}
          if(line){out.push(line);line='';}
          for(const ch of Array.from(word)){if(line&&measure(line+ch,font,s)>width){out.push(line);line='';}line+=ch;}
        }out.push(line);
      }return out;
    }
    async function text(value,x,top,s=size,font=regular,color=black){
      const str=clean(value);if(!str)return;
      try{page.drawText(str,{x,y:H-top-s,size:s,font,color});}
      catch(error){
        if(!root.document)throw error;
        const ink=color===red?'#A30000':'#141414',key=font.name+'/'+s+'/'+ink+'/'+str;
        if(!cache.has(key)){
          const c=root.document.createElement('canvas'),scale=3;c.width=Math.ceil(measure(str,font,s)*scale)+3;c.height=Math.ceil(s*1.35*scale);
          const ctx=c.getContext('2d');ctx.scale(scale,scale);ctx.font=(font===bold?'bold ':'')+s+'px Arial, sans-serif';ctx.fillStyle=ink;ctx.textBaseline='top';ctx.fillText(str,0,0);
          cache.set(key,await doc.embedPng(c.toDataURL('image/png')));
        }const img=cache.get(key);page.drawImage(img,{x,y:H-top-img.height/3,width:img.width/3,height:img.height/3});
      }
    }
    function rule(top){page.drawLine({start:{x:M,y:H-top},end:{x:R,y:H-top},thickness:.5,color:gray});}
    async function newPage(){
      page=doc.addPage([W,H]);page.drawRectangle({x:0,y:0,width:W,height:H,color:white});y=M;
      await text('REGISTRO ORE',M,y,15,bold);y+=21;
      await text(data.period,M,y,11,bold);y+=15;
      for(const l of wrap('Dipendente: '+(data.worker||'Operaio')+'  |  Filtro: '+(data.filter||'Globale'),R-M,regular,9).slice(0,4)){await text(l,M,y);y+=12;}
      if(table){
        page.drawRectangle({x:M,y:H-y-22,width:R-M,height:22,color:shade});
        let x=M;for(let i=0;i<headers.length;i++){await text(headers[i],x+4,y+6,8,bold);x+=cols[i];}y+=22;
      }else y+=5;
      rule(y);
    }
    async function ensure(h){if(y+h>B)await newPage();}
    async function row(date,detail,values,bg,fg,emph=false){
      const font=emph?bold:regular,lines=wrap(detail,cols[1]-8,font),dateText=label(date,true);let pos=0;
      while(pos<lines.length){
        await ensure(22);
        const n=Math.min(lines.length-pos,Math.max(1,Math.floor((B-y-8)/leading))),h=Math.max(22,n*leading+8);
        page.drawRectangle({x:M,y:H-y-h,width:R-M,height:h,color:bg});
        await text(dateText,M+4,y+5,8.5,font,fg);
        for(let j=0;j<n;j++)await text(lines[pos+j],M+cols[0]+4,y+5+j*leading,size,font,fg);
        if(!pos){let x=M+cols[0]+cols[1];for(let j=0;j<4;j++){const v=values?num(values[j]):'—';await text(v,x+cols[j+2]-5-measure(v,font,size),y+5,size,font,fg);x+=cols[j+2];}}
        y+=h;rule(y);pos+=n;if(pos<lines.length)await newPage();
      }
    }
    const values=r=>[amount(r.total),amount(r.ordinary),amount(r.overtime),amount(r.expenses)];
    const sums=rows=>rows.reduce((a,r)=>a.map((v,i)=>v+values(r)[i]),[0,0,0,0]);
    const days=groupsFor(data),rows=data.rows||[];
    doc.setTitle('Registro ore - '+data.period);doc.setCreator('Registro Ore Cantieri PWA');
    await newPage();
    if(!days.length){await text('Nessun rapportino per il periodo selezionato.',M+4,y+8);y+=30;}
    for(const day of days){
      const bg=day.red?pink:day.shaded?shade:white,fg=day.red?red:black;
      if(day.holiday)await row(day.date,day.holiday,null,bg,fg,true);
      for(const r of day.rows){
        const detail=[r.customer,r.site,r.room?'Int. '+r.room:'',r.type&&r.type!=='LAVORO'?r.type:'',protocol(r.type,r.notes)?protocolPrefix+protocol(r.type,r.notes):''].filter(Boolean).join(' / ')||'—';
        await row(day.date,detail,values(r),bg,fg);
      }
      if(day.rows.length>1)await row(day.date,'Totale giornata',sums(day.rows),bg,fg,true);
    }
    table=false;
    async function heading(s){await ensure(48);y+=12;await text(s,M,y,11,bold);y+=19;rule(y);y+=5;}
    async function paragraph(s,emph=false){const font=emph?bold:regular;for(const l of wrap(s,R-M,font,9.5)){await ensure(14);await text(l,M,y,9.5,font);y+=14;}}
    const total=sums(rows);
    await heading('RIEPILOGO MENSILE');
    await paragraph('Ore totali: '+num(total[0])+' h  |  Ordinarie: '+num(total[1])+' h');
    await paragraph('Straordinarie: '+num(total[2])+' h  |  Spese anticipate: '+num(total[3])+' €');
    const notes=days.flatMap(day=>day.rows).filter(r=>manualNote(r.type,r.notes).trim());
    if(notes.length){
      await heading('NOTE DI COMPILAZIONE');
      for(const r of notes){await ensure(36);await paragraph(label(r.date,true)+' · '+[r.customer,r.site,r.room].filter(Boolean).join(' / '),true);await paragraph(manualNote(r.type,r.notes));y+=5;}
    }
    const sites=new Map();
    for(const r of rows.filter(r=>!r.type||r.type==='LAVORO')){
      const customer=r.customer||'Non Specificato',site=r.site||'Generico',key=JSON.stringify([r.customerId||customer,r.siteId||site]);
      if(!sites.has(key))sites.set(key,{title:customer+' / '+site,rows:[]});sites.get(key).rows.push(r);
    }
    if(sites.size){await heading('TOTALI PER CANTIERE');for(const g of sites.values()){await ensure(32);await paragraph(g.title,true);const s=sums(g.rows);await paragraph('Tot. '+num(s[0])+' h  |  Ord. '+num(s[1])+' h  |  Stra. '+num(s[2])+' h  |  Spese '+num(s[3])+' €');}}
    const pages=doc.getPages();for(let i=0;i<pages.length;i++){const p=pages[i],s='Pag. '+(i+1)+' / '+pages.length;p.drawText(s,{x:R-regular.widthOfTextAtSize(s,8),y:18,font:regular,size:8,color:black});}
    return {bytes:await doc.save(),totals:{ordinary:total[1],overtime:total[2],expenses:total[3]},pageCount:pages.length};
  }
  function canonical(value){const d=parseDate(value);return d?pad(d.getUTCDate())+"/"+pad(d.getUTCMonth()+1)+"/"+d.getUTCFullYear():String(value??"");}
  function sortKey(value){const d=parseDate(value);return d?iso(d):String(value??"");}
  root.RegistroPdf={generate,label,weekday,groupsFor,holiday,parseDate,canonical,sortKey,supportsProtocol,validProtocol,protocol,manualNote,composeNote};
})(typeof globalThis==='object'?globalThis:window);
