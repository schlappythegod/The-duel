(async()=>{return Object.keys(CL).map(k=>{const c=CL[k];return [k,JSON.stringify(c).slice(0,260)]})})()
