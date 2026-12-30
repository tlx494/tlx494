var m=({turn:o=0,shift:e=[0,0]}={})=>([i,h,n],{yaw:M=0,up:a=0.2,far:s=6}={})=>{let d=Math.cos(o),r=Math.sin(o),c=i*d+n*r-e[0],l=-i*r+n*d-e[1],w=M+o,t=(f)=>Math.round(f*1000)/1000;return{x:t(c+Math.sin(w)*Math.cos(a)*s),y:t(h+Math.sin(a)*s),z:t(l+Math.cos(w)*Math.cos(a)*s),tx:t(c),ty:t(h),tz:t(l)}};
export{m as Rb};
