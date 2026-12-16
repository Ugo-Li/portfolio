import { useState } from "react";
import { tpGroups } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

const examples = {
  algorithmique: [
    ['Diviseurs', 'const n = Number(input.trim() || 12);\nconst divisors = [];\nfor (let i = 1; i <= n; i++) if (n % i === 0) divisors.push(i);\nconsole.log(`Diviseurs de ${n} : ${divisors.join(", ")}`);', '12'],
    ['Équations du premier et du second degré', 'const [a, b, c] = input.trim().split(/\\s+/).map(Number);\nif (a === 0) console.log(b === 0 ? "Identité" : `x = ${-c / b}`);\nelse { const d = b*b - 4*a*c; if (d < 0) console.log("Aucune solution réelle"); else if (d === 0) console.log(`x = ${-b/(2*a)}`); else console.log(`x1 = ${(-b-Math.sqrt(d))/(2*a)}, x2 = ${(-b+Math.sqrt(d))/(2*a)}`); }', '1 -3 2'],
    ['Moyenne de notes', 'const notes = input.trim().split(/\\s+/).map(Number);\nconsole.log(`Moyenne : ${(notes.reduce((a,b) => a+b, 0) / notes.length).toFixed(2)}`);', '15 12 18'],
    ['Occurrences dans un tableau', 'const [value, ...numbers] = input.trim().split(/\\s+/).map(Number);\nconsole.log(`Occurrences de ${value} : ${numbers.filter(n => n === value).length}`);', '3 1 3 5 3 2 3 7 8 3 0'],
    ['Pair ou impair', 'const n = Number(input.trim() || 7);\nconsole.log(`${n} est ${n % 2 === 0 ? "pair" : "impair"}`);', '7'],
    ['Statistiques de prix', 'const p = input.trim().split(/\\s+/).map(Number);\nconst min = Math.min(...p), max = Math.max(...p);\nconsole.log(`Min : ${min}\\nMax : ${max}\\nMoyenne : ${(p.reduce((a,b)=>a+b,0)/p.length).toFixed(2)}\\nMoyenne des extrêmes : ${((min+max)/2).toFixed(2)}`);', '12 8 15 9 20 11 7 16 14 10'],
    ['Table de multiplication', 'const n = Number(input.trim() || 5);\nfor (let i = 1; i <= 10; i++) console.log(`${n} x ${i} = ${n*i}`);', '5'],
  ],
  cpp: [
    '#include <iostream>\nusing namespace std;\nint main(){ int n=12; cout << "Diviseurs de " << n << " :"; for(int i=1;i<=n;i++) if(n%i==0) cout << " " << i; cout << "\\nTable de " << n << " :\\n"; for(int i=1;i<=10;i++) cout << n << " x " << i << " = " << n*i << "\\n"; }',
    '#include <iostream>\n#include <cmath>\nusing namespace std;\nint main(){ double a=1,b=-3,c=2,d=b*b-4*a*c; if(d<0) cout << "Aucune solution réelle\\n"; else if(d==0) cout << "x = " << -b/(2*a) << "\\n"; else cout << "x1 = " << (-b-sqrt(d))/(2*a) << ", x2 = " << (-b+sqrt(d))/(2*a) << "\\n"; }',
    '#include <iostream>\nusing namespace std;\nint main(){ double a=15,b=12,c=18; cout << "Moyenne : " << (a+b+c)/3 << "\\n"; int n=7; cout << n << " est " << (n%2==0?"pair":"impair") << "\\n"; }',
    '#include <iostream>\nusing namespace std;\nint main(){ int i=2; while(i<=20){ cout << i << (i<20?" ":"\\n"); i+=2; } }',
    '#include <iostream>\n#include <algorithm>\nusing namespace std;\nint main(){ double p[]={12,8,15,9,20,11,7,16,14,10},sum=0; for(double x:p)sum+=x; auto mm=minmax_element(begin(p),end(p)); cout << "Min : " << *mm.first << "\\nMax : " << *mm.second << "\\nMoyenne : " << sum/10 << "\\nMoyenne des extrêmes : " << (*mm.first+*mm.second)/2 << "\\n"; }',
  ],
  php: [
    '<?php\n$a=1; $b=-3; $c=2; $d=$b*$b-4*$a*$c;\nif($a==0) echo $b==0 ? "Identité\\n" : "x = ".(-$c/$b)."\\n";\nelseif($d<0) echo "Aucune solution réelle\\n";\nelseif($d==0) echo "x = ".(-$b/(2*$a))."\\n";\nelse echo "x1 = ".(-$b-sqrt($d))/(2*$a).", x2 = ".(-$b+sqrt($d))/(2*$a)."\\n";\n?>',
    '<?php\n$notes=[15,12,18]; echo "Moyenne : ".number_format(array_sum($notes)/count($notes),2)."\\n";\n?>',
    '<?php\n$heures=2; $minutes=30; $secondes=15;\n$total=$heures*3600+$minutes*60+$secondes; echo "$heures h $minutes min $secondes s = $total secondes\\n";\n?>',
    '<?php\n$valeur=3; $tableau=[1,3,5,3,2,3,7,8,3,0]; $n=0;\nforeach($tableau as $x) if($x===$valeur) $n++;\necho "Occurrences de $valeur : $n\\n"; $pair=8; echo "$pair est ".($pair%2===0?"pair":"impair")."\\n";\n?>',
    '<?php\n$prix=[12,8,15,9,20,11,7,16,14,10]; $min=min($prix); $max=max($prix);\necho "Min : $min\\nMax : $max\\nMoyenne : ".number_format(array_sum($prix)/count($prix),2)."\\nMoyenne des extrêmes : ".(($min+$max)/2)."\\n";\n$longueur=5; $largeur=3; echo "Rectangle : aire ".($longueur*$largeur).", périmètre ".(2*($longueur+$largeur))."\\n";\n?>',
  ],
};
const inputDefaults = { algorithmique: ['12','1 -3 2','15 12 18','3 1 3 5 3 2 3 7 8 3 0','7','12 8 15 9 20 11 7 16 14 10','5'], cpp: Array(5).fill(''), php: Array(5).fill('') };

