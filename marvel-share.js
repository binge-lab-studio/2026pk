/* 漫威專區分享圖（1080×1920）。唯一的主題元素＝漫畫分格；黑底、金黃，不用紅色當主色。
   MarvelShare.draw(canvas, 'a'|'b'|'c'|'d', R, photos)
     R＝結果頁原本的 R（champion、runnerUp、thirdPlace、fourthPlace、path、size、fan.rival）
     photos＝Map：film_id → 已載入的圖（無字海報見 data/marvel-art.js）
   MarvelShare.tier(canvas, title, rows, photos, names)  rows＝[{label, films:[編號]}]，photos、names 用同一個編號查，這款用原本有片名的中文海報 */
(function(root){
  const INK='#0d0d10',YEL='#ffd92e',PAPER='#fff',W=1080,H=1920,G=14;
  const FONT='"PingFang TC","Heiti TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif';
  const FOOT='pk.binge-lab.com　　海報 TMDB';
  function kit(cv,h=H){
    cv.width=W;cv.height=h;const c=cv.getContext('2d');
    c.fillStyle=INK;c.fillRect(0,0,W,h);c.imageSmoothingQuality='high';
    const font=(s,w=900)=>c.font=w+' '+s+'px '+FONT;
    function text(t,x,y,s,col=PAPER,align='left',w=900){font(s,w);c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(t,x,y);}
    // 片名：先試一行；放不下就在「：」後換行，再不行逐字斷成最多三行
    function lines(t,max,big,min){
      font(big);if(c.measureText(t).width<=max)return{s:big,l:[t]};
      const cut=t.indexOf('：')+1;
      for(let s=big;s>=min;s-=2){
        font(s);const m=x=>c.measureText(x).width<=max;
        if(cut&&m(t.slice(0,cut))&&m(t.slice(cut)))return{s,l:[t.slice(0,cut-1),t.slice(cut)]};
        if(m(t))return{s,l:[t]};
        if(!cut&&s<=big*.72){const k=Math.ceil(t.length/2);if(m(t.slice(0,k))&&m(t.slice(k)))return{s,l:[t.slice(0,k),t.slice(k)]};}
      }
      return{s:min,l:[t]};
    }
    // bottom＝最後一行的基線
    function title(t,x,bottom,max,big,min=34,align='left'){
      const f=lines(t,max,big,min);f.l.forEach((l,i)=>text(l,x,bottom-(f.l.length-1-i)*f.s*1.14,f.s,PAPER,align));
      return bottom-(f.l.length-1)*f.s*1.14-f.s;
    }
    function tag(t,x,y,s=42){font(s);const w=c.measureText(t).width+s*.9,hh=s*1.6;c.fillStyle=YEL;c.fillRect(x,y,w,hh);text(t,x+s*.45,y+hh*.5+s*.36,s,INK);return w;}
    // f＝主角臉在海報上的高度（0–1），裁切後讓臉落在格子上方 38%
    function cover(img,x,y,w,hh,f=.2){
      if(!img){c.fillStyle='#24242b';c.fillRect(x,y,w,hh);return;}
      const k=Math.max(w/img.width,hh/img.height),sw=w/k,sh=hh/k,sy=Math.max(0,Math.min(img.height-sh,img.height*f-sh*.38));
      c.drawImage(img,(img.width-sw)/2,sy,sw,sh,x,y,w,hh);
    }
    // 一格：多邊形裁切，文字那側壓暗
    function panel(pts,img,f=.2,shade=.5,strong=.92){
      const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,hh=Math.max(...ys)-y;
      c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
      cover(img,x,y,w,hh,f);
      const g=c.createLinearGradient(0,y+hh*(1-shade),0,y+hh);g.addColorStop(0,'rgba(13,13,16,0)');g.addColorStop(.75,'rgba(13,13,16,'+strong+')');g.addColorStop(1,'rgba(13,13,16,'+strong+')');
      c.fillStyle=g;c.fillRect(x,y,w,hh);c.restore();
    }
    const foot=()=>text(FOOT,W/2,h-34,28,'#a9a9b2','center',600);
    return{c,text,lines,title,tag,panel,cover,foot,font};
  }
  const pic=(m,e)=>e&&(m.get?m.get(e.film_id):m[e.film_id]);
  const art=e=>e&&root.PK_MARVEL_ART&&root.PK_MARVEL_ART[e.film_id];
  const focus=e=>{const a=art(e);return a?a[1]:.2;};
  const head=(k,R)=>k.text('漫威電影 '+R.size+' 強',44,104,50,PAPER);

  // A 換你選：冠軍 vs 對手，丟給朋友
  function vote(cv,R,m){
    const k=kit(cv),w=R.champion,f=(R.fan&&R.fan.rival)||R.runnerUp;head(k,R);
    k.panel([[0,150],[W,150],[W,980],[0,1130]],pic(m,w),focus(w),.5);
    k.panel([[0,1130+G*1.6],[W,980+G*1.6],[W,1640],[0,1640]],pic(m,f),focus(f),.5);
    k.tag('我選這部',44,190,56);
    k.title(w.title,44,990,900,128,60);
    k.title(f.title,W-44,1600,900,84,48,'right');
    k.c.fillStyle=YEL;k.c.fillRect(0,1640,W,190);
    k.text('換你選，會翻盤嗎？',W/2,1768,96,INK,'center');k.foot();
  }
  // B 海報珍藏：整張滿版，只有片名
  function poster(cv,R,m){
    const k=kit(cv),w=R.champion;
    k.panel([[0,0],[W,0],[W,H],[0,H]],pic(m,w),focus(w),.45,.95);
    const top=k.title(w.title,56,1760,968,170,72);
    k.tag('我的漫威冠軍',56,top-90,46);k.foot();
  }
  // C 四強：一頁漫畫，名次越前格子越大
  function four(cv,R,m){
    const k=kit(cv),w=R.champion,r=R.runnerUp,s=R.thirdPlace?[R.thirdPlace,R.fourthPlace]:R.semis;head(k,R);
    k.panel([[0,150],[W,150],[W,860],[0,960]],pic(m,w),focus(w),.5);
    k.panel([[0,960+G*1.4],[W,860+G*1.4],[W,1330],[0,1400]],pic(m,r),focus(r),.6);
    k.panel([[0,1400+G*1.4],[566,1400-70*566/W+G*1.4],[506,1850],[0,1850]],pic(m,s[0]),focus(s[0]),.6);
    k.panel([[566+G*1.4,1400-70*(566+G*1.4)/W+G*1.4],[W,1330+G*1.4],[W,1850],[506+G*1.4,1850]],pic(m,s[1]),focus(s[1]),.6);
    k.tag('冠軍',44,190,56);k.title(w.title,44,840,900,116,60);
    k.title(r.title,44,1330,860,76,44);k.text('亞軍',W-44,1290,44,YEL,'right');
    k.title(s[0].title,44,1808,430,50,32);k.title(s[1].title,556,1808,480,50,32);k.foot();
  }
  // D 一路打敗：左邊冠軍，右邊每一輪淘汰的對手，由下往上打到冠軍戰
  function route(cv,R,m){
    const k=kit(cv),w=R.champion,p=R.path.slice().reverse(),T=150,B=k.lines(w.title,990,120,64).l.length>1?1430:1540,n=p.length,x0=640,x1=560,hh=(B-T+G)/n;head(k,R);
    const at=y=>x0+(x1-x0)*(y-T)/(B-T);
    k.panel([[0,T],[x0-G,T],[x1-G,B],[0,B]],pic(m,w),focus(w),.01);
    p.forEach((e,i)=>{const a=T+i*hh,b=a+hh-G;
      k.panel([[at(a),a],[W,a],[W,b],[at(b),b]],pic(m,e),focus(e),.75);
      k.title(e.title,W-28,b-24,400,46,30,'right');});
    k.tag('冠軍',44,190,56);
    k.title(w.title,44,1700,990,120,64);
    k.text('一路打敗這 '+n+' 部',44,1800,58,YEL);k.foot();
  }
  // E 分級：每級依片數分配高度，海報自動放到最大
  function tier(cv,title,rows,m,names){
    const k=kit(cv),two=k.lines(title,992,88,40).l.length>1,T=two?250:190,B=1850,LW=170,gap=10,shades=['#ffd92e','#e3c74a','#b9a95f','#8b8570','#62606a'];
    k.title(title,44,two?208:128,992,88,40);
    const areaW=W-LW-gap*2;let pw=250,rowsN;
    const layout=q=>rows.map(r=>Math.max(1,Math.ceil(r.films.length/Math.floor((areaW+gap)/(q+gap)))));
    const total=q=>layout(q).reduce((a,l)=>a+l*(q*1.5+gap)+gap,0)+(rows.length-1)*G;
    while(pw>50&&total(pw)>B-T)pw--;
    rowsN=layout(pw);const extra=(B-T-total(pw))/rows.length;let y=T;
    rows.forEach((r,i)=>{const rh=rowsN[i]*(pw*1.5+gap)+gap+extra;
      k.c.fillStyle='#212128';k.c.fillRect(LW,y,W-LW,rh);
      k.c.fillStyle=shades[Math.min(i,4)];k.c.fillRect(0,y,LW,rh);
      let s=r.label.length>2?48:64;k.font(s);s=Math.min(s,s*(LW-20)/k.c.measureText(r.label).width);k.text(r.label,LW/2,y+rh/2+s*.36,s,i>3?PAPER:INK,'center');
      const per=Math.floor((areaW+gap)/(pw+gap)),off=(rh-rowsN[i]*(pw*1.5+gap)+gap)/2;
      r.films.forEach((id,j)=>{const x=LW+gap+(j%per)*(pw+gap),t=y+off+Math.floor(j/per)*(pw*1.5+gap),img=m.get(id);
        k.cover(img,x,t,pw,pw*1.5,.5);if(!img)k.title(names(id),x+pw/2,t+pw*.85,pw-10,30,12,'center');});
      y+=rh+G;});
    k.foot();
  }
  root.MarvelShare={art,draw:(cv,s,R,m)=>({a:vote,b:poster,c:four,d:route})[s](cv,R,m),tier};
})(window);
