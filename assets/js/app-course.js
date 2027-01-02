const $=id=>document.getElementById(id); const C={dna:'#3977ae',hist:'#8469b0',mark:'#bd8234',on:'#245f9f',off:'#b34e4c',grey:'#91a7c0',ink:'#182e49'};



NEW5.forEach(c=>LESSONS.push({title:c.t[0],subtitle:c.sub[0],en:{title:c.t[1],subtitle:c.sub[1]},questions:c.questions,case:c.case}));
const storageKey = 'epigenetics-v3';
function readStudy(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch (error) {
    return null;
  }
}
const savedStudy = readStudy(storageKey);
const store = savedStudy || readStudy('epigenetics-v2') || readStudy('epigenetics-v1') || {};
const lessonCount = 22;
const firstEditingChapter = 19;
const validDone=a=>new Set((Array.isArray(a)?a:[]).filter(n=>Number.isInteger(n)&&n>=-1&&n<lessonCount-1));
const supportedLanguages=new Set(["ar", "de", "el", "en", "es", "fa", "fr", "he", "hi", "id", "it", "ja", "ko", "nl", "pl", "pt", "ru", "sw", "tr", "zh"]);
function browserLanguage() {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  return preferred
    .map(code => String(code || '').toLowerCase().split(/[-_]/)[0])
    .find(code => supportedLanguages.has(code)) || 'en';
}
let lang=browserLanguage();try{const saved=localStorage.getItem('epigenetics-language');if(supportedLanguages.has(saved))lang=saved}catch(e){}
const done = savedStudy ? validDone(savedStudy.done) : new Set([
  ...validDone(store.doneBy?.E || store.done), ...validDone(store.doneBy?.P), ...validDone(store.doneBy?.A),
]);
let current = Math.max(-2, Math.min(lessonCount - 2, Number.isInteger(store.current) ? store.current : -2));
let state = 0;
let attempts = savedStudy?.attempts || {};
let caseNotes = savedStudy?.caseNotes || {};
const tr=(a,b)=>lang==='it'?a:b;const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({current, done: [...done], attempts, caseNotes, quiz19v6: true, priorAnswer19}));
  } catch (error) {}
}
const title=i=>i>=firstEditingChapter?window.courseFirstSteps.lesson(lang,i).title:i===-2?tr('Introduzione al corso','Course introduction'):lang==='it'?LESSONS[i].title:LESSONS[i].en.title;
const pad=n=>String(n).padStart(2,'0');
const lab=(x,y,s,cls='label',color)=>`<text x="${x}" y="${y}" class="${cls} center" ${color?`style="fill:${color}"`:''}>${esc(s)}</text>`;
const line=(x,y,x2,y2,c=C.dna,w=4,dash='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const rect=(x,y,w,h,fill,stroke='none',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const circ=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const path=(d,c=C.dna,w=4,fill='none',dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
const arr=(x,y,x2,y2,c=C.on)=>line(x,y,x2,y2,c,3)+`<path d="M${x2} ${y2}l${-10*Math.cos(Math.atan2(y2-y,x2-x)-.45)} ${-10*Math.sin(Math.atan2(y2-y,x2-x)-.45)} M${x2} ${y2}l${-10*Math.cos(Math.atan2(y2-y,x2-x)+.45)} ${-10*Math.sin(Math.atan2(y2-y,x2-x)+.45)}" stroke="${c}" fill="none" stroke-width="3" stroke-linecap="round"/>`;
function dna(x,y,w){let s=line(x,y,x+w,y,C.dna,4)+line(x,y+13,x+w,y+13,C.dna,4);for(let i=8;i<w;i+=12)s+=line(x+i,y,x+i,y+13,C.dna,1.5);return s}
function helix(x,y,w){let p=[],q=[],s='';for(let i=0;i<=w;i+=3){let h=12*Math.sin(i/17);p.push(`${x+i},${y+h}`);q.push(`${x+i},${y-h}`);if(i%12===0)s+=line(x+i,y+h,x+i,y-h,C.grey,1.5)}return s+`<polyline points="${p.join(' ')}" fill="none" stroke="${C.dna}" stroke-width="3"/><polyline points="${q.join(' ')}" fill="none" stroke="#76a6d0" stroke-width="3"/>`}
function nuc(x,y,r=28,variant=false){let s='';for(let j=0;j<4;j++){let a=j*Math.PI/2+.5;s+=circ(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35,r*.61,variant&&j===0?'#d9a64e':C.hist,'#f2f7fd')}return s+`<ellipse cx="${x}" cy="${y}" rx="${r+5}" ry="${r*.55}" transform="rotate(-22 ${x} ${y})" fill="none" stroke="${C.dna}" stroke-width="4"/>`}
function tag(x,y,t,col=C.mark){return line(x,y,x,y-19,col,2)+circ(x,y-25,12,col)+lab(x,y-25,t,'tiny white')}
function protein(x,y,t,col=C.on,w=86){return rect(x-w/2,y-17,w,34,col,'none',17)+lab(x,y,t,'sub white')}
function wave(x,y,w){return path('M'+Array.from({length:Math.floor(w/4)+1},(_,i)=>`${x+i*4} ${y+5*Math.sin(i*.7)}`).join(' L'),C.on,3)}
function gene(x,y,w=100,label=tr('Gene','Gene')){return rect(x,y-8,w,29,'#c7e0f2',C.dna,3)+lab(x+w/2,y+7,label,'sub')}
function promoter(x,y){return rect(x,y-9,42,30,'#f4dfb8',C.mark,4)+lab(x+21,y+6,'P','label')}
function enh(x,y){return rect(x,y-9,54,30,'#cfe8ff',C.on,4)+lab(x+27,y+6,'E','label')}
function svgWrap(s,desc){return `<svg class="diagram" viewBox="0 0 640 310" role="img" aria-label="${esc(desc)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(desc)}</title>${s}</svg>`}
const modes=[
[['Promotore coperto','Promoter covered'],['Promotore esposto','Promoter exposed']],
[['Senza metile','Unmethylated'],['Con metile','Methylated']],
[['Non acetilato','Unacetylated'],['Acetilato','Acetylated']],
[['H3K4me3','H3K4me3'],['H3K27me3','H3K27me3']],
[['DNA integro','Intact DNA'],['Segnale di danno','Damage signal']],
[['Istone canonico','Canonical histone'],['Variante H2A.Z','H2A.Z variant']],
[['Regioni separate','Regions apart'],['Contatto 3D','3D contact']],
[['mRNA libero','Free mRNA'],['microRNA associato','Bound microRNA']],
[['Enhancer inattivo','Inactive enhancer'],['Enhancer attivo','Active enhancer'],['Silencer attivo','Active silencer']],
[['Fattore assente','Factor absent'],['Fattore legato','Bound factor']],
[['Identità A','Identity A'],['Identità B','Identity B']],
[['Parentale','Parental'],['Replicato','Replicated'],['Ripristinato','Restored']],
[['Configurazione di riferimento','Reference configuration'],['Deriva epigenetica','Epigenetic drift']],
[['Cellula adulta','Adult cell'],['Stimolo parziale','Partial stimulus'],['Riprogrammazione completa','Full reprogramming']],
[['Backup storico','Historical backup'],['Ricostruzione','Reconstruction'],['Modello ibrido','Hybrid model']]
];
const notes=[
[['Il nucleosoma occupa la regione del promotore: l’accesso è ostacolato.','A nucleosome occupies the promoter region, hindering access.'],['Il nucleosoma si è spostato. Il promotore è più accessibile; servono ancora regolatori e polimerasi.','The nucleosome moves. The promoter is more accessible; regulators and polymerase are still required.']],
[['La citosina C è seguita da G sullo stesso filamento.','Cytosine is followed by G on the same strand.'],['Il gruppo CH₃ si lega alla citosina. La C resta C, ma cambia la superficie chimica del DNA.','CH₃ attaches to cytosine. C remains C, but the chemical surface changes.']],
[['Le lisine positive contribuiscono alle interazioni con il DNA negativo.','Positive lysines contribute to interactions with negatively charged DNA.'],['Le lisine acetilate perdono la carica positiva locale. La compattazione può diminuire.','Acetylated lysines lose their local positive charge. Compaction may decrease.']],
[['H3K4me3 è spesso associato a promotori attivi.','H3K4me3 is often associated with active promoters.'],['H3K27me3 è spesso associato a repressione Polycomb. La lisina modificata cambia il significato.','H3K27me3 is often associated with Polycomb repression. The modified lysine changes the meaning.']],
[['H2AX è una variante istonica.','H2AX is a histone variant.'],['La fosforilazione di H2AX (γH2AX) segnala un danno e favorisce il reclutamento di proteine. Non ripara direttamente il DNA.','H2AX phosphorylation (γH2AX) signals damage and helps recruit proteins. It does not repair DNA directly.']],
[['Nucleosoma con istone H2A canonico.','Nucleosome with canonical H2A.'],['H2A.Z è una proteina con sequenza diversa: non è un’etichetta aggiunta a H2A. L’effetto dipende dal contesto.','H2A.Z is a different protein sequence, not a tag added to H2A. Its effect depends on context.']],
[['Enhancer e promotore sono distanti lungo la sequenza.','Enhancer and promoter are distant along the sequence.'],['Il ripiegamento può avvicinare le regioni. Il contatto non garantisce da solo la trascrizione.','Folding can bring regions together. Contact alone does not guarantee transcription.']],
[['Il ribosoma può tradurre un mRNA accessibile.','A ribosome can translate an accessible mRNA.'],['Un microRNA con Argonaute riconosce l’mRNA e può ridurre la traduzione o favorirne la degradazione.','A microRNA with Argonaute recognizes mRNA and can reduce translation or promote degradation.']],
[['L’enhancer è DNA. Se i regolatori mancano, l’attivazione può essere ridotta.','The enhancer is DNA. Activation may be reduced without regulators.'],['Un attivatore legato all’enhancer può favorire la trascrizione tramite cofattori.','An enhancer-bound activator can promote transcription via cofactors.'],['Un repressore legato a un silencer può ridurre la trascrizione.','A silencer-bound repressor can reduce transcription.']],
[['Il motivo è presente nel DNA, ma manca il regolatore specifico.','The motif exists in DNA, but the specific regulator is absent.'],['Il fattore riconosce il motivo e può reclutare cofattori. La polimerasi è un’altra proteina.','The factor recognizes the motif and may recruit cofactors. Polymerase is a different protein.']],
[['A alto e B basso: la rete sostiene una configurazione. Valori illustrativi.','High A and low B: the network maintains one configuration. Illustrative values.'],['B alto e A basso: stesso DNA, diverso programma. Nessuna percentuale universale.','High B and low A: same DNA, different program. No universal percentages.']],
[['Le due catene parentali hanno siti CpG metilati.','Both parental strands contain methylated CpG sites.'],['Le doppie eliche figlie hanno un filamento vecchio e uno nuovo. I siti sono emimetilati.','Daughter duplexes have one old strand and one new strand. Sites are hemimethylated.'],['DNMT1 e UHRF1 contribuiscono a ripristinare la metilazione sul filamento nuovo.','DNMT1 and UHRF1 help restore methylation on the new strand.']],
[['Esempio di marcatori in una configurazione di riferimento.','Example marks in a reference configuration.'],['Alcuni marcatori si perdono, altri compaiono. Non tutti i cambiamenti sono causali.','Some marks are lost, others appear. Not all changes are causal.']],
[['La cellula adulta ha programmi di identità attivi.','An adult cell has active identity programs.'],['Una riprogrammazione transitoria può modificare marcatori e funzioni. Il recupero non è garantito.','Transient reprogramming may alter marks and functions. Recovery is not guaranteed.'],['La riprogrammazione completa può portare alla pluripotenza e perdere l’identità adulta. OSKM è il modello classico.','Full reprogramming can yield pluripotency and loss of adult identity. OSKM is the classic model.']],
[['Ipotesi: una copia protetta contiene informazioni di uno stato precedente. Non è stata identificata.','Hypothesis: a protected copy contains information about a prior state. It has not been identified.'],['Ipotesi: regole nel DNA e memoria identitaria residua permettono di ricostruire una configurazione funzionale.','Hypothesis: DNA rules and residual identity memory allow functional reconstruction.'],['Ipotesi: alcuni riferimenti stabili guidano una ricostruzione più ampia. Nessuno dei tre modelli è dimostrato.','Hypothesis: stable landmarks guide wider reconstruction. None of the three models is established.']]
];
function diagram(i,s){let g='',T=tr;switch(i){
case 0:{g+=lab(320,25,T('Il DNA si avvolge attorno agli istoni','DNA wraps around histones'));g+=helix(45,76,145)+arr(205,76,245,76)+nuc(291,76,31)+arr(333,76,370,76)+line(390,76,595,76);[420,495,570].forEach(x=>g+=nuc(x,76,24));g+=lab(115,112,'DNA','sub')+lab(290,112,T('Nucleosoma','Nucleosome'),'sub')+lab(495,112,T('Cromatina','Chromatin'),'sub');g+=dna(45,198,550)+promoter(244,198)+gene(290,198,260);g+=nuc(85,205,27)+nuc(s?170:264,205,33)+nuc(570,205,27);g+=protein(265,145,T('Fattore','Factor'),C.on,86);if(s){g+=arr(265,163,265,185)+wave(332,263,190)+lab(425,287,'mRNA','sub')}else{g+=line(255,172,275,188,C.off,3)+line(275,172,255,188,C.off,3)}g+=lab(264,246,T('Promotore','Promoter'),'sub');break}
case 1:{let bases=['A','C','G','T','C','G','A','T'],comp={A:'T',T:'A',C:'G',G:'C'};g+=lab(320,28,T('Metilazione della citosina','Cytosine methylation'));for(let j=0;j<8;j++){let x=74+j*71;g+=rect(x-25,113,50,42,bases[j]==='C'?'#d2e7f6':'#e3eaed',C.dna,6)+lab(x,134,bases[j],'big')+rect(x-25,175,50,42,'#e3eaed',C.dna,6)+lab(x,196,comp[bases[j]],'big')+line(x,155,x,175,C.grey,2,'3 4');if(s&&[1,4].includes(j))g+=line(x,113,x,85,C.mark,3)+circ(x,67,22,C.mark)+lab(x,67,'CH₃','sub white')}g+=line(45,102,595,102)+line(45,229,595,229)+lab(75,89,'5′','sub')+lab(571,89,'3′','sub')+lab(75,247,'3′','sub')+lab(571,247,'5′','sub')+lab(320,278,T('Stessa sequenza A–C–G–T','Same A–C–G–T sequence'),'label');break}
case 2:{g+=lab(320,29,T('Cariche elettriche e cromatina','Electrical charge and chromatin'));for(let j=0;j<4;j++){let x=115+j*137;g+=nuc(x,s?164:144,35)+path(`M${x-13} ${s?139:119} Q${x-35} 105 ${x-25} 78`,C.hist,6);g+=circ(x-25,73,17,s?C.on:C.hist)+lab(x-25,73,s?'Ac':'+','label white')}g+=line(40,190,600,190,C.dna,5);for(let j=0;j<9;j++)g+=lab(60+j*65,209,'−','big',C.dna);g+=lab(320,254,s?T('Carica locale neutralizzata','Local charge neutralized'):T('Attrazione tra cariche opposte','Opposite charges attract'),'label');g+=lab(320,281,s?'–NH–CO–CH₃':'–NH₃⁺','big');break}
case 3:{g+=lab(320,25,T('Stessa proteina, sito diverso','Same protein, different site'))+nuc(125,205,47)+path('M140 174 Q167 135 205 151 T270 105 T342 83',C.hist,8);for(let j=0;j<3;j++){let x=[200,270,342][j],y=[145,105,83][j];g+=circ(x,y,11,C.hist)+lab(x,y+29,['K4','K9','K27'][j],'sub');if(j===(s?2:0)){for(let a=0;a<3;a++)g+=circ(x-21+a*21,y-35,9,C.mark)}}g+=protein(500,75,s?'PRC2':T('Lettori','Readers'),s?C.hist:C.on,108)+arr(s?356:217,s?65:125,439,77);g+=dna(380,200,215)+promoter(389,200)+gene(435,200,152);g+=s?lab(490,254,T('Repressione associata','Associated repression'),'label',C.off):wave(430,250,151)+lab(500,280,'mRNA','sub');break}
case 4:{g+=lab(320,25,T('Risposta al danno del DNA','DNA damage response'));g+=dna(45,167,s?260:550);if(s){g+=dna(335,167,260)+path('M304 166l13 8 -12 7 M335 166l-12 8 12 7',C.off,3)+lab(320,216,T('Rottura','Break'),'label',C.off)}[112,235,405,530].forEach((x,j)=>{g+=nuc(x,173,29,j===1||j===2);if(s&&(j===1||j===2))g+=tag(x,144,'P',C.mark)});g+=lab(235,236,s?'γH2AX':'H2AX','sub')+lab(405,236,s?'γH2AX':'H2AX','sub');if(s){g+=protein(320,66,T('Riparazione','Repair'),C.on,134)+arr(320,84,320,143)}else g+=lab(320,70,T('Nessun segnale illustrato','No signal shown'),'sub');break}
case 5:{g+=lab(320,25,T('Sostituzione di un componente','Replacing a component'));g+=nuc(205,145,73,s)+lab(205,249,T('Nucleosoma','Nucleosome'),'label');g+=arr(300,145,388,145);g+=circ(476,135,55,s?C.mark:C.hist)+lab(476,135,s?'H2A.Z':'H2A','big white')+lab(476,214,s?T('Variante','Variant'):T('Canonico','Canonical'),'label')+lab(320,283,T('La sequenza del DNA non cambia','The DNA sequence does not change'),'sub');break}
case 6:{g+=lab(320,27,T('Distanza lineare ≠ distanza spaziale','Linear distance ≠ spatial distance'));if(!s){g+=dna(45,155,550)+enh(63,155)+promoter(470,155)+gene(517,155,70)+lab(89,200,'Enhancer','sub')+lab(492,200,T('Promotore','Promoter'),'sub')+line(125,128,463,128,C.grey,2,'5 5')}else{g+=path('M40 232 C120 235 220 225 263 176 C102 100 180 38 320 55 C500 48 518 169 367 176 C430 228 510 232 600 232',C.dna,5)+enh(230,166)+promoter(345,166)+gene(405,220,110)+protein(313,116,T('Cofattori','Cofactors'),C.hist,96)+line(285,177,345,177,C.on,3,'4 4')+lab(320,265,T('Contatto possibile','Possible contact'),'label')};break}
case 7:{g+=lab(320,25,T('Regolazione dopo la trascrizione','Post-transcriptional regulation'))+wave(55,160,530)+lab(95,197,'mRNA','sub');g+=rect(350,120,125,65,'#d7e5ea',C.grey,30)+rect(369,94,88,37,'#a8bdc7',C.grey,18)+lab(412,144,T('Ribosoma','Ribosome'),'sub');if(s){g+=protein(212,102,'Argonaute',C.hist,120)+wave(168,142,88)+lab(212,65,'microRNA','label')+line(185,146,185,158,C.grey,2,'2 2')+line(220,146,220,158,C.grey,2,'2 2')+line(386,211,438,261,C.off,5)+line(438,211,386,261,C.off,5)+lab(320,290,T('Produzione proteica ridotta','Reduced protein production'),'sub')}else{for(let j=0;j<7;j++)g+=circ(390+j*13,211+8*Math.sin(j),7,C.on);g+=lab(440,250,T('Proteina','Protein'),'label')}break}
case 8:{g+=lab(320,25,T('Sequenze regolatrici del DNA','Regulatory DNA sequences'))+dna(45,166,550)+enh(65,166)+rect(205,157,72,30,'#f4d8d6',C.off,4)+lab(241,172,'S','label')+promoter(355,166)+gene(410,166,180)+lab(92,214,'Enhancer','sub')+lab(241,214,'Silencer','sub')+lab(376,214,T('Promotore','Promoter'),'sub');if(s===1){g+=protein(92,117,T('Attivatore','Activator'),C.on,105)+path('M110 100 Q230 36 376 119',C.on,3,'none','5 4')+protein(376,117,'Pol II',C.hist,77)+wave(425,250,145)+lab(490,280,'mRNA','sub')}if(s===2){g+=protein(241,115,T('Repressore','Repressor'),C.off,114)+path('M275 105 Q320 65 375 115',C.off,3,'none','5 4')+line(365,104,385,104,C.off,4)+lab(490,258,T('Trascrizione ridotta','Reduced transcription'),'sub',C.off)}break}
case 9:{g+=lab(320,26,T('Proteina e motivo di DNA','Protein and DNA motif'))+dna(45,179,550)+rect(155,168,75,34,'#cfe8ff',C.on,4)+lab(192,185,T('Motivo','Motif'),'sub')+promoter(300,179)+gene(355,179,230);g+=protein(192,s?146:70,'TF',C.on,100);if(s){g+=protein(320,105,T('Cofattore','Cofactor'),C.hist,100)+arr(240,136,283,117)+protein(320,151,'Pol II',C.mark,85)+wave(365,252,205)+lab(465,277,'mRNA','sub')}else g+=lab(192,114,T('Non legato','Unbound'),'sub');break}
case 10:{g+=lab(320,25,T('Rete di regolazione: modello qualitativo','Regulatory network: qualitative model'));g+=circ(180,116,43,s?'#aab9bc':C.on)+circ(460,116,43,s?C.on:'#aab9bc')+lab(180,116,'A','big white')+lab(460,116,'B','big white');g+=path('M157 79 C80 13 280 10 203 79',C.on,3)+path('M437 79 C360 13 560 10 483 79',C.on,3)+line(225,104,407,104,C.off,3)+line(407,92,407,116,C.off,4)+line(415,130,233,130,C.off,3)+line(233,118,233,142,C.off,4);g+=arr(180,161,180,195)+arr(460,161,460,195);for(let j=0;j<4;j++){g+=rect(75+j*52,215,42,54,s?'#dce6e6':C.on)+rect(355+j*52,215,42,54,s?C.on:'#dce6e6')}g+=lab(180,287,T('Programma A','Program A'),'sub')+lab(460,287,T('Programma B','Program B'),'sub');break}
case 11:{g+=lab(320,24,T('Replicazione e mantenimento dei CpG','CpG replication and maintenance'));let rows=s?[82,205]:[140];rows.forEach((y,j)=>{let top=s&&j===1?C.grey:C.dna,bot=s&&j===0?C.grey:C.dna;g+=line(70,y,570,y,top,5)+line(70,y+22,570,y+22,bot,5);for(let x=85;x<570;x+=18)g+=line(x,y+4,x,y+18,C.grey,1);[140,300,460].forEach(x=>{if(s!==1||j===0)g+=tag(x,y,'M');if(s!==1||j===1)g+=line(x+18,y+22,x+18,y+40,C.mark,2)+circ(x+18,y+49,10,C.mark)+lab(x+18,y+49,'M','tiny white')})});if(s===2)g+=protein(320,153,'DNMT1',C.on,100);if(!s)g+=lab(320,236,T('DNA parentale','Parental DNA'),'sub');break}
case 12:{g+=lab(320,25,T('Configurazioni epigenetiche nel tempo','Epigenetic configurations over time'));let orig=[1,0,1,1,0,1,0,0,1,0],alt=[0,1,1,0,0,1,1,0,0,1];[orig,s?alt:orig].forEach((a,j)=>{let y=95+j*119;g+=lab(320,y-46,j===0?T('Riferimento','Reference'):s?T('Deriva','Drift'):T('Conservazione','Maintenance'),'sub');g+=dna(45,y,550);a.forEach((v,k)=>{let x=67+k*55;g+=line(x,y,x,y-15,C.grey,2)+circ(x,y-21,10,v?C.mark:'#fff',j&&v!==orig[k]?C.off:C.grey)})});g+=lab(320,281,T('Il DNA resta identico nello schema','DNA remains identical in this diagram'),'sub');break}
case 13:{g+=lab(320,25,T('Identità adulta e riprogrammazione','Adult identity and reprogramming'));let x=180;g+=circ(x,148,94,'#e6f0fc',C.on)+circ(x,148,55,'#ddd6ef',C.hist)+helix(x-40,148,80);let marks=s===0?[0,1,2,3,4,5]:s===1?[0,1,3,5]:[1,4];marks.forEach(j=>g+=circ(x+42*Math.cos(j),148+42*Math.sin(j),5,C.mark));g+=lab(x,266,T('Nucleo','Nucleus'),'sub');if(s){g+=protein(446,88,s===2?'OSKM':'OSK',C.hist,113)+arr(395,106,261,138);g+=lab(446,147,s===2?T('Identità pluripotente','Pluripotent identity'):T('Rimodellamento','Remodeling'),'label');}else g+=lab(446,140,T('Programma adulto','Adult program'),'label');let vals=s===0?[90,25,70]:s===1?[65,45,65]:[15,95,20];vals.forEach((v,j)=>{g+=rect(348,185+j*29,195,14,'#dce7f3')+rect(348,185+j*29,195*v/100,14,[C.dna,C.hist,C.on][j])+lab(335,192+j*29,['A','B','C'][j],'tiny')});g+=lab(446,290,T('Attività illustrative','Illustrative activities'),'sub');break}
case 14:{g+=lab(320,26,T('Tre modelli ipotetici dell’osservatore','Three hypothetical observer models'));if(s===0||s===2){g+=rect(45,65,155,125,'#e7f2fe',C.on,12);for(let j=0;j<5;j++)for(let k=0;k<3;k++)g+=rect(60+j*26,82+k*26,18,18,(j+k)%3===0?C.mark:C.dna);g+=lab(123,216,s===0?T('Backup?','Backup?'):T('Riferimenti?','Landmarks?'),'label')}else{g+=helix(45,105,150)+lab(120,145,T('Regole del DNA','DNA rules'),'label');g+=protein(120,178,T('Identità','Identity'),C.hist,115)}g+=arr(205,130,265,130);g+=circ(320,130,52,'#dcd5ef',C.hist)+lab(320,130,s===0?'OSK':T('Rete','Network'),'label');if(s===2)g+=helix(270,218,100)+arr(320,200,320,186);g+=arr(377,130,440,130)+dna(445,120,145);[465,510,555].forEach(x=>g+=tag(x,120,'M'));g+=lab(520,176,T('Stato funzionale?','Functional state?'),'sub')+lab(320,281,T('Ipotesi, non un meccanismo dimostrato','Hypothesis, not an established mechanism'),'label',C.off);break}
}return svgWrap(g,notes[i][s][lang==='it'?0:1])}
const refs=[['Allis & Jenuwein (2016) — The molecular hallmarks of epigenetic control','https://doi.org/10.1038/nrg.2016.59'],['Greenberg & Bourc’his (2019) — DNA methylation in mammalian development and disease','https://doi.org/10.1038/s41580-019-0159-6'],['Pioneer factors as master regulators of the epigenome and cell fate (2022)','https://doi.org/10.1038/s41580-022-00464-z'],['Long-range enhancer–promoter contacts (2019)','https://doi.org/10.1038/s41576-019-0128-0'],['The spatial organization of transcriptional control (2022)','https://doi.org/10.1038/s41576-022-00526-0'],['Transcription regulation by long non-coding RNAs (2024)','https://doi.org/10.1038/s41580-023-00694-9'],['Gill et al. (2022) — Multi-omic rejuvenation by transient reprogramming','https://pubmed.ncbi.nlm.nih.gov/35390271/'],['Takahashi & Yamanaka (2006) — Induction of pluripotent stem cells','https://doi.org/10.1016/j.cell.2006.08.009'],['Lu et al. (2020) — Reprogramming to recover youthful epigenetic information and restore vision','https://doi.org/10.1038/s41586-020-2975-4'],['Yang et al. (2023) — Loss of epigenetic information as a cause of mammalian aging','https://doi.org/10.1016/j.cell.2022.12.027'],['The Information Theory of Aging (2023)','https://doi.org/10.1038/s43587-023-00527-6'],['López-Otín et al. (2023) — Hallmarks of aging: An expanding universe','https://doi.org/10.1016/j.cell.2022.12.001'],['Ocampo et al. (2016) — Partial reprogramming in vivo','https://doi.org/10.1016/j.cell.2016.12.052'],['Talbert & Henikoff (2017) — Histone variants on the move','https://doi.org/10.1038/nrm.2016.148']];
function progress() {
  const percent = Math.round(done.size / lessonCount * 100);
  const count = done.size + ' / ' + lessonCount;
  for (const id of ['pbar', 'mobileBar']) $(id).style.width = percent + '%';
  for (const id of ['ptext', 'mobileProgress']) $(id).textContent = count;
  for (const id of ['percent', 'mobilePct']) $(id).textContent = percent + '%';
}
function nav(){document.documentElement.lang=lang;const ts=$('themeSelect');ts.setAttribute('aria-label',tr('Tema di visualizzazione','Display theme'));ts.title=tr('Tema di visualizzazione','Display theme');ts.options[0].textContent='Auto';ts.options[1].textContent=tr('Chiaro','Light');ts.options[2].textContent=tr('Scuro','Dark');ts.value=window.epiTheme.get();ts.onchange=()=>window.epiTheme.set(ts.value);$('brand').textContent=studyCopy().name;$('courseTitle').textContent=studyCopy().count;$('skip').textContent=tr('Vai alla lezione','Skip to lesson');const ls=$('languageSelect');ls.value=lang;ls.setAttribute('aria-label',tr('Lingua del corso','Course language'));ls.title=tr('Lingua del corso','Course language');$('reset').textContent=tr('Azzera tutti i progressi','Reset all progress');let out='<ul class="navlist">';for(let i=-2;i<lessonCount-1;i++){if(i===-2)out+=`<li class="group">${tr('Inizia qui','Start here')}</li>`;if([0,8,12,15].includes(i))out+=`<li class="group">${i===0?tr('I · Struttura e marcatori','I · Structure and marks'):i===8?tr('II · Regolazione e memoria','II · Regulation and memory'):i===12?tr('III · Invecchiamento','III · Aging'):tr('IV · Applicazioni e ricerca','IV · Applications and research')}</li>`;out+=`<li><button data-ch="${i}" ${i===current?'aria-current="page"':''}><span class="n">${i===-2?'•':pad(i+1)}</span><span class="chapter-label">${window.courseIcons?.chapter(i) || ""}<span>${esc(title(i))}</span></span>${done.has(i)?'<span class="done" aria-label="✓">✓</span>':''}</button></li>`} $('nav').innerHTML=out+'</ul>';$('nav').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>go(+b.dataset.ch));$('nav').setAttribute('aria-label',tr('Capitoli','Chapters'));$('chapterSelect').setAttribute('aria-label',tr('Capitolo','Chapter'));$('chapterSelect').innerHTML=Array.from({length:lessonCount+1},(_,j)=>j-2).map(i=>`<option value="${i}" ${i===current?'selected':''}>${done.has(i)?'✓ ':''}${i===-2?'':pad(i+1)+' · '}${esc(title(i))}</option>`).join('');progress()}
function showDiagram(){const el=$('drawing');el.innerHTML=diagram(current,state);$('stateNote').textContent=notes[current][state][lang==='it'?0:1];$('controls').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===state)))}
function para(text){let sentences=String(text).split(/(?<=[.!?])\s+(?=[A-ZÀÈÉÌÒÙ])/u),out=[],chunk='';for(let s of sentences){if(chunk&&chunk.split(/\s+/).length+s.split(/\s+/).length>85){out.push(chunk);chunk=s}else chunk+=(chunk?' ':'')+s}if(chunk)out.push(chunk);return out.map(p=>`<p>${esc(p)}</p>`).join('')}
function block(t,...ps){return `<section class="panel lesson-body"><h2>${esc(t)}</h2>${ps.map(para).join('')}</section>`}
function visualPanel(){let l=lang==='it'?0:1;return `<div class="panel visual"><div class="visualtop"><h2>${tr('Esplora il meccanismo','Explore the mechanism')}</h2><span class="tag">${tr('Interattivo','Interactive')}</span></div><div class="canvas" id="drawing"></div><button id="zoom" class="zoom-button" aria-pressed="false">${tr('Ingrandisci schema','Enlarge diagram')}</button><div class="controlbar" id="controls" aria-label="${tr('Stati del diagramma','Diagram states')}">${modes[current].map((m,j)=>`<button data-state="${j}" aria-pressed="${state===j}">${esc(m[l])}</button>`).join('')}</div><div id="stateNote" class="stateNote" aria-live="polite"></div><div class="caption">${tr('Schema concettuale, non in scala. Seleziona uno stato per confrontarlo con gli altri.','Conceptual diagram, not to scale. Select a state to compare it with the others.')}</div></div>`}
function key() { return String(current); }
function qs() {
  const questions = LESSONS[current]?.questions;
  return [...firstStepsQuestions(), ...(questions?.E || []), ...(questions?.A || [])];
}
function responses(){let a=attempts[key()];return Array.isArray(a)?a:[]}
function perm(q,i){if(q.opts.length===2)return [0,1];let order=[0,1,2],shift=((current+2*i)%3+3)%3;order=order.slice(shift).concat(order.slice(0,shift));if((current+i)%2)order.reverse();return order}
function quizMarkup(){const l=lang==='it'?0:1,c=LESSONS[current],questions=qs(),foundations=2+(c?.questions.E.length || 0);return `<section class="panel quiz" id="exercises"><div class="kicker">${tr('Verifica la comprensione','Check your understanding')}</div><div class="study-head"><h2>${tr('Esercizi','Practice questions')}</h2><span id="quizScore" class="quiz-score" role="status"></span></div><p class="muted small">${tr('Rispondi a tutte le domande. Puoi correggere le risposte e ripetere la verifica.','Answer every question. You can revise answers and repeat the quiz.')}</p><div id="questionList">${questions.map((q,i)=>`${quizTopic(i,foundations,c || current >= firstEditingChapter)}<div class="qitem" data-q="${i}"><h3><span class="qnumber">${tr('DOMANDA','QUESTION')} ${i+1} / ${questions.length}</span>${esc(q.q[l])}</h3><div role="group" aria-label="${tr('Risposte','Answers')} ${i+1}">${perm(q,i).map(j=>`<button data-answer="${j}" aria-pressed="false">${esc(q.opts[j][l])}</button>`).join('')}</div><div class="feedback" aria-live="polite"></div></div>`).join('')}</div><div class="quiz-controls"><button id="retry">${tr('Ricomincia la verifica','Restart quiz')}</button><span id="quizSummary" class="small muted"></span></div>${c?`<div class="case"><h3>${tr('Caso da ragionare · extra','Reasoning case · extra')}</h3><p>${esc(c.case[l])}</p><label for="caseNotes" class="small muted">${tr('Scrivi la tua spiegazione prima di confrontarla con la soluzione.','Write your explanation before comparing it with the model answer.')}</label><textarea id="caseNotes" placeholder="${tr('I tuoi appunti…','Your notes…')}">${esc(caseNotes[key()]||'')}</textarea><details><summary>${tr('Mostra una possibile risposta','Show a possible answer')}</summary><p>${esc(c.case[l+2])}</p></details><p class="small muted">${tr('Autovalutazione: questo caso non è incluso nel punteggio.','Self-assessment: this case is not included in the score.')}</p></div>`:''}</section>`}
function paintQuiz(){let a=responses(),q=qs(),l=lang==='it'?0:1,correct=0,answered=0;document.querySelectorAll('.qitem').forEach((el,i)=>{let choice=a[i],valid=Number.isInteger(choice)&&choice>=0&&choice<q[i].opts.length;let ok=valid&&choice===q[i].correct;if(valid)answered++;if(ok)correct++;el.querySelectorAll('[data-answer]').forEach(b=>{let j=+b.dataset.answer;b.setAttribute('aria-pressed',String(valid&&choice===j));b.classList.toggle('correct',valid&&j===q[i].correct);b.classList.toggle('wrong',valid&&!ok&&j===choice)});el.querySelector('.feedback').innerHTML=valid?`<span class="${ok?'good':'bad'}">${ok?tr('Esatto.','Correct.'):tr('Non esatto.','Not correct.')}</span> ${esc(q[i].why[l])}`:''});$('quizScore').textContent=tr(`${correct}/${q.length} corrette`,`${correct}/${q.length} correct`);$('quizSummary').textContent=answered===q.length?(correct===q.length?tr('Ottimo: tutte corrette!','All answers correct!'):tr('Rileggi le spiegazioni e riprova.','Review the explanations and try again.')):tr(`${answered}/${q.length} risposte date`,`${answered}/${q.length} answered`)}
function illustration(ch,k){let g='',T=tr; const L=(x,y,it,en,cls='sub')=>lab(x,y,T(it,en),cls);const box=(x,y,w,h,t,u,col=C.on)=>rect(x,y,w,h,'#fff',col,10)+L(x+w/2,y+h/2,t,u,'label');const D=(x,y,w)=>dna(x,y,w);const P=(x,y,t,u,col=C.on,w=110)=>protein(x,y,T(t,u),col,w);const label=(t,u)=>L(320,25,t,u,'label');const marks=(x,y,a,col=C.mark)=>a.map((v,j)=>v?tag(x+j*45,y,'M',col):circ(x+j*45,y-12,5,'#fff',C.grey)).join('');const hist=(x,y,t,col=C.hist)=>nuc(x,y,28)+line(x,y-20,x,y-50,col,3)+circ(x,y-52,14,col)+lab(x,y-52,t,'tiny white');const strand=(x,y,s)=>Array.from(s,(b,j)=>rect(x+j*42,y,34,32,({A:'#3977ae',T:'#b34e4c',C:'#245f9f',G:'#8469b0',U:'#b34e4c'})[b]||C.grey,'none',4)+lab(x+j*42+17,y+16,b,'label white')).join('');const cell=(x,y,colour='#e7f1fc')=>circ(x,y,70,colour,C.on)+circ(x,y,37,'#e1d8f0',C.hist)+helix(x-23,y,46);const pair=(x,y,w)=>D(x,y,w);const node=(x,y,t,col=C.on)=>circ(x,y,29,col)+lab(x,y,t,'big white');const seq=(x,y,a,b)=>strand(x,y,a)+strand(x,y+72,b)+Array.from(a,(_,j)=>line(x+j*42+17,y+33,x+j*42+17,y+71,C.grey,2,'4 4')).join('');const flag=(x,y,t)=>line(x,y,x,y-28,C.mark,3)+circ(x,y-34,12,C.mark)+lab(x,y-34,t,'tiny white');
if(ch===-1){switch(k){
case 0:g=label('Cellula, nucleo e cromosomi','Cell, nucleus and chromosomes')+cell(135,145)+L(135,237,'Cellula','Cell')+arr(210,145,280,145)+circ(350,145,66,'#e1d8f0',C.hist)+path('M322 105 L377 185 M377 105 L322 185',C.hist,12)+L(350,237,'Nucleo','Nucleus')+arr(419,145,477,145)+helix(480,144,115)+L(537,185,'DNA','DNA');break;
case 1:g=label('Nucleotide: schema dei collegamenti','Nucleotide: connectivity diagram')+circ(112,130,38,C.mark)+lab(112,130,'P','big white')+line(151,130,216,130,C.ink,3)+path('M216 130 L250 87 L310 109 L302 170 L244 184 Z',C.hist,4,'#e1d8f0')+lab(264,137,T('Zucchero','Sugar'),'sub')+line(310,109,365,109,C.ink,3)+rect(365,82,150,55,'#c7e0f2',C.dna,8)+lab(440,109,'A / T / C / G','label')+L(112,190,'Fosfato','Phosphate')+L(270,218,'Desossiribosio','Deoxyribose')+L(440,166,'Base azotata','Nitrogenous base')+L(320,277,'Schema concettuale, non formula chimica','Conceptual diagram, not a chemical formula');break;
case 2:g=label('Appaiamento complementare','Complementary pairing')+seq(198,70,'ATCG','TAGC')+L(320,207,'A–T: 2 legami H · G–C: 3 legami H','A–T: 2 H bonds · G–C: 3 H bonds')+helix(105,254,430);break;
case 3:g=label('Filamenti antiparalleli','Antiparallel strands')+seq(198,80,'ACGTTA','TGCAAT')+lab(169,97,'5′','label')+lab(475,97,'3′','label')+lab(169,168,'3′','label')+lab(475,168,'5′','label')+arr(198,58,443,58,C.dna)+arr(443,205,198,205,C.hist)+L(320,255,'Sintesi della nuova catena: 5′ → 3′','New strand synthesis: 5′ → 3′');break;
case 4:g=label('Dal DNA alla proteina','From DNA to protein')+helix(40,100,150)+L(115,145,'DNA','DNA')+arr(195,100,242,100)+wave(250,100,130)+lab(315,145,'mRNA','label')+arr(385,100,430,100)+circ(495,100,42,'#e1d8f0',C.hist)+wave(445,100,100)+L(495,165,'Ribosoma','Ribosome')+arr(495,175,495,212)+[0,1,2,3,4].map(j=>circ(420+j*36,244+(j%2)*10,13,[C.dna,C.hist,C.mark,C.on,C.off][j])).join('')+L(495,286,'Proteina','Protein')+L(220,65,'Trascrizione','Transcription')+L(430,65,'Traduzione','Translation');break;
case 5:g=label('Organizzazione della cromatina','Chromatin organization')+helix(45,90,160)+arr(215,90,264,90)+nuc(306,90,32)+arr(350,90,397,90)+line(400,90,595,90,C.dna)+[425,485,545].map(x=>nuc(x,90,26)).join('')+L(125,140,'DNA','DNA')+L(306,140,'Nucleosoma','Nucleosome')+L(500,140,'Cromatina','Chromatin')+path('M285 199 L355 272 M355 199 L285 272',C.hist,17)+L(320,292,'Cromosoma duplicato','Duplicated chromosome');break;
}return svgWrap(g,T('Schema introduttivo del DNA','Introductory DNA diagram'))}
switch(ch){
case 0: if(k===0){g=label('Ottamero e DNA di collegamento','Octamer and linker DNA')+line(38,120,602,120,C.dna,4)+[130,320,510].map(x=>nuc(x,120,44)).join('')+L(320,211,'DNA avvolto: circa 147 coppie di basi per nucleosoma','Wrapped DNA: about 147 base pairs per nucleosome')+line(174,157,276,157,C.grey,2)+L(225,178,'Linker','Linker')+L(320,252,'Due copie di H2A, H2B, H3, H4','Two copies each of H2A, H2B, H3, H4');}else{g=label('Rimodellamento del promotore','Promoter remodeling')+D(50,90,540)+promoter(220,90)+gene(290,90,235)+nuc(240,96,33)+arr(320,127,320,185)+P(395,155,'Rimodellatore','Remodeler',C.hist,135)+D(50,220,540)+promoter(220,220)+gene(290,220,235)+nuc(135,226,33)+P(241,185,'TF','TF',C.on,60)+L(320,281,'Promotore più accessibile','More accessible promoter');}break;
case 1:if(k===0){g=label('CpG: C e G sullo stesso filamento','CpG: C and G on the same strand')+seq(198,90,'ACGT','TGCA')+tag(257,90,'M')+lab(169,106,'5′','label')+lab(390,106,'3′','label')+lab(169,178,'3′','label')+lab(390,178,'5′','label')+L(320,239,'CH₃ sulla C; appaiamento C–G conservato','CH₃ on C; C–G pairing retained');}else{g=label('Mantenimento dopo replicazione','Maintenance after replication')+D(55,88,530)+marks(125,88,[1,0,1,0,1,0,0,1])+arr(320,119,320,170)+P(410,144,'DNMT1','DNMT1',C.hist,100)+D(55,209,530)+marks(125,209,[1,0,1,0,1,0,0,1])+[125,215,305,440].map(x=>line(x+13,222,x+13,240,C.mark,2)+circ(x+13,248,9,C.mark)).join('')+L(320,286,'Riferimento parentale → nuovo filamento','Parental reference → new strand');}break;
case 2:if(k===0){g=label('Carica locale della lisina','Local lysine charge')+rect(60,77,520,36,'#c7e0f2',C.dna)+[110,200,290,380,470,550].map(x=>lab(x,95,'−','big')).join('')+rect(60,190,520,36,'#e1d8f0',C.hist)+[110,200,290].map(x=>line(x,117,x,186,C.grey,2,'4 4')+lab(x,208,'+','big')).join('')+[380,470,550].map(x=>lab(x,208,'Ac','label')).join('')+L(200,254,'Lisina positiva','Positive lysine')+L(470,254,'Lisina acetilata','Acetylated lysine');}else{g=label('Scrittore, marcatore e lettore','Writer, mark and reader')+hist(320,175,'Ac',C.on)+P(130,100,'HAT','HAT',C.hist,90)+arr(180,105,279,122)+P(510,100,'BRD4','BRD4',C.on,90)+arr(465,105,358,122)+P(320,260,'HDAC','HDAC',C.off,100)+arr(320,238,320,216)+L(320,70,'Acetil-CoA → acetile','Acetyl-CoA → acetyl');}break;
case 3:if(k===0){g=label('Tre siti, tre contesti','Three sites, three contexts')+[140,320,500].map((x,j)=>hist(x,160,['me3','me3','me3'][j],[C.on,C.off,C.off][j])+lab(x,222,['H3K4','H3K27','H3K9'][j],'label')+L(x,255,['Promotori','Polycomb','Eterocromatina'][j],['Promoters','Polycomb','Heterochromatin'][j])).join('');}else{g=label('PRC2: lettura e riscrittura','PRC2: reading and rewriting')+D(55,115,530)+hist(150,121,'me3')+nuc(320,121)+hist(490,121,'me3')+P(320,60,'PRC2','PRC2',C.hist,90)+arr(320,82,320,94)+D(55,240,530)+[150,320,490].map(x=>hist(x,246,'me3')).join('')+arr(320,150,320,180)+L(320,290,'Possibile propagazione locale','Possible local propagation');}break;
case 4:if(k===0){g=label('Risposta alla rottura del DNA','Response to DNA break')+D(50,155,248)+D(342,155,248)+path('M306 142 L333 173 M333 142 L306 173',C.off,5)+[120,230,410,520].map(x=>hist(x,161,'P',C.mark)).join('')+P(320,79,'ATM','ATM',C.hist,85)+arr(320,99,320,133)+L(320,235,'γH2AX: segnalazione del danno','γH2AX: damage signaling');}else{g=label('Modifiche chimiche e proteiche','Chemical and protein modifications')+[115,320,525].map((x,j)=>nuc(x,170,40)+line(x,140,x,98,C.hist,3)+(j===0?circ(x,85,12,C.mark)+lab(x,85,'P','tiny white'):rect(x-34,62,68,46,j===1?C.on:C.hist,'none',12)+lab(x,85,j===1?'Ub':'SUMO','label white'))+L(x,235,['Fosfato','Ubiquitina','SUMO'][j],['Phosphate','Ubiquitin','SUMO'][j])).join('');}break;
case 5:if(k===0){g=label('Sostituzione di un componente','Replacement of a component')+nuc(155,146,60)+arr(232,146,406,146)+P(320,100,'Scambio','Exchange',C.hist,120)+nuc(485,146,60,true)+L(155,237,'H2A canonico','Canonical H2A')+L(485,237,'H2A.Z','H2A.Z');}else{g=label('CENP-A al centromero','CENP-A at the centromere')+path('M190 60 L310 245 M310 60 L190 245',C.hist,22)+circ(250,153,25,C.mark)+arr(280,153,398,153)+nuc(465,153,49,true)+L(250,276,'Centromero','Centromere')+lab(465,235,'CENP-A','label');}break;
case 6:if(k===0){g=label('Distanza lineare, vicinanza nello spazio','Linear distance, spatial proximity')+D(55,80,530)+enh(85,80)+promoter(505,80)+arr(320,111,320,148)+path('M55 240 Q125 240 235 215 C30 90 600 90 405 215 Q520 240 585 240',C.dna,5)+enh(225,215)+promoter(377,215)+line(280,222,377,222,C.on,3,'4 4')+L(320,280,'Contatto regolatore possibile','Possible regulatory contact');}else{g=label('Mappa di contatti: esempio illustrativo','Contact map: illustrative example');for(let i=0;i<10;i++)for(let j=0;j<10;j++){let v=Math.abs(i-j);let same=Math.floor(i/5)===Math.floor(j/5);g+=rect(190+j*24,43+i*24,22,22,v<1?'#245f9f':v<2?'#5c9bd4':same?'#b6dafa':'#e7f1fc','none',1)}g+=L(105,160,'Regioni DNA','DNA regions')+L(506,135,'Più contatti','More contacts')+rect(480,160,50,12,C.on)+L(506,205,'Meno contatti','Fewer contacts')+rect(480,230,50,12,'#e7f1fc');}break;
case 7:if(k===0){g=label('Regolazione dopo la trascrizione','Regulation after transcription')+wave(55,135,530)+P(150,135,'Ribosoma','Ribosome',C.hist,115)+P(420,195,'Argonaute','Argonaute',C.on,120)+path('M370 173 Q410 153 465 173',C.mark,4)+L(420,232,'microRNA','microRNA')+line(370,163,465,163,C.grey,2,'4 4')+L(320,276,'L’RNA regolatore riconosce il messaggero','Regulatory RNA recognizes messenger RNA');}else{g=label('RNA lungo associato al cromosoma','Long RNA associated with chromosome')+path('M170 58 L300 250 M300 58 L170 250',C.hist,25)+path('M110 100 Q180 20 240 100 T360 100 Q430 185 360 245',C.on,5)+P(425,130,'Effettore','Effector',C.mark,105)+arr(370,128,305,153)+L(235,275,'Cromosoma X','X chromosome')+L(430,240,'RNA XIST','XIST RNA');}break;
case 8:if(k===0){g=label('Elementi regolatori nel DNA','Regulatory elements in DNA')+D(35,150,570)+enh(65,150)+rect(210,141,55,30,'#f4d8d6',C.off)+lab(237,156,'S','label')+promoter(365,150)+gene(430,150,160)+P(92,100,'Attivatore','Activator',C.on,110)+P(237,100,'Repressore','Repressor',C.off,110)+P(385,100,'Pol II','Pol II',C.hist,90)+L(92,211,'Enhancer','Enhancer')+L(237,211,'Silencer','Silencer')+L(385,211,'Promotore','Promoter');}else{g=label('Stesso DNA, contesti diversi','Same DNA, different contexts')+[0,1].map(j=>{let y=80+j*140;return D(45,y,550)+enh(90,y)+promoter(340,y)+gene(410,y,160)+(j? nuc(117,y+5,28):P(117,y-37,'TF','TF',C.on,64)+path('M130 44 Q260 0 360 60',C.on,3,'none','4 4')+wave(430,y+50,120))+L(320,y+75,j?'Contesto meno favorevole':'Contesto favorevole',j?'Less favorable context':'Favorable context')}).join('');}break;
case 9:if(k===0){g=label('Dal gene alla proteina regolatrice','From gene to regulatory protein')+D(35,80,210)+gene(95,80,125,'TF')+arr(245,87,285,87)+wave(290,87,110)+arr(405,87,450,87)+P(510,87,'TF','TF',C.on,90)+arr(510,110,510,178)+D(55,225,530)+rect(455,216,90,30,'#cfe8ff',C.on)+L(500,231,'Motivo','Motif')+P(500,194,'TF','TF',C.on,75)+L(320,280,'Il prodotto proteico riconosce un bersaglio','The protein product recognizes a target');}else{g=label('Accesso al DNA nucleosomico','Access to nucleosomal DNA')+nuc(160,150,45)+P(160,63,'TF','TF',C.grey,85)+path('M160 82 L160 99',C.grey,2,'none','4 4')+line(150,100,170,120,C.off,4)+line(170,100,150,120,C.off,4)+nuc(480,150,45)+P(480,97,'Pioniere','Pioneer',C.on,100)+arr(480,119,480,135)+L(160,247,'Accesso ostacolato','Access hindered')+L(480,247,'Legame possibile','Binding possible');}break;
case 10:if(k===0){g=label('Segnali e destino cellulare','Signals and cell fate')+Array.from({length:7},(_,j)=>circ(80+j*80,65,13,'#245f9f')+rect(65+j*80,93,30,8,'#fff')).join('')+cell(155,174)+cell(485,174)+arr(155,88,155,100)+arr(485,88,485,100)+L(155,270,'Programma A','Program A')+L(485,270,'Programma B','Program B')+P(155,175,'A','A',C.on,60)+P(485,175,'B','B',C.hist,60);}else{g=label('Feedback e repressione incrociata','Feedback and cross-repression')+node(180,145,'A',C.on)+node(460,145,'B',C.hist)+path('M160 120 C100 36 260 36 200 120',C.on,3)+path('M440 120 C380 36 540 36 480 120',C.hist,3)+line(215,135,425,135,C.off,3)+line(425,123,425,147,C.off,4)+line(425,155,215,155,C.off,3)+line(215,143,215,167,C.off,4)+L(320,245,'Rete ipotetica: due stati possibili','Hypothetical network: two possible states');}break;
case 11:if(k===0){g=label('Istoni parentali e nuovi','Parental and new histones')+D(45,95,550)+[100,205,310,415,520].map(x=>hist(x,101,'M')).join('')+arr(320,130,320,190)+D(45,235,550)+[100,205,310,415,520].map((x,j)=>j%2?circ(x,240,27,'#c8d3d5',C.grey):hist(x,240,'M')).join('')+L(320,285,'Marcatori residui + ricostruzione','Retained marks + reconstruction');}else{g=label('Segnalibro mitotico','Mitotic bookmarking')+cell(105,150)+arr(181,150,245,150)+path('M275 88 L365 210 M365 88 L275 210',C.hist,16)+circ(320,149,12,C.mark)+arr(398,150,452,150)+cell(530,150)+L(105,245,'Prima','Before')+L(320,245,'Mitosi','Mitosis')+L(530,245,'Riattivazione','Reactivation');}break;
case 12:if(k===0){g=label('Riparazione e configurazione regolatrice','Repair and regulatory configuration')+D(45,75,550)+marks(100,75,[1,0,1,1,0,1,0,1])+arr(320,105,320,170)+P(410,137,'Riparazione','Repair',C.hist,125)+D(45,210,550)+marks(100,210,[0,1,1,0,1,1,0,0])+L(320,270,'Alcuni marcatori possono cambiare','Some marks may change');}else{g=label('Nucleo e mitocondrio: comunicazione','Nucleus and mitochondrion: communication')+circ(140,145,67,'#e1d8f0',C.hist)+helix(95,145,90)+L(140,243,'Nucleo','Nucleus')+`<ellipse cx="500" cy="145" rx="85" ry="52" fill="#fae9cf" stroke="${C.mark}" stroke-width="3"/>`+path('M435 145 Q460 100 475 145 T510 145 T545 145 T570 145',C.mark,5)+L(500,243,'Mitocondrio','Mitochondrion')+arr(210,125,408,125)+arr(408,165,210,165,C.mark)+L(310,104,'Proteine','Proteins')+L(310,195,'Segnali','Signals');}break;
case 13:if(k===0){g=label('Selezione sperimentale dei fattori','Experimental factor selection');[0,1,2].forEach((j)=>{let x=[90,310,530][j],n=[24,10,4][j];for(let z=0;z<n;z++)g+=circ(x-45+(z%6)*18,75+Math.floor(z/6)*19,7,j===2?C.on:C.hist);g+=lab(x,180,String(n),'big');if(j<2)g+=arr(x+65,110,x+145,110)});g+=L(530,220,'OSKM','OSKM')+L(320,280,'Studio 2006: pluripotenza, non terapia anti-età','2006 study: pluripotency, not anti-aging therapy');}else{g=label('Esiti possibili, non una scala di dosaggio','Possible outcomes, not a dosing scale')+[110,320,530].map((x,j)=>cell(x,125,['#e8ecec','#e7f1fc','#f6e2e0'][j])+L(x,220,['Effetto limitato','Recupero possibile','Perdita identità'][j],['Limited effect','Possible recovery','Identity loss'][j])).join('')+L(320,275,'Nessuna finestra terapeutica universale dimostrata','No universal therapeutic window demonstrated');}break;
case 14:if(k===0){g=label('Identità e stato funzionale','Identity and functional state')+cell(150,150)+cell(490,150)+[0,1,2].map(j=>circ(120+j*30,130,6,C.mark)+circ(460+j*30,130,6,j===1?C.off:C.mark)).join('')+L(150,240,'Identità conservata','Identity retained')+L(490,240,'Funzione alterata','Altered function')+L(320,280,'La memoria della classe non prova memoria giovanile','Cell-type memory does not prove youthful memory');}else{g=label('Ipotesi sperimentali da distinguere','Hypotheses to distinguish')+D(45,90,210)+marks(80,90,[1,0,1,1])+arr(260,97,360,97)+P(315,60,'OSK','OSK',C.hist,80)+D(370,90,220)+marks(395,90,[1,0,1,1])+D(45,220,210)+marks(80,220,[0,0,1,0])+arr(260,227,360,227)+P(315,190,'OSK','OSK',C.hist,80)+D(370,220,220)+L(475,270,'Recupero?','Recovery?')+L(150,270,'Riferimenti alterati','Altered landmarks');}break;
}return svgWrap(g,T('Schema biologico esplicativo','Explanatory biological diagram'))}

