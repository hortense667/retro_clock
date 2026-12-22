import math,wave,array
notes=[[523,659,784,1047,784,659],[880,1320,880,1320],[988,988,0,740,740],[523,784,1047,1319],[262,330,392,523,659,784,1047,1319],[1480,1175,880,659,440],[392,523,659,784,659,1047],[660,880,660,988,880,1175]]
for k,l in enumerate(notes):
 rate=22050
 samples=[0.]*(rate*2)
 for j,f in enumerate(l):
  length=.65 if k==3 else .13
  for i in range(int(rate*length)):
   t=i/rate;a=math.sin(2*math.pi*f*t)
   samples[int(rate*(.28 if k==3 else .135)*j)+i]+=min(1,t*150)*math.exp(-5*t/length)*(a if k in (2,3) else math.tanh(a*3))
 with wave.open(f'res/raw/tone{k}.wav','wb') as w:
  w.setparams((1,2,rate,0,'NONE','NONE'));w.writeframes(array.array('h',[int(x*21500) for x in samples]).tobytes())