function CodeExample({ language, code, defaultInput }) {
 const [source, setSource] = useState(code);
 const [stdin, setStdin] = useState(defaultInput);
 const [output, setOutput] = useState('');
 const [busy, setBusy] = useState(false);
 const [copied, setCopied] = useState(false);
 const copy = async () => { try { await navigator.clipboard.writeText(source); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { setOutput('Copie impossible : autorisez l’accès au presse-papiers.'); } };
 const run = async () => {
  setBusy(true); setOutput('Exécution en cours…');
  try {
   if (language === 'algorithmique') {
    const workerCode = `self.onmessage=({data})=>{let out='';const console={log:(...v)=>out+=v.join(' ')+'\\n'};const input=data.input;try{${source} self.postMessage(out||'(aucune sortie)')}catch(e){self.postMessage('Erreur : '+e.message)}}`;
    const url = URL.createObjectURL(new Blob([workerCode], {type:'text/javascript'})); const worker = new Worker(url);
    const result = await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{worker.terminate();reject(new Error('Temps limite dépassé (2 s).'))},2000);worker.onmessage=e=>{clearTimeout(timer);resolve(e.data)};worker.onerror=e=>{clearTimeout(timer);reject(new Error(e.message))};worker.postMessage({input:stdin})}); worker.terminate(); URL.revokeObjectURL(url); setOutput(result);
   } else {
    const endpoint = language === 'cpp' ? 'https://godbolt.org/api/compiler/g151/compile' : 'https://wandbox.org/api/compile.json';
    const payload = language === 'cpp' ? {source,options:{userArguments:'',compilerOptions:{executorRequest:true},filters:{execute:true},executeParameters:{args:[],stdin}},lang:'c++',allowStoreCodeDebug:false} : {compiler:'php-8.3.12',code:source,stdin};
    const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}); if(!response.ok) throw new Error(`Service indisponible (${response.status}).`);
    const data = language === 'cpp' ? await response.text() : await response.json();
    if(language==='cpp') { const match=data.match(/# Standard out:\\n([\\s\\S]*?)(?:\\n# Standard error:|\\n# Execution time:|$)/); const err=data.match(/# Standard error:\\n([\\s\\S]*?)(?:\\n# Execution time:|$)/); setOutput(match?.[1]?.trimEnd() || (err?.[1]?.trim() ? `Erreur de compilation/exécution :\\n${err[1].trim()}` : data.includes('exit code 0')?'(aucune sortie)':'Échec : '+data.slice(-500))); }
    else setOutput(data.program_output || data.program_error || data.compiler_error || `Terminé (code ${data.status}).`);
   }
  } catch(error) { setOutput(`Erreur : ${error.message}`); } finally { setBusy(false); }
 };
 return <div className="mt-4 overflow-hidden rounded-lg border border-slate-700 bg-[#0b1220] text-slate-100">
  <div className="flex items-center justify-between gap-2 border-b border-slate-700 px-3 py-2"><span className="font-mono text-xs text-slate-300">{language==='algorithmique'?'JavaScript (équivalent)':language==='cpp'?'C++ · GCC 15.1':'PHP 8.3'}</span><div className="flex gap-2"><button type="button" onClick={copy} className="rounded border border-slate-600 px-2.5 py-1 text-xs text-slate-100 hover:bg-slate-700">{copied?'Copié !':'Copier'}</button><button type="button" onClick={run} disabled={busy} className="rounded bg-electric px-2.5 py-1 text-xs font-semibold text-white disabled:opacity-60">{busy?'Exécution…':'Exécuter'}</button></div></div>
  {language!=='algorithmique' && <label className="block border-b border-slate-700 px-3 py-2 text-xs text-slate-300">Entrée standard (stdin)<input aria-label="Entrée standard" value={stdin} onChange={e=>setStdin(e.target.value)} placeholder="Aucune entrée requise" className="mt-1 w-full rounded border border-slate-600 bg-[#111c2c] px-2 py-1.5 font-mono text-xs text-white placeholder:text-slate-500" /></label>}
  <textarea aria-label={`Code ${language}`} spellCheck="false" value={source} onChange={e=>setSource(e.target.value)} className="block min-h-40 w-full resize-y bg-[#0b1220] p-3 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:ring-1 focus:ring-electric" />
  <div className="border-t border-slate-700 px-3 py-2"><p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">Terminal — sortie standard</p><pre aria-live="polite" className="min-h-8 whitespace-pre-wrap break-words font-mono text-xs text-emerald-300">{output || 'Cliquez sur Exécuter pour lancer le programme.'}</pre></div>
 </div>;
}
export default function TPs() {
 return <Section id="tp" index={9} label="Travaux pratiques" title="Apprendre en pratiquant" intro="Une sélection de travaux réalisés pendant ma formation, présentés par langage et par notions travaillées." tone="white"><div className="space-y-12">{tpGroups.map((group,gi)=><div key={group.id}><Reveal className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-electric">{String(gi+1).padStart(2,'0')} / {group.language}</p><h3 className="mt-1 text-2xl font-bold text-night dark:text-paper">{group.title}</h3></div><span className="font-mono text-xs text-muted dark:text-slate-300">{group.items.length} thèmes</span></Reveal><div className="grid gap-4 md:grid-cols-2">{group.items.map((item,i)=><Reveal key={item.title} delay={i*45} className="rounded-xl border border-line dark:border-slate-700 bg-paper dark:bg-night p-5 transition-shadow hover:shadow-lg"><h4 className="font-bold text-night dark:text-paper">{item.title}</h4><p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-300">{item.description}</p><div className="mt-4 flex flex-wrap gap-1.5">{item.notions.map(notion=><Tag key={notion} tone="violet">{notion}</Tag>)}</div><CodeExample language={group.id} code={examples[group.id][i]} defaultInput={inputDefaults[group.id][i]} /></Reveal>)}</div></div>)}</div></Section>;
}
