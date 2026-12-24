function i(r,s){let o="",n=new IntersectionObserver((e)=>{for(let t of e)if(t.isIntersecting&&t.target.id!==o)s(o=t.target.id)},{rootMargin:"-45% 0px -45% 0px"});for(let e of r.querySelectorAll("section[id]"))n.observe(e);return()=>n.disconnect()}
export{i as a};
