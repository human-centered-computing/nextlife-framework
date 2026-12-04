'use strict';
const $ = id => document.getElementById(id);
let sessionId = '', restoreKey = '';
const message = text => { $('message').textContent = text; };
async function request(path, method='POST', body=null, extra={}) {
  const token = $('key').value;
  if (!token) throw Error('Enter the service token first.');
  const response = await fetch(path, {method, cache:'no-store',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',...extra},body:body?JSON.stringify(body):undefined});
  if(!response.ok) throw Error('Request failed ('+response.status+').');
  return response.json();
}
$('mask').addEventListener('click',async()=>{
  try {
    const text=$('raw').value;
    if (!text.trim()) throw Error('Add input text.');
    const manual_terms=$('manual').value.split('\n').map(s=>s.trim()).filter(Boolean);
    const body={text,manual_terms};
    if(sessionId){body.session_id=sessionId;body.restore_key=restoreKey;}
    const result=await request('/api/v1/mask','POST',body);
    sessionId=result.session_id;restoreKey=result.restore_key;$('masked').value=result.masked_text;
    message('Masked '+Object.values(result.counts).reduce((a,b)=>a+b,0)+' occurrences. Human review required before external transfer.');
  } catch(e){message(e.message);}
});
$('restore').addEventListener('click',async()=>{
  try{
    if(!sessionId)throw Error('Mask input first.');
    const result=await request('/api/v1/restore','POST',{text:$('response').value,session_id:sessionId,restore_key:restoreKey});
    $('restored').value=result.text;message('Restored '+result.restored_count+' occurrences. Unresolved tokens: '+result.unresolved_tokens.length+'.');
  }catch(e){message(e.message);}
});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('masked').value);message('Masked text copied.');}catch{message('Clipboard unavailable. Copy manually.');}});
$('clear').addEventListener('click',async()=>{
  try{if(sessionId)await request('/api/v1/sessions/'+encodeURIComponent(sessionId),'DELETE',null,{'X-NextShield-Session-Key':restoreKey});}catch{}
  sessionId='';restoreKey='';for(const id of ['raw','manual','masked','response','restored'])$(id).value='';message('Session cleared; vault expires automatically.');
});
