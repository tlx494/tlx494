var t=null,s="";var n=(e)=>{if(t){if(!t[e])throw Error("no asset "+e);return new URL(t[e],s).href}return new URL((globalThis.document?.documentElement.dataset.assets||"assets/")+e,globalThis.document?.baseURI||"http://localhost/").href};
export{n as Ec};
