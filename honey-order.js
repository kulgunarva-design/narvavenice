(()=>{
 const form=document.querySelector('#honey-order');
 const jars=[...form.querySelectorAll('.qty input')];
 const phone=form.elements.phone;
 const warning=document.querySelector('#choose');
 function update(){
   let count=0;
   for(const input of jars){
     input.setCustomValidity('');
     const n=input.valueAsNumber;
     if(!Number.isSafeInteger(n*30) || n<0)input.setCustomValidity(warning.textContent);
     count+=n;
     input.previousElementSibling.disabled=!(n>0);
   }
   const valid=jars.every(i=>i.validity.valid);
   const price=valid?count*15+' €':'—';
   document.querySelector('#bill').textContent=price;
   document.querySelector('#amount').value=price;
   warning.hidden=valid && count>0;
   const digits=phone.value.replace(/[\s()-]/g,'');
   phone.setCustomValidity(phone.value && !/^\+?[0-9]{5,15}$/.test(digits)?phone.dataset.error:'');
   return warning.hidden;
 }
 form.addEventListener('click',e=>{
   const b=e.target.closest('[data-delta]');
   if(!b)return;
   const input=b.parentElement.querySelector('input');
   input.value=Math.max(0,Math.floor(input.valueAsNumber||0)+Number(b.dataset.delta));
   update();
 });
 form.addEventListener('input',update);
 form.addEventListener('submit',e=>{
   if(!update() || !form.reportValidity()){
     e.preventDefault();
     if(!warning.hidden)jars[0].focus();
   }
 });
 window.addEventListener('pageshow',update);
 document.querySelector('#order-send').disabled=false;
 update();
})();
