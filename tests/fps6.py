from PIL import Image
o=Image.new('RGB',(1700,1308))
for i,c in enumerate('pickup coupe rally muscle hyper hauler'.split()): o.paste(Image.open(f'/home/claude/t/fp_{c}.png').convert('RGB').resize((850,436)),(i%2*850,i//2*436))
o.save('/home/claude/t/fps6.png')
