
(function(){
  const ready=(fn)=>document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fn):fn();
  ready(()=>{
    document.body.classList.add("loaded");
    const nav=document.getElementById("nav");
    document.addEventListener("click",(e)=>{
      if(e.target.closest("[data-menu]")&&nav) nav.classList.toggle("open");
      if(e.target.closest("[data-help-open]")){const m=document.getElementById("help-modal"); if(m){m.classList.add("open");m.setAttribute("aria-hidden","false");}}
      if(e.target.closest("[data-help-close]")){const m=document.getElementById("help-modal"); if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true");}}
    });
    const progress=document.getElementById("scroll-progress");
    window.addEventListener("scroll",()=>{if(progress){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";}}, {passive:true});
    document.querySelectorAll("[data-demo-form]").forEach(form=>{
      form.addEventListener("submit",(e)=>{
        e.preventDefault();
        const result=form.querySelector(".mock-form-result");
        if(result) result.style.display="block";
        localStorage.setItem("homehero_demo_"+form.dataset.demoForm, JSON.stringify(Object.fromEntries(new FormData(form).entries())));
      });
    });
    document.querySelectorAll("[data-count]").forEach(el=>{
      const target=Number(el.getAttribute("data-count")||0); let cur=0; const step=Math.max(1,Math.round(target/35));
      const t=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(t)}el.textContent=cur},24);
    });
    if("serviceWorker" in navigator){navigator.serviceWorker.register("./service-worker.js").catch(()=>{});}
  });
})();
