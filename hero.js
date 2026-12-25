(function(){
  var route=document.getElementById('route'),done=document.getElementById('done'),cr=document.getElementById('courier'),pins=document.getElementById('pins'),evt=document.getElementById('evt');
  var L=route.getTotalLength(),NS='http://www.w3.org/2000/svg';
  var stops=[[.12,'Delivered 09:10'],[.28,'Delivered 09:32'],[.45,'Delivered 09:58'],[.62,'Delivered 10:21'],[.8,'Delivered 10:47'],[.97,'Route complete']];
  stops.forEach(function(s){var p=route.getPointAtLength(s[0]*L),c=document.createElementNS(NS,'circle');c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',6.5);c.setAttribute('fill','#fff');c.setAttribute('stroke','#0F172A');c.setAttribute('stroke-width',3);pins.appendChild(c);s.push(c);});
  function render(p){var pt=route.getPointAtLength(p*L);cr.setAttribute('transform','translate('+pt.x+' '+pt.y+')');done.style.strokeDasharray=(p*L)+' '+L;var last=0;stops.forEach(function(s,i){var d=p>=s[0];s[2].setAttribute('fill',d?'#0F172A':'#fff');if(d)last=i;});evt.textContent=p<.12?'En route':stops[last][1];}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){render(.62);return;}
  var D=16000,P=2200,t0=null;(function f(ts){if(t0===null)t0=ts;render(Math.min(((ts-t0)%(D+P))/D,1));requestAnimationFrame(f);})(performance.now());
})();
