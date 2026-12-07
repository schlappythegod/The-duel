#!/bin/bash
# $1 = ids (comma), $2 = prefix, $3 = viewport WxH
cd /home/claude/tests
sed "s/width:390,height:844/width:${3%x*},height:${3#*x}/" shot2.js > shot_v.js
sed "s/window.__IDS||\[[^]]*\]/[$1]/" t_theater.js > t_th_tmp.js
node shot_v.js ../duell/index.html t_th_tmp.js $2 2>&1 | grep -v willRead | head -5
