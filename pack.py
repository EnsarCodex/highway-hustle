# makes the small game file. 1) code without spaces and notes (esbuild) 2) all code, pictures and styles squeezed (zopfli) 3) a tiny unpacker writes the page while it loads
# needs: npm i esbuild fflate (in MIN), pip install zopfli
import re,os,subprocess,zopfli.zlib,zopfli,json,tempfile,b91
MIN=os.environ.get('HH_MIN','/home/claude/min')
def pack(s,out='Highway_Hustle.html'):
    songs=re.findall(r'<script type="text/plain" id="hhSong[^"]*">[^\n]*?</script>\n?',s); assert len(songs)==6,len(songs)
    for x in songs: s=s.replace(x,'')
    cars=re.findall(r'<script type="text/plain" id="hhEmber">[^\n]*?</script>\n?',s); assert len(cars)==1
    for x in cars: s=s.replace(x,'')
    s=re.sub(r'<script>/\*unpack\*/.*?</script>\n','',s,count=1,flags=re.S)
    i=s.index('<div id="hhLoad"'); j=s.index('</script>',i)+9; load=s[i:j]; s=s[:i]+s[j:]                                   # loading screen: stays readable and comes first
    i=s.index('#hhLoad'); i=s.rindex('<style',0,i); j=s.index('</style>',i)+8; css=s[i:j]; s=s[:i]+s[j:]
    h=s.index('<head>')+6; e=s.index('</head>'); b=s.index('<body>',e)+6; head=s[h:e]; metas=re.findall(r'<meta[^>]*>|<title>.*?</title>|<link[^>]*>',head,re.S)
    for x in metas: head=head.replace(x,'',1)
    rest=head+s[b:]; rest=re.sub(r'</body>|</html>','',rest) if rest.count('</body>')+rest.count('</html>')<=2 else rest
    jobs=[]
    def grab(m):
        t='css' if m[1].startswith('<style') else 'js'; jobs.append({'t':t,'c':m[2]}); return m[1]+'\0%d\0'%(len(jobs)-1)+m[3]
    rest=re.sub(r'(<script>|<style[^>]*>)(.*?)(</script>|</style>)',grab,rest,flags=re.S)
    lo=len(jobs); jobs.append({'t':'inflate','c':''})
    f=tempfile.mktemp('.json'); json.dump(jobs,open(f,'w')); subprocess.run(['node',os.path.join(os.path.dirname(os.path.abspath(__file__)),'pack.js'),MIN,f],check=True); R=json.load(open(f)); os.remove(f)
    rest=re.sub(r'<!--(?!\[).*?-->','',rest,flags=re.S); rest=re.sub(r'>\s*\n\s*<','>\n<',rest); rest=re.sub(r'\0(\d+)\0',lambda m:R[int(m[1])],rest)
    z=zopfli.zlib.compress(rest.encode(),numiterations=int(os.environ.get('HH_ITER','15')))[2:-4]; p=b91.enc(z)
    page='<!DOCTYPE html>\n<html lang="en">\n<head>\n'+'\n'.join(metas)+'\n'+css+'\n</head>\n<body>\n<!-- Highway Hustle by Ensar Games. The game below is packed to be small. The readable pieces: github.com/EnsarCodex/highway-hustle, branch workshop -->\n'+load+'\n'+''.join(cars)+'<script type="text/plain" id="hhPack">'+p+'</script>\n<script>'+b91.JS+R[lo]+'(function(){var e=document.getElementById("hhPack"),t=new TextDecoder().decode(hhInflate(hh91(e.textContent)));e.remove();document.write(t)})();</script>\n'+''.join(songs)+'</body>\n</html>\n'
    open(out,'w',encoding='utf-8',newline='').write(page)
    print('code',len(rest),'packed',len(p),'songs',sum(map(len,songs)),'cars',sum(map(len,cars)),'file %.2f MB'%(len(page.encode())/1e6))
