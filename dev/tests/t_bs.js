(async()=>{var L=[];BS.forEach(function(D,i){var m=D.map;L.push(i+' '+D.n+' | sub='+(D.sub||'')+' | mini='+(D.mini||0)+' sc='+D.sc+' map='+m.length+'x'+m[0].length+' mv='+JSON.stringify(D.mv)+' pal='+Object.keys(D.pal).join('')+' fly='+(D.fly||0)+' r='+D.r)});
L.push('MAPS: '+['MK','MW','MC','MB'].map(function(k){return k+'='+BS.filter(function(D){return D.map===window[k]}).map(function(D){return BS.indexOf(D)}).join(',')}).join(' | '));
L.push('WBA: '+WBA.map(function(a){return a.ix+':'+(a.b||a.bi)}).join(' '));
L.push('FBD: '+JSON.stringify(FBD).slice(0,800));
return L})()
