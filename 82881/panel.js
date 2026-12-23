'use strict';
const repo='https://api.github.com/repos/legend-nitin-yadav/Portfolio';
let token='', sha='', entries=[], pending=new Map();
const $=s=>document.querySelector(s), status=$('#status');
const message=s=>status.textContent=s;
async function request(path, options={}) {
  const response=await fetch(repo+path,{...options,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28',...(options.headers||{})}});
  if(!response.ok){let detail='';try{detail=(await response.json()).message}catch{}throw Error(`GitHub ${response.status}: ${detail||response.statusText}`)}
  return response.json();
}
function encode(text){return btoa(String.fromCharCode(...new TextEncoder().encode(text)))}
function decode(text){return new TextDecoder().decode(Uint8Array.from(atob(text.replace(/\s/g,'')),c=>c.charCodeAt(0)))}
function category(id){return /^(brand|mark)/.test(id)?'Logos':/^(story|video|show)/.test(id)?'Thumbnails':'Posters'}
function imageFor(id){return artwork?.[id]||'/assets/'+id+'.webp'}
async function connect(){
 token=$('#token').value.trim(); if(!token){message('Enter your GitHub token to continue.');return}
 try{message('Connecting…');const file=await request('/contents/projects.js?ref=main');sha=file.sha;const text=decode(file.content);const start=text.indexOf('['),end=text.lastIndexOf('].filter');if(start<0||end<start)throw Error('Project format changed. No changes were made.');entries=Function('"use strict";return ('+text.slice(start,end+1)+')')();if(!Array.isArray(entries))throw Error('Invalid project data.');$('#token').value='';$('#login').hidden=true;$('#editor').hidden=false;render();message('Connected. Your changes are not published yet.')}catch(e){token='';message(e.message)}
}
function render(){const root=$('#projects');root.replaceChildren();entries.forEach((entry,i)=>{const node=$('#item').content.firstElementChild.cloneNode(true);const [id,title,audience,description,video]=entry;node.querySelector('h3').textContent=title||'New project';for(const [field,value] of Object.entries({title,audience,description,video:video||''}))node.querySelector('.'+field).value=value;node.querySelector('.category').value=category(id);node.querySelector('.preview').src=pending.has(id)?URL.createObjectURL(pending.get(id)):imageFor(id);node.querySelector('.note').textContent=artwork?.[id]?'This project uses your original artwork. Select a photo to replace it.':'';node.querySelector('.remove').onclick=()=>{if(confirm('Remove this project from the portfolio?')){entries.splice(i,1);pending.delete(id);render()}};node.querySelector('.photo').onchange=e=>{let f=e.target.files[0];if(!f)return;if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>3*1024*1024){message('Choose a JPG, PNG, or WebP image under 3 MB.');e.target.value='';return}const newId=({Posters:'print',Logos:'brand',Thumbnails:'story'}[node.querySelector('.category').value])+'-'+crypto.randomUUID();pending.delete(entry[0]);entry[0]=newId;entry[5]=false;pending.set(newId,f);node.querySelector('.preview').src=URL.createObjectURL(f)};for(const field of ['title','audience','description','video'])node.querySelector('.'+field).oninput=e=>{entry[{title:1,audience:2,description:3,video:4}[field]]=e.target.value;if(field==='title')node.querySelector('h3').textContent=e.target.value||'New project'};node.querySelector('.category').onchange=e=>{const prefix={Posters:'print',Logos:'brand',Thumbnails:'story'}[e.target.value];const newId=prefix+'-'+crypto.randomUUID();if(pending.has(id)){pending.set(newId,pending.get(id));pending.delete(id)}else{message('Changing category requires selecting the photo again.');entry[5]=true}entry[0]=newId;render()};root.append(node)})}
function add(){entries.push(['print-'+crypto.randomUUID(),'New project','','', '', true]);render()}
async function publish(){
 if(!entries.length){message('Keep at least one project in your portfolio.');return}
 if(entries.some(e=>!e[1].trim()||!e[3].trim()||e[5]||(e[4]&&!/^[\w-]{11}$/.test(e[4])))){message('Complete each title and description, choose a photo after changing category, and check any YouTube video ID.');return}
 if(entries.some(e=>e[1]==='New project'&&!pending.has(e[0]))){message('Choose an image for the new project.');return}
 $('#publish').disabled=true;
 try{
  const current=await request('/contents/projects.js?ref=main');if(current.sha!==sha)throw Error('Projects changed on GitHub since you connected. Refresh and reconnect before editing again.');
  for(const [id,file] of pending){message('Uploading '+file.name+'…');const bytes=new Uint8Array(await file.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));for(const folder of ['assets','mini'])await request('/contents/'+folder+'/'+id+'.webp',{method:'PUT',body:JSON.stringify({message:'Add portfolio image',content:btoa(binary),branch:'main'})});}
  message('Publishing portfolio…');const clean=entries.map(e=>e.slice(0,5));const output='// File, title, audience, rationale, optional source video\nconst designs = '+JSON.stringify(clean,null,2)+'.filter(([key]) => ![\'mark1\',\'mark2\',\'mark3\',\'art2\',\'art3\'].includes(key) || artwork[key]);\n';const result=await request('/contents/projects.js',{method:'PUT',body:JSON.stringify({message:'Update portfolio projects',content:encode(output),sha,branch:'main'})});sha=result.content.sha;pending.clear();message('Published to GitHub. Netlify will update your website shortly.');
 }catch(e){message('Could not finish publishing: '+e.message+' Your draft is still open in this tab.')}finally{$('#publish').disabled=false}
}
$('#connect').onclick=connect;$('#add').onclick=$('#add-bottom').onclick=add;$('#publish').onclick=publish;$('#disconnect').onclick=()=>{token='';entries=[];pending.clear();$('#editor').hidden=true;$('#login').hidden=false;message('Disconnected. Unpublished changes were discarded.')};
