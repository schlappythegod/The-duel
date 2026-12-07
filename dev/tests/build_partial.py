import sys
src=open('/home/claude/duell/index.html').read()
parts=''.join(open('/home/claude/duell/'+p).read()+'\n' for p in sys.argv[2:])
anchor='reset();go(\'title\');'
assert src.count(anchor)==1
open(sys.argv[1],'w').write(src.replace(anchor,parts+anchor))
