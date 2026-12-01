(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const canvas = get('earth');
  const context = canvas.getContext('2d');
  const select = get('country');
  const countries = carbonAtlas.countries;
  const views = new Map();
  let mapped, lookup;
  function useBoundaryView(key) {
    if (!views.has(key)) {
      const places = countries.map(country => {
        const changed = key === 'india' && Object.hasOwn(indiaBoundaryView,country.code);
        const geometry = changed ? indiaBoundaryView[country.code] : country.geometry;
        return {...country, geometry, bounds: geometry ? d3.geoBounds(geometry) : null};
      });
      views.set(key,{mapped:places.filter(p=>p.geometry),lookup:new Map(places.map(p=>[p.code,p]))});
    }
    ({mapped,lookup}=views.get(key));
  }
  const boundary = get('boundary');
  useBoundaryView(boundary.value);
  for (const c of [...countries].sort((a,b)=>a.name.localeCompare(b.name))) select.add(new Option(c.name,c.code));
  const rad = Math.PI/180;
  const clamp = (x,min,max) => Math.max(min,Math.min(x,max));
  const format = new Intl.NumberFormat('en',{maximumFractionDigits:2});
  const projection = d3.geoOrthographic().clipAngle(90);
  const outline = d3.geoPath(projection,context);
  const terrain = document.createElement('canvas');
  const terrainContext = terrain.getContext('2d');
  let pixels, textureWidth, textureHeight, radius, width, height;
  let lon=65, lat=20, zoom=1, pinned=lookup.get('IND'), active;
  let frame=0, redrawSurface=true;

  function show(country) {
    if (country===active) return;
    active=country;
    select.value=country?.code||'';
    get('name').textContent=country?.name||'Explore the Earth';
    get('year').textContent=carbonAtlas.year+' / Annual emissions';
    get('measures').hidden=!country;
    if(country){
      const mt=country.total;
      get('total').textContent=mt===null?'Data unavailable':mt>=1000?format.format(mt/1000)+' Gt CO₂':mt>=1?format.format(mt)+' Mt CO₂':format.format(mt*1e6)+' t CO₂';
      get('person').textContent=country.person===null?'Data unavailable':format.format(country.person)+' t CO₂';
    }
    get('status').textContent=!country?'Hover, tap, or choose a country.':!country.geometry?'Country data available through the list.':country.total===null?'No separate annual total is available in this dataset.':'';
    schedule(false);
  }
  function schedule(surface=true){
    redrawSurface ||= surface;
    if(!frame) frame=requestAnimationFrame(draw);
  }
  // Inverse orthographic projection samples a geographical texture on the visible hemisphere.
  function paintSurface(){
    const size=Math.min(740,Math.max(140,Math.round(radius*2)));
    terrain.width=size;terrain.height=size;
    const raster=terrainContext.createImageData(size,size), out=raster.data;
    const s=Math.sin(lat*rad), c=Math.cos(lat*rad), meridian=lon*rad;
    for(let y=0;y<size;y++){
      const north=1-2*(y+.5)/size;
      for(let x=0;x<size;x++){
        const east=2*(x+.5)/size-1, depth2=1-east*east-north*north;
        if(depth2<=0)continue;
        const depth=Math.sqrt(depth2);
        const longitude=meridian+Math.atan2(east,depth*c-north*s);
        const latitude=Math.asin(clamp(north*c+depth*s,-1,1));
        const tx=((Math.floor((longitude/(2*Math.PI)+.5)*textureWidth)%textureWidth)+textureWidth)%textureWidth;
        const ty=clamp(Math.floor((.5-latitude/Math.PI)*textureHeight),0,textureHeight-1);
        const src=4*(ty*textureWidth+tx), dest=4*(y*size+x);
        const light=.67+.33*clamp(.85*depth+.3*north-.26*east,0,1);
        const air=(1-depth)**4;
        out[dest]=pixels[src]*light+air*27;
        out[dest+1]=pixels[src+1]*light+air*63;
        out[dest+2]=pixels[src+2]*light+air*97;
        out[dest+3]=255;
      }
    }
    terrainContext.putImageData(raster,0,0);
  }
  function draw(){
    frame=0;if(!pixels||!width)return;
    radius=Math.min(width,height)*.398*zoom;
    projection.translate([width/2,height/2]).scale(radius).rotate([-lon,-lat,0]);
    if(redrawSurface){paintSurface();redrawSurface=false;}
    context.clearRect(0,0,width,height);
    context.drawImage(terrain,width/2-radius,height/2-radius,2*radius,2*radius);
    if(active?.geometry){
      context.save();context.beginPath();outline(active.geometry);
      context.fillStyle='rgba(201,169,246,.25)';context.fill();
      context.strokeStyle='#e7d3ff';context.lineWidth=1.65;context.stroke();context.restore();
    }
    context.beginPath();context.arc(width/2,height/2,radius,0,2*Math.PI);
    context.lineWidth=1;context.strokeStyle='#94cce080';context.stroke();
  }
  function resize(){
    const rect=canvas.getBoundingClientRect();
    width=Math.round(rect.width);height=Math.round(rect.height);
    if(!width||!height)return;
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=width*scale;canvas.height=height*scale;context.setTransform(scale,0,0,scale,0,0);schedule();
  }
  function pick(x,y){
    if(!radius||Math.hypot(x-width/2,y-height/2)>radius)return null;
    const [lng,latitude]=projection.invert([x,y]);
    return mapped.find(place=>{
      const [[w,s],[e,n]]=place.bounds;
      return latitude>=s && latitude<=n && (w<=e?lng>=w&&lng<=e:lng>=w||lng<=e) && d3.geoContains(place.geometry,[lng,latitude]);
    })||null;
  }
  function zoomTo(value){zoom=clamp(value,.7,4);schedule();}
  function pin(place,center){
    pinned=place;show(place);
    if(center&&place?.center){[lon,lat]=place.center;schedule();}
  }
  select.onchange=()=>pin(lookup.get(select.value)||null,true);
  get('in').onclick=()=>zoomTo(zoom*1.25);
  get('out').onclick=()=>zoomTo(zoom/1.25);
  get('reset').onclick=()=>{lon=65;lat=20;zoom=1;pin(lookup.get('IND'),false);schedule();};
  canvas.onkeydown=e=>{
    const delta=12/zoom;
    switch(e.key){
      case 'ArrowLeft': lon-=delta;break;case 'ArrowRight':lon+=delta;break;
      case 'ArrowUp':lat=clamp(lat+delta,-90,90);break;case 'ArrowDown':lat=clamp(lat-delta,-90,90);break;
      case '+':case '=':zoomTo(zoom*1.25);break;case '-':zoomTo(zoom/1.25);break;
      default:return;
    }e.preventDefault();schedule();
  };
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoomTo(zoom*Math.exp(-clamp(e.deltaY,-150,150)*.0025));},{passive:false});
  const pointers=new Map();let moved=false;
  function point(e){const box=canvas.getBoundingClientRect();return [e.clientX-box.left,e.clientY-box.top];}
  function separation(){const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1]);}
  canvas.onpointerdown=e=>{if(e.button!==0)return;const p=point(e);if(!pointers.size)moved=false;else moved=true;pointers.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);};
  let travel=0;
  canvas.onpointermove=e=>{
    const p=point(e),old=pointers.get(e.pointerId);
    if(!old){if(e.pointerType==='mouse')show(pick(...p)||pinned);return;}
    if(pointers.size===2){const prev=separation();pointers.set(e.pointerId,p);if(prev>1)zoomTo(zoom*separation()/prev);return;}
    const dx=p[0]-old[0],dy=p[1]-old[1];travel+=Math.hypot(dx,dy);
    if(travel>4)moved=true;
    if(moved&&radius){lon-=dx/radius/rad;lat=clamp(lat+dy/radius/rad,-90,90);show(pinned);schedule();}
    pointers.set(e.pointerId,p);
  };
  canvas.onpointerup=e=>{if(!pointers.has(e.pointerId))return;if(!moved){const place=pick(...point(e));if(place)pin(place,false);}pointers.delete(e.pointerId);if(!pointers.size)travel=0;};
  canvas.onpointercancel=e=>{pointers.delete(e.pointerId);travel=0;moved=true;};
  canvas.onpointerleave=()=>{if(!pointers.size)show(pinned);};
  const image=new Image();
  function rebuildBorders(){
    textureWidth=image.width;textureHeight=image.height;
    const texture=document.createElement('canvas');texture.width=textureWidth;texture.height=textureHeight;
    const ctx=texture.getContext('2d');ctx.drawImage(image,0,0);
    const flat=d3.geoEquirectangular().scale(textureWidth/(Math.PI*2)).translate([textureWidth/2,textureHeight/2]);
    const edges=d3.geoPath(flat,ctx);ctx.strokeStyle='rgba(255,255,246,.46)';ctx.lineWidth=.7;
    ctx.beginPath();for(const c of mapped)edges(c.geometry);ctx.stroke();
    pixels=ctx.getImageData(0,0,textureWidth,textureHeight).data;resize();
  }
  image.onload=rebuildBorders;
  boundary.onchange=()=>{
    useBoundaryView(boundary.value);
    pinned=lookup.get(pinned?.code)||null;
    show(pinned);
    if(image.naturalWidth) rebuildBorders();
  };
  image.onerror=()=>{get('status').textContent='Satellite imagery could not load. Choose a country to explore the data.';};
  new ResizeObserver(resize).observe(canvas);show(pinned);image.src=carbonAtlas.texture;
})();
