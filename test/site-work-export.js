(function(root){
  'use strict';
  const pdfMime='application/pdf';
  const excelMime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  const escapeXml=value=>String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const stamp=data=>new Intl.DateTimeFormat('it-IT',{dateStyle:'short',timeStyle:'medium'}).format(new Date(data.at))+' ('+data.zone+')';
  function column(index){
    let name='';
    for(let n=index+1;n>0;n=Math.floor((n-1)/26))name=String.fromCharCode(65+(n-1)%26)+name;
    return name;
  }
  function fileName(data,extension){
    const slug=String(data.name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
      .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'cantiere';
    const date=new Date(data.at),pad=n=>String(n).padStart(2,'0');
    const day=date.getFullYear()+pad(date.getMonth()+1)+pad(date.getDate());
    return 'avanzamento-'+slug+'-'+day+'-'+pad(date.getHours())+pad(date.getMinutes())+pad(date.getSeconds())+'.'+extension;
  }
  function validate(data){
    if(!data.tasks.length||!data.units.length)throw Error('Seleziona almeno una lavorazione e un interno.');
  }
  function excel(data){
    validate(data);
    const cell=(ref,text,style)=>'<c r="'+ref+'" s="'+style+'" t="inlineStr"><is><t xml:space="preserve">'+escapeXml(text)+'</t></is></c>';
    const row=(n,cells,height)=>'<row r="'+n+'" ht="'+height+'" customHeight="1">'+cells.join('')+'</row>';
    const lastColumn=column(data.units.length),lastRow=6+data.tasks.length;
    const contextEnd=column(Math.min(data.units.length,5));
    const nameWidth=(36+Math.min(data.units.length,5)*14)*.5;
    const titleHeight=Math.max(24,Math.ceil(Array.from(data.name).length/nameWidth)*14);
    const headers=['Lavorazione',...data.units.map(u=>u.name)];
    const headerHeight=Math.max(30,...data.units.map(u=>Math.ceil(Array.from(u.name).length/8)*12+10));
    const sheetRows=[row(2,[cell('A2','Avanzamento cantiere',1)],26),
      row(3,[cell('A3',data.name,2)],titleHeight),
      row(4,[cell('A4','Esportato il '+stamp(data),2)],30),
      row(6,headers.map((text,index)=>cell(column(index)+'6',text,3)),headerHeight)];
    data.tasks.forEach((task,index)=>{
      const n=index+7,done=new Set(task.done),stripe=index%2===1;
      const cells=[cell('A'+n,task.name,stripe?6:4),...data.units.map((unit,i)=>cell(column(i+1)+n,done.has(unit.id)?'Fatto':'Da fare',stripe?7:5))];
      sheetRows.push(row(n,cells,Math.max(24,Math.ceil(Array.from(task.name).length/20)*12+6)));
    });
    const worksheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
      '<sheetPr><pageSetUpPr fitToPage="0"/></sheetPr><dimension ref="A2:'+lastColumn+lastRow+'"/>'+
      '<sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane xSplit="1" ySplit="6" topLeftCell="B7" activePane="bottomRight" state="frozen"/>'+
      '<selection pane="bottomRight" activeCell="B7" sqref="B7"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="24"/>'+
      '<cols><col min="1" max="1" width="36" customWidth="1"/><col min="2" max="'+(data.units.length+1)+'" width="14" customWidth="1"/></cols>'+
      '<sheetData>'+sheetRows.join('')+'</sheetData><autoFilter ref="A6:'+lastColumn+lastRow+'"/>'+
      '<mergeCells count="2"><mergeCell ref="A3:'+contextEnd+'3"/><mergeCell ref="A4:'+contextEnd+'4"/></mergeCells>'+
      '<conditionalFormatting sqref="B7:'+lastColumn+lastRow+'"><cfRule type="cellIs" dxfId="0" priority="1" operator="equal"><formula>"Fatto"</formula></cfRule></conditionalFormatting>'+
      '<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="0" fitToHeight="0"/>'+
      '</worksheet>';
    const styles='<?xml version="1.0" encoding="UTF-8"?>'+
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
      '<fonts count="4"><font><sz val="10"/><color rgb="FF17243B"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>'+
      '<font><b/><sz val="16"/><color rgb="FF17243B"/><name val="Arial"/></font><font><sz val="10"/><color rgb="FF535C73"/><name val="Arial"/></font></fonts>'+
      '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
      '<fill><patternFill patternType="solid"><fgColor rgb="FF285AB5"/><bgColor indexed="64"/></patternFill></fill>'+
      '<fill><patternFill patternType="solid"><fgColor rgb="FFF3F5FA"/><bgColor indexed="64"/></patternFill></fill></fills>'+
      '<borders count="3"><border/><border><right style="thin"><color rgb="FFFFFFFF"/></right></border>'+
      '<border><bottom style="hair"><color rgb="FFD7DCE1"/></bottom></border></borders>'+
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="8">'+
      '<xf fontId="0" fillId="0" borderId="0"/><xf fontId="2" fillId="0" borderId="0"><alignment vertical="center"/></xf>'+
      '<xf fontId="3" fillId="0" borderId="0"><alignment wrapText="1" vertical="center"/></xf>'+
      '<xf fontId="1" fillId="2" borderId="1" applyAlignment="1"><alignment wrapText="1" horizontal="center" vertical="center"/></xf>'+
      [0,3].map(fill=>'<xf fontId="0" fillId="'+fill+'" borderId="2"><alignment wrapText="1" vertical="center"/></xf>'+
        '<xf fontId="0" fillId="'+fill+'" borderId="2"><alignment horizontal="center" vertical="center"/></xf>').join('')+
      '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'+
      '<dxfs count="1"><dxf><font><b/><color rgb="FF166947"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFDFF2E7"/></patternFill></fill></dxf></dxfs></styleSheet>';
    const files={
      '[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      '_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      'xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="Avanzamento" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">Avanzamento!$1:$6,Avanzamento!$A:$A</definedName></definedNames></workbook>',
      'xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
      'xl/worksheets/sheet1.xml':worksheet,'xl/styles.xml':styles
    };
    const encoded={};for(const [name,text] of Object.entries(files))encoded[name]=root.fflate.strToU8(text);
    return {name:fileName(data,'xlsx'),mime:excelMime,bytes:root.fflate.zipSync(encoded,{level:6})};
  }
  function wrap(text,width,size,font){
    let canvas;
    const measure=value=>{
      try{return font.widthOfTextAtSize(value,size);}
      catch(error){
        canvas=canvas||root.document.createElement('canvas').getContext('2d');
        canvas.font=(font.name.includes('Bold')?'bold ':'')+size+'px Arial, sans-serif';return canvas.measureText(value).width;
      }
    };
    const lines=[];let line='';
    for(const word of String(text).replace(/\s+/g,' ').trim().split(' ')){
      if(line&&measure(line+' '+word)<=width){line+=' '+word;continue;}
      if(line){lines.push(line);line='';}
      for(const char of Array.from(word)){
        if(line&&measure(line+char)>width){lines.push(line);line='';}
        line+=char;
      }
    }
    if(line||!lines.length)lines.push(line);
    return lines;
  }
  async function pdf(data,progress=()=>{},cancelled=()=>false){
    validate(data);
    const {PDFDocument,StandardFonts,rgb}=root.PDFLib;
    const document=await PDFDocument.create(),regular=await document.embedFont(StandardFonts.Helvetica),bold=await document.embedFont(StandardFonts.HelveticaBold);
    document.setTitle('Avanzamento cantiere - '+data.name);document.setCreator('Registro Ore Cantieri');document.setCreationDate(new Date(data.at));
    const width=841.89,height=595.28,margin=28,labelWidth=214,available=width-margin*2,plans=[];
    const nameLines=wrap(data.name,available,12,bold),top=margin+26+nameLines.length*14+35;
    const taskLines=data.tasks.map(task=>wrap(task.name,labelWidth-16,10.5,regular));
    for(let firstUnit=0;firstUnit<data.units.length;firstUnit+=8){
      const units=data.units.slice(firstUnit,firstUnit+8),unitWidth=Math.min(110,(available-labelWidth)/units.length);
      const headers=units.map(u=>wrap(u.name,unitWidth-12,10,bold));
      const headerHeight=Math.max(32,...headers.map(lines=>lines.length*12+10));
      let pageRows=[],used=0;
      data.tasks.forEach((task,index)=>{
        const rowHeight=Math.max(26,taskLines[index].length*12+10);
        if(pageRows.length&&top+headerHeight+used+rowHeight>height-margin-22){
          plans.push({units,unitWidth,headers,headerHeight,pageRows,firstUnit});pageRows=[];used=0;
        }
        pageRows.push({task,lines:taskLines[index],height:rowHeight});used+=rowHeight;
      });
      if(pageRows.length)plans.push({units,unitWidth,headers,headerHeight,pageRows,firstUnit});
    }
    const dark=rgb(.09,.14,.23),muted=rgb(.33,.36,.45),blue=rgb(.16,.35,.71),white=rgb(1,1,1),green=rgb(.09,.41,.28),images=new Map();
    async function line(page,text,x,y,size,font,color){
      try{font.widthOfTextAtSize(text,size);page.drawText(text,{x,y:height-y-size,size,font,color});}
      catch(error){
        const key=font.name+'/'+size+'/'+text+'/'+[color.red,color.green,color.blue].join(',');
        if(!images.has(key)){
          const canvas=root.document.createElement('canvas'),ctx=canvas.getContext('2d'),scale=3;
          ctx.font=(font===bold?'bold ':'')+size+'px Arial, sans-serif';const measured=ctx.measureText(text).width;
          canvas.width=Math.ceil(measured*scale)+6;canvas.height=Math.ceil(size*1.6*scale);
          ctx.scale(scale,scale);ctx.font=(font===bold?'bold ':'')+size+'px Arial, sans-serif';
          ctx.fillStyle='rgb('+[color.red,color.green,color.blue].map(v=>Math.round(v*255)).join(',')+')';ctx.textBaseline='top';ctx.fillText(text,0,0);
          images.set(key,await document.embedPng(canvas.toDataURL('image/png')));
        }
        const image=images.get(key);page.drawImage(image,{x,y:height-y-image.height/3,width:image.width/3,height:image.height/3});
      }
    }
    let completed=0;for(const task of data.tasks){const done=new Set(task.done);completed+=data.units.filter(u=>done.has(u.id)).length;}
    for(let index=0;index<plans.length;index++){
      if(cancelled())throw Error('Esportazione annullata.');
      const plan=plans[index],page=document.addPage([width,height]);
      await line(page,'Avanzamento cantiere',margin,margin,18,bold,dark);
      for(let i=0;i<nameLines.length;i++)await line(page,nameLines[i],margin,margin+26+i*14,12,bold,dark);
      await line(page,'Esportato il '+stamp(data),margin,top-31,9,regular,muted);
      const taskLabel=data.tasks.length===1?'lavorazione':'lavorazioni',unitLabel=data.units.length===1?'interno':'interni';
      await line(page,data.tasks.length+' '+taskLabel+' · '+data.units.length+' '+unitLabel+' · '+completed+' di '+data.tasks.length*data.units.length+' completati',margin,top-17,9,regular,muted);
      const tableWidth=labelWidth+plan.units.length*plan.unitWidth;
      page.drawRectangle({x:margin,y:height-top-plan.headerHeight,width:tableWidth,height:plan.headerHeight,color:blue});
      await line(page,'Lavorazione',margin+8,top+10,10,bold,white);
      for(let u=0;u<plan.units.length;u++)for(let n=0;n<plan.headers[u].length;n++){
        await line(page,plan.headers[u][n],margin+labelWidth+u*plan.unitWidth+6,top+6+n*12,10,bold,white);
      }
      let y=top+plan.headerHeight;
      for(let r=0;r<plan.pageRows.length;r++){
        const row=plan.pageRows[r],done=new Set(row.task.done);
        if(r%2===1)page.drawRectangle({x:margin,y:height-y-row.height,width:tableWidth,height:row.height,color:rgb(.95,.96,.98)});
        for(let n=0;n<row.lines.length;n++)await line(page,row.lines[n],margin+8,y+6+n*12,10.5,regular,dark);
        for(let u=0;u<plan.units.length;u++){
          const on=done.has(plan.units[u].id),text=on?'Fatto':'Da fare',font=on?bold:regular;
          const textWidth=font.widthOfTextAtSize(text,10);
          await line(page,text,margin+labelWidth+u*plan.unitWidth+(plan.unitWidth-textWidth)/2,y+(row.height-10)/2,10,font,on?green:dark);
        }
        y+=row.height;page.drawLine({start:{x:margin,y:height-y},end:{x:margin+tableWidth,y:height-y},thickness:.35,color:rgb(.82,.85,.89)});
      }
      for(let u=0;u<=plan.units.length;u++){
        const x=margin+labelWidth+u*plan.unitWidth;
        page.drawLine({start:{x,y:height-top},end:{x,y:height-y},thickness:.3,color:rgb(.82,.85,.89)});
      }
      await line(page,'Pagina '+(index+1)+' di '+plans.length+' · Interni '+(plan.firstUnit+1)+'-'+(plan.firstUnit+plan.units.length)+' di '+data.units.length,margin,height-margin,9,regular,muted);
      progress(index+1,plans.length);await new Promise(resolve=>setTimeout(resolve,0));
    }
    return {name:fileName(data,'pdf'),mime:pdfMime,bytes:await document.save()};
  }
  async function deliver(file,action='share'){
    const blob=new Blob([file.bytes],{type:file.mime}),shared=new File([blob],file.name,{type:file.mime});
    if(action==='share'&&root.navigator.share&&root.navigator.canShare?.({files:[shared]})){
      await root.navigator.share({files:[shared],title:'Avanzamento cantiere'});return 'Condivisione completata.';
    }
    const url=URL.createObjectURL(blob),anchor=root.document.createElement('a');anchor.href=url;anchor.download=file.name;
    root.document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);return 'File scaricato.';
  }
  const api={pdf,excel,deliver};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.SiteWorkExport=api;
})(typeof globalThis==='object'?globalThis:window);
