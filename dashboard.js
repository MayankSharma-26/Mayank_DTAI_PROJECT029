function createChartElement(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderCarbonOrbit(parts) {
  const get = id => document.getElementById(id);
  const total = parts.reduce((sum, part) => sum + part.val, 0);
  const colors = {Home:'#648453',Car:'#ca9d56',Flights:'#729da4',Diet:'#a07b88'};
  const ring = get('carbonRing');
  get('bars').replaceChildren();
  get('orbitStage').querySelectorAll('.satellite-path').forEach(path=>path.remove());
  get('orbitLabel').textContent='Annual footprint';
  let angle = 0;
  const segments = parts.map(part => {
    const startAngle = angle;
    angle += part.val/total*360;
    return colors[part.label] + ' ' + startAngle + 'deg ' + angle + 'deg';
  });
  ring.style.background = 'conic-gradient(' + segments.join(',') + ')';
  function select(index) {
    const part = parts[index];
    get('orbitAmount').textContent = part.val.toFixed(1) + ' t';
    get('orbitLabel').textContent = part.label + ' · ' + Math.round(part.val/total*100) + '%';
    get('bars').querySelectorAll('button').forEach((button,i) => button.setAttribute('aria-pressed', i === index));
  }
  parts.forEach((part,i) => {
    const share = part.val/total;
    const button = createChartElement('button', undefined,'category-bar');
    button.append(createChartElement('span',part.label),createChartElement('b',part.val.toFixed(1) + ' t'));
    const track = createChartElement('i'); track.style.setProperty('--width',share*100+'%'); track.style.setProperty('--tint', colors[part.label]);button.append(track);
    button.onclick = () => select(i);get('bars').append(button);
    const orbit = createChartElement('div',undefined,'satellite-path');
    orbit.style.setProperty('--angle',i*90+21+'deg');
    const dot = createChartElement('span');dot.style.background=colors[part.label];dot.style.width=(9+Math.sqrt(share)*17)+'px';orbit.append(dot);get('orbitStage').append(orbit);
  });
  get('orbitAmount').textContent = total.toFixed(1) + ' t';
  ring.onclick = event => {
    const box = ring.getBoundingClientRect();
    const turn = (Math.atan2(event.clientX-box.left-box.width/2, -(event.clientY-box.top-box.height/2))*180/Math.PI+360)%360;
    let cumulative = 0;
    const index = parts.findIndex(part => (cumulative += part.val/total*360) >= turn);
    select(index < 0 ? parts.length-1 : index);
  };
}

(() => {
  const get = id => document.getElementById(id);
  if (!get('welcomeTitle')) return;
  const profile = JSON.parse(localStorage.getItem('cf-session') || 'null');
  const key = 'cf-impact-' + (profile?.email || 'guest');
  const record = JSON.parse(localStorage.getItem(key) || 'null');
  if (profile) get('welcomeTitle').textContent = profile.name.split(' ')[0] + '’s impact';
  if (!record) return;
  get('emptyState').hidden = true;
  get('estimate').hidden = false;
  const parts = record.parts;
  const total = parts.reduce((sum, part) => sum + part.val, 0);

  const chosen = new Set(JSON.parse(localStorage.getItem(key + '-challenge') || '[]'));
  get('region').textContent = record.country + ' · annual estimate';
  get('reference').textContent = record.baseline ? 'Country reference in this model: ' + record.baseline + ' t per year.' : 'Based on your latest saved estimate.';
  get('leader').textContent = [...parts].sort((a,b) => b.val-a.val)[0].label + ' contributes the most to your footprint.';
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = performance.now();
  function count(now) {
    const fraction = motion ? Math.min(1, (now-start)/600) : 1;
    get('annual').textContent = (total*fraction).toFixed(1);
    if (fraction < 1) requestAnimationFrame(count);
  }
  requestAnimationFrame(count);
  renderCarbonOrbit(parts);
  const controls = [];
  const descriptions = {Home:'Lower household energy use',Car:'Drive fewer kilometres',Flights:'Reduce flight emissions',Diet:'Reduce food emissions'};
  function compare() {
    const savings = controls.reduce((sum,control) => sum + control.savings(), 0);
    const simulated = total - savings;
    const scale = Math.max(total,simulated);
    get('beforeBar').style.width = total/scale*100+'%';
    get('afterBar').style.width = simulated/scale*100+'%';
    const strongest = [...controls].sort((a,b)=>b.savings()-a.savings())[0];
    get('scenarioTip').textContent=strongest?.savings()>0 ? strongest.category+' contributes the largest saving in this scenario.' : 'Adjust a control to compare your two footprints.';
    get('scenario').textContent = (total-savings).toFixed(1);
    get('savings').textContent = Math.abs(savings).toFixed(2)+' t CO₂e '+(savings < 0 ? 'added' : 'saved')+' per year · '+Math.round(Math.abs(savings)/total*100)+'% '+(savings < 0 ? 'increase' : 'reduction');
  }
  parts.forEach(part => {
    const label = createChartElement('label',undefined,'scenario-field');
    const title = createChartElement('span',descriptions[part.label]);
    const output = createChartElement('b');
    const dietOptions = [['meat-heavy','Meat daily',2.5],['average','Mixed',1.9],['veg','Vegetarian',1.3],['vegan','Vegan',1]];
    const input = createChartElement(part.label === 'Diet' ? 'select' : 'input');
    let initial, savings, display;
    if (part.label === 'Diet') {
      title.textContent = 'Try a dietary pattern';
      for (const [,name,factor] of dietOptions) {
        const option = createChartElement('option',name);
        option.value = factor;
        input.append(option);
      }
      initial = part.val;
      savings = () => part.val - Number(input.value);
      display = () => '';
    } else {
      input.type = 'range';
      input.min = 0;
      const weeklyCar = part.label === 'Car' && Number.isFinite(record.carKmWeek);
      const annualFlights = part.label === 'Flights' && Number.isFinite(record.flightCount);
      if (weeklyCar || annualFlights) {
        title.textContent = weeklyCar ? 'Weekly car travel' : 'Flights per year';
        initial = weeklyCar ? record.carKmWeek : record.flightCount;
        input.max = initial;
        input.step = weeklyCar ? 10 : 1;
        savings = () => initial ? part.val * (1 - input.value / initial) : 0;
        display = () => input.value + (weeklyCar ? ' km' : ' flights');
      } else {
        initial = 0;
        input.max = 100;
        input.step = 5;
        savings = () => part.val * input.value / 100;
        display = () => input.value + '%';
      }
      input.disabled = part.val === 0;
    }
    input.value = initial;
    const render = () => { output.textContent = display(); compare(); };
    input.oninput = render;
    output.textContent = display();
    title.append(output);
    label.append(title,input);
    get('scenarioInputs').append(label);
    controls.push({input,initial,savings,category:part.label});
  });

  get('baselineTotal').textContent=total.toFixed(1);compare();
  get('resetScenario').onclick=()=>controls.forEach(({input,initial})=>{input.value=initial;input.oninput()});
  const tips={Home:'Check the biggest item on your energy bill and try one lighting, heating, or cooling adjustment.',Car:'Choose one weekly errand to combine with another trip, walk, or share a ride.',Flights:'Compare rail options before booking your next journey.',Diet:'Plan two meals around beans, lentils, or seasonal vegetables this week.'};
  function progress() {
    const selected = record.actions.filter(action => chosen.has(action.label)).length;
    get('progress').textContent = selected+' of '+record.actions.length+' actions chosen · '+Math.round(100+record.savings*100+selected*75)+' carbon points';
  }
  record.actions.forEach(action=>{
    const label=createChartElement('label',undefined,'plan-item');const check=createChartElement('input');check.type='checkbox';check.checked=chosen.has(action.label);
    const body=createChartElement('span');body.append(createChartElement('small',action.label+' · '+(action.label==='Flights'?'Planning ahead':'Everyday change')),createChartElement('strong',action.title),createChartElement('span',tips[action.label]),createChartElement('b','Estimated opportunity · '+action.impact.toFixed(1)+' t CO₂e/year'));
    check.onchange=()=>{if(check.checked)chosen.add(action.label);else chosen.delete(action.label);localStorage.setItem(key+'-challenge',JSON.stringify([...chosen]));progress()};
    label.append(check,body);get('plan').append(label);
  });progress();
  if (location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();