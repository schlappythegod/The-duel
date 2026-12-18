import re,sys
exec(open('patch_a.py').read());exec(open('patch_b.py').read());exec(open('patch_c.py').read());exec(open('patch_d.py').read());exec(open('patch_e.py').read())
s=open('orig.html').read();bad=0
for i,(a,b) in enumerate(PA+PB+PC+PD+PE):
    n=s.count(a)
    if n==2 and (a.startswith("R(b[0],b[1],22,22") or a.startswith("<button data-k=ash>")):s=s.replace(a,b);continue
    if n!=1:
        print('PATCH',i,'count',n,':',a[:90].replace('\n','\\n'));bad+=1;continue
    s=s.replace(a,b)
i0=s.index(" for(var i=0;i<bul.length;i++){var b=bul[i],gc=B.p2?")
i1=s.index(" for(var u=0;u<pb.length;u++){var o=pb[u];var oc=")
i2=s.index(" for(var pi=0;pi<pt.length;pi++){var p=pt[pi];R(p.x,p.y,p.s||2,p.s||2,p.c)}")
i3=s.index("if(fl2>0)R(0,10,W,H,'rgba(255,40,40,'+Math.min(.35,fl2)+')');",i2)
s=s[:i0]+" drawBul();\n drawPB();\n fxOver();drawPt();"+s[i3:]
# Boss-Klinge durch bossBlade ersetzen
k0=s.index("  for(var i=0;i<D.wl;i++){var c=i<3?'#6b4a1a'");k1=s.index("'#9fd8ff':'#e8f6ff')}",k0)+len("'#9fd8ff':'#e8f6ff')}")
s=s[:k0]+"  bossBlade(hx,hy,sa,D,pal,p2);"+s[k1:]
# Arena-HUD durch neues HUD ersetzen
j0=s.index("R(0,0,W,10,A.wl);");j1=s.index("B.rp>0?'#fff':'#ffd24a');",j0)+len("B.rp>0?'#fff':'#ffd24a');")
s=s[:j0]+"hudNew();"+s[j1:]
# Schrift
s=s.replace("'Courier New',monospace","'Pixelify Sans','Courier New',monospace")
s=s.replace("<style>","<style>\n"+open('font.css').read(),1)
s=s.replace("</style>",CSSD+CSSE+"</style>",1)
# alte Funktionen umbenennen, die von den neuen Teilen ersetzt werden
for nm in ['cutPortrait','cutTap','cutUp','drawCut','drawP2','drawW','endCut','startCut','allyUp']:
    assert s.count('function '+nm+'(')==1,nm
    s=s.replace('function '+nm+'(','function '+nm+'_o(')
code=''.join(open(p).read()+'\n' for p in ['w1_data.js','w2_gen.js','w3_paint.js','w4_logic.js','w5_draw.js','w6_fx.js','w7_hero.js','w8_light.js','w9_gfx.js']+[p for p in ['w10_cut.js','w10b_cut.js','w11_ui.js','w12_art.js','w12b_bosses.js','w13_cine.js','w14_admin.js','w15_spirit.js','w16_hires.js','w17_faith.js','w18_npc.js','w19_sig.js','w20_anime.js','w21_scenes.js','w22_fix.js','w23_polish.js','w24_ui.js','w25_world.js','w25b_scale.js','w26_endgame.js','w27_weapons.js','w28_app.js','w29_variety.js','w30_events.js','w31_lore.js','w32_war.js','w33_god.js','w34_hires.js','w35_perf.js','w36_perf2.js','w37_music.js','w38_boss.js'] if __import__('os').path.exists(p)])
anchor="reset();go('title');"
assert s.count(anchor)==1
s=s.replace(anchor,code+"fit();\n"+anchor)
i0=s.find('<script>')
assert i0>0
s=s[:i0+8]+open('w00_perf.js').read()+'\n'+s[i0+8:]
open('index.html','w').write(s)
print('bad patches:',bad,'size',len(s))
