# basE91: writes bytes as plain letters. 23% bigger than the bytes (base64 is 33% bigger)
A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,./:;-=>?@[]^_`{|}~"'
def enc(d):
    b=n=0; o=[]
    for c in d:
        b|=c<<n; n+=8
        if n>13:
            v=b&8191
            if v>88: b>>=13; n-=13
            else: v=b&16383; b>>=14; n-=14
            o.append(A[v%91]+A[v//91])
    if n: o.append(A[b%91]+(A[b//91] if n>7 or b>90 else ''))
    return ''.join(o)      # there is no < in the letters, so it can never end the script it sits in
JS="window.hh91=function(s){var A='"+A.replace("\\","\\\\").replace("'","\\'")+"',T=new Uint8Array(128),i,c,v=-1,b=0,n=0,o=0,u=new Uint8Array(Math.ceil(s.length*.875)+2);for(i=0;i<91;i++)T[A.charCodeAt(i)]=i+1;for(i=0;i<s.length;i++){c=T[s.charCodeAt(i)]-1;if(c<0)continue;if(v<0)v=c;else{v+=c*91;b|=v<<n;n+=(v&8191)>88?13:14;do{u[o++]=b&255;b>>=8;n-=8}while(n>7);v=-1}}if(v>=0)u[o++]=(b|v<<n)&255;return u.subarray(0,o)};"