const BASECHEM=[["A", "Adenina", "Adenine", "C5H5N5", "assets/images/molecules/base-1.svg"], ["T", "Timina", "Thymine", "C5H6N2O2", "assets/images/molecules/base-2.svg"], ["C", "Citosina", "Cytosine", "C4H5N3O", "assets/images/molecules/base-3.svg"], ["G", "Guanina", "Guanine", "C5H5N5O", "assets/images/molecules/base-4.svg"]];
function chemBases(){return `<figure class="inline-figure chemical"><h3>${tr('Le strutture chimiche delle basi libere','Chemical structures of the free bases')}</h3><div class="chemical-grid">${BASECHEM.map(([b,it,en,f,uri])=>`<div><img src="${uri}" alt="${esc(tr(it,en))}"><strong>${b} · ${esc(tr(it,en))}</strong><span>${f}</span><small>${b==='A'||b==='G'?tr('Purina · due anelli','Purine · two rings'):tr('Pirimidina · un anello','Pyrimidine · one ring')}</small></div>`).join('')}</div><figcaption>${tr('Formule strutturali delle basi isolate, non dei nucleotidi completi. Le strutture sono generate da rappresentazioni molecolari.','Structural formulas of isolated bases, not complete nucleotides. Structures are generated from molecular representations.')}</figcaption></figure>`}
function phosphoFigure(){let T=tr;let g=lab(320,25,T('Il legame fosfodiestere 3′–5′','The 3′–5′ phosphodiester bond'),'label')+path('M65 135 L105 85 L165 107 L158 169 L95 188 Z',C.hist,4,'#e1d8f0')+path('M475 135 L515 85 L575 107 L568 169 L505 188 Z',C.hist,4,'#e1d8f0')+lab(115,135,T('Zucchero','Sugar'),'sub')+lab(525,135,T('Zucchero','Sugar'),'sub')+line(165,107,195,107,C.ink,3)+rect(195,90,52,34,'#c7e0f2',C.dna)+lab(221,107,'A','label')+line(575,107,600,107,C.ink,3)+lab(608,107,'T','label')+lab(159,190,'3′','label')+line(158,169,208,169,C.ink,3)+lab(225,169,'O','label')+line(238,169,291,169,C.ink,3)+circ(320,169,26,C.mark)+lab(320,169,'P','big white')+line(348,169,401,169,C.ink,3)+lab(418,169,'O','label')+line(432,169,455,169,C.ink,3)+line(455,169,475,135,C.ink,3)+lab(466,113,'5′','label')+lab(320,212,T('Fosfato ponte','Bridging phosphate'),'sub')+arr(85,250,560,250,C.on)+lab(320,280,T('Direzione della catena: 5′ → 3′','Strand direction: 5′ → 3′'),'label');return `<figure class="inline-figure"><div class="canvas">${svgWrap(g,T('Schema del legame fosfodiestere','Phosphodiester linkage diagram'))}</div><button class="inline-zoom" aria-pressed="false">${T('Ingrandisci schema','Enlarge diagram')}</button><figcaption>${T('Schema di connettività semplificato: il fosfato collega due zuccheri tramite gli ossigeni 3′ e 5′. Non è una formula strutturale completa.','Simplified connectivity: phosphate links two sugars via their 3′ and 5′ oxygens. Not a complete structural formula.')}</figcaption></figure>`}

