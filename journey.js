// Sample-data demo only. All records are fictional; no external data is fetched.
const sampleOrders=[
 {id:'1001',category:'Accessories',cents:4500},
 {id:'1002',category:'Nutrition',cents:7200},
 {id:'1003',category:'Accessories',cents:2800},
 {id:'1002',category:'Nutrition',cents:7200},
 {id:'1004',category:'Nutrition',cents:null},
 {id:'1005',category:'Accessories',cents:-1200},
 {id:'1006',category:'Nutrition',cents:5600}
];
const money=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const seen=new Set();
const checked=sampleOrders.map(row=>{let issue=null;if(row.cents===null)issue='Missing amount';else if(row.cents<0)issue='Invalid amount';else if(seen.has(row.id))issue='Duplicate';else seen.add(row.id);return {...row,issue}});
const clean=checked.filter(row=>!row.issue);
const demoBody=document.getElementById('demo-body'),demoHead=document.getElementById('demo-head');
function makeRow(values,header=false,classification=''){const tr=document.createElement('tr');values.forEach((value,i)=>{const td=document.createElement(header?'th':'td');td.textContent=value;if(header)td.scope='col';if(i===values.length-1&&classification)td.className=classification;tr.append(td)});return tr}
function showDemo(stage){
 document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===stage)));
 const rows=stage==='raw'?checked:clean;
 demoHead.replaceChildren();demoBody.replaceChildren();
 if(stage==='summary'){
  const grouped=new Map();
  rows.forEach(row=>{const record=grouped.get(row.category)||{orders:0,cents:0};record.orders++;record.cents+=row.cents;grouped.set(row.category,record)});
  demoHead.append(makeRow(['Category','Orders','Revenue'],true));
  [...grouped.entries()].sort((a,b)=>b[1].cents-a[1].cents).forEach(([key,record])=>demoBody.append(makeRow([key,record.orders,money(record.cents)])));
 }else{
  demoHead.append(makeRow(['Order ID','Category','Amount','Quality'],true));
  rows.forEach(row=>demoBody.append(makeRow([row.id,row.category,row.cents===null?'—':money(row.cents),row.issue||'Valid'],false,row.issue?'issue':'valid')));
 }
 document.getElementById('demo-label').textContent=stage==='raw'?'Raw totals':'Validated revenue';
 document.getElementById('demo-total').textContent=money(rows.reduce((sum,row)=>sum+(row.cents??0),0));
 document.getElementById('demo-count-label').textContent=stage==='raw'?'Rows':'Valid orders';
 document.getElementById('demo-count').textContent=rows.length;
 document.getElementById('demo-removed').textContent=stage==='raw'?'0':checked.length-clean.length;
 document.getElementById('demo-note').textContent=stage==='raw'?'Raw revenue includes duplicate and negative values. The missing value is excluded from the sum.':stage==='clean'?'Three problematic rows are excluded: one duplicate, one missing amount and one negative amount.':'Aggregate validated rows by category to calculate accurate order counts and revenue.';
}
document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>showDemo(b.dataset.stage)));
showDemo('raw');
// Static hosting: contact form intentionally opens the visitor's email client, not a submission service.
document.getElementById('contact-form').addEventListener('submit',e=>{
 e.preventDefault();const name=document.getElementById('contact-name').value.trim(),email=document.getElementById('contact-email').value.trim(),message=document.getElementById('contact-message').value.trim();
 const subject='Portfolio inquiry from '+name,body=message+'\n\nFrom: '+name+'\nEmail: '+email;
 window.location.href='mailto:smitnp05@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});
