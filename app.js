const $=s=>document.querySelector(s),dlg=$('dialog'),paths=[
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2zM9 9h6M9 13h4',
'M20 8H5a2 2 0 010-4h13v4M3 6v12q0 2 2 2h15V8M20 12h-5v4h5',
'M2 3h3l3 12h11l3-9H6M10 20a1 1 0 110-2 1 1 0 010 2M18 20a1 1 0 110-2 1 1 0 010 2',
'M3 17v-5l3-7h12l3 7v6H3zM4 11h16M7 14v1M17 14v1M5 18v2M19 18v2',
'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',
'M4 5h16v5a2 2 0 000 4v5H4v-5a2 2 0 000-4zM14 8v2m0 4v2',
'M5 7h14l2 14H3zM9 9V6a3 3 0 016 0v3',
'M5 17h14l-2-4V9a5 5 0 00-10 0v4zM10 20q2 2 4 0M12 3V2',
'M15 6l-6 6 6 6','M9 6l6 6-6 6','M12 4v16M4 12h16','M6 6l12 12M18 6L6 18',
'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4','M3 12h17m-6-6 6 6-6 6','M4 5h16v16H4zM4 10h16M8 3v4M16 3v4','M12 3v12m-5-5 5 5 5-5M4 21h16','M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0']
const I=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>',B=(s,f,c='plain',title='')=>'<button type="button" class="'+c+'" onclick="'+f+'" aria-label="'+(title||s.replace(/<[^>]*>/g,''))+'">'+s+'</button>',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),fmt=n=>n.toLocaleString('fr-FR'),money=n=>fmt(n)+' F',cats=['Alimentation','Transport','Logement','Loisirs','Autres'],colors=['#07483f','#00775e','#26a586','#66c4a6','#ade3ce'],ink=Array(5).fill('#126450'),pages=['Vue d’ensemble','Dépenses','Budgets'],iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),today=()=>iso(new Date()),date=(s,opt)=>new Date(s+'T12:00').toLocaleDateString('fr-FR',opt),monthName=m=>date(m+'-01',{month:'long',year:'numeric'}).replace(/^./,x=>x.toUpperCase()),sum=a=>a.reduce((n,x)=>n+x.v,0)
let month=today().slice(0,7),page=0,q='',filter='',timer,promptInstall
let db=JSON.parse(localStorage.getItem('naya')||'null')||{limits:{},rows:[]}
db.rows=db.rows.filter(x=>!x.demo)
db.demo=false
db.savings??={}
const save=()=>localStorage.setItem('naya',JSON.stringify(db)),rows=()=>db.rows.filter(x=>x.d.startsWith(month)).sort((a,b)=>b.d.localeCompare(a.d)),limits=()=>db.limits[month]||Array(6).fill(0),values=()=>[sum(rows()),...cats.map((_,i)=>sum(rows().filter(x=>x.c===i)))],percent=(a,b)=>b?Math.floor(a/b*100):0,alerts=()=>values().map((v,i)=>limits()[i]&&v>=limits()[i]*.8?(i?cats[i-1]:'Budget mensuel')+' · '+percent(v,limits()[i])+' % utilisés':'').filter(Boolean)
save()
function toast(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3300)}
function go(i){page=i;q=filter='';render();scrollTo(0,0)}
function shift(n){let d=new Date(month+'-01T12:00');d.setMonth(d.getMonth()+n);month=iso(d).slice(0,7);render()}
const track=(p,c)=>'<div class=track><div style="width:'+Math.min(100,p)+'%;background:'+(p>100?'#f8756e':c)+'"></div></div>'
const themes=['Émeraude','Minuit','Dunes','Ardoise']
const currentCard=()=>themes[db.card]?db.card:0
function scenery(i){
const paths=[
['M0 171Q150 175 259 109T421 81T620 13','M0 194Q183 182 320 102T480 98T620 45','M0 210Q196 205 356 127T505 110T620 78'],
['M0 210Q200 213 310 75T610 130','M0 222Q268 178 358 76T610 98','M0 240Q246 239 401 92T630 62'],
['M0 127Q153 42 345 117T620 50','M0 180Q165 77 338 140T620 31','M0 220Q225 206 372 121T620 100'],
['M0 200L221 122L283 139L394 48L476 97L614 0','M0 211L229 142L292 162L450 71L532 90L612 47','M0 235L228 189L376 144L517 74L620 130']
][i]
return '<svg class="art" viewBox="0 0 560 300" preserveAspectRatio="none" aria-hidden="true">'+(i===1?Array.from({length:23},(_,j)=>'<circle cx="450" cy="90" r="'+(18+j*4)+'" fill="none" stroke="currentColor" opacity=".27"/>').join(''):'<circle cx="408" cy="94" r="34" fill="currentColor" opacity=".88"/><circle cx="408" cy="94" r="43" fill="none" stroke="currentColor" opacity=".32"/>')+paths.map((d,j)=>'<path d="'+d+'V340H0Z" fill="currentColor" opacity="'+[.36,.55,.76][j]+'"/><path d="'+d+'V340H0Z" fill="var(--base)" opacity="'+[.35,.62,.89][j]+'"/>'+Array.from({length:9},(_,k)=>'<path d="'+d+'" transform="translate(0 '+k*3+')" stroke="currentColor" stroke-width=".8" fill="none" opacity="'+(k?'.16':'.55')+'"/>').join('')).join('')+'</svg>'
}
function chooseCard(){
modal('Style de la carte','<p class=muted>Choisis le décor de ton budget.</p><div class=choices>'+themes.map((t,i)=>'<button type="button" aria-pressed="'+(i===currentCard())+'" onclick="setCard('+i+')" class="sample skin'+i+'">'+scenery(i)+'<span>'+t+'</span>'+(i===currentCard()?'<b>✓</b>':'')+'</button>').join('')+'</div>')
}
function setCard(i){db.card=i;save();dlg.close();if(page!==0)go(0);else render();toast('Carte '+themes[i]+' appliquée')}