function workedFigure(i){let T=tr,g='',lab2=(x,y,it,en,cls='sub')=>lab(x,y,T(it,en),cls),H=(it,en)=>lab2(320,25,it,en,'label');let tagOn=(x,y,t,c)=>line(x,y,x,y-24,c,2)+circ(x,y-29,13,c)+lab(x,y-29,t,'tiny white');let rows=(a,y)=>dna(45,y,550)+a.map((v,j)=>v?tagOn(80+j*64,y,'M',C.mark):circ(80+j*64,y-12,5,'#fff',C.grey)).join('');let bars=(x,y,a)=>a.map((v,j)=>rect(x,y+j*32,160,15,'#dce6f3')+rect(x,y+j*32,160*v,15,[C.dna,C.hist,C.on][j])+lab(x-18,y+j*32+7,['A','B','C'][j],'tiny')).join('');switch(i){
case 0:g=H('Accessibilità ed espressione non coincidono','Accessibility and expression are not identical');[0,1].forEach((j)=>{let y=85+j*132;g+=dna(45,y,550)+promoter(180,y)+gene(290,y,260)+nuc(93,y+6,30);if(j)g+=protein(200,y-28,'TF',C.on,65)+wave(320,y+50,190);g+=lab2(320,y+75,j?'Attivatore presente: RNA possibile':'Promotore esposto, attivatore assente',j?'Activator present: RNA possible':'Exposed promoter, activator absent')});break;
case 1:g=H('La metilazione dipende dalla regione','Methylation depends on region');g+=dna(45,115,550)+promoter(100,115)+gene(225,115,345)+tagOn(115,115,'M',C.mark)+tagOn(132,115,'M',C.mark)+[300,380,460,540].map(x=>tagOn(x,115,'M',C.mark)).join('')+lab2(125,170,'Promotore','Promoter')+lab2(415,170,'Corpo del gene','Gene body')+line(125,180,125,215,C.grey,2)+line(415,180,415,215,C.grey,2)+lab2(125,233,'Possibile repressione','Possible repression')+lab2(415,233,'Compatibile con attività','Compatible with activity');break;
case 2:g=H('Enhancer attivo: un esempio','Active enhancer: an example')+dna(45,180,550)+enh(100,180)+promoter(470,180)+nuc(205,187,27)+tagOn(205,160,'Ac',C.on)+protein(125,108,'TF',C.on,65)+protein(230,70,'p300',C.hist,95)+arr(183,76,151,98)+protein(345,111,'BRD4',C.mark,95)+arr(298,126,230,136)+path('M152 147 Q325 30 487 145',C.on,3,'none','5 4')+lab2(320,257,'Più interazioni regolatrici, non un automatismo','More regulatory interactions, not an automatic switch');break;
case 3:g=H('Due marcatori incompatibili sulla stessa lisina','Two incompatible marks on one lysine')+[160,480].map((x,j)=>nuc(x,153,43)+tagOn(x,112,j?'Ac':'me3',j?C.on:C.hist)+lab(x,218,j?'H3K27ac':'H3K27me3','label')).join('')+lab(320,147,'≠','big')+lab2(320,270,'La stessa lisina non può portare entrambi i gruppi','The same lysine cannot carry both groups');break;
case 4:g=H('Segnali che cooperano','Signals that cooperate')+nuc(320,157,48)+tagOn(290,124,'Ub',C.hist)+tagOn(350,124,'me',C.mark)+protein(140,90,'Writer',C.on,105)+protein(500,90,'Reader',C.hist,105)+arr(190,100,258,110)+arr(380,110,449,100)+lab2(320,250,'L’effetto dipende dai regolatori presenti','The effect depends on the regulators present');break;
case 5:g=H('Deposizione di varianti nel tempo','Variant deposition over time')+dna(45,130,550)+[110,250,390,530].map((x,j)=>nuc(x,137,37,j%2===1)).join('')+lab2(180,205,'Canonico','Canonical')+lab2(460,205,'Variante','Variant')+protein(320,70,'Chaperone',C.hist,122)+arr(320,92,390,107)+lab2(320,273,'Il DNA è invariato; cambia una proteina','DNA is unchanged; a protein changes');break;
case 6:g=H('Contatti dinamici nel nucleo','Dynamic contacts in the nucleus')+[0,1].map((j)=>{let x=160+j*320;return circ(x,150,95,'#fff',C.hist)+path(`M${x-70} 150 Q${x} 55 ${x+65} 150 Q${x} 225 ${x-52} 173`,C.dna,4)+circ(x-45,132,9,C.on)+circ(j?x-25:x+48,j?139:154,9,C.mark)+lab2(x,271,j?'Contatto possibile':'Separati',j?'Possible contact':'Separated')}).join('')+arr(265,150,375,150);break;
case 7:g=H('RNA regolatore e RNA messaggero','Regulatory RNA and messenger RNA')+wave(50,102,540)+lab(320,77,'mRNA','label')+path('M245 142 Q310 127 375 142',C.mark,4)+protein(310,173,'RISC',C.on,90)+[260,280,300,320,340,360].map(x=>line(x,111,x,138,C.grey,1.5,'3 4')).join('')+lab2(320,232,'Riconoscimento di una sequenza bersaglio','Recognition of a target sequence')+lab2(320,266,'Possibile riduzione della proteina prodotta','Possible reduction of protein output');break;
case 8:g=H('Un enhancer può contribuire alla regolazione','An enhancer can contribute to regulation')+dna(45,130,550)+enh(70,130)+promoter(270,130)+gene(330,130,110)+gene(470,130,115)+path('M97 111 Q170 45 291 111',C.on,3,'none','5 4')+protein(97,75,'TF',C.on,65)+lab2(385,184,'Gene A','Gene A')+lab2(525,184,'Gene B','Gene B')+lab2(320,260,'Il bersaglio non si deduce soltanto dalla distanza','The target cannot be inferred solely from distance');break;
case 9:g=H('Concentrazione e accessibilità','Concentration and accessibility')+[0,1].map(j=>{let y=100+j*130;return dna(45,y,550)+rect(270,y-8,90,30,'#cfe8ff',C.on)+lab2(315,y+7,'Motivo','Motif')+(j?nuc(315,y+5,28):protein(315,y-30,'TF',C.on,65))+[70,150,480,555].map(x=>protein(x,y-36,'TF',C.on,48)).join('')+lab2(320,y+52,j?'Motivo coperto: legame ostacolato':'Motivo esposto: legame possibile',j?'Covered motif: binding hindered':'Exposed motif: binding possible')}).join('');break;
case 10:g=H('Stesso genoma, attività diverse','Same genome, different activities')+circ(160,105,46,'#e1d8f0',C.hist)+helix(130,105,60)+circ(480,105,46,'#e1d8f0',C.hist)+helix(450,105,60)+bars(100,173,[.86,.55,.18])+bars(420,173,[.18,.34,.86])+lab2(160,280,'Cellula A','Cell A')+lab2(480,280,'Cellula B','Cell B');break;
case 11:g=H('La memoria può conservare anche un errore','Memory can also preserve an error')+rows([1,0,1,1,0,1,0,1],90)+arr(320,125,320,165)+rows([1,0,0,1,0,1,0,1],220)+circ(208,208,15,'none',C.off)+lab2(320,282,'Un segno non viene mantenuto nell’esempio','One mark is not maintained in this example');break;
case 12:g=H('Età biologica: più misure, non un solo numero','Biological age: multiple measures, not one number')+circ(320,135,68,'#e1d8f0',C.hist)+helix(275,135,90)+[ [100,75,'Metilazione','Methylation'],[540,75,'Funzione','Function'],[100,242,'RNA','RNA'],[540,242,'Danno','Damage'] ].map(([x,y,it,en])=>line(320+(x<320?-65:65),135,x+(x<320?58:-58),y,C.grey,2,'5 4')+rect(x-63,y-20,126,40,'#fff',C.on)+lab2(x,y,it,en)).join('');break;
case 13:g=H('Dal vettore alla proteina: schema generale','From vector to protein: general diagram')+circ(175,153,95,'#e7f1fc',C.on)+circ(150,145,54,'#e1d8f0',C.hist)+helix(115,140,70)+lab(150,173,'OSK','sub')+wave(195,175,92)+protein(270,212,'OSK',C.hist,75)+path('M295 212 Q330 78 205 115',C.on,3,'none','5 4')+arr(300,88,228,116)+lab2(420,75,'Fattori prodotti dalla cellula','Factors produced by cell')+lab2(445,148,'Ritornano nel nucleo','Return to the nucleus')+lab2(445,225,'Modificano regolazione','Change regulation')+lab2(320,280,'Schema concettuale, non un protocollo','Conceptual diagram, not a protocol');break;
case 14:g=H('Tre livelli di informazione','Three levels of information')+helix(65,80,150)+lab2(140,115,'Sequenza DNA','DNA sequence')+arr(225,86,277,86)+nuc(330,85,36)+tagOn(330,58,'M',C.mark)+lab2(330,142,'Cromatina','Chromatin')+arr(380,86,430,86)+[470,530,590].map((x,j)=>circ(x,85,19,[C.dna,C.hist,C.on][j])).join('')+lab2(530,142,'Regolatori','Regulators')+path('M520 162 Q320 258 145 162',C.on,3,'none','5 4')+lab2(320,260,'Interazioni reciproche: nessun osservatore identificato','Reciprocal interactions: no observer identified');break;
}return svgWrap(g,T('Schema applicativo della lezione','Worked-example diagram'))}

