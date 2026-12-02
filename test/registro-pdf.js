/* Generatore del Registro mensile: PDF testuale, nessuna stampa della pagina web. */
(function(root){
  'use strict';
  async function generate(data,lib=root.PDFLib){
    if(!lib)throw Error('Libreria PDF non disponibile. Riapri la PWA con la connessione attiva.');
    const {PDFDocument,StandardFonts,rgb}=lib;
    const doc=await PDFDocument.create(),regular=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
    const W=841.89,H=595.28,M=35,R=W-M,B=H-35,black=rgb(.08,.08,.08),gray=rgb(.72,.72,.72),shade=rgb(.96,.96,.96);
    const cols=[72,128,125,44,45,45,45,55,212],summaryCols=[260,245,88,88,90],leading=11,size=8.5;
    const headers=['DATA','CLIENTE','CANTIERE','INT.','TOT H','ORD H','STRA H','SPESE','NOTE DI COMPILAZIONE'];
    const sumHeaders=['CLIENTE','CANTIERE','ORDINARIE','STRAORD.','SPESE'];
    const clean=v=>String(v??'').replace(/\r\n?/g,'\n').replace(/[\x00-\x08\x0b-\x1f\x7f]/g,'').replace(/\t/g,' ');
    const amount=v=>Number.isFinite(Number(v))?Number(v):0;
    const hours=v=>amount(v).toFixed(1)+' h', euro=v=>'€ '+amount(v).toFixed(2);
    let page,y;
    const cache=new Map();
    function measure(text,font,s){
      try{return font.widthOfTextAtSize(text,s);}catch(_){
        if(!root.document)return Array.from(text).length*s*.65;
        const ctx=root.document.createElement('canvas').getContext('2d');
        ctx.font=(font===bold?'bold ':'')+s+'px Arial, sans-serif';return ctx.measureText(text).width;
      }
    }
    function wrap(value,width,font=regular,s=size){
      const out=[];
      for(const paragraph of clean(value).split('\n')){
        let line='';
        for(const word of paragraph.split(/\s+/).filter(Boolean)){
          if(line&&measure(line+' '+word,font,s)<=width){line+=' '+word;continue;}
          if(line){out.push(line);line='';}
          for(const ch of Array.from(word)){
            if(line&&measure(line+ch,font,s)>width){out.push(line);line='';}
            line+=ch;
          }
        }
        out.push(line);
      }
      return out;
    }
    async function text(value,x,top,s=size,font=regular){
      const str=clean(value);if(!str)return;
      try{page.drawText(str,{x,y:H-top-s,size:s,font,color:black});}
      catch(error){
        // Solo una riga con caratteri non WinAnsi viene resa come immagine, non la schermata.
        if(!root.document)throw error;
        const key=font.name+'/'+s+'/'+str;
        if(!cache.has(key)){
          const c=root.document.createElement('canvas'),scale=3;
          c.width=Math.ceil(measure(str,font,s)*scale)+3;c.height=Math.ceil(s*1.35*scale);
          const ctx=c.getContext('2d');ctx.scale(scale,scale);ctx.font=(font===bold?'bold ':'')+s+'px Arial, sans-serif';ctx.fillStyle='#141414';ctx.textBaseline='top';ctx.fillText(str,0,0);
          cache.set(key,await doc.embedPng(c.toDataURL('image/png')));
        }
        const img=cache.get(key);page.drawImage(img,{x,y:H-top-img.height/3,width:img.width/3,height:img.height/3});
      }
    }
    function rule(top){page.drawLine({start:{x:M,y:H-top},end:{x:R,y:H-top},thickness:.5,color:gray});}
    async function newPage(){
      page=doc.addPage([W,H]);y=M;
      for(const line of wrap('REGISTRO ORE CERTIFICATO - '+(data.worker||'Operaio Non Specificato'),R-M, bold,14).slice(0,4)){await text(line,M,y,14,bold);y+=17;}
      const filters=wrap('Filtro: '+(data.filter||'Globale'),(R-M)*.56,regular,9).slice(0,5);
      const period=wrap('Periodo: '+data.period,(R-M)*.42,regular,9);
      for(let i=0;i<Math.max(filters.length,period.length);i++){
        await text(filters[i]||'',M,y+i*12,9);await text(period[i]||'',M+(R-M)*.57,y+i*12,9);
      }
      y+=Math.max(filters.length,period.length)*12+10;rule(y);
    }
    async function tableHeader(labels,widths){
      const h=23;page.drawRectangle({x:M,y:H-y-h,width:R-M,height:h,color:shade});
      let x=M;for(let i=0;i<labels.length;i++){await text(labels[i],x+4,y+6,8,bold);x+=widths[i];}
      y+=h;rule(y);
    }
    async function row(cells,widths,again,index){
      const lines=cells.map((v,i)=>wrap(v,widths[i]-8));
      const count=Math.max(...lines.map(a=>a.length));let pos=0;
      while(pos<count){
        if(B-y<leading+7)await again();
        const capacity=Math.max(1,Math.floor((B-y-7)/leading));
        // Split long rows when necessary, including across page boundaries.
        const n=Math.min(count-pos,capacity),h=Math.max(20,n*leading+7);
        if(h>B-y){await again();continue;}
        if(index%2===1)page.drawRectangle({x:M,y:H-y-h,width:R-M,height:h,color:shade});
        let x=M;
        for(let i=0;i<lines.length;i++){
          for(let j=0;j<n;j++)await text(lines[i][pos+j]||'',x+4,y+4+j*leading);
          x+=widths[i];
        }
        y+=h;rule(y);pos+=n;
        if(pos<count)await again();
      }
    }
    const reportHeader=async()=>{await newPage();await tableHeader(headers,cols);};
    const totals={ordinary:0,overtime:0,expenses:0},groups=new Map();
    doc.setTitle('Registro ore - '+data.period);doc.setCreator('Registro Ore Cantieri PWA');
    await reportHeader();
    if(!data.rows.length){await text('Nessun rapportino per il periodo e i filtri selezionati.',M+4,y+8,10);y+=30;rule(y);}
    for(let i=0;i<data.rows.length;i++){
      const r=data.rows[i],note=[r.type&&r.type!=='LAVORO'?'Tipo: '+r.type:'',r.notes||''].filter(Boolean).join('\n');
      await row([r.date,r.customer||'-',r.site||'-',r.room||'-',hours(r.total),hours(r.ordinary),hours(r.overtime),amount(r.expenses)?euro(r.expenses):'-',note||'-'],cols,reportHeader,i);
      const customer=r.customer||'Non Specificato',site=r.site||'Generico',key=JSON.stringify([r.customerId||customer,r.siteId||site]);
      if(!groups.has(key))groups.set(key,{customer,site,ordinary:0,overtime:0,expenses:0});
      const g=groups.get(key);
      for(const k of ['ordinary','overtime','expenses']){g[k]+=amount(r[k]);totals[k]+=amount(r[k]);}
    }
    async function section(title){y+=12;await text(title,M,y,11,bold);y+=17;rule(y);y+=4;}
    if(B-y<115)await newPage();
    await section('QUADRO RIEPILOGO GENERALE DEL MESE');
    for(const line of ['TOTALE ORE ORDINARIE DA LIQUIDARE : '+hours(totals.ordinary),'TOTALE ORE STRAORDINARIE EFFETTUATE : '+hours(totals.overtime),'TOTALE SOMMA SPESE DA RIMBORSARE : '+euro(totals.expenses)]){await text(line,M+4,y,10);y+=15;}
    const summaryHeader=async()=>{await newPage();await section('DETTAGLIO RIPARTIZIONE ORE DIVISO PER CANTIERE');await tableHeader(sumHeaders,summaryCols);};
    if(B-y<65)await summaryHeader();else{await section('DETTAGLIO RIPARTIZIONE ORE DIVISO PER CANTIERE');await tableHeader(sumHeaders,summaryCols);}
    let i=0;for(const g of groups.values())await row([g.customer,g.site,hours(g.ordinary),hours(g.overtime),euro(g.expenses)],summaryCols,summaryHeader,i++);
    if(!groups.size){await text('Nessuna ripartizione disponibile.',M+4,y+5,9);}
    const pages=doc.getPages();for(let i=0;i<pages.length;i++){const p=pages[i],label='Pag. '+(i+1)+' / '+pages.length;p.drawText(label,{x:R-regular.widthOfTextAtSize(label,8),y:18,font:regular,size:8,color:black});}
    return {bytes:await doc.save(),totals,pageCount:pages.length};
  }
  root.RegistroPdf={generate};
})(typeof globalThis==='object'?globalThis:window);
