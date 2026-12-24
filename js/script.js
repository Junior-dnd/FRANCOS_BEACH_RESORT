const $=s=>document.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
$('#burger').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
// Filters and "More"
all('[data-limit]').forEach(sec=>{let f='All',open=false;const more=sec.querySelector('.more');
const draw=()=>{all('.item',sec).forEach((el,i)=>el.hidden=f==='All'?!open&&i>=+sec.dataset.limit:!el.dataset.cat.split(' ').includes(f));all('[data-f]',sec).forEach(b=>b.classList.toggle('on',b.dataset.f===f));more.hidden=f!=='All';more.textContent=open?'Less':'More'};
all('[data-f]',sec).forEach(b=>b.onclick=()=>{f=b.dataset.f;draw()});more.onclick=()=>{open=!open;draw()};
const h=location.hash.slice(1);if(sec.querySelector(`[data-f="${h}"]`))f=h;draw()});
// Food details and gallery lightbox
const dlg=$('#dlg');if(dlg){dlg.querySelector('button').onclick=()=>dlg.close();
all('.view,.shot').forEach(b=>b.onclick=()=>{const c=(b.closest('.card')||b).cloneNode(true);c.querySelector('.view')?.remove();dlg.firstChild.innerHTML=c.innerHTML;dlg.showModal()})}
// Contact form: sends through Formspree
const form=$('#form');if(form){const about=new URLSearchParams(location.search).get('about');if(about)form.message.value=`Hello, I would like to book ${about}. Date: `;
form.onsubmit=e=>{e.preventDefault();let bad;all('input,textarea',form).forEach(x=>{const ok=x.value.trim()&&x.checkValidity();x.setAttribute('aria-invalid',!ok);if(!ok)bad=bad||x});
if(bad){$('#status').textContent='Please enter your name, a valid email and a message.';return bad.focus()}
const status=$('#status'),send=form.querySelector('button');
status.textContent='Sending…';send.disabled=true;
fetch('https://formspree.io/f/xpprovjd',{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)})
.then(r=>{if(!r.ok)throw 0;form.reset();status.textContent='Message sent. Thank you!'})
.catch(()=>status.textContent='Message not sent. Please try again or email us.')
.finally(()=>send.disabled=false)}}
// MAP: put the exact pin here, e.g. [8.12345, -13.12345]. No marker is shown until then.
const RESORT=null;
if($('#map')){$('#dir').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(RESORT?RESORT.join(','):"Florence's Resort Franco's, Sussex, Sierra Leone");
if(window.L){const map=L.map('map').setView(RESORT||[8.35,-13.18],RESORT?17:11);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(map);
if(RESORT)L.marker(RESORT).addTo(map).bindPopup("Franco's Beach Resort").openPopup();
else fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=Sussex,+Western+Area,+Sierra+Leone').then(r=>r.json()).then(d=>d[0]&&map.setView([d[0].lat,d[0].lon],14)).catch(()=>{})}
else $('#map').textContent='The map could not load. Check your internet connection.'}