function workedMarkup(i){return `<figure class="inline-figure worked"><div class="canvas">${workedFigure(i)}</div><button class="inline-zoom" aria-pressed="false">${tr('Ingrandisci schema','Enlarge diagram')}</button><figcaption>${tr('Esempio visuale: schema qualitativo, non in scala.','Worked visual example: qualitative diagram, not to scale.')}</figcaption></figure>`}
function figure3(ch,k,caption){return `<figure class="inline-figure"><div class="canvas">${illustration(ch,k)}</div><button class="inline-zoom" aria-pressed="false">${tr('Ingrandisci schema','Enlarge diagram')}</button><figcaption>${esc(caption)} · ${tr('Schema didattico, non in scala.','Educational diagram, not to scale.')}</figcaption></figure>`}
function richSection(ch,k,idx){let p=EXTRA3[ch][k],l=lang==='it'?0:1;return `<section class="panel lesson-body"><h2>${idx}. ${esc(p[l])}</h2>${para(p[l+2])}${figure3(ch,k,p[l])}<div class="deep"><h3>${tr('A livello molecolare','At molecular level')}</h3>${para(p[l+4])}</div></section>`}
function footer3(){return `<div class="footer"><details><summary>${tr('Bibliografia scientifica del corso','Course scientific references')}</summary><ol class="refs">${refs.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${esc(n)}</a></li>`).join('')}</ol></details><p>${tr('Materiale didattico. Gli schemi non sono in scala; le ipotesi di ringiovanimento non sono terapie dimostrate. I progressi sono locali al browser.','Educational material. Diagrams are not to scale; rejuvenation hypotheses are not established therapies. Progress is local to this browser.')}</p></div>`}
function bottom3(){return `<div class="bottom"><button id="prev">← ${tr('Indietro','Previous')}</button><button id="complete" aria-pressed="${done.has(current)}">${done.has(current)?tr('✓ Completata','✓ Completed'):tr('Segna completata','Mark complete')}</button><button class="primary" id="next">${tr('Avanti →','Next →')}</button></div>`}
function bindQuiz3(){document.querySelectorAll('.qitem [data-answer]').forEach(b=>b.onclick=()=>{let a=responses().slice();a[+b.closest('.qitem').dataset.q]=+b.dataset.answer;attempts[key()]=a;save();paintQuiz()});$('retry').onclick=()=>{delete attempts[key()];save();paintQuiz()};if($('caseNotes'))$('caseNotes').oninput=e=>{caseNotes[key()]=e.target.value;save()};paintQuiz()}
function renderIntro3(){const a=tr('Il DNA è il codice. L’epigenetica contribuisce a stabilire come viene utilizzato.','DNA is the code. Epigenetics helps determine how it is used.');let h=`<div class="introhero"><div class="kicker">${tr('CORSO INTERATTIVO · 12.0','INTERACTIVE COURSE · 12.0')}</div><h1>${esc(studyCopy().name)}</h1><p><strong>${tr("Differenze e regolazione genica","Gene expression differences and regulation")}</strong></p><p>${a}</p><div class="intro-stats"><span>${esc(studyCopy().count)}</span><span>${esc(studyCopy().questions)}</span></div><div class="intro-actions"><button id="startCourse" class="primary">${tr('Inizia dal capitolo 0 →','Start chapter 0 →')}</button></div></div>${firstStepsLead()}${caseStudyMarkup()}<section class="panel lesson-body"><h2>${tr('Che cos’è l’epigenetica?','What is epigenetics?')}</h2>${para(tr('Una cellula della pelle e una del fegato possiedono generalmente lo stesso genoma, ma producono proteine diverse e svolgono compiti diversi. La sequenza genetica non è l’unica informazione importante: contano anche le caratteristiche della cromatina e i meccanismi che regolano l’attività dei geni. L’epigenetica studia come questi stati possano modificare l’utilizzo del DNA senza alterarne la sequenza, e in molti casi come possano persistere attraverso le divisioni cellulari. Nel corso useremo il termine anche in un senso più ampio per studiare le reti regolatrici che interagiscono con l’epigenoma.','A skin cell and a liver cell generally have the same genome, but produce different proteins and perform different tasks. Genetic sequence is not the only important information: chromatin features and gene activity mechanisms matter too. Epigenetics studies how these states can alter DNA use without changing its sequence, and in many cases how they persist through cell divisions. We also use the term more broadly to study regulatory networks that interact with the epigenome.'))}${figure3(10,0,tr('Il contesto determina quali programmi vengono eseguiti','Context determines which programs are executed'))}<h3>${tr('Perché studiare l’epigenetica?','Why study epigenetics?')}</h3>${para(tr('L’identità dei tessuti, lo sviluppo embrionale, la risposta all’ambiente e parte dei cambiamenti associati all’invecchiamento dipendono da meccanismi regolatori. La riprogrammazione cellulare mostra che alcuni stati biologici possono essere modificati. La ricerca di Sinclair propone che informazioni residue aiutino a recuperare funzioni giovanili: è un’ipotesi scientifica, non una terapia provata né un backup fisico identificato. Partiremo da concetti verificati per arrivare gradualmente alle domande aperte.','Tissue identity, embryonic development, environmental responses and some aging-associated changes depend on regulatory mechanisms. Cellular reprogramming shows that some biological states can be changed. Sinclair’s research proposes that residual information helps recover youthful functions: this is a scientific hypothesis, not a proven therapy or an identified physical backup. We start with established concepts before moving toward open questions.'))}</section><section class="panel"><h2>${tr('Il percorso di studio','Your study path')}</h2><div class="path-grid">${[[-1,tr('Fondamenti del DNA','DNA fundamentals'),tr('Basi, nucleotidi, direzioni e proteine','Bases, nucleotides, directions and proteins')],[0,tr('Struttura e marcatori','Structure and marks'),tr('Capitoli 1–8: istoni, DNA e cromatina','Chapters 1–8: histones, DNA and chromatin')],[8,tr('Regolazione e memoria','Regulation and memory'),tr('Capitoli 9–12: enhancer e identità','Chapters 9–12: enhancers and identity')],[12,tr('Invecchiamento e OSK','Aging and OSK'),tr('Capitoli 13–15: evidenze e ipotesi','Chapters 13–15: evidence and hypotheses')],[15,tr('Applicazioni e domande','Applications and questions'),tr('Capitoli 16–19: regolazione, ER-100, Triple Helix e SL100','Chapters 16–19: regulation, ER-100, Triple Helix and SL100')]].map(([i,t,d])=>`<button data-intro-ch="${i}"><strong>${esc(t)}</strong><span>${esc(d)}</span> →</button>`).join('')}</div></section><section class="panel lesson-body"><h2>${tr('Come usare il corso','How to use the course')}</h2>${para(studyCopy().instructions)}</section>${practiceMarkup()}${footer3()}`;$('content').innerHTML=h;bindQuiz3();$('startCourse').onclick=()=>go(-1);document.querySelectorAll('[data-intro-ch]').forEach(b=>b.onclick=()=>go(+b.dataset.introCh));save()}
function renderDNA3(){let l=lang==='it'?0:1;let h=`<div class="hero"><div class="kicker">${tr('Capitolo 00 · Fondamenti','Chapter 00 · Foundations')}</div><h1>${esc(title(-1))}</h1><p class="subtitle">${tr('Dai nucleotidi alla cromatina: il linguaggio della cellula','From nucleotides to chromatin: the language of the cell')}</p><p><a href="#exercises">${tr('Vai agli esercizi ↓','Jump to exercises ↓')}</a></p></div>`;h+=firstStepsLead();h+=DNASECTIONS.map((p,k)=>`<section class="panel lesson-body"><h2>${k+1}. ${esc(p[l])}</h2>${para(p[l+2])}${figure3(-1,k,p[l])}${k===2?chemBases():k===3?phosphoFigure():''}<div class="deep"><h3>${tr('A livello molecolare','At molecular level')}</h3>${para(p[l+4])}</div></section>`).join('');h+=`<section class="panel"><h2>${tr('Prova la complementarità','Try complementarity')}</h2><p>${tr('Inserisci una sequenza DNA da 5′ a 3′. Il complemento inverso verrà mostrato nella stessa convenzione.','Enter a DNA sequence from 5′ to 3′. The reverse complement is displayed in the same convention.')}</p><label for="seqinput">5′ → 3′</label><input id="seqinput" maxlength="40" value="ACGTTA" autocomplete="off" spellcheck="false" class="seqinput"><div id="seqresult" class="deep" role="status"></div></section>${practiceMarkup()}${bottom3()}${footer3()}`;$('content').innerHTML=h;let update=()=>{let v=$('seqinput').value.toUpperCase().replace(/\s/g,'');if(!v||/[^ACGT]/.test(v)){$('seqresult').textContent=tr('Usa solo A, C, G e T.','Use only A, C, G and T.');return}let c=[...v].map(x=>({A:'T',T:'A',C:'G',G:'C'})[x]).join('');$('seqresult').innerHTML=`<strong>${tr('Allineamento antiparallelo','Antiparallel alignment')}</strong><pre>5′-${esc(v)}-3′\n3′-${esc(c)}-5′</pre><strong>${tr('Complemento inverso','Reverse complement')}</strong><pre>5′-${esc([...c].reverse().join(''))}-3′</pre>`};$('seqinput').oninput=update;update();bindQuiz3();$('prev').onclick=()=>go(-2);$('next').onclick=()=>go(0);$('complete').onclick=()=>{if(done.has(current))done.delete(current);else done.add(current);save();nav();$('complete').textContent=done.has(current)?tr('✓ Completata','✓ Completed'):tr('Segna completata','Mark complete');$('complete').setAttribute('aria-pressed',String(done.has(current)))};save()}

function render(){syncRoute();nav();if(current===-2){renderIntro3();return}if(current===-1){renderDNA3();return}let c=LESSONS[current],d=lang==='it'?c:c.en,l=lang==='it'?0:1,ex=c.extra;
let h=`<div class="hero"><div class="kicker">${tr('Lezione','Lesson')} ${pad(current+1)} / ${lessonCount - 1}</div><h1>${esc(d.title)}</h1><p class="subtitle">${esc(d.subtitle)}</p><p><a href="#exercises">${tr('Vai agli esercizi ↓','Jump to exercises ↓')}</a></p></div>`;
h+=firstStepsLead();h+=block(tr('1. In parole semplici','1. In simple terms'),d.Semplice,ex.E[0][l],c.essentials[l]);
 h+=richSection(current,0,2);
 h+=visualPanel();
 h+=block(tr('3. Leggiamo lo schema insieme','3. Reading the diagram together'),ex.E[1][l]);
 h+=richSection(current,1,4);
 h+=block(tr('5. Struttura e meccanismi molecolari','5. Molecular structure and mechanisms'),d.Tecnica,ex.A[0][l]);
 h+=block(tr('6. Come funziona la regolazione','6. How regulation works'),d.Meccanismo);
 h+=block(tr('7. Evidenze, misure e limiti','7. Evidence, measurements and limitations'),ex.A[1][l]);
 h+=block(tr('8. Esempio ragionato','8. Worked example'),d.Esempio).replace('</section>',workedMarkup(current)+'</section>');
 h+=block(tr('9. Analogia informatica','9. Computing analogy'),d.Analogia);
 h+=`<section class="panel note lesson-body"><h2>${tr('10. Collegamento con OSK e l’osservatore','10. Connection to OSK and the observer')}</h2>${para(d.OSK)}</section>`;
 h+=practiceMarkup();
 h+=`<div class="bottom"><button id="prev" ${current===-2?'disabled':''}>← ${tr('Indietro','Previous')}</button><button id="complete" aria-pressed="${done.has(current)}">${done.has(current)?tr('✓ Completata','✓ Completed'):tr('Segna completata','Mark complete')}</button><button class="primary" id="next" ${current===18?'disabled':''}>${tr('Avanti →','Next →')}</button></div><div class="footer"><details><summary>${tr('Bibliografia scientifica del corso','Course scientific references')}</summary><ol class="refs">${refs.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${esc(n)}</a></li>`).join('')}</ol></details><p>${tr('Materiale didattico, non un protocollo terapeutico. L’osservatore di Sinclair è un’ipotesi scientifica, non una struttura identificata. Gli schemi mostrano esempi semplificati e non dati quantitativi. Progressi, risposte e appunti sono salvati in questo browser, se consentito; non sono sincronizzati tra dispositivi.','Educational material, not a therapeutic protocol. Sinclair’s observer is a scientific hypothesis, not an identified structure. Diagrams show simplified examples rather than quantitative data. Progress, answers and notes are stored in this browser if supported; they are not synchronized across devices.')}</p></div>`;
 $('content').innerHTML=h;showDiagram();$('zoom').onclick=()=>{let z=$('drawing').classList.toggle('zoom');$('zoom').setAttribute('aria-pressed',String(z));$('zoom').textContent=z?tr('Riduci schema','Shrink diagram'):tr('Ingrandisci schema','Enlarge diagram')};$('controls').querySelectorAll('button').forEach(b=>b.onclick=()=>{state=+b.dataset.state;showDiagram()});
 document.querySelectorAll('.qitem [data-answer]').forEach(b=>b.onclick=()=>{let a=responses().slice();a[+b.closest('.qitem').dataset.q]=+b.dataset.answer;attempts[key()]=a;save();paintQuiz()});$('retry').onclick=()=>{delete attempts[key()];save();paintQuiz()};if($('caseNotes'))$('caseNotes').oninput=e=>{caseNotes[key()]=e.target.value;save()};paintQuiz();
 $('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);$('complete').onclick=()=>{if(done.has(current))done.delete(current);else done.add(current);save();nav();$('complete').textContent=done.has(current)?tr('✓ Completata','✓ Completed'):tr('Segna completata','Mark complete');$('complete').setAttribute('aria-pressed',String(done.has(current)))};save()
}
function go(i) {
  if (i < -2 || i >= lessonCount - 1) return;
  current = i;
  section = '';
  state = 0;
  render();
  restoreCoursePosition();
}
document.addEventListener('click',e=>{let b=e.target.closest('.inline-zoom');if(!b)return;let z=b.previousElementSibling.classList.toggle('zoom');b.setAttribute('aria-pressed',String(z));b.textContent=z?tr('Riduci schema','Shrink diagram'):tr('Ingrandisci schema','Enlarge diagram')});$('languageSelect').onchange=e=>{const v=e.target.value;if(!supportedLanguages.has(v))return;lang=v;try{localStorage.setItem('epigenetics-language',v)}catch(err){}render()};$('chapterSelect').onchange=e=>go(+e.target.value);$('reset').onclick=()=>{if(confirm(studyCopy().reset)){done.clear();attempts={};caseNotes={};save();render()}};
function createCoursePosition(content, header, onSection) {
  let sections = [];
  let frame = 0;
  let anchor = null;

  function mount(renumber = false) {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    anchor = null;
    sections = [];
    let number = 0;
    function addPanel(element) {
      let key;
      if (element.id === 'exercises' || element.id === 'case-study') {
        key = element.id;
      } else if (element.classList.contains('visual')) {
        key = 'simulator';
      } else {
        const heading = element.querySelector(':scope > h2');
        if (heading) {
          key = 'section-' + String(++number).padStart(2, '0');
          const text = heading.firstChild;
          if (renumber && text?.nodeType === 3 && /^\d+\.\s+/.test(text.nodeValue)) {
            heading.dataset.courseHeadingNumber = String(number);
          }
        }
      }
      if (key) {
        element.dataset.courseSection = key;
        sections.push({key, element});
      }
    }
    for (const element of content.children) {
      if (Object.hasOwn(element.dataset, 'courseGroup')) {
        for (const child of element.children) addPanel(child);
      } else {
        addPanel(element);
      }
    }
  }

  function readingLine() {
    return Math.max(0, header?.getBoundingClientRect().bottom ?? 0) + 16;
  }

  function jump(key) {
    const target = key ? sections.find(item => item.key === key) : null;
    if (key && !target) return false;
    const top = target
      ? window.scrollY + target.element.getBoundingClientRect().top - readingLine()
      : 0;
    window.scrollTo({top: Math.max(0, top), behavior: 'instant'});
    anchor = {key, top: window.scrollY};
    return true;
  }

  function pinnedSection() {
    return anchor && anchor.top === window.scrollY ? anchor.key : '';
  }

  function track() {
    frame = 0;
    if (anchor && anchor.top === window.scrollY) return;
    anchor = null;
    const line = readingLine() + 1;
    let visible = '';
    for (const {key, element} of sections) {
      if (element.getBoundingClientRect().top > line) break;
      visible = key;
    }
    onSection(visible);
  }

  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(track);
  }

  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule);
  return {mount, jump, pinnedSection};
}

