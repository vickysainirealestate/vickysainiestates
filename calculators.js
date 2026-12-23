'use strict';
(function(){
var fmt=function(n){if(!isFinite(n))return'—';return'₹'+Math.round(n).toLocaleString('en-IN');};
var num=function(n,d){if(!isFinite(n))return'—';return n.toLocaleString('en-IN',{maximumFractionDigits:d==null?2:d});};
var emi=function(p,rate,years){var r=rate/1200,n=Math.round(years*12);if(p<=0||n<=0)return 0;if(r===0)return p/n;return p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);};
var pv=function(m,rate,years){var r=rate/1200,n=Math.round(years*12);if(m<=0||n<=0)return 0;if(r===0)return m*n;return m*(1-Math.pow(1+r,-n))/r;};
var amort=function(p,rate,monthly){var r=rate/1200,bal=p,interest=0,months=0;while(bal>0.5&&months<1200){var i=bal*r;interest+=i;var princ=monthly-i;if(princ<=0)return{interest:Infinity,months:Infinity};bal-=princ;months++;}return{interest:interest,months:months};};
var regFee=function(v){var slabs=[[50000,100],[100000,500],[500000,1000],[1000000,5000],[2000000,10000],[2500000,12500],[3000000,15000],[4000000,20000],[5000000,25000],[6000000,30000],[7000000,35000],[8000000,40000],[9000000,45000]];for(var i=0;i<slabs.length;i++)if(v<=slabs[i][0])return slabs[i][1];return 50000;};
function rows(list){return list.map(function(r){return'<div class="calc-row'+(r[2]?' calc-row-main':'')+'"><span>'+r[0]+'</span><strong>'+r[1]+'</strong></div>';}).join('');}
var CALC={
'home-loan-emi-calculator':function(v){var e=emi(v.loan,v.rate,v.years),n=Math.round(v.years*12),total=e*n,interest=total-v.loan;
 var r=v.rate/1200,bal=v.loan,sched='';for(var y=1;y<=Math.ceil(v.years);y++){var yi=0,yp=0;for(var m=0;m<12&&bal>0.5;m++){var i=bal*r;yi+=i;var pr=Math.min(bal,e-i);yp+=pr;bal-=pr;}sched+='<tr><td>'+y+'</td><td>'+fmt(yp+yi)+'</td><td>'+fmt(yi)+'</td><td>'+fmt(Math.max(bal,0))+'</td></tr>';}
 return{html:rows([['Monthly EMI',fmt(e),1],['Total interest',fmt(interest)],['Total payment (principal + interest)',fmt(total)]])+'<details class="calc-schedule"><summary>View year-wise schedule</summary><table><thead><tr><th>Year</th><th>Paid</th><th>Interest</th><th>Balance</th></tr></thead><tbody>'+sched+'</tbody></table></details>',
 text:'Loan '+fmt(v.loan)+', rate '+v.rate+'%, tenure '+v.years+' years. Monthly EMI '+fmt(e)+', total interest '+fmt(interest)+'.'};},
'home-loan-eligibility-calculator':function(v){var cap=Math.max(v.income*0.5-v.existing,0),loan=pv(cap,v.rate,v.years),note='';
 if(v.price>0){var ltv=v.price<=3000000?0.9:(v.price<=7500000?0.8:0.75);var capLoan=v.price*ltv;if(capLoan<loan){loan=capLoan;note=' (loan-to-value limit applied on property price)';}
  return{html:rows([['Indicative eligible loan',fmt(loan),1],['EMI capacity (50% of income − existing EMI)',fmt(cap)+' / month'],['Property price',fmt(v.price)],['Approximate down payment',fmt(Math.max(v.price-loan,0))]]),
  text:'Income '+fmt(v.income)+'/month, property '+fmt(v.price)+'. Indicative loan '+fmt(loan)+', down payment approximately '+fmt(Math.max(v.price-loan,0))+'.'};}
 var budget=loan/0.8;return{html:rows([['Indicative eligible loan',fmt(loan),1],['EMI capacity (50% of income − existing EMI)',fmt(cap)+' / month'],['Indicative property budget (at 80% loan)',fmt(budget)],['Approximate down payment',fmt(budget-loan)]]),
 text:'Income '+fmt(v.income)+'/month. Indicative loan '+fmt(loan)+', property budget approximately '+fmt(budget)+'.'};},
'home-loan-prepayment-calculator':function(v){var e=emi(v.loan,v.rate,v.years),base=amort(v.loan,v.rate,e),bal=Math.max(v.loan-v.prepay,0);
 var sameEmi=amort(bal,v.rate,e),newEmi=emi(bal,v.rate,v.years),sameTenure=amort(bal,v.rate,newEmi);
 var main=v.mode==='tenure'?rows([['New monthly EMI',fmt(newEmi),1],['EMI reduction',fmt(e-newEmi)+' / month'],['Interest saved',fmt(base.interest-sameTenure.interest)]]):
 rows([['Loan will end',num(sameEmi.months/12,1)+' years ('+sameEmi.months+' months)',1],['Time saved',Math.max(Math.round(v.years*12)-sameEmi.months,0)+' months'],['Interest saved',fmt(base.interest-sameEmi.interest)]]);
 return{html:rows([['Current EMI (before prepayment)',fmt(e)],['Balance after prepayment',fmt(bal)]])+main+rows([['Compare: interest saved at same EMI',fmt(base.interest-sameEmi.interest)],['Compare: new EMI at same tenure',fmt(newEmi)]]),
 text:'Outstanding '+fmt(v.loan)+', prepayment '+fmt(v.prepay)+'. '+(v.mode==='tenure'?'New EMI '+fmt(newEmi):'Loan '+sameEmi.months+' months to finish')+', interest saved approximately '+fmt(base.interest-(v.mode==='tenure'?sameTenure.interest:sameEmi.interest))+'.'};},
'stamp-duty-calculator-haryana':function(v){var rates={urban:{male:7,female:5,joint:6},rural:{male:5,female:3,joint:4}};var rate=rates[v.area][v.buyer],duty=v.value*rate/100,reg=regFee(v.value),service=200;
 return{html:rows([['Stamp duty ('+rate+'%)',fmt(duty),1],['Registration fee (slab)',fmt(reg)],['Service charge (approx.)',fmt(service)],['Total registration cost (approx.)',fmt(duty+reg+service),1]]),
 text:'Property value '+fmt(v.value)+', '+(v.area==='urban'?'urban':'rural')+', buyer '+v.buyer+'. Stamp duty '+rate+'% = '+fmt(duty)+', registration '+fmt(reg)+', total approximately '+fmt(duty+reg+service)+'.'};},
'tds-on-property-purchase-calculator':function(v){var base=Math.max(v.price,v.stamp||0);
 if(v.seller==='nonresident')return{html:rows([['1% TDS rule does not apply here','Non-resident seller',1]])+'<p class="calc-warn">Different TDS rules apply for an NRI seller. Take CA advice before the deal.</p>',text:'Property '+fmt(v.price)+', the seller is non-resident. The 1% TDS rule does not apply; please explain the correct process.'};
 if(base<5000000)return{html:rows([['TDS to be deducted',fmt(0),1],['Reason','Value is below ₹50 lakh']]),text:'Property value '+fmt(base)+' is below ₹50 lakh, so no TDS applies. Please confirm.'};
 var rate=v.pan==='no'?20:1,tds=base*rate/100;
 return{html:rows([['TDS ('+rate+'% of '+fmt(base)+')',fmt(tds),1],['Payment to seller (approx.)',fmt(v.price-tds)],['Applicable value (higher of consideration / stamp duty value)',fmt(base)]])+(v.pan==='no'?'<p class="calc-warn">Without the seller PAN, the TDS rate rises sharply. Obtaining the PAN is essential.</p>':''),
 text:'Property '+fmt(v.price)+'. TDS '+rate+'% = '+fmt(tds)+', seller receives approximately '+fmt(v.price-tds)+'.'};},
'gst-on-flat-purchase-calculator':function(v){if(v.status!=='under')return{html:rows([['GST',fmt(0),1],['Reason',v.status==='ready'?'Ready-to-move (after CC/OC)':'Resale flat']])+ '<p>Stamp duty and registration charges apply separately.</p>',text:'Flat price '+fmt(v.price)+', '+(v.status==='ready'?'ready-to-move':'resale')+'. No GST applies; please share the total cost.'};
 var limit=v.city==='metro'?60:90,affordable=v.price<=4500000&&v.carpet<=limit,rate=affordable?1:5,gst=v.price*rate/100;
 return{html:rows([['GST ('+rate+'%'+(affordable?' — affordable category':'')+')',fmt(gst),1],['Flat price + GST',fmt(v.price+gst)],['Affordable shart','Price ₹45 lakh tak + carpet '+limit+' sq m tak']]),
 text:'Under-construction flat '+fmt(v.price)+', carpet '+v.carpet+' sq m. GST '+rate+'% = '+fmt(gst)+', total '+fmt(v.price+gst)+'.'};},
'rental-yield-calculator':function(v){var months=Math.max(12-(v.vacancy||0),0),annual=v.rent*months,net=annual-v.costs;
 return{html:rows([['Gross rental yield',num(v.price?v.rent*12/v.price*100:0)+'%',1],['Net rental yield (after expenses)',num(v.price?net/v.price*100:0)+'%',1],['Annual rent (after vacant months)',fmt(annual)],['Net annual income (approx.)',fmt(net)],['Price recovery from rent only (indicative)',net>0?num(v.price/net,1)+' years':'—']]),
 text:'Property '+fmt(v.price)+', rent '+fmt(v.rent)+'/month. Gross yield '+num(v.price?v.rent*12/v.price*100:0)+'%, net yield '+num(v.price?net/v.price*100:0)+'%.'};},
'land-area-converter':function(v){var toSqft={sqft:1,sqm:10.7639,sqyd:9,marla:272.25,kanal:5445,acre:43560,hectare:107639};var sqft=v.value*toSqft[v.unit];
 var out=[['Square feet',num(sqft)],['Square yard (sq. yd.)',num(sqft/9)],['Square metre',num(sqft/10.7639)],['Marla',num(sqft/272.25)],['Kanal',num(sqft/5445)],['Acre',num(sqft/43560,4)],['Hectare',num(sqft/107639,4)]];
 return{html:rows(out.map(function(r,i){return[r[0],r[1],i===1];})),text:'Area '+v.value+' '+v.unit+' = '+num(sqft)+' sq ft = '+num(sqft/9)+' sq. yd..'};}
};
if(typeof module!=='undefined'&&module.exports){module.exports=CALC;return;}
document.querySelectorAll('form[data-calc]').forEach(function(form){
 var fn=CALC[form.getAttribute('data-calc')];if(!fn)return;
 var result=form.querySelector('.calc-result'),wa=form.querySelector('.calc-wa'),title=form.getAttribute('data-title');
 function run(){var v={};new FormData(form).forEach(function(val,key){var n=parseFloat(val);v[key]=isNaN(n)?val:n;});
  try{var r=fn(v);result.innerHTML=r.html;
   wa.href='https://wa.me/919650581258?text='+encodeURIComponent('Hello Vicky Saini Estates, I used the '+title+' use kiya.\n'+r.text+'\nPlease send verified options in this budget.');
  }catch(e){result.innerHTML='<p>Please check the numbers and try again.</p>';}}
 form.addEventListener('input',run);form.addEventListener('change',run);form.addEventListener('submit',function(e){e.preventDefault();run();});run();
});
})();
