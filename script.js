function calcAge(){
const birth=document.getElementById('birthDate').value;
if(!birth) return;
const b=new Date(birth), n=new Date();
let y=n.getFullYear()-b.getFullYear();
let m=n.getMonth()-b.getMonth();
let d=n.getDate()-b.getDate();
if(d<0){m--;d+=30;}
if(m<0){y--;m+=12;}
ageResult.innerHTML=`${y} سنة - ${m} شهر - ${d} يوم`;
}

function calcPercent(){
const s=parseFloat(score.value);
const t=parseFloat(total.value);
if(!s || !t) return;
percentResult.innerHTML=`النسبة المئوية: ${(s/t*100).toFixed(2)}%`;
}

function calcTotal(){
const v=parseFloat(value.value);
const p=parseFloat(percent.value);
if(!v || !p) return;
totalResult.innerHTML=`الرقم الكلي: ${(v/(p/100)).toFixed(2)}`;
}