function studyCopy() {
  const labels = window.courseFirstSteps.labels;
  return labels[lang] || labels.en;
}

function firstStepsQuestions() {
  const pair = text => [text, text];
  return window.courseFirstSteps.lesson(lang, current).questions.map(question => ({
    q: pair(question.q),
    opts: question.opts.map(pair),
    why: pair(question.why),
    correct: question.correct,
  }));
}

function quizTopic(index, foundations, lesson) {
  if (!lesson || (index !== 0 && index !== foundations)) return '';
  const label = index === 0 ? studyCopy().P : languageInfo9[lang][2];
  return `<h3 class="quiz-topic">${esc(label)}</h3>`;
}

function renderEditingLesson() {
  const lesson = window.courseFirstSteps.lesson(lang, current);
  const number = pad(current + 1);
  const content = lesson.body.map(([heading, detail], i) =>
    `<section class="panel lesson-body"><h2>${i + 4}. ${esc(heading)}</h2>${para(detail)}</section>`).join('');
  const references = lesson.refs.map(([label, url]) =>
    `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`).join('');
  $('content').innerHTML = `<div class="hero"><div class="kicker">${tr('Lezione','Lesson')} ${number} / ${lessonCount - 1}</div>
    <h1>${esc(lesson.title)}</h1>${para(lesson.summary)}
    <a href="#exercises">${tr('Vai agli esercizi ↓','Jump to exercises ↓')}</a>
    </div>${firstStepsLead()}${content}
    <section class="panel lesson-body"><h2>${lesson.body.length + 4}. ${esc(studyCopy().sources)}</h2><ul>${references}</ul></section>
    ${quizMarkup()}${bottom3()}${footer3()}`;
  bindQuiz3();
  $('prev').onclick = () => go(current - 1);
  $('next').onclick = () => go(current + 1);
  $('next').disabled = current === lessonCount - 2;
  $('complete').onclick = () => {
    if (done.has(current)) done.delete(current);
    else done.add(current);
    save();
    render();
  };
  save();
}

