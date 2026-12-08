const byId=id=>document.getElementById(id);
function sendMessage(inputId,feedbackId){
  const input=byId(inputId),feedback=byId(feedbackId),value=input.value.trim();
  if(!value){feedback.textContent='Please type a message first.';input.focus();return;}
  feedback.textContent=`Message ready to send: “${value}”`;
  input.value='';input.focus();
}
document.querySelectorAll('[data-send]').forEach(button=>{
  button.addEventListener('click',()=>sendMessage(button.dataset.send,button.dataset.send==='basicMessage'?'basicFeedback':'premiumFeedback'));
});
['basicMessage','premiumMessage'].forEach(id=>{
  byId(id).addEventListener('keydown',event=>{
    if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendMessage(id,id==='basicMessage'?'basicFeedback':'premiumFeedback');}
  });
});
document.querySelectorAll('[data-file]').forEach(button=>{
  button.addEventListener('click',()=>byId(button.dataset.file).click());
});
['basicFile','premiumFile','cameraFile'].forEach(id=>{
  byId(id).addEventListener('change',event=>{
    const file=event.target.files[0];if(!file)return;
    const target=id==='basicFile'?'basicFeedback':'premiumFeedback';
    byId(target).textContent=`Selected: ${file.name}`;
  });
});
document.querySelectorAll('[data-emoji]').forEach(button=>{
  button.addEventListener('click',()=>{
    const type=button.dataset.emoji,picker=byId(type+'EmojiPicker');
    picker.hidden=!picker.hidden;
  });
});
document.querySelectorAll('.emoji-popover').forEach(picker=>{
  picker.addEventListener('click',event=>{
    const emoji=event.target.textContent.trim();if(!emoji)return;
    const isBasic=picker.id.startsWith('basic');
    const input=byId(isBasic?'basicMessage':'premiumMessage');
    input.value+=emoji;input.focus();
  });
});
byId('moreButton').addEventListener('click',()=>byId('premiumFile').click());
byId('cameraButton').addEventListener('click',()=>byId('cameraFile').click());
let recorder=null,stream=null,chunks=[];
byId('voiceButton').addEventListener('click',async()=>{
  const button=byId('voiceButton'),feedback=byId('voiceFeedback');
  if(recorder&&recorder.state==='recording'){recorder.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){feedback.textContent='Voice recording is not supported in this browser.';return;}
  try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    recorder=new MediaRecorder(stream);chunks=[];
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    recorder.onstop=()=>{
      const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});
      feedback.textContent=`Voice recording captured (${Math.max(1,Math.round(blob.size/1024))} KB).`;
      stream.getTracks().forEach(track=>track.stop());stream=null;
      button.classList.remove('recording');button.setAttribute('aria-label','Start voice recording');
    };
    recorder.start();button.classList.add('recording');button.setAttribute('aria-label','Stop voice recording');
    feedback.textContent='Recording… click the microphone again to stop.';
  }catch(error){feedback.textContent='Microphone permission was not granted.';}
});
