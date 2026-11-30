const $ = (id) => document.getElementById(id);
let authenticated = false;
let securityVisible = false;
let toastTimer;
$('year').textContent = new Date().getFullYear();
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200)}
function showCard(){ $('loginPanel').classList.add('hidden');$('cardPanel').classList.remove('hidden');$('cardHolder').textContent=CLIENT.cardholder;$('cardNumber').textContent=mask(CLIENT.cardNumber);$('numberValue').textContent=mask(CLIENT.cardNumber);$('expiry').textContent=CLIENT.expiry;$('expiryValue').textContent=CLIENT.expiry;$('balance').textContent=new Intl.NumberFormat(undefined,{style:'currency',currency:CLIENT.currency}).format(CLIENT.balance);$('securityValue').textContent='•••';securityVisible=false;$('toggleSecurity').textContent='SHOW';authenticated=true;}
function mask(value){const digits=value.replace(/\s/g,'');return '•••• •••• •••• '+digits.slice(-4)}
$('loginBtn').addEventListener('click',()=>{if($('accessCode').value===CLIENT.accessCode){showCard();toast('Access granted')}else{$('loginHint').textContent='Incorrect code. Please try again.';$('loginHint').style.color='#ff9b9b';$('accessCode').value=''}});
$('accessCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('loginBtn').click()});
$('toggleCode').addEventListener('click',()=>{const input=$('accessCode');input.type=input.type==='password'?'text':'password'});
$('toggleSecurity').addEventListener('click',()=>{if(!authenticated)return;securityVisible=!securityVisible;$('securityValue').textContent=securityVisible?CLIENT.securityCode:'•••';$('toggleSecurity').textContent=securityVisible?'HIDE':'SHOW'});
$('copyNumber').addEventListener('click',async()=>{if(!authenticated)return;try{await navigator.clipboard.writeText(CLIENT.cardNumber);toast('Demo card number copied')}catch{toast('Clipboard access unavailable')}});
$('logoutBtn').addEventListener('click',()=>{authenticated=false;$('cardPanel').classList.add('hidden');$('loginPanel').classList.remove('hidden');$('accessCode').value='';toast('Signed out')});