function caseStudyMarkup() {
  const cases = window.courseFirstSteps;
  const stage = cases.lesson(lang, current).caseStudy;
  if (!stage) return '';
  const chapter = cases.caseChapters[cases.caseChapters.indexOf(current) + 1];
  const next = chapter === undefined ? null : cases.lesson(lang, chapter).caseStudy;
  const [title, prompt, answer] = stage;
  return `<section class="panel course-case-study" id="case-study">
    <div class="kicker">${esc(studyCopy().caseName)}</div>
    <h2>${esc(title)}</h2>${para(prompt)}
    <details><summary>${tr('Mostra una possibile risposta','Show a possible answer')}</summary>${para(answer)}</details>
    ${next ? `<p><a href="#${lang}/lesson-${pad(chapter + 1)}/case-study">${esc(next[0])} →</a></p>` : ''}
  </section>`;
}

function practiceMarkup() {
  return (current === -2 ? '' : caseStudyMarkup()) + quizMarkup();
}

function mergeLegacyStudy(previous) {
  for (let chapter = -2; chapter < 19; chapter++) {
    const offset = LESSONS[chapter]?.questions.E.length || 0;
    const starter = previous.attempts?.[`${chapter}-P`];
    const basics = previous.attempts?.[`${chapter}-E`];
    const advanced = previous.attempts?.[`${chapter}-A`];
    const attempted = value => Array.isArray(value) && value.some(Number.isInteger);
    if ([starter, basics, advanced].some(attempted)) {
      const introductory = [0, 1].map(index => {
        const merged = basics?.[offset + index];
        return Number.isInteger(merged) ? merged : starter?.[index];
      });
      const foundation = Array.from({length: offset}, (_, index) => basics?.[index]);
      attempts[chapter] = [...introductory, ...foundation, ...(Array.isArray(advanced) ? advanced : [])];
    }
    const note = previous.caseNotes?.[`${chapter}-A`];
    if (typeof note === 'string') caseNotes[chapter] = note;
  }
}

function firstStepsLead() {
  const {scene, biology, remember} = window.courseFirstSteps.lesson(lang, current);
  const figure = window.courseFirstSteps.artwork[current];
  const illustration = figure
    ? `<figure class="first-steps-illustration"><img src="assets/images/lesson-intros/${figure}.webp" width="1672" height="941" loading="lazy" decoding="async" alt=""></figure>`
    : '';
  return `<section class="panel first-steps-lead" data-course-group>
    <div><h2>1. ${esc(scene[0])}</h2>${para(scene[1])}${illustration}</div>
    <div><h2>2. ${esc(biology[0])}</h2>${para(biology[1])}</div>
    <div><h2>3. ${esc(studyCopy().remember)}</h2>${para(remember)}</div>
  </section>`;
}

