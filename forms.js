// Connect both forms here. Supply a same-origin endpoint accepting multipart FormData.
// Return HTTP 2xx with JSON { "sent": true } only after the server accepts the email.
// The server must validate fields and files and fix the recipient to support@aiviintelligence.com.
(()=>{
 const endpoints={application:'',enquiry:''}
 for(const form of document.querySelectorAll('form[data-delivery]')){
   const type=form.dataset.delivery,endpoint=endpoints[type],fields=form.querySelector('.form-fields')
   const file=form.elements.Resume
   const topic=form.elements.category
   if(topic){
     const params=new URLSearchParams(location.search)
     const value=params.get('topic')||params.get('category')
     const option=value==='Campus OS'?'AIVI Campus OS':value
     if([...topic.options].some(o=>o.value===option))topic.value=option
   }
   if(file)file.onchange=()=>{
     const f=file.files[0]
     file.setCustomValidity(!f?'':!/[.]pdf$/i.test(f.name)||f.type&&f.type!=='application/pdf'?'Choose a PDF résumé.':!f.size||f.size>5242880?'Choose a non-empty PDF up to 5 MB.':'')
     file.reportValidity()
   }
   if(endpoint)fields.querySelector('.fine').firstChild.textContent='Your details will be sent to support@aiviintelligence.com. '
   form.addEventListener('input',event=>{if(event.target.type!=='file')event.target.setCustomValidity('')})
   fields.querySelector('[type="submit"]').disabled=false
   form.onsubmit=event=>{
     event.preventDefault()
     if(fields.hidden)return
     for(const input of fields.querySelectorAll('[required]')){
       if(!input.value.trim()){input.setCustomValidity('Please complete this field.');input.reportValidity();return}
     }
     const data=new FormData(form),review=document.createElement('section')
     review.className='review-form'
     review.innerHTML='<h3 tabindex="-1">Review your details</h3><dl></dl><p role="status"></p><div><button type="button" data-edit>Edit details</button><button type="button" class="primary-send">Send</button></div>'
     for(const [key,value] of data){
       if(!value)continue
       const dt=document.createElement('dt'),dd=document.createElement('dd')
       dt.textContent=key==='category'?'Project category':key
       dd.textContent=value instanceof File?value.name+' · '+Math.ceil(value.size/1024)+' KB':value
       review.querySelector('dl').append(dt,dd)
     }
     const edit=review.querySelector('[data-edit]'),send=review.querySelector('.primary-send'),status=review.querySelector('p')
     send.disabled=!endpoint
     status.textContent=endpoint?'To support@aiviintelligence.com':'Preview only. Sending is not connected. Nothing has been sent.'
     edit.onclick=()=>{
       review.remove();fields.hidden=false
       fields.querySelector('input').focus({preventScroll:true})
       if(file)form.parentElement.scrollTop=0
     }
     send.onclick=async()=>{
       if(!endpoint)return
       edit.disabled=send.disabled=true;status.textContent='Sending…'
       try{
         const response=await fetch(endpoint,{method:'POST',body:data,signal:AbortSignal.timeout(30000)})
         if(!response.ok||(await response.json()).sent!==true)throw Error()
         form.reset();review.querySelector('dl').replaceChildren();status.textContent='Sent to the AIVI team.'
         edit.textContent='Start again';send.hidden=true
       }catch{status.textContent='Delivery could not be confirmed. Check your connection or contact support@aiviintelligence.com.';send.disabled=false}
       finally{edit.disabled=false}
     }
     fields.hidden=true;form.append(review)
     review.querySelector('h3').focus({preventScroll:true})
     if(file)form.parentElement.scrollTop=0
     else form.scrollIntoView({block:'start'})
   }
 }
})()