function render(){
let [total,...vs]=values(),[max,...ls]=limits(),p=percent(total,max),offset=0
$('nav').innerHTML=pages.map((n,i)=>B(I(i)+n,'go('+i+')',i===page?'active':'plain')).join('')
drawActions()
let top='<div class="row top"><h1>'+pages[page]+'</h1><div class=row><div class="row month">'+B(I(9),'shift(-1)','plain','Mois précédent')+I(15)+monthName(month)+B(I(10),'shift(1)','plain','Mois suivant')+'</div>'+B(I(11)+'Ajouter une dépense','edit()','primary')+'</div></div>'
const reserve=db.savings[month]||0,gross=max+reserve
if(!db.limits[month]&&page!==1){
 const first=!Object.keys(db.limits).length&&!db.rows.length
 document.body.classList.toggle('start',first)
 $('main').innerHTML=(first?'':top)+'<section class="welcome"><div class="intro skin'+currentCard()+'">'+scenery(currentCard())+'<div>'+I(2)+' '+(first?'Bienvenue sur Naya':'Ton budget')+'</div><strong>'+monthName(month)+'</strong></div><form id="planner"></form></section>'
 guide($('#planner'));return
}
document.body.classList.remove('start')
let hero='<section class="hero skin'+currentCard()+'">'+scenery(currentCard())+'<div class=row><div class=row>'+I(2)+(max>=total?'Budget disponible':'Dépassement')+'</div>'+'<div class="row controls">'+B('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="7" width="16" height="13" rx="3"/><path d="M2 15V6q0-3 3-3h12M6 12h16"/></svg>Changer','chooseCard()','change','Changer de carte')+B(I(13),'budget()','round','Modifier le budget')+'</div>'+'</div><h1>'+fmt(Math.abs(max-total))+' <span>FCFA</span></h1><div class=row><small>'+p+' % utilisés</small><small>'+rows().length+(rows().length===1?' dépense':' dépenses')+'</small></div>'+track(p,'var(--shine)')+'<div class="row stats"><div><small>Budget mensuel</small><b>'+fmt(gross)+' FCFA</b></div><div><small>Épargne prévue</small><b>'+fmt(reserve)+' FCFA</b></div><div><small>Total dépensé</small><b>'+fmt(total)+' FCFA</b></div></div></section>'
let chart='<section><h2>Répartition des dépenses</h2><div class="row chart"><div class=ring><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#f1f4f5" stroke-width="13"/>'+vs.map((v,i)=>{let part=total?v/total*100:0,o=offset;offset+=part;return '<circle transform="rotate(-90 50 50)" cx="50" cy="50" r="42" fill="none" pathLength="100" stroke="'+colors[i]+'" stroke-width="14" stroke-dasharray="'+Math.max(0,part-.55)+' 100" stroke-dashoffset="-'+o+'"/>'}).join('')+'</svg><center><small>Total</small><br><b>'+fmt(total)+'</b><br><small>FCFA</small></center></div><div class=legend>'+cats.map((n,i)=>'<div class=row><i style="background:'+colors[i]+'"></i><span>'+n+'</span><b>'+money(vs[i])+'</b></div>').join('')+'</div></div></section>'
$('main').innerHTML=top+(page===0?'<div class=grid>'+hero+chart+'</div>':'')+(page===2?'<section><div class=row><h2>Plafonds mensuels</h2>'+B(I(13)+'Modifier','budget()','link plain')+'</div><div class="budget row"><b>Budget mensuel</b>'+money(gross)+'</div><div class="budget row saving"><b>Épargne prévue</b>'+money(reserve)+'</div>'+['Budget de dépenses',...cats].map((s,i)=>'<div class=budget><div class=row><b>'+s+'</b>'+money(values()[i])+' / '+(limits()[i]?money(limits()[i]):'Sans plafond')+'</div>'+track(percent(values()[i],limits()[i]),colors[i-1]||'#007b61')+'</div>').join('')+'</section>':'<section><div class=row><h2>'+(page?'Toutes les dépenses':'Dépenses récentes')+'</h2>'+(page?B('Exporter CSV','exportCSV()','link plain'):B('Voir tout'+I(14),'go(1)','link plain'))+'</div>'+(page?'<div class="row filters"><input placeholder="Rechercher une dépense" value="'+esc(q)+'" oninput="q=this.value;list()"><select aria-label="Catégorie" onchange="filter=this.value;list()"><option value="">Toutes les catégories</option>'+options(filter)+'</select></div>':'')+'<div class=list></div></section>')+'<footer>'+(db.demo?B('Retirer les exemples','clearDemo()','plain'):'Données sur cet appareil')+(isInstalled()?'':' · '+B('Installer Naya','install()','plain'))+'</footer>'
if(page!==2)list();animateScreen(total,max)
}
function options(c){return cats.map((n,i)=>'<option value="'+i+'" '+(String(i)===String(c)?'selected':'')+'>'+n+'</option>').join('')}
function filtered(){return rows().filter(x=>(filter===''||x.c==filter)&&x.n.toLowerCase().includes(q.toLowerCase()))}
function list(){let a=filtered();$('.list').innerHTML=a.length?'<div class="line labels"><span>Dépense</span><span>Catégorie</span><span>Date</span><strong>Montant</strong></div>'+a.slice(0,page?a.length:5).map(x=>{let c=x.c,style='style="background:'+colors[c]+'20;color:'+ink[c]+'"';return '<button class=line onclick="edit('+x.id+')"><div class=row><div class=icon '+style+'>'+I(c+3)+'</div><span class=name>'+esc(x.n)+'</span></div><span class=chip '+style+'>'+cats[c]+'</span><span class=muted>'+date(x.d,{day:'numeric',month:'short',year:'numeric'})+'</span><strong>− '+money(x.v)+'</strong>'+I(10)+'</button>'}).join('')+(page?'<p align=right>Total · '+money(sum(a))+'</p>':''):'<div class=empty>Aucune dépense pour cette sélection.</div>'}
function modal(title,body,fn){dlg.innerHTML='<div class=row><h2>'+title+'</h2>'+B(I(12),'dlg.close()','plain','Fermer')+'</div><form>'+body+(fn?'<button class=primary>Enregistrer</button>':'')+'</form>';if(fn)dlg.querySelector('form').onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)))};dlg.showModal()}
const field=(label,name,v,type='number')=>'<label>'+label+'<input required name="'+name+'" type="'+type+'" value="'+esc(String(v))+'" '+(type==='number'?'min=1 max=999999999999':type==='text'?'maxlength=65 pattern=".*\\S.*"':'min=1900-01-01 max=9999-12-31')+'></label>'
function edit(id){let x=db.rows.find(r=>r.id===id);modal(x?'Modifier la dépense':'Ajouter une dépense',field('Libellé','n',x?.n||'','text')+field('Montant en FCFA','v',x?.v||'')+'<label>Catégorie<select name=c>'+options(x?.c||0)+'</select></label>'+field('Date','d',x?.d||(today().startsWith(month)?today():month+'-01'),'date')+(x?B('Supprimer','removeRow('+id+')','plain danger'):''),o=>{month=o.d.slice(0,7);let r={...o,n:o.n.trim(),v:+o.v,c:+o.c,id:id??Date.now()};if(x)Object.assign(x,r,{demo:false});else db.rows.unshift(r);q=filter='';finish(x?'Dépense modifiée':'Dépense ajoutée',true)})}
function budget(){
 modal('Budget de '+monthName(month).toLowerCase(),'<div id="planner"></div>')
 guide($('#planner'),true)
}
function guide(root,editing=false){
 const old=db.limits[month]||[],reserve=db.savings[month]||0
 const draft=[old[0]?old[0]+reserve:'',reserve||'',...cats.map((_,i)=>old[i+1]||'')]
 let step=0
 const titles=['Quel est ton budget mensuel ?','Combien veux-tu épargner ?','Répartis ton budget']
 const help=['Indique la somme dont tu disposes pour le mois, épargne comprise.','Naya déduit cette réserve de ton budget disponible. Laisse le champ vide si tu préfères épargner plus tard.','Fixe un plafond pour chaque catégorie. Laisse les champs vides pour les compléter plus tard.']
 function draw(){
 const input=(i,label)=>'<label>'+label+'<div class="amount"><input type="number" inputmode="numeric" min="'+(i===0?1:0)+'" max="999999999999" step="1" '+(i===0?'required':'')+' data-i="'+i+'" value="'+draft[i]+'" placeholder="Montant"><span>FCFA</span></div></label>'
 root.innerHTML='<div class="steps">'+titles.map((_,i)=>'<i class="'+(i<=step?'done':'')+'"></i>').join('')+'</div><h2>'+titles[step]+'</h2><p>'+help[step]+'</p>'+(step===2?cats.map((c,i)=>input(i+2,c)).join(''):input(step,step?'Épargne prévue':'Budget mensuel'))+'<div class="feedback" aria-live="polite"></div><div class=row>'+(step?'<button type=button id=back>Retour</button>':'')+'<button type=submit class=primary>'+(step===2?(old.length?'Enregistrer':'Créer mon budget'):'Continuer')+I(14)+'</button></div>'
 const form=root.closest('form'),feedback=root.querySelector('.feedback')
 function update(){
 let net=Number(draft[0])-Number(draft[1]),left=net-draft.slice(2).reduce((s,v)=>s+Number(v),0)
 let error=step===1&&net<=0?'Prévois un montant inférieur au budget mensuel pour tes dépenses.':step===2&&left<0?'Réduis les plafonds de '+fmt(-left)+' FCFA pour respecter ton budget.':''
 feedback.textContent=error||(step===1?'Disponible pour les dépenses · '+fmt(net)+' FCFA':step===2?'Reste à répartir · '+fmt(left)+' FCFA':'')
 feedback.classList.toggle('invalid',!!error)
 return !error
 }
 root.oninput=e=>{draft[e.target.dataset.i]=e.target.value;update()}
 if(step)root.querySelector('#back').onclick=()=>{step--;draw()}
 form.onsubmit=e=>{
 e.preventDefault()
 if(!update())return
 if(step<2){step++;draw();return}
 db.savings[month]=+draft[1]
 db.limits[month]=[draft[0]-draft[1],...draft.slice(2).map(Number)]
 finish(old.length?'Budget mis à jour':'Budget créé · '+monthName(month),true)
 scrollTo(0,0)
 }
 update()
 if(editing)dlg.scrollTop=0
 else scrollTo(0,0)
 }
 draw()
}
function finish(s,notify=false){save();dlg.close();render();let m=notify?alerts().join(' • '):'';toast(s+(m?' — '+m:''));if(m&&db.notify&&window.Notification?.permission==='granted')navigator.serviceWorker?.getRegistration().then(r=>r?.showNotification('Naya · '+monthName(month),{body:m,icon:'192.png'})).catch(()=>toast('Alertes disponibles dans Naya'))}
function askRemoval(title,detail,message,action,apply){
 const panel=document.createElement('dialog')
 panel.className='confirmBox'
 panel.setAttribute('aria-labelledby','confirmTitle')
 panel.setAttribute('aria-describedby','confirmDetail confirmHint')
 panel.innerHTML='<div class="bin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></div><h2 id="confirmTitle"></h2><div id="confirmDetail"></div><p id="confirmHint"></p><div class="row"><button autofocus>Annuler</button><button class="erase"></button></div>'
 document.body.append(panel)
 panel.querySelector('h2').textContent=title
 panel.querySelector('#confirmDetail').textContent=detail
 panel.querySelector('p').textContent=message
 const yes=panel.querySelector('.erase')
 yes.textContent=action
 panel.querySelector('button').onclick=()=>panel.close()
 yes.onclick=()=>{panel.close();apply()}
 panel.onclose=()=>panel.remove()
 panel.showModal()
}
function removeRow(id){
 const x=db.rows.find(r=>r.id===id)
 if(!x)return
 askRemoval('Supprimer cette dépense ?',x.n+' · '+fmt(x.v)+' FCFA',cats[x.c]+' · '+date(x.d,{dateStyle:'long'})+'. Cette suppression est définitive.','Supprimer',()=>{
 db.rows=db.rows.filter(r=>r.id!==id);finish('Dépense supprimée · '+fmt(x.v)+' FCFA')
 })
}
function clearDemo(){
 const a=db.rows.filter(x=>x.demo)
 askRemoval('Retirer les exemples ?',a.length+' dépense'+(a.length===1?'':'s')+' de démonstration · '+fmt(sum(a))+' FCFA','Seuls les exemples seront supprimés. Tes dépenses personnelles et tes budgets seront conservés.','Retirer',()=>{
 db.rows=db.rows.filter(x=>!x.demo);db.demo=false;finish('Exemples retirés')
 })
}
function bell(){modal('Notifications','<p>'+monthName(month)+'<br>'+(alerts().join('<br>')||'Aucun plafond atteint à 80 %.')+'</p><p class=muted>Alertes dès 80 % du budget lors de vos saisies.</p>'+B(db.notify?'Désactiver les notifications':'Activer les notifications','toggleNotify()','primary'))}
async function toggleNotify(){if(db.notify){db.notify=false;return finish('Notifications désactivées')}try{if(await Notification.requestPermission()==='granted'&&await navigator.serviceWorker.getRegistration()){db.notify=true;return finish('Notifications activées')}}catch{}dlg.close();toast('Notifications indisponibles ou bloquées. Les alertes restent visibles dans Naya.')}
function settings(){modal('Préférences','<label>Votre nom<input name="name" type="text" maxlength="40" autocomplete="name" placeholder="Ex. Awa Traoré" value="'+esc(db.name||'')+'"></label><p>Devise · FCFA (XOF)</p><p>Les données restent dans ce navigateur. Pensez à exporter vos dépenses avant d’effacer les données du site.</p>'+B('Changer de carte','chooseCard()')+B('Notifications','bell()')+(isInstalled()?'':B('Installer Naya','install()'))+(db.demo?B('Retirer les exemples','clearDemo()'):''),x=>{db.name=(x.name||'').trim().replace(/\s+/g,' ').slice(0,40);save();dlg.close();drawActions();toast(db.name?'Bienvenue, '+db.name:'Nom retiré')})}
function exportCSV(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeffDate;Libellé;Catégorie;FCFA\n'+filtered().map(x=>[x.d,'"'+x.n.replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"',cats[x.c],x.v].join(';')).join('\n')],{type:'text/csv;charset=utf-8'}));a.download='Naya-'+month+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const isInstalled=()=>{if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true){localStorage.setItem('nayaInstalled','1');return true}return localStorage.getItem('nayaInstalled')==='1'}
function drawInstall(){let b=$('#installFab');if(isInstalled()){b?.remove();return}if(!b){b=document.createElement('button');b.id='installFab';b.type='button';b.className='primary';b.onclick=install;b.setAttribute('aria-label','Installer Naya');b.innerHTML=I(16)+'Installer l’application';document.body.append(b)}}
function drawActions(){drawInstall();$('#actions').innerHTML=B(I(8),'bell()','round '+(alerts().length?'dot':''),'Notifications')+B(initials()?esc(initials()):I(17),'settings()','avatar','Préférences'+(db.name?' · '+esc(db.name):''))}
function initials(){return (db.name||'').trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>[...w][0]).join('').toUpperCase()}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e;localStorage.removeItem('nayaInstalled');drawActions()})
window.addEventListener('appinstalled',()=>{promptInstall=null;localStorage.setItem('nayaInstalled','1');drawActions();toast('Naya est installée')})
matchMedia('(display-mode: standalone)').addEventListener?.('change',drawActions)
function install(){if(promptInstall){let p=promptInstall;promptInstall=null;dlg.close();p.prompt();p.userChoice.then(c=>{if(c.outcome!=='accepted')toast('Installation annulée. Utilisez le menu du navigateur pour réessayer.')}).catch(()=>{})}else modal('Installer Naya','<p>Sur iPhone, ouvrez Naya dans Safari puis choisissez Partager → Sur l’écran d’accueil.</p><p>Sur Android ou ordinateur, ouvrez le menu du navigateur puis choisissez Installer si cette option est proposée.</p>')}
function animateScreen(total,max){
 const ring=$('.ring')
 if(ring)document.querySelectorAll('.legend .row').forEach((item,i)=>{
   const segment=ring.querySelectorAll('circle')[i+1]
   item.onpointerenter=()=>segment.style.strokeWidth='16.5'
   item.onpointerleave=()=>segment.style.strokeWidth=''
 })
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return
 const ease='cubic-bezier(.2,.75,.25,1)'
 document.querySelectorAll('main section, .line:not(.labels), .legend .row,.budget').forEach((el,i)=>{
   el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:360,delay:Math.min(i,12)*26,easing:ease,fill:'backwards'})
 })
 document.querySelectorAll('.track div').forEach(el=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:800,delay:120,easing:ease,fill:'backwards'}))
 if(!ring)return
 ring.querySelectorAll('circle[pathLength]').forEach(el=>{
   let start=-Number(el.getAttribute('stroke-dashoffset'))
   let length=parseFloat(el.getAttribute('stroke-dasharray'))
   el.animate([{strokeDasharray:'0 100'},{strokeDasharray:length+' 100'}],{duration:Math.max(1,length*8),delay:100+start*8,fill:'backwards'})
 })
 const count=(el,n)=>{
   let initial=performance.now(),node=el.firstChild
   function update(now){
     if(!el.isConnected)return
     const t=Math.min(1,Math.max(0,(now-initial)/740))
     node.nodeValue=fmt(Math.round(n*(1-(1-t)**3)))+' '
     if(t<1)requestAnimationFrame(update)
   }
   requestAnimationFrame(update)
 }
 count($('.hero h1'),Math.abs(max-total));count($('.ring b'),total)
}
const splash=$('#splash')
let revealed=false
function reveal(){
 if(revealed)return
 revealed=true
 document.documentElement.classList.remove('booting')
 document.querySelector('meta[name=theme-color]').content='#074e44'
 render()
}
function openApp(){
 reveal()
 splash.remove()
}
splash.querySelector('button').onclick=openApp
splash.onanimationstart=e=>{if(e.animationName==='depart')reveal()}
splash.onanimationend=e=>{if(e.animationName==='depart')openApp()}
setTimeout(openApp,matchMedia('(prefers-reduced-motion: reduce)').matches?0:3500)
let updating=false
function offerUpdate(w){
 if($('#updateBar'))return
 const bar=document.createElement('div');bar.id='updateBar';bar.setAttribute('role','status')
 bar.innerHTML='<span>Une nouvelle version de Naya est disponible.</span><span class=row><button type=button class=later>Plus tard</button><button type=button class=go>Mettre à jour</button></span>'
 bar.querySelector('.later').onclick=()=>bar.remove()
 bar.querySelector('.go').onclick=()=>{updating=true;bar.querySelector('.go').textContent='Mise à jour…';w.postMessage('skip');setTimeout(()=>location.reload(),4000)}
 document.body.append(bar)
}
navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(updating)location.reload()})
navigator.serviceWorker?.register('./sw.js').then(r=>{
 const ready=w=>{if(w&&navigator.serviceWorker.controller)offerUpdate(w)}
 ready(r.waiting)
 r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')ready(w)})})
 const check=()=>r.update().catch(()=>{})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
 setInterval(check,36e5)
}).catch(()=>toast('Mode hors ligne indisponible'))