let section = '';
const legacyModes = new Set(['first-steps', 'basic', 'base', 'easy', 'facile', 'advanced', 'approfondito']);
const leadSectionCount = 3;
const coursePosition = createCoursePosition($('content'), document.querySelector('header'), next => {
  if (section !== next) selectCourseSection(next, true);
});

function routeHash(target = section) {
  const chapter = current === -2 ? 'introduction' : 'lesson-' + pad(current + 1);
  const position = target.startsWith('section-') ? target.slice(-2) : target;
  return '#' + [lang, chapter, ...(position ? [position] : [])].join('/');
}

function readRoute() {
  const parts = location.hash.slice(1).split('/');
  if (parts.length < 2 || parts.length > 4 || parts.some(part => !part)) return null;
  const [first, second, third = '', fourth = ''] = parts;
  const languageFirst = supportedLanguages.has(first);
  const language = languageFirst ? first : supportedLanguages.has(second) ? second : third;
  const chapter = languageFirst ? second : first;
  if (!/^(introduzione|introduction|(?:lezione|lesson)-[0-9]{2})$/.test(chapter)) return null;
  if (!supportedLanguages.has(language)) return null;

  let position = '';
  let mode = '';
  if (languageFirst) {
    if (fourth) [position, mode] = [third, fourth];
    else if (legacyModes.has(third)) mode = third;
    else position = third;
  } else {
    [mode, position] = supportedLanguages.has(second) ? [third, fourth] : [fourth, second];
    if (!mode) return null;
  }
  if (mode && !legacyModes.has(mode)) return null;

  const chapterIndex = /^(introduzione|introduction)$/.test(chapter) ? -2 : Number(chapter.slice(-2)) - 1;
  if (chapterIndex >= lessonCount - 1) return null;
  let target = '';
  if (/^(?:section-)?\d{2}$/.test(position)) {
    const number = Number(position.slice(-2));
    if (!number) return null;
    let mapped = number;
    if (mode === 'advanced' || mode === 'approfondito') {
      mapped += leadSectionCount;
    } else if (mode) {
      if (mode !== 'first-steps') mapped += leadSectionCount;
      if (chapterIndex >= 0 && chapterIndex <= 14 && mapped > 7) mapped += 3;
    }
    if (mapped > 99) return null;
    target = 'section-' + pad(mapped);
  } else if (position === 'simulatore' || position === 'simulator') {
    target = 'simulator';
  } else if (position === 'esercizi' || position === 'exercises') {
    target = 'exercises';
  } else if (position === 'case-study') {
    target = position;
  } else if (position) {
    return null;
  }
  return {current: chapterIndex, lang: language, section: target};
}

function applyRoute(route) {
  current = route.current;
  lang = route.lang;
  section = route.section;
  state = 0;
}

function updateCourseFragment(replace) {
  const hash = routeHash();
  if (location.hash !== hash) {
    try {
      history[replace ? 'replaceState' : 'pushState'](null, '', hash);
    } catch (error) {
      if (replace) location.replace(hash);
      else location.hash = hash;
    }
  }
  $('sharePath').textContent = hash;
}

function selectCourseSection(next, replace) {
  section = next;
  updateCourseFragment(replace);
}

function restoreCoursePosition() {
  if (coursePosition.jump(section)) return;
  selectCourseSection('', true);
  coursePosition.jump('');
}

function syncRoute(replace = false) {
  updateCourseFragment(replace);
  $('shareLabel').textContent = tr('Link diretto alla lezione','Direct link to this lesson');
  $('copyLabel').textContent = tr('Condividi link','Share link');
  $('copyLink').title = tr('Copia un link con anteprima social','Copy a link with social preview');
  const readerLink = $('courseReaderLink');
  if (readerLink) {
    readerLink.href = lang + (location.protocol === 'file:' ? '/index.html' : '/') + '?open=0';
    readerLink.textContent = tr('Capitoli','Chapters');
  }
  $('shareFeedback').textContent = '';
  document.title = title(current) + ' · ' + tr('Epigenetica','Epigenetics');
}

function diagram5(j,k){const T=tr,L=(x,y,it,en,cls='sub')=>lab(x,y,T(it,en),cls);let g='';
if(j===0&&k===1){g=L(320,25,'Direzione e intensità','Direction and intensity','label')+line(70,245,575,245,C.grey,2);for(let i=0;i<3;i++){let x=120+175*i,h=[100,50,150][i];g+=rect(x-25,245-h,50,h,i===0?C.grey:i===1?C.off:C.dna)+lab(x,230-h,String(h),'label')+L(x,270,['Prima','Diminuisce','Aumenta'][i],['Before','Decreases','Increases'][i]);}return svgWrap(g,T('Esempio ipotetico di espressione','Hypothetical expression example'))}
if(j===0&&k===3){g=L(320,24,'Loop ≠ nodo ≠ superavvolgimento','Loop ≠ knot ≠ supercoiling','label')+path('M20 220 C75 210 130 225 145 190 C45 65 250 65 155 190 C170 210 185 220 205 220',C.dna,5)+L(110,260,'Loop di cromatina','Chromatin loop')+path('M235 220 C320 120 400 80 385 170 C370 245 245 245 255 145 C265 60 425 150 420 220',C.hist,5)+L(330,260,'Nodo schematico','Schematic knot')+path('M455 220 C575 195 485 165 575 140 C485 115 575 85 480 60',C.mark,5)+path('M575 220 C455 195 545 165 455 140 C545 115 455 85 550 60',C.dna,5)+L(520,260,'Superavvolgimento','Supercoiling');return svgWrap(g,T('Tre forme differenti di organizzazione','Three distinct forms of organization'))}
if(j===1){g=L(320,25,'Consegna, regolazione, verifica','Delivery, regulation, assessment','label')+circ(87,120,49,'#d7e9ff',C.dna)+helix(54,120,65)+lab(87,185,'AAV · OSK')+arr(145,120,220,120)+circ(292,120,58,'#e1d8f0',C.hist)+dna(253,118,78)+L(292,195,'Nucleo','Nucleus')+protein(292,61,'OSK',C.on,70)+arr(355,120,440,120)+circ(510,120,43,'#e7f1fc',C.dna)+path('M480 120 Q510 80 540 120 Q510 160 480 120',C.dna,3)+circ(510,120,9,C.dna)+L(510,185,'Funzione visiva','Visual function')+L(320,260,'Modello concettuale, non anatomia in scala','Conceptual model, not to scale');return svgWrap(g,T('Terapia mirata alla retina','Retina-targeted therapy'))}
if(j===2){g=L(320,22,'Tre regolatori + otto componenti','Three regulators + eight components','label');['OCT4','SOX2','KLF7'].forEach((x,i)=>g+=protein(120+200*i,70,x,C.hist,108));let names=['hTERT','GBA','BDNF','FGF21','FOXO3','PGC-1α','Klotho','IL-10'];names.forEach((x,i)=>g+=protein(85+155*(i%4),135+50*Math.floor(i/4),x,C.dna,114));g+=L(320,265,'Obiettivi distinti, efficacia combinata non dimostrata','Distinct targets; combined efficacy unproven');return svgWrap(g,T('Undici geni dichiarati','Eleven reported genes'))}
if(j===3){g=L(320,25,'Due percorsi ipoteticamente convergenti','Two potentially convergent paths','label')+protein(110,85,'OSK',C.hist,100)+arr(165,85,270,120)+circ(290,130,38,'#d7e9ff',C.dna)+L(290,132,'Rete','Network')+arr(335,130,470,130)+dna(480,125,110)+L(535,167,'Cromatina','Chromatin');g+=circ(92,185,13,C.mark)+circ(128,185,13,C.hist);g+=L(110,222,'Molecole','Molecules')+arr(150,185,255,150)+L(320,265,'Risultati simili non implicano meccanismi identici','Similar results do not imply identical mechanisms');return svgWrap(g,T('Confronto fra proteine e molecole','Comparing proteins and small molecules'))}
g=L(320,25,'Identità e regolazione','Identity and regulation','label')+protein(100,85,'A',C.dna,65)+protein(320,85,'B',C.hist,65)+protein(540,85,'C',C.mark,65)+arr(140,85,280,85)+arr(360,85,500,85)+arr(525,110,335,165)+arr(300,165,110,110)+gene(235,192,170,T('Geni funzionali','Functional genes'))+L(320,260,'Rete distribuita, non un identificatore unico','Distributed network, not a single ID');return svgWrap(g,T('Circuiti regolatori','Regulatory circuits'))}
function researchExtra(j,k){if(j===2&&k===2){let names=['hTERT','GBA','BDNF','FGF21','FOXO3','PGC-1α','Klotho','IL-10'],it=['Telomeri','Lisosomi','Plasticità neuronale','Metabolismo','Risposta allo stress','Biogenesi mitocondriale','Omeostasi','Infiammazione'],en=['Telomeres','Lysosomes','Neural plasticity','Metabolism','Stress response','Mitochondrial biogenesis','Homeostasis','Inflammation'];return `<div class="research-grid">${names.map((n,i)=>`<div><strong>${n}</strong>${tr(it[i],en[i])}</div>`).join('')}</div>`}return ''}
function directionControl5(){return `<div class="deep" id="directionControl5"><h3>${tr('Prova tu: direzione e intensità','Try it: direction and intensity')}</h3><label for="expressionSlider5">${tr('Espressione attuale del gene (unità arbitrarie)','Current gene expression (arbitrary units)')}</label><input id="expressionSlider5" type="range" min="25" max="200" value="60" style="width:100%;accent-color:var(--teal)"><div id="expressionResult5" aria-live="polite"></div><p class="small muted">${tr('Valori inventati: riferimento 100. Il grafico non rappresenta dati reali.','Invented values: reference 100. This is not experimental data.')}</p></div>`}
function bindDirection5(){let input=$('expressionSlider5');if(!input)return;const update=()=>{let n=Number(input.value),d=n-100,fc=n/100,lg=Math.log2(fc),sign=x=>x>0?'+'+x:String(x);$('expressionResult5').innerHTML=`<strong>${tr('Espressione','Expression')}: ${n}</strong> · ${tr('Variazione','Change')}: ${sign(d)}% · log₂ FC: ${sign(+lg.toFixed(2))}<div style="height:12px;background:var(--progress-bg);border-radius:6px;margin:9px 0"><div style="width:${n/2}%;height:100%;background:var(--accent-gradient);border-radius:6px"></div></div>${tr('Per tornare al riferimento:','To return to reference:')} ${d<0?tr('aumentare','increase'):d>0?tr('ridurre','decrease'):tr('nessuna variazione','no change')}`};input.oninput=update;update()}
function renderNew5(){let j=current-15,c=NEW5[j],l=lang==='it'?0:1;let h=`<div class="hero"><div class="kicker">${tr('Lezione','Lesson')} ${pad(current+1)} / ${lessonCount - 1}</div><h1>${esc(c.t[l])}</h1><p class="subtitle">${esc(c.sub[l])}</p><p class="research-date">${tr('Aggiornamento scientifico: 11 dicembre 2026 · Evidenze e ipotesi distinte','Scientific update: 11 December 2026 · Evidence and hypotheses distinguished')}</p><a href="#exercises">${tr('Vai agli esercizi ↓','Jump to exercises ↓')}</a></div>`;h+=firstStepsLead();c.sections.forEach((s,k)=>{h+=`<section class="panel lesson-body"><h2>${k+1}. ${esc(s[0][l])}</h2>${para(s[1][l])}${(k===0||j===0&&[1,3].includes(k)||j===2&&k===2)?`<figure class="inline-figure"><div class="canvas">${diagram5(j,k)}</div><button class="inline-zoom" aria-pressed="false">${tr('Ingrandisci schema','Enlarge diagram')}</button><figcaption>${tr('Schema didattico, non dati sperimentali','Educational diagram, not experimental data')}</figcaption></figure>`:''}${researchExtra(j,k)}${j===0&&k===1?directionControl5():''}<div class="deep"><h3>${tr('Approfondimento','In-depth')}</h3>${para(s[2][l])}</div></section>`});h+=`<section class="panel lesson-body"><h2>${tr('Fonti e verifica delle evidenze','Sources and evidence check')}</h2><p>${tr("Un comunicato aziendale può descrivere risultati preliminari. Per valutare benefici e rischi servono studi controllati e verifiche indipendenti. Queste informazioni hanno scopo didattico.","Company announcements may report preliminary findings. Assessing benefits and risks requires controlled studies and independent verification. This material is for educational purposes.")}</p><ul>${c.refs.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join('')}</ul></section>`+practiceMarkup()+``+bottom3()+footer3();$('content').innerHTML=h;bindQuiz3();bindDirection5();$('prev').onclick=()=>go(current-1);$('next').onclick=()=>go(current+1);$('next').disabled=current===lessonCount-2;$('complete').onclick=()=>{if(done.has(current))done.delete(current);else done.add(current);save();render()};save()}
function post5(){let el=$('content');if(!el)return;let found=new Set();let nodes=[...el.querySelectorAll('.lesson-body p, .lesson-body .deep p')];for(const p of nodes){if(p.closest('.concept-preview'))continue;const hits=TERMS5.filter(t=>t[2]>current&&!found.has(t[2]+t[4])&&new RegExp(t[lang==='it'?0:1],'i').test(p.textContent));if(!hits.length)continue;const aside=document.createElement('aside');aside.className='concept-preview';aside.innerHTML=`<h3>${tr('Prima di continuare · concetti in breve','Before you continue · concepts in brief')}</h3>`+hits.map(t=>{found.add(t[2]+t[4]);return `<p><strong>${esc(t[lang==='it'?3:4])}</strong> — ${esc(t[lang==='it'?5:6])} <button type="button" class="jumpterm" data-term-ch="${t[2]}">${tr('Lezione','Lesson')} ${pad(t[2]+1)} ↗</button></p>`}).join('');p.after(aside)}el.querySelectorAll('[data-term-ch]').forEach(b=>b.onclick=()=>go(+b.dataset.termCh));const jump=document.createElement('section');jump.className='chapter-bottom';jump.innerHTML=`<label for="chapterSelectBottom">${tr('Vai a un altro capitolo','Go to another chapter')}</label><select id="chapterSelectBottom">${$('chapterSelect').innerHTML}</select><button id="backTop5">${tr('↑ Torna in alto','↑ Back to top')}</button>`;let footer=el.querySelector('.footer');if([8,9,10,12,13,14].includes(current)){let more=document.createElement('section');more.className='chapter-bottom';more.innerHTML=`<strong>${tr('Domande collegate a questa lezione','Questions related to this lesson')}</strong><p>${tr('Approfondisci identità, pesi, direzione, intensità, osservatore, topologia ed effetti a cascata.','Explore identity, weighting, direction, intensity, the observer, topology and cascade effects.')}</p><button id="faqJump5">${tr('Lezione 16 · Domande e risposte','Lesson 16 · Questions and answers')} →</button>`;if(footer)footer.before(more);else el.append(more);$('faqJump5').onclick=()=>go(15)}if(footer)footer.before(jump);else el.append(jump);$('chapterSelectBottom').value=String(current);$('chapterSelectBottom').onchange=e=>go(+e.target.value);$('backTop5').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});}
const originalRender5=render;render=function(){if(current>=15){syncRoute();nav();renderNew5()}else originalRender5();post5()};

