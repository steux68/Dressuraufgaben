/* roter Schieber: duenne gepunktete Spur, roter Balken; ziehen oder antippen */
window.qSlider=function(sc,sl){var th=sl.querySelector("i"),dr=false,tH=0;
 function upd(){var h=sc.clientHeight,t=sc.scrollHeight;if(!h||t<=h*1.5){sl.style.visibility="hidden";return;}sl.style.visibility="visible";var H=sl.clientHeight;tH=Math.max(28,h/t*H);th.style.height=tH+"px";th.style.top=(sc.scrollTop/(t-h))*(H-tH)+"px";}
 function mv(e){var r=sl.getBoundingClientRect(),H=sl.clientHeight,t=sc.scrollHeight,h=sc.clientHeight,k=(e.clientY-r.top-tH/2)/Math.max(1,H-tH);k=Math.max(0,Math.min(1,k));sc.scrollTop=k*(t-h);}
 sl.addEventListener("pointerdown",function(e){dr=true;try{sl.setPointerCapture(e.pointerId);}catch(x){}mv(e);e.preventDefault();});
 sl.addEventListener("pointermove",function(e){if(dr)mv(e);});
 sl.addEventListener("pointerup",function(){dr=false;});sl.addEventListener("pointercancel",function(){dr=false;});
 sc.addEventListener("scroll",upd,{passive:true});window.addEventListener("resize",upd);
 if(window.ResizeObserver){var ro=new ResizeObserver(upd);ro.observe(sc);if(sc.firstElementChild)ro.observe(sc.firstElementChild);}
 upd();return upd;};
