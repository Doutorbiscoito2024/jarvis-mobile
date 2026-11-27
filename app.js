const chat=document.querySelector('#chat'),form=document.querySelector('#form'),input=document.querySelector('#prompt'),state=document.querySelector('#state');
let voice=true;
function say(text){if(!voice||!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';speechSynthesis.speak(u)}
function add(text,who){const d=document.createElement('div');d.className='msg '+who;d.textContent=text;chat.appendChild(d);chat.scrollTop=chat.scrollHeight}
function calculate(s){
 const expr=s.replace(/quanto é|calcule|calcular|resolva|por favor/gi,'').replace(/mais/gi,'+').replace(/menos/gi,'-').replace(/vezes|multiplicado por/gi,'*').replace(/dividido por/gi,'/').replace(/x/gi,'*').trim();
 if(!/^[\d\s.+*/()%\-]+$/.test(expr))return null;
 try{if(!expr||/[+\-*/.]$/.test(expr))return null;const result=Function('"use strict";return ('+expr+')')();return Number.isFinite(result)?String(result):null}catch{return null}
}
function respond(raw){
 const s=raw.trim(),low=s.toLowerCase();if(!s)return;
 add(s,'user');let answer='';
 const math=calculate(low);
 if(math!==null)answer='O resultado é '+math+'.';
 else if(/^(oi|olá|ola|bom dia|boa tarde|boa noite)\b/.test(low))answer='Olá. Estou operacional. Como posso ajudar?';
 else if(low.includes('que horas'))answer='Agora são '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})+'.';
 else if(low.includes('que dia')||low.includes('data de hoje'))answer='Hoje é '+new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'.';
 else if(low.includes('abrir whatsapp')){answer='Vou tentar abrir o WhatsApp.';window.location.href='https://wa.me/';}
 else if(low.includes('abrir youtube')){answer='Vou abrir o YouTube.';window.open('https://m.youtube.com/','_blank','noopener');}
 else if(low.includes('abrir google')){answer='Vou abrir o Google.';window.open('https://www.google.com/','_blank','noopener');}
 else if(low.includes('ajuda')||low.includes('comandos'))answer='Comandos disponíveis: fazer cálculos (ex.: 12 vezes 8), perguntar a hora ou a data, abrir WhatsApp, abrir YouTube e abrir Google. Perguntas gerais ainda precisam de uma IA conectada.';
 else answer='Ainda não tenho uma IA generativa conectada, então não vou inventar uma resposta. Nesta versão posso fazer cálculos, informar hora e data e abrir alguns aplicativos/sites. A próxima etapa é integrar um serviço de IA permitido e configurado com segurança.';
 add(answer,'bot');say(answer);state.textContent='RESPOSTA GERADA';
}
form.addEventListener('submit',e=>{e.preventDefault();respond(input.value);input.value='';});
document.querySelector('#speak').onclick=()=>{voice=!voice;document.querySelector('#speak').textContent=voice?'🔊 VOZ: LIGADA':'🔇 VOZ: DESLIGADA';if(!voice)speechSynthesis?.cancel()};
document.querySelector('#clear').onclick=()=>{chat.innerHTML='';add('Histórico desta sessão limpo.','bot')};
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
document.querySelector('#mic').onclick=()=>{
 if(!SpeechRecognition){add('Reconhecimento de voz não disponível neste navegador. Tente abrir pelo Chrome e verificar a permissão do microfone.','bot');return}
 const rec=new SpeechRecognition();rec.lang='pt-BR';rec.interimResults=false;rec.maxAlternatives=1;
 state.textContent='OUVINDO...';rec.onresult=e=>{input.value=e.results[0][0].transcript;respond(input.value);input.value=''};rec.onerror=e=>add('Falha no microfone: '+e.error,'bot');rec.onend=()=>state.textContent='SISTEMA PRONTO';rec.start();
};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