if (!savedStudy) mergeLegacyStudy(store);
let priorAnswer19 = savedStudy?.priorAnswer19;
if (!savedStudy?.quiz19v6 && Array.isArray(attempts[18]) && Number.isInteger(attempts[18][3])) {
  priorAnswer19 = attempts[18][3];
  attempts[18][3] = null;
}
const initialRoute = readRoute();
if (initialRoute) applyRoute(initialRoute);
else if (location.hash === '#exercises') section = 'exercises';
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
syncRoute(true);

function routeChanged() {
  const route = readRoute();
  if (!route) {
    if (location.hash === '#exercises') {
      selectCourseSection('exercises', true);
      restoreCoursePosition();
    } else if (location.hash !== '#lesson') {
      updateCourseFragment(true);
    }
    return;
  }
  if (current === route.current && lang === route.lang) {
    if (section === route.section && location.hash === routeHash()) return;
    selectCourseSection(route.section, true);
  } else {
    applyRoute(route);
    syncRoute(true);
    render();
  }
  restoreCoursePosition();
}
window.addEventListener('popstate',routeChanged);window.addEventListener('hashchange',routeChanged);
const readerPaths = ["","lesson-00-dna-fundamentals.html","lesson-01-histones-and-nucleosomes.html","lesson-02-dna-methylation.html","lesson-03-histone-acetylation.html","lesson-04-histone-methylation.html","lesson-05-histone-modifications.html","lesson-06-histone-variants.html","lesson-07-chromatin-organization.html","lesson-08-non-coding-rna.html","lesson-09-promoters-enhancers-silencers.html","lesson-10-transcription-factors.html","lesson-11-gene-regulation-and-cell-identity.html","lesson-12-epigenetic-inheritance.html","lesson-13-epigenetic-drift-and-aging.html","lesson-14-osk-reprogramming.html","lesson-15-sinclair-observer.html","lesson-16-gene-regulation-questions.html","lesson-17-er-100-and-vision.html","lesson-18-triple-helix-science-and-the-brain.html","lesson-19-chemical-reprogramming.html","lesson-20-crispr-and-genome-editing.html","lesson-21-genome-editing-and-cell-reprogramming.html"];
function socialShare12() {
  const url = new URL(lang + '/' + readerPaths[current + 2], location.protocol === 'file:' ? 'https://epigenetics.mondiversi.me/' : location.href);
  url.hash = routeHash();
  return url.href;
}
$('copyLink').onclick=async()=>{const url=socialShare12();let ok=false;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(url);ok=true}}catch(e){}if(!ok){const el=document.createElement('textarea');el.value=url;el.setAttribute('readonly','');el.style.position='fixed';el.style.left='-9999px';document.body.appendChild(el);el.select();try{ok=document.execCommand('copy')}catch(e){}el.remove()}if(ok){$('shareFeedback').textContent=tr('Link copiato negli appunti.','Link copied to clipboard.')}else{window.prompt(localization.lookup(lang,tr('Copia questo indirizzo:','Copy this address:')),url)}};
// In-page jumps must not overwrite the shareable route fragment.
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#exercises"],a[href="#lesson"]');if(!a)return;const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();
if (t.id === 'exercises') {
  selectCourseSection('exercises', false);
  restoreCoursePosition();
} else {
  t.scrollIntoView({block:'start'});
  t.focus({preventScroll:true});
}});


// Course content and interface are localized from static assets.
const localization = window.courseLocalization;
const translationStatus = document.createElement('p');
translationStatus.id = 'translationStatus';
translationStatus.setAttribute('role','status');
translationStatus.hidden = true;
$('content').before(translationStatus);

function localizeCourse() {
  const pack = window.EPI_PACKS[lang];
  const original = lang === 'it' || lang === 'en';
  localization.apply(lang);
  const hasLesson = Boolean(window.EPI_FIRST_STEPS[lang]);
  const complete = hasLesson && (original || Boolean(pack && window.EPI_COMPLETE.includes(lang)));
  $('content').lang = complete ? document.documentElement.lang : 'en';
  $('content').dir = complete ? '' : 'ltr';
  translationStatus.hidden = complete;
  translationStatus.lang = document.documentElement.lang;
  const message = languageInfo9[lang][8];
  if (!translationStatus.hidden && translationStatus.textContent !== message) {
    translationStatus.textContent = message;
  }
  const titleText = current === -2 ? studyCopy().name : localization.lookup(lang, title(current));
  document.title = current === -2 ? titleText + ' | Mondiversi' : titleText + ' · ' +
    localization.lookup(lang, tr('Epigenetica','Epigenetics'));
}

// Pin the selected chapter when navigation is rebuilt or localized.
// The reading pane has its own section and scroll restoration.
function preserveChapterIndex() {
  const panel = $('sidebar');
  if (!panel.clientHeight || !$('nav').childElementCount) return () => {};
  panel.style.overflowAnchor = 'none';
  const selector = '[data-ch="' + current + '"]';
  const old = panel.querySelector(selector);
  const top = panel.scrollTop;
  const y = old && old.getBoundingClientRect().top - panel.getBoundingClientRect().top;
  return () => {
    panel.scrollTop = top;
    const row = panel.querySelector(selector);
    if (row && old && y >= 0 && y < panel.clientHeight) {
      panel.scrollTop += row.getBoundingClientRect().top - panel.getBoundingClientRect().top - y;
    }
  };
}

const renderCourse = render;
let localeRevision = 0;
render = function () {
  const restoreIndex = preserveChapterIndex();
  const revision = ++localeRevision;
  const code = lang;
  if (current >= firstEditingChapter) {
    syncRoute();
    nav();
    renderEditingLesson();
  } else {
    renderCourse();
  }
  coursePosition.mount(true);
  window.courseIcons?.decorate($('content'), current);
  window.coursePhotos?.decorate($('content'), current, code);
  window.courseDiagram7?.attach($('content'), current + 1, code);
  localizeCourse();
  restoreIndex();
  const needsCore = !window.EPI_PACKS[code] && window.EPI_PACK_MANIFEST.includes(code);
  const needsFirstSteps = !window.EPI_FIRST_STEPS[code];
  if (needsCore || needsFirstSteps) {
    const core = needsCore ? localization.load(code) : Promise.resolve();
    const beginner = needsFirstSteps ? window.courseFirstSteps.load(code) : Promise.resolve(false);
    Promise.all([core, beginner]).then(([, lessonLoaded]) => {
      if (revision !== localeRevision) return;
      const pinned = coursePosition.pinnedSection();
      if (lessonLoaded) render();
      else localizeCourse();
      if (pinned && pinned === section) coursePosition.jump(pinned);
    });
  }
};

// Interactions can insert text after the lesson renders.
const localizationObserver = new MutationObserver(records => {
  if (records.some(record => !translationStatus.contains(record.target))) {
    localizeCourse();
  }
});
localizationObserver.observe($('content'), {subtree:true,childList:true,characterData:true});
localizationObserver.observe($('nav'), {subtree:true,childList:true,characterData:true});
localizationObserver.observe($('shareFeedback'), {subtree:true,childList:true,characterData:true});

// v10: settings are compact and independent of course translation packs.

let languagePreference10='auto';try{const p=localStorage.getItem('epigenetics-language');if(supportedLanguages.has(p))languagePreference10=p}catch(e){}
// v11: independent popovers with explicit LTR language rows and isolated RTL names.
const pickers11=['language','theme'];let openPicker11=null;
const themeIcons11={auto:'<path d="M11 7a5 5 0 0 0 0 10M11 3v1.5m0 15V21M3 12h1.5m.7-5.8 1.2 1.2m0 9.2-1.2 1.2"/><path d="M13.5 4.5a7.6 7.6 0 0 1 0 15c2.2-1.9 3.4-4.5 3.4-7.5s-1.2-5.6-3.4-7.5Z"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z"/>'};
function closePicker11(focus=false){if(!openPicker11)return;const k=openPicker11;openPicker11=null;$(k+'List11').hidden=true;$(k+'Trigger11').setAttribute('aria-expanded','false');if(focus)$(k+'Trigger11').focus()}
function fitPicker11(k){const list=$(k+'List11');if(list.hidden)return;list.style.transform='';const b=list.getBoundingClientRect();const dx=b.left<12?12-b.left:b.right>innerWidth-12?innerWidth-12-b.right:0;list.style.transform=`translateX(${dx}px)`;list.style.maxHeight=Math.max(100,Math.min(480,innerHeight-b.top-12))+'px'}
function open11(k,keyboard=false){if(openPicker11===k){closePicker11(keyboard);return}closePicker11();openPicker11=k;const list=$(k+'List11');list.hidden=false;$(k+'Trigger11').setAttribute('aria-expanded','true');fitPicker11(k);const sel=list.querySelector('[aria-selected=true]');if(sel){if(keyboard)sel.focus({preventScroll:true});if(sel.offsetTop<list.scrollTop||sel.offsetTop+sel.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,sel.offsetTop-8)}else if(keyboard)list.firstElementChild?.focus()}
function choose11(k,v){const select=$(k==='language'?'languageSelect':'themeSelect');closePicker11(true);select.value=v;select.dispatchEvent(new Event('change',{bubbles:true}));if(k==='theme')syncSettings11();closeMobileSettings11(true)}
function option11(k,value,name,code,chosen,rtl=false,icon=''){const b=document.createElement('button');b.type='button';b.className='picker-option11';b.setAttribute('role','option');b.setAttribute('aria-selected',String(chosen));b.tabIndex=-1;b.dataset.value=value;if(k==='language'){const nm=document.createElement('bdi');nm.className='language-name11';nm.dir=rtl?'rtl':'ltr';nm.lang=value==='auto'?lang:value;nm.textContent=name;const c=document.createElement('span');c.className='language-code11';c.dir='ltr';c.textContent=code;b.append(nm,c);if(value==='auto')b.classList.add('language-default11')}else{if(icon){const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('fill','none');sv.setAttribute('stroke','currentColor');sv.setAttribute('stroke-width','1.7');sv.setAttribute('stroke-linecap','round');sv.setAttribute('stroke-linejoin','round');sv.setAttribute('aria-hidden','true');sv.innerHTML=icon;b.append(sv)}const nm=document.createElement('bdi');nm.dir='auto';nm.textContent=name;b.append(nm)}b.onclick=()=>choose11(k,value);return b}
function syncSettings11(){const info=languageInfo9[lang]||languageInfo9.en,w=settingsWords10[lang]||settingsWords10.en,automatic=browserLanguage(),ls=$('languageSelect'),ts=$('themeSelect');$('mobileSettingsToggle11').setAttribute('aria-label',w[0]);$('mobileSettingsToggle11').title=w[0];$('languageMobileLabel11').textContent=w[1];$('languageMobileLabel11').dir='auto';$('themeMobileLabel11').textContent=w[3];$('themeMobileLabel11').dir='auto';const chosen=languagePreference10==='auto'&&lang===automatic?'auto':lang;ls.options[0].textContent=w[4]+' · '+automatic.toUpperCase();ls.value=chosen;ts.options[0].textContent='Auto';ts.options[1].textContent=info[4];ts.options[2].textContent=info[5];ts.value=window.epiTheme.get();$('languageFace11').textContent=lang.toUpperCase();$('themeFace11').textContent=ts.options[ts.selectedIndex].textContent;$('themeFace11').dir='auto';$('themeIcon11').innerHTML=themeIcons11[ts.value];for(const [k,label,sel] of [['language',w[1],ls],['theme',w[3],ts]]){const trigger=$(k+'Trigger11'),list=$(k+'List11');trigger.setAttribute('aria-label',label+': '+(k==='language'?languageInfo9[lang][0]:sel.options[sel.selectedIndex].textContent));trigger.title=trigger.getAttribute('aria-label');list.setAttribute('aria-label',label);list.replaceChildren();if(k==='language'){list.append(option11(k,'auto',w[4],automatic.toUpperCase(),chosen==='auto',['ar','he','fa'].includes(lang)));for(const code of supportedLanguages)list.append(option11(k,code,languageInfo9[code][0],code.toUpperCase(),chosen===code,['ar','he','fa'].includes(code)))}else{for(const opt of sel.options)list.append(option11(k,opt.value,opt.textContent,'',sel.value===opt.value,false,k==='theme'?themeIcons11[opt.value]:''))}}}
for(const k of pickers11){const trigger=$(k+'Trigger11'),list=$(k+'List11');trigger.addEventListener('click',()=>open11(k));trigger.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();if(openPicker11!==k)open11(k,true);else(list.querySelector('[aria-selected=true]')||list.firstElementChild)?.focus()}});list.addEventListener('keydown',e=>{const options=[...list.querySelectorAll('[role=option]')],i=options.indexOf(document.activeElement);if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();options[e.key==='Home'?0:e.key==='End'?options.length-1:e.key==='ArrowDown'?(i+1)%options.length:(i+options.length-1)%options.length]?.focus()}else if(e.key==='Escape'){e.preventDefault();closePicker11(true)}else if(e.key==='Tab'){closePicker11(true)}})}
document.addEventListener('click',e=>{if(openPicker11&&!e.target.closest('[data-picker11="'+openPicker11+'"]'))closePicker11()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openPicker11){e.preventDefault();closePicker11(true)}});window.addEventListener('resize',()=>{if(openPicker11)fitPicker11(openPicker11)});
$('languageSelect').onchange=e=>{const v=e.target.value;if(v!=='auto'&&!supportedLanguages.has(v))return;languagePreference10=v;try{localStorage.setItem('epigenetics-language',v)}catch(err){}lang=v==='auto'?browserLanguage():v;render();if(section)restoreCoursePosition()};

let mobileSettingsOpen11=false;
function mobileSettingsMode11(){return typeof window.matchMedia==='function' ? window.matchMedia('(max-width:720px)').matches : false}
function closeMobileSettings11(focus=false){
  if(!mobileSettingsOpen11)return;
  closePicker11();mobileSettingsOpen11=false;
  $('settings10').dataset.mobileOpen='false';
  $('mobileSettingsToggle11').setAttribute('aria-expanded','false');
  if(focus)$('mobileSettingsToggle11').focus();
}
function toggleMobileSettings11(){
  if(!mobileSettingsMode11())return;
  if(mobileSettingsOpen11){closeMobileSettings11(true);return;}
  mobileSettingsOpen11=true;$('settings10').dataset.mobileOpen='true';$('mobileSettingsToggle11').setAttribute('aria-expanded','true');
}
$('mobileSettingsToggle11').addEventListener('click',toggleMobileSettings11);
document.addEventListener('click',e=>{if(mobileSettingsOpen11&&!e.target.closest('#settings10,#mobileSettingsToggle11'))closeMobileSettings11(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileSettingsOpen11&&!openPicker11&&!e.defaultPrevented){e.preventDefault();closeMobileSettings11(true)}});
window.addEventListener('resize',()=>{if(!mobileSettingsMode11())closeMobileSettings11(false)});

const renderBefore11=render;render=function(){closePicker11();renderBefore11();syncSettings11()};

render();
restoreCoursePosition();
