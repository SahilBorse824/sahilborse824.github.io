/* Sends the form by email through formsubmit.co (needs one-time activation, see README). */
(()=>{const form=document.querySelector('#form'),out=document.querySelector('#status'),btn=form.querySelector('.btn');
form.onsubmit=async e=>{e.preventDefault();
  if(location.protocol==='file:'){out.textContent='The form works only on a web server. Open this site with Live Server or the published link.';return;}
  const data=Object.fromEntries(new FormData(form));if(data._honey)return;
  data._subject='Portfolio: '+data.subject;btn.disabled=true;out.textContent='Sending…';
  try{const res=await fetch('https://formsubmit.co/ajax/sahilborse824@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
    const r=await res.json();if(!res.ok||String(r.success)!=='true')throw new Error(r.message);
    out.textContent='Message sent. Thank you!';form.reset();}
  catch(err){out.textContent='Your message was not sent. Please email sahilborse824@gmail.com or use WhatsApp.';console.warn(err);}
  btn.disabled=false;};
})();
