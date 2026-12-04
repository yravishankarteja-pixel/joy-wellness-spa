window.dataLayer = window.dataLayer || [];
const treatment = document.getElementById('treatment');
const book = document.getElementById('appointment-whatsapp');
function updateDraft(){
 const name=treatment.value;
 const chosen=name!=='Not sure yet' && name!=='Another treatment';
 const message=chosen?'Hi Joy Wellness Spa, is there an appointment available for '+name+'?':'Hi Joy Wellness Spa, could you share your available appointments?';
 book.href='https://wa.me/918897449614?text='+encodeURIComponent(message);
 book.dataset.treatment=chosen?name:'';
}
if (treatment && book) treatment.addEventListener('change',updateDraft);
document.addEventListener('click',function(e){
 const a=e.target.closest('a[data-contact]');
 if(!a)return;
 const method=a.dataset.contact;
 if(method!=='call'&&method!=='whatsapp')return;
 const name=a.dataset.placement==='appointments'?(book.dataset.treatment||''):(a.dataset.treatment||'');
 const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'none';
 const placement=a.dataset.placement;
 window.dataLayer.push({
  event:method==='call'?'call_click':'whatsapp_click',
  contact_method:method,
  cta_location:placement,
  treatment_name:name||'none',
  cta_id:placement+'_'+method+'_'+slug
 });
});
