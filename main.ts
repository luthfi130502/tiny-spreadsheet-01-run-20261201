import fs from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},AE={e:'#N/A'},FE={e:'#REF!'},CE={e:'#CIRC!'},GE={e:'#NAME?'},UE={e:'#NUM!'};
const X=v=>v&&v.e,ix=(c,r)=>(r-1)*26+c;
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
let W,M,H,S,I;
function N(v){if(typeof v=='number')return v;if(v==null||typeof v=='boolean')return v?1:0;if(X(v))throw v;if(Array.isArray(v))throw VE;const s=v.trim(),m=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?(%?)$/.exec(s);if(!m)throw VE;let n=parseFloat(s);if(m[3])n/=100;return n;}
function T(v){if(v==null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(X(v))throw v;if(Array.isArray(v))throw VE;return''+(+v.toPrecision(15));}
function B(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v==null)return false;if(X(v))throw v;if(Array.isArray(v))throw VE;if(/^(true|false)$/i.test(v))return v.toLowerCase()=='true';throw VE;}
function k(a,b){if(a==null)a=Y(b)?Y(b)==1?'':false:0;if(b==null)b=Y(a)?Y(a)==1?'':false:0;const x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a===b?0:a?1:-1;}
function op(o,f,h){const a=N(f()),b=N(h());if(o==='/'&&b===0)throw DE;let r=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:o==='/'?a/b:Math.pow(a,b);if(o==='^'){if(a===0&&b===0)throw UE;if(a===0&&b<0)throw DE;if(Number.isNaN(r))throw UE;}if(!Number.isFinite(r))throw UE;return r;}
function cp(o,f,h){const a=f(),b=h();if(X(a))throw a;if(X(b))throw b;if(Array.isArray(a)||Array.isArray(b))throw VE;const c=k(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
function g(e){const c=W[e];if(!c)return null;if(!c.f)return c.v;if(H[e])return CE;if(e in M)return M[e];H[e]=1;let v;try{v=eval(c.f);}catch(t){v=X(t)?t:VE;}H[e]=0;if(Array.isArray(v))v=VE;M[e]=v;return v;}
function rg(a,b,c,d){const A=[];for(let r=b;r<=d;r++)for(let e=a;e<=c;e++)A.push(g(ix(e,r)));A.w=c-a+1;A.h=d-b+1;return A;}
function ag(m,...a){const s=[];let r=0;for(const x of a){const v=x();if(Array.isArray(v))for(const w of v){if(X(w))throw w;if(typeof w==='number'){s.push(w);r+=w;}}else{const t=N(v);s.push(t);r+=t;}}if(m<2){if(!Number.isFinite(r))throw UE;if(m===0)return r;if(!s.length)throw DE;return r/s.length;}return s.length?s.reduce((p,q)=>m===2?Math.min(p,q):Math.max(p,q)):0;}
const SUM=(...a)=>ag(0,...a),AVERAGE=(...a)=>ag(1,...a),MIN=(...a)=>ag(2,...a),MAX=(...a)=>ag(3,...a);
function COUNT(...a){let n=0;for(const x of a){const v=x();if(Array.isArray(v)){for(const w of v)if(typeof w==='number')n++;}else{if(X(v))continue;if(typeof v!='string'&&v!=null)n++;else if(typeof v=='string'){try{N(v);n++;}catch{}}}}return n;}
function CONCAT(...a){let s='';for(const x of a){const v=x();if(Array.isArray(v))for(const w of v){if(X(w))throw w;s+=T(w);}else s+=T(v);}return s;}
function u(v,A,t){let b=-1;for(let i=0;i<A.length;i++){const c=A[i];if(c==null||X(c)||typeof c!==typeof v)continue;const q=k(c,v);if(t===0){if(!q)return i;}else{if(t*q>0)break;b=i;}}return b;}
function lk(v,t){const x=v();if(X(x))throw x;if(Array.isArray(x))throw VE;if(x===null)throw AE;const T2=t();if(!Array.isArray(T2))throw VE;return[x,T2];}
function VLOOKUP(v,t,c,a){const z=lk(v,t),x=z[0],T2=z[1],d=N(c())|0,e=a?B(a()):true;if(d<1)throw VE;if(d>T2.w)throw FE;const s=T2.filter((_,i)=>i%T2.w===0),b=u(x,s,e?1:0);if(b<0)throw AE;return T2[b*T2.w+d-1];}
function INDEX(t,r,c){const T2=t();if(!Array.isArray(T2))throw VE;let a=N(r())|0,b=c?N(c())|0:1;if(!c&&T2.h===1&&T2.w>1){b=a;a=1;}if(a<1||b<1)throw VE;if(a>T2.h||b>T2.w)throw FE;return T2[(a-1)*T2.w+b-1];}
function MATCH(v,t,y){const z=lk(v,t),x=z[0],T2=z[1],ty=y?Math.sign(N(y())|0):1;if(T2.h>1&&T2.w>1)throw AE;const b=u(x,T2,ty);if(b<0)throw AE;return b+1;}
function lr(L2,t,n){const s=T(t()),d=n?N(n())|0:1;if(d<0)throw VE;return L2?s.slice(0,d):d===0?'':s.slice(-d);}
const LEFT=(t,n)=>lr(1,t,n),RIGHT=(t,n)=>lr(0,t,n);
function LEN(t){return T(t()).length;}
function DATE(y,m,d){const a=N(y())|0,b=N(m())|0,c=N(d())|0;if(a<1900||a>9999)throw UE;const e=Date.UTC(a,b-1,1)/864e5+c-1,s=e+25568+(e>=-25508?1:0);if(!(s>=61&&s<=2958465))throw UE;return s;}
function ymd(f,t){const s=Math.floor(N(t()));if(s<61||s>2958465)throw UE;const d=new Date((s-25569)*864e5);return f===0?d.getUTCFullYear():f===1?d.getUTCMonth()+1:d.getUTCDate();}
const YEAR=t=>ymd(0,t),MONTH=t=>ymd(1,t),DAY=t=>ymd(2,t);
const RP={SUM:9,AVERAGE:9,MIN:9,MAX:9,COUNT:9,CONCAT:9,IF:0,VLOOKUP:2,INDEX:1,MATCH:2,LEFT:0,RIGHT:0,LEN:0,DATE:0,YEAR:0,MONTH:0,DAY:0};
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ws(){while(S[I]===' ')I++;}
function rf(p){let j=p;if(S[j]==='$')j++;const L=S[j];if(L<'A'||L>'Z')return 0;j++;if(S[j]==='$')j++;let k=j;while(S[k]>='0'&&S[k]<='9')k++;if(k===j)return 0;return[L.charCodeAt(0)-65,+S.slice(j,k),k];}
function pe(m){ws();let x;const c=S[I];if(c=='-'||c==='+'){I++;x=pe(6);if(c=='-')x='(-N('+x+'))';}else x=pp();for(;;){ws();if(S[I]=='%'){I++;x='(N('+x+')/100)';continue;}let o=S.slice(I,I+2);if(!(o in P))o=S[I];const p=P[o]||0;if(!p||p<m)break;I+=o.length;const r=pe(p+1);x=p===1?`cp('${o}',()=>${x},()=>${r})`:p===2?'(T('+x+')+T('+r+'))':`op('${o}',()=>${x},()=>${r})`;}return x;}
function pp(){const c=S[I];if(c>='0'&&c<='9'){let j=I;while(S[j]>='0'&&S[j]<='9')j++;if(S[j]==='.'){j++;while(S[j]>='0'&&S[j]<='9')j++;}const v=+S.slice(I,j);I=j;return''+v;}if(c==='"'){const m=/^"((?:[^"]|"")*)"/.exec(S.slice(I));if(!m)throw 0;I+=m[0].length;return JSON.stringify(m[1].replace(/""/g,'"'));}const q=rf(I);if(q){const a=q[0],b=q[1];I=q[2];if(S[I]===':'){const q2=rf(I+1);if(q2){I=q2[2];return'rg('+a+','+b+','+q2[0]+','+q2[1]+')';}}return'g('+ix(a,b)+')';}if(c>='A'&&c<='Z'){let j=I;while(j<S.length&&/[A-Za-z0-9$]/.test(S[j]))j++;const w=S.slice(I,j);I=j;const u=w.toUpperCase();if(u==='TRUE')return'true';if(u==='FALSE')return'false';if(S[I]==='('){I++;return cl(u);}return'(()=>{throw GE})()';}if(c==='('){I++;const e=pe(0);ws();I++;return'('+e+')';}throw 0;}
function cl(u){const A=[];let j=0;ws();if(S[I]!==')')for(;;){ws();let s=pe(0);if(RP[u]===9||j===RP[u]-1){const m=/^g\((\d+)\)$/.exec(s);if(m){const n=+m[1];s='rg('+(n%26)+','+((n/26|0)+1)+','+(n%26)+','+((n/26|0)+1)+')';}}A.push(s);j++;ws();if(S[I]===','){I++;continue;}break;}ws();I++;if(RP[u]===undefined)return'(()=>{throw GE})()';if(u==='IF')return'(B('+A[0]+')?'+A[1]+':'+(A.length>2?A[2]:'false')+')';return u+'('+A.map(x=>'()=>'+x).join(',')+')';}
const w=v=>v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v&&v.e?v.e:'#VALUE!';
function R(txt){W={};M={};H={};const D=[];for(const line of txt.split('\n')){if(!line)continue;const b=line.indexOf('\t');const c=line.charCodeAt(0)-65,d=+line.slice(1,b),e=ix(c,d),g2=line.slice(b+1);if(g2[0]==='='){let cd='(()=>{throw VE})()';try{S=g2.slice(1);I=0;cd=pe(0);}catch{}W[e]={f:cd};D.push([line.slice(0,b),e]);}else W[e]={v:g2[0]==="'"?g2.slice(1):g2==='TRUE'?true:g2==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(g2)?+g2:g2};}const L2=D.map(o=>o[0]+'\t'+w(g(o[1])));return L2.length?L2.join('\n')+'\n':'';}
for(const id of fs.readdirSync(IN).sort()){const p=IN+'/'+id+'/workbook.txt';fs.mkdirSync(OUT+'/'+id,{recursive:true});fs.writeFileSync(OUT+'/'+id+'/values.txt',R(fs.readFileSync(p,'utf8')));}
