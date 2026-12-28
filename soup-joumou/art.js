// Drawing code shared by the free page and the table pack. Plain canvas, no libraries.
const SoupArt=(()=>{
const COLOR={ink:"#4b2c1c",squash:"#efb562",leaf:"#2f6549",cream:"#fff6e2",pale:"#f8e2b6",broth:"#f3a93a"};
const TITLE="Chango",BODY="Nunito";
const ingredients=[
{kreyol:"Joumou",english:"squash",say:"That's the one that matters.",role:"Nothing happens without this one.",shapes:[{d:"M50 30C20 22 4 42 8 62C12 86 34 92 50 90C66 92 88 86 92 62C96 42 80 22 50 30Z",fill:"#cf6a17"},{d:"M50 30C40 45 40 76 50 90M50 30C60 45 60 76 50 90M34 29C18 44 20 78 36 89M66 29C82 44 80 78 64 89",stroke:"#8f4209",width:3},{d:"M46 31C46 22 44 16 52 8L60 12C55 18 55 24 56 31Z",fill:"#2f6549"}]},
{kreyol:"Vyann",english:"beef",say:"Hope you cleaned it with lime.",role:"Showed up hungry.",shapes:[{d:"M12 56C8 30 34 14 56 18C82 20 94 40 88 60C84 82 60 88 42 84C24 84 14 74 12 56Z",fill:"#a8483b"},{d:"M28 52C38 38 52 44 62 34M44 68C56 58 66 66 76 52",stroke:"#f1c4b2",width:6}]},
{kreyol:"Pòmdetè",english:"potato",say:"Cut them bigger than that.",role:"Quiet. Holds it all together.",shapes:[{d:"M10 54C10 32 30 20 52 22C78 22 94 38 90 58C88 78 66 84 46 82C24 82 10 74 10 54Z",fill:"#d9b06a"},{d:"M33 44l1 1M57 62l1 1M67 40l1 1M36 66l1 1",stroke:"#a47a38",width:7}]},
{kreyol:"Kawòt",english:"carrot",say:"Now it has some color.",role:"Sweet. Don't push it.",shapes:[{d:"M66 32C62 18 70 8 80 6M69 34C74 20 86 16 95 20M67 33C68 20 76 12 88 10",stroke:"#2f6549",width:6},{d:"M14 90C14 62 34 34 62 28L74 40C68 68 42 88 14 90Z",fill:"#ef7f2d"},{d:"M38 56l10 8M50 44l10 9M28 71l8 6",stroke:"#b9520f",width:3}]},
{kreyol:"Chou",english:"cabbage",say:"Somebody's going to pick this out.",role:"A lot of layers. Ask first.",shapes:[{d:"M50 12A39 39 0 1 1 49.9 12Z",fill:"#8fbf74"},{d:"M50 14V88M50 40C38 28 24 30 14 40M50 40C62 28 76 30 86 40M50 62C38 52 24 54 15 62M50 62C62 52 76 54 85 62",stroke:"#e5f2d0",width:5}]},
{kreyol:"Bannann",english:"plantain",say:"Good. Now it'll hold you till dinner.",role:"Still here after everyone leaves.",shapes:[{d:"M10 26C18 66 46 88 86 80L94 66C60 66 36 48 26 18Z",fill:"#7fa045"},{d:"M18 30C28 62 52 78 88 72",stroke:"#56752a",width:3}]},
{kreyol:"Makawoni",english:"pasta",say:"Not too early, or it goes to mush.",role:"Here for seconds.",shapes:[{d:"M20 66C18 34 30 26 54 32",tube:"#e8c15f",width:17},{d:"M50 84C48 56 62 50 84 60",tube:"#e8c15f",width:17}]},
{kreyol:"Piman",english:"hot pepper",say:"Whole! Don't let it burst!",role:"Handle with care. Do not burst.",shapes:[{d:"M50 32C48 22 52 14 60 8",stroke:"#2f6549",width:7},{d:"M50 28C36 18 12 24 12 47C12 64 24 72 36 74C43 76 47 82 50 89C53 82 57 76 64 74C76 72 88 64 88 47C88 24 64 18 50 28Z",fill:"#d23c2a"},{d:"M36 30C28 42 30 58 40 70M64 30C72 42 70 58 60 70",stroke:"#9c2417",width:3}]}];

const strokePath=(ctx,path,color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(path)};
const drawIngredient=(ctx,item,x,y,size,outline=false,angle=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size/100,size/100);ctx.translate(-50,-50);ctx.lineCap=ctx.lineJoin="round";
for(const shape of item.shapes){const path=new Path2D(shape.d);
if(shape.tube){strokePath(ctx,path,outline?COLOR.ink:"#c79a34",shape.width+(outline?0:4));strokePath(ctx,path,outline?"#fff":shape.tube,shape.width-(outline?5:0))}
else if(shape.fill){ctx.fillStyle=outline?"#fff":shape.fill;ctx.fill(path);if(outline)strokePath(ctx,path,COLOR.ink,2.6)}
else strokePath(ctx,path,outline?COLOR.ink:shape.stroke,outline?2.2:shape.width)}ctx.restore()};
const ingredientSvg=item=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${item.shapes.map(s=>s.tube?`<path d="${s.d}" stroke="#c79a34" stroke-width="${s.width+4}"/><path d="${s.d}" stroke="${s.tube}" stroke-width="${s.width}"/>`:s.fill?`<path d="${s.d}" fill="${s.fill}"/>`:`<path d="${s.d}" stroke="${s.stroke}" stroke-width="${s.width}"/>`).join("")}</svg>`;

// The pot is drawn in a 400 by 260 box.
const INSIDE="M72 92H328V190Q328 232 286 232H114Q72 232 72 190Z";
const drawPot=(ctx,x,y,scale,{outline=false,steam=true,filled=true}={})=>{ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.lineCap=ctx.lineJoin="round";
if(steam)for(const left of [150,200,250])strokePath(ctx,new Path2D(`M${left} 70q-14-14 0-28t0-28`),outline?COLOR.ink:COLOR.cream,outline?2:7);
const handles=new Path2D("M58 112H34Q20 112 20 126T34 140H58M342 112H366Q380 112 380 126T366 140H342"),body=new Path2D("M60 84H340V190Q340 244 286 244H114Q60 244 60 190Z"),inside=new Path2D(INSIDE),rim=new Path2D("M57.500 78H342.500A7.500 7.500 0 0 1 342.500 93H57.500A7.500 7.500 0 0 1 57.500 78Z");
if(outline){strokePath(ctx,handles,COLOR.ink,13);strokePath(ctx,handles,"#fff",10);ctx.fillStyle="#fff";ctx.fill(body);strokePath(ctx,body,COLOR.ink,1.6);ctx.fill(rim);strokePath(ctx,rim,COLOR.ink,1.6)}
else{strokePath(ctx,handles,"#7d8486",13);ctx.fillStyle="#a3abac";ctx.fill(body);ctx.fillStyle="#5f6769";ctx.fill(inside);ctx.save();ctx.clip(inside);if(filled){ctx.fillStyle=COLOR.broth;ctx.fillRect(60,116,280,130);[[108,196],[262,206],[176,176],[106,146],[226,152],[150,132],[284,150],[204,212]].forEach(([left,top],i)=>drawIngredient(ctx,ingredients[i],left,top,46,false,(i%3-1)*.3))}ctx.restore();ctx.fillStyle="#c3c9ca";ctx.fill(rim)}ctx.restore()};

const fitSize=(ctx,text,maxWidth,size,font,weight=400)=>{ctx.font=`${weight} ${size}px ${font}`;const width=ctx.measureText(text).width;return width>maxWidth?Math.floor(size*maxWidth/width):size};
const writeText=(ctx,text,x,y,{size,font=BODY,weight=800,color=COLOR.ink,align="center",maxWidth=1e5})=>{const fitted=fitSize(ctx,text,maxWidth,size,`${font},sans-serif`,weight);ctx.font=`${weight} ${fitted}px ${font},sans-serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="alphabetic";ctx.fillText(text,x,y);return fitted};
const wrapText=(ctx,text,x,y,maxWidth,lineHeight,style)=>{ctx.font=`${style.weight||400} ${style.size}px ${style.font||BODY},sans-serif`;let line="";const lines=[];for(const word of text.split(" ")){const next=line?line+" "+word:word;if(line&&ctx.measureText(next).width>maxWidth){lines.push(line);line=word}else line=next}lines.push(line);lines.forEach((part,i)=>writeText(ctx,part,x,y+i*lineHeight,style));return y+lines.length*lineHeight};
const writeLine=(ctx,x1,x2,y,color=COLOR.ink,width=4)=>{ctx.beginPath();ctx.moveTo(x1,y);ctx.lineTo(x2,y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash([]);ctx.stroke()};
const loadFonts=async()=>{try{await Promise.all([document.fonts.load(`40px ${TITLE}`,"Bòn Ane é"),document.fonts.load(`400 40px ${BODY}`,"òèé"),document.fonts.load(`800 40px ${BODY}`,"òèé")])}catch(e){/* the pages still draw in a plain font */}};

// Family poster, 1700 by 2200.
const drawPoster=(ctx,{family,year,sample=false})=>{ctx.fillStyle=COLOR.squash;ctx.fillRect(0,0,1700,2200);ctx.fillStyle=COLOR.leaf;ctx.fillRect(0,1560,1700,640);
writeText(ctx,`1ye Janvye ${year}`,850,170,{size:76});writeText(ctx,"Soup",850,440,{size:290,font:TITLE,weight:400});writeText(ctx,"Joumou",850,720,{size:290,font:TITLE,weight:400,maxWidth:1500});
[[200,920,-.4],[420,840,.2],[640,900,-.2],[850,830,.1],[1060,900,.3],[1280,840,-.3],[1500,920,.4],[850,1010,-.5]].forEach(([x,y,angle],i)=>drawIngredient(ctx,ingredients[i],x,y,190,false,angle));
drawPot(ctx,230,820,3.1,{steam:false});
if(family)writeText(ctx,`Fanmi ${family}`,850,1890,{size:220,font:TITLE,weight:400,color:COLOR.cream,maxWidth:1480});
else{writeText(ctx,"Fanmi",130,1890,{size:150,font:TITLE,weight:400,color:COLOR.cream,align:"left"});writeLine(ctx,700,1570,1895,COLOR.cream,8)}
writeText(ctx,"Depi 1804. The first meal of the year.",850,2050,{size:62,color:COLOR.pale});
if(sample){ctx.save();ctx.globalAlpha=.42;ctx.translate(850,1180);ctx.rotate(-.5);for(const offset of [-620,0,620])writeText(ctx,"SAMPLE",0,offset,{size:300,font:TITLE,weight:400,color:"#fff"});ctx.restore()}};
return{COLOR,TITLE,BODY,ingredients,drawIngredient,ingredientSvg,drawPot,writeText,wrapText,writeLine,loadFonts,drawPoster}})();
