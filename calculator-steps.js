(() => {
  const steps = [
    ['dietPills','Food','What’s usually on your plate?','Choose the pattern that best describes a typical week.','food','Each pattern has a fixed annual factor, ranging from 1.0 to 2.5 tonnes CO₂e.'],
    ['country','Home','Where do you live?','Choose the country for your bill currency and comparison value.','home','The model uses one energy coefficient across currencies. Cross-country comparisons are approximate.'],
    ['household','Home','Who shares your home?','Count yourself and everyone who shares your household energy bill.','home','TRACE divides annual household energy emissions by this number.'],
    ['energy','Energy','What’s your monthly energy bill?','Use a typical month’s bill for your whole household.','energy','TRACE multiplies your monthly bill by 12, divides by household size, and applies the energy coefficient and seasonal adjustment.'],
    ['seasonPills','Energy','Which season fits that bill?','Choose the season your energy bill represents.','sun','Summer, monsoon, winter and mild seasons have different energy and car multipliers in the model.'],
    ['car','Transport','How far do you drive each week?','Add up your regular trips in kilometres. Choose zero if you don’t travel by car.','car','The car estimate uses 52 weeks, 0.19 kg CO₂e per kilometre, and the selected seasonal adjustment.'],
    ['flights','Travel','How many flights in a year?','Use your typical annual flight count.','plane','Each flight adds 0.9 tonnes CO₂e in this model. Distance and cabin class are outside the estimate.']
  ];
  const byId = id => document.getElementById(id);
  const session = JSON.parse(localStorage.getItem('cf-session') || 'null');
  const draftKey = 'trace-quiz-v1-' + (session?.email || 'guest');
  let saved;
  try { saved = JSON.parse(localStorage.getItem(draftKey) || '{}') || {}; } catch { saved = {}; }
  let current = Number.isInteger(saved.step) ? Math.max(0,Math.min(steps.length-1,saved.step)) : 0;
  const art = key => '<svg aria-hidden="true" viewBox="0 0 96 96"><use href="#art-'+key+'"/></svg>';
  const visualChoices = {'meat-heavy':'steak',average:'food',veg:'veg',vegan:'trees',summer:'sun',monsoon:'monsoon',winter:'winter',autumn:'trees'};
  document.querySelectorAll('#dietPills button,#seasonPills button').forEach(button=>{const name=button.textContent.replace(/^[^\p{L}]+/u,'');button.innerHTML=art(visualChoices[button.dataset.val]);button.append(name);});
  const country = byId('country');
  const choices = document.createElement('div');
  choices.className = 'pillrow country-choices';
  for (const option of country.options) {
    const button = document.createElement('button');
    button.type = 'button';button.className = 'pill';button.textContent = option.text;
    button.dataset.country = option.value;
    button.onclick = () => {country.value = option.value;country.dispatchEvent(new Event('change',{bubbles:true}));};
    choices.append(button);
  }
  country.after(choices);country.hidden=true;
  steps.forEach(([id]) => {
    const control=byId(id);
    const label=control.closest('.field').querySelector('label');
    if(control.matches('input,select')) label.htmlFor=id;
    if(saved.answers && Object.hasOwn(saved.answers,id)){
      const value=saved.answers[id];
      if(control.matches('input,select')){
        if(control!==country || [...country.options].some(option=>option.value===value)) control.value=value;
        control.dispatchEvent(new Event(control===country?'change':'input',{bubbles:true}));
      }else [...control.querySelectorAll('button')].find(button=>button.dataset.val===value)?.click();
    }
  });
  const progress=byId('stepProgress');progress.max=steps.length;
  const exact=byId('exactInput');
  function valueOf(id){
    const control=byId(id);
    return control.matches('input,select') ? control.value : control.querySelector('.active').dataset.val;
  }
  function save(){
    localStorage.setItem(draftKey,JSON.stringify({step:current,answers:Object.fromEntries(steps.map(([id])=>[id,valueOf(id)]))}));
  }
  function sync(){
    const [id,,,,illustration]=steps[current];
    const control=byId(id);
    choices.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.country===country.value));
    document.querySelectorAll('#dietPills button,#seasonPills button').forEach(button=>button.setAttribute('aria-pressed',button.classList.contains('active')));
    let icons=[illustration];
    if(id==='household') icons=Array(Number(control.value)).fill('home');
    if(id==='seasonPills'||id==='dietPills') icons=[visualChoices[valueOf(id)]];
    byId('quizSubject').setAttribute('href','#art-'+icons[0]);
    if(control.type==='range'){
      exact.value=control.value;
      if(id!=='household' && +control.value>0)icons=Array(1+Math.round((control.value-control.min)/(control.max-control.min)*3)).fill(illustration);
      if((id==='car'||id==='flights')&&+control.value===0)icons=['trees'];
    }
    byId('quizObjects').innerHTML=icons.map(art).join('');
    byId('answerCaption').textContent=control.type==='range'?control.closest('.field').querySelector('.val').textContent:control===country?country.selectedOptions[0].text:control.querySelector('.active').textContent.replace(/^[^\p{L}]+/u,'');
  }
  function render(focus){
    const [id,category,title,help,illustration,note]=steps[current];
    const control=byId(id);
    byId('stepCount').textContent=category+'  /  '+(current+1)+' of '+steps.length;
    progress.value=current+1;byId('stepTitle').textContent=title;byId('stepHelp').textContent=help;
    byId('questionNote').textContent=note;byId('questionDetails').open=false;
    byId('exactField').hidden=control.type!=='range';
    if(control.type==='range'){
      for(const prop of ['min','max','step'])exact[prop]=control[prop];
      byId('exactLabel').textContent=({household:'People',energy:'Monthly bill ('+currency[country.value]+')',car:'Kilometres per week',flights:'Flights per year'})[id];
    }
    steps.forEach(([field],i)=>byId(field).closest('.field').hidden=i!==current);
    byId('quizScene').dataset.category=illustration;
    byId('quizSubject').setAttribute('href','#art-'+illustration);
    byId('prevStep').hidden=current===0;byId('nextStep').hidden=current===steps.length-1;byId('calcBtn').hidden=current!==steps.length-1;
    if(focus)byId('stepTitle').focus();sync();
  }
  const form=document.querySelector('.calc');
  for(const type of ['input','change','click'])form.addEventListener(type,event=>{
    if(event.target.closest('.field')){sync();save();}
  });
  exact.oninput=()=>{if(!exact.value||!exact.validity.valid)return;const control=byId(steps[current][0]);control.value=exact.value;control.dispatchEvent(new Event('input',{bubbles:true}));};
  function advance(delta){if(!byId('exactField').hidden && !exact.reportValidity())return;current+=delta;render(true);save();}
  byId('nextStep').onclick=()=>advance(1);byId('prevStep').onclick=()=>advance(-1);
  byId('calcBtn').addEventListener('click',event=>{
    if(!exact.reportValidity()){event.stopImmediatePropagation();return;}
    localStorage.removeItem(draftKey);byId('quizStatus').textContent='Complete · Your estimate is ready';progress.value=steps.length;
  },true);
  render(false);
})();