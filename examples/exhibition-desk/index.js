import '../../components/mounting-gauge/index.js';
import '../../components/exposure-ledger/index.js';

const status=document.querySelector('#desk-event');
document.addEventListener('mountinggaugechange',({detail:position})=>{
  status.textContent='Recorded label margins: '+position.leftMargin+' mm left, '+position.rightMargin+' mm right.';
});
document.addEventListener('exposureledgerchange',({detail:plan})=>{
  status.textContent='Recorded display estimate: '+new Intl.NumberFormat('en').format(plan.totalLuxHours)+' lux-hours.';
});
