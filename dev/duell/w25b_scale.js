/* ===================== GRÖSSERE REGIONEN: alle Orte um den Faktor WK auseinanderziehen (Thronbezirk bleibt gleich) ===================== */
(function(){RG.forEach(function(g){var p=KP(g.c[0],g.c[1]);g.c=p});
 SHR.forEach(function(s){var p=KP(s[2],s[3]);s[2]=p[0];s[3]=p[1]});
 ARN.forEach(function(a){var p=KP(a[1],a[2]);a[1]=p[0];a[2]=p[1]});
 RDS.forEach(function(r){r.forEach(function(q){var p=KP(q[0],q[1]);q[0]=p[0];q[1]=p[1]})});
 NPD.forEach(function(n){var p=KP(n.x,n.y);n.x=p[0];n.y=p[1]});
 FBD.forEach(function(f){var p=KP(f[1],f[2]);f[1]=p[0];f[2]=p[1]});
 SEAL.x=TX*8+4;SEAL.y=(TY+18)*8+2})();
/* Alte Spielstände: Nebel der Karte und gespeicherte Orte mitskalieren */
var _skFO=fixOW;fixOW=function(o){var old=!!o&&!o.wk,gw=o&&o.fgw,a0=o&&o.fg?o.fg.slice():null;o=_skFO(o);
 if(old){if(a0&&gw&&gw!=FGW){var b=[];for(var j=0;j<a0.length;j++){if(!a0[j])continue;var cx=j%gw,cy=Math.floor(j/gw);for(var dy=0;dy<2;dy++)for(var dx=0;dx<2;dx++){var nx=Math.floor((cx*64+dx*40+12)*WK/64),ny=Math.floor((cy*64+dy*40+12)*WK/64);if(nx<FGW&&ny<FGW)b[ny*FGW+nx]=1}}o.fg=b;o.fgw=FGW}
  if(o.lost){o.lost.x=Math.round(o.lost.x*WK);o.lost.y=Math.round(o.lost.y*WK)}if(o.f&&o.f.rx){o.f.rx=Math.round(o.f.rx*WK);o.f.ry=Math.round(o.f.ry*WK)}}
 o.wk=WK;return o};
var _skNO=newOW;newOW=function(){var o=_skNO();o.wk=WK;return o};
