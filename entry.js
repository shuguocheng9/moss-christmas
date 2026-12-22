const mode=matchMedia('(pointer:coarse)').matches||innerWidth<=760||navigator.userAgentData?.mobile||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)?'mobile':'desktop';
document.documentElement.dataset.version=mode;
for(const file of [mode,'three',mode+'-assets']){
 const script=document.createElement('script');
 script.async=false;script.src='./'+file+'.js';
 script.onerror=()=>{let status=document.querySelector('#boot')||document.querySelector('#next');status.textContent='网络中断，点击重新加载';status.onclick=()=>location.reload()};
 document.head.append(script)
}