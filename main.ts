// make.fun tiny-spreadsheet entry (SPEC.md semantics).
import*as fs from'node:fs';
const E=e=>({e}),isE=v=>typeof v?.e=='string',fin=x=>isFinite(x)?x:E(NU),MI=Math.min,MA=Math.max,VV='#VALUE!',NA='#N/A',DV='#DIV/0!',NU='#NUM!',sm=x=>x.reduce((p,q)=>p+q,0);
function N(v){if(v===+v)return v;if(v===null)return 0;if(isE(v))return v;if(v===!!v)return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E(VV)}
function T(v){if(typeof v=='string')return v;if(v===null)return'';if(isE(v))return v;if(v===!!v)return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))}
function B(v){if(v===!!v)return v;if(isE(v))return v;if(v===null)return!1;if(v===+v)return v!=0;return(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(VV)}
const rk=v=>v===+v?0:typeof v=='string'?1:2,bz=(v,o)=>v===null?typeof o=='number'?0:typeof o=='string'?'':!1:v;
function ord(a,b){if(a===null)a=a===b?0:bz(a,b);if(b===null)b=bz(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;const p=x==1?a.toLowerCase():+a,q=x==1?b.toLowerCase():+b;return p<q?-1:p>q?1:0}
const TG=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),])/g,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(s,at,cur){const ts=[];let i=0;
for(const m of s.matchAll(TG))ts.push(m[3]?' '+m[0]:m[0]);
const dep=(c,r)=>{const g=at.get(r*32+c);if(g&&g.f)cur.push(g)};
function ex(mn){let a=un();while(PR[ts[i]]>=mn){const o=ts[i++];a=[6,o,a,ex(PR[o]+1)]}return a}
function un(){if('+-'.includes(ts[i])){const o=ts[i++];return[4,o,un()]}let a=prim();while(ts[i]=='%'){i++;a=[5,a]}return a}
function prim(){const t=ts[i++];
if(t[0]=='"')return[0,t.slice(1,-1).replaceAll('""','"')];
if(t[0]==' '){const[q,w]=t.slice(1).replaceAll('$','').split(':'),a=q.charCodeAt(0)-64,b=+q.slice(1);if(!w){dep(a,b);return[1,a,b]}const c=w.charCodeAt(0)-64,d=+w.slice(1),x1=MI(a,c),x2=MA(a,c),y1=MI(b,d),y2=MA(b,d);for(let r=y1;r<=y2;r++)for(let g=x1;g<=x2;g++)dep(g,r);return[2,x1,y1,x2,y2]}
if(t[0]>'/'&&t[0]<':')return[0,+t];
if(t=='('){const e=ex(1);i++;return e}
const u=t.toUpperCase();
if(ts[i]=='('){i++;const g=[];while(ts[i]!=')'){g.push(ex(1));if(ts[i]==',')i++}i++;return[7,u,g]}
return u=='TRUE'?[0,!0]:u=='FALSE'?[0,!1]:[3]}
return ex(1)}
function sheet(cs){const at=new Map(),fm=[];
for(const l of cs){const f=l[3][0]=='=',rec={f,v:f?void 0:cst(l[3]),s:f?l[3].slice(1):null};at.set(l[2]*32+l[1],rec);if(f)fm.push(rec)}
for(const f of fm){const cur=[];f.a=parse(f.s,at,cur);f.d=cur}
for(const f of fm){const seen=new Set(),stk=[...f.d];while(stk.length){const w=stk.pop();if(w===f){f.k=1;break}if(!seen.has(w)){seen.add(w);stk.push(...w.d)}}}
function V(c,r){const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.k)return E('#CIRC!');if(x.v==null)x.v=ev(x.a)??0;return x.v}
const rect=n=>n[0]==2?n:n[0]==1?[0,n[1],n[2],n[1],n[2]]:null,co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
function nums(g){const o=[];for(const a of g){const q=rect(a);if(q)for(const v of co(q)){if(isE(v))return v;if(v===+v)o.push(v)}else{const v=N(ev(a));if(isE(v))return v;o.push(v)}}return o}
function look(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k}else if(t)break}return f}
const wh=v=>isE(v)?v:Math.trunc(v),lk=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return E(NA);const q=rect(a[1]);return q?[v,q]:E(VV)};
const AR='IF23 VLOOKUP34 INDEX23 MATCH23 LEFT12 RIGHT12 LEN11 DATE33 YEAR11 MONTH11 DAY11';
const side=(a,lf)=>{const t=T(ev(a[0]));if(isE(t))return t;const n=a.length==2?wh(N(ev(a[1]))):1;if(isE(n))return n;if(n<0)return E(VV);return lf?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(NU);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const agg=(a,f)=>{const x=nums(a);return isE(x)?x:f(x)};
const F={SUM:a=>agg(a,x=>fin(sm(x))),AVERAGE:a=>agg(a,x=>x.length?fin(sm(x)/x.length):E(DV)),MIN:a=>agg(a,x=>x.length?MI(...x):0),MAX:a=>agg(a,x=>x.length?MA(...x):0),
COUNT:a=>{let n=0;for(const g of a){const q=rect(g);if(q){for(const v of co(q))if(v===+v)n++;continue}const v=ev(g);if(v===+v||v===!!v||(typeof v=='string'&&!isE(N(v))))n++}return n},
IF:a=>{const c=B(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{const z=lk(a);if(isE(z))return z;const[v,q]=z,col=wh(N(ev(a[2])));if(isE(col))return col;const ap=a.length==4?B(ev(a[3])):!0;if(isE(ap))return ap;if(col<1||col>q[3]-q[1]+1)return col<1?E(VV):E('#REF!');const k=look(v,co([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E(NA):V(q[1]+col-1,q[2]+k)},
INDEX:a=>{const q=rect(a[0]);if(!q)return E(VV);let r=wh(N(ev(a[1]))),c=1;if(isE(r))return r;if(a.length==3){c=wh(N(ev(a[2])));if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}return r<1||c<1?E(VV):r>q[4]-q[2]+1||c>q[3]-q[1]+1?E('#REF!'):V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const z=lk(a);if(isE(z))return z;const[v,q]=z;let t=1;if(a.length==3){t=wh(N(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(NA);const k=look(v,co(q),t);return k<0?E(NA):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rect(g);for(const v of q?co(q):[ev(g)]){const t=T(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,!0),RIGHT:a=>side(a,!1),LEN:a=>{const t=T(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{const p=a.map(g=>wh(N(ev(g)))),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return E(NU);const s=Date.UTC(p[0]+400,p[1]-1,p[2])/864e5-120528;return s<61||s>2958465?E(NU):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return E(VV);case 3:return E('#NAME?');case 4:{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return isE(x)?x:-x}case 5:{const x=N(ev(n[1]));return isE(x)?x:x/100}case 7:{const g=n[2],z=AR.match(n[1]+'(\\d)(\\d)');if(z&&(g.length<+z[1]||g.length>+z[2]))return E(VV);return Object.hasOwn(F,n[1])?F[n[1]](g):E('#NAME?')}default:{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op=='^'){if(x==0&&y==0)return E(NU);if(x==0&&y<0)return E(DV);const p=Math.pow(x,y);return isNaN(p)?E(NU):fin(p)}
if(op=='/')return y==0?E(DV):fin(x/y);
return fin(op=='+'?x+y:op=='-'?x-y:x*y)}}}
return V}
function cst(s){if(s[0]=="'")return s.slice(1);if(s=='TRUE'||s=='FALSE')return s=='TRUE';return/^-?\d+(\.\d+)?$/.test(s)?+s:s}
let{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;I??='/input';O??='/output';
for(const id of fs.readdirSync(I)){const cs=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),m=/^([A-Z])(\d{1,3})$/.exec(ln.slice(0,t));cs.push([m[0],m[1].charCodeAt(0)-64,+m[2],ln.slice(t+1)])}const sh=sheet(cs);let out='';for(const l of cs)if(l[3][0]=='='){const v=sh(l[1],l[2]);out+=l[0]+'\t'+(isE(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v))+'\n'}fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
