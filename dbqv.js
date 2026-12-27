function transcriptText(html) {
    transcriptTemplate.innerHTML = html;
    const holder = transcriptTemplate.content;
    for (const el of holder.querySelectorAll('img, area, input, noscript')) { /* Also remove noscript tags, used to print qv-specific messages */
        el.replaceWith(el.getAttribute('alt') || '');
    }
    for (const br of holder.querySelectorAll('br')) br.replaceWith('@@@NEW_LINE@@@');
    const text = holder.textContent || '';
    transcriptTemplate.innerHTML = '';
    return text.replace(/ /g, ' ');
}

function recordTranscriptDateAndTime() {
   QuestUI.transcript.write (`<br><b>DATE AND TIME:</b> ${new Date().toLocaleString(navigator.language,{timeZoneName:"short"})}`);
}

function replaceContinueBtnHTML(str = 'Continue...'){
  let el = document.getElementsByClassName('qv-continue')[0];
  el.innerHTML = str;
}

function setVegitasAngerBarColor (clr = 'white'){
  QuestUI.addText('<style>.qv-status-meter-fill { background-color: ' + clr + '; }</style>');
}

function clickSaveLoadButton(){
  document.querySelector('#cmdSave').click();
}

function printFailedMessage(){
  QuestUI.addText('Failed.<br/>');
}

function restoreFailed(){
  printFailedMessage();
  document.querySelector('.qv-command-input').removeEventListener('focus', restoreFailed);
}

function restoreCommandHelper (){
  clickSaveLoadButton();
  document.querySelector('.qv-command-input').addEventListener('focus', restoreFailed);
}

var kamehamehaColors = ['lightblue','white'];

function kamehamehaWave(){
  window.myCurrentBG = document.querySelector('[data-qv-part="output"]').style.background;
  let myBGFlash = setInterval(()=>{
      document.querySelector('[data-qv-part="output"]').style.background = kamehamehaColors[0];
      kamehamehaColors.push(kamehamehaColors.shift());
  }, 50);
  setTimeout(()=>{
      clearInterval(myBGFlash);
      document.querySelector('[data-qv-part="output"]').style.background = window.myCurrentBG;
  }, 500);
}

var explosionColors = ['gold','white'];

function finalExplosion(){
  window.myCurrentBG = document.querySelector('[data-qv-part="output"]').style.background;
  let myBGFlash = setInterval(()=>{
      document.querySelector('[data-qv-part="output"]').style.background = explosionColors[0];
      explosionColors.push(explosionColors.shift());
  }, 50);
  setTimeout(()=>{
      clearInterval(myBGFlash);
      document.querySelector('[data-qv-part="output"]').style.background = window.myCurrentBG;
  }, 500);
}

function onNarrowDeviceP (){
  if (document.querySelector('[data-qv-narrow]')) {
    ASLEvent('SetIsNarrowDevice','true');
  }
  else {
    ASLEvent('SetIsNarrowDevice','false');
  }
}

var divOutputBak = '';

function backupDivOutput(){
  divOutputBak = document.querySelector('qv-output').outerHTML; 
}

function restoreDivOutput(){
  if (divOutputBak !== '') {
    document.querySelector('qv-output').outerHTML = divOutputBak;
    divOutputBak = '';
    setTimeout (function(){
      document.querySelector('.qv-more').click();
    }, 500);
  }
}


function hideVivaHeader (boolie=true){
  if (boolie){
    document.querySelector('.qv-header').style.display = 'none';
  }
  else {
    document.querySelector('.qv-header').style.display = '';
  }
}

function disableHyperlinks (){
  document.querySelectorAll('a').forEach(el => {
    el.className += ' disabled';
  })
}