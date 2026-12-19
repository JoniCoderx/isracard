(()=>{
 if(!matchMedia('(hover:none) and (prefers-reduced-motion:no-preference)').matches || !('IntersectionObserver' in window))return
 const observer=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.intersectionRatio>=.35){
   observer.unobserve(item.target)
   item.target.classList.add('sat-enter')
  }
 },{threshold:.35})
 document.querySelectorAll('.sat-card').forEach(card=>observer.observe(card))
})()
