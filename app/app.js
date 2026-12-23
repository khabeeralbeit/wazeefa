var x,Ke,qt,V,Ie,$e,Qe,_e,Ze,Te,Ee,Bt,ie=Symbol.for("pv"),ve={},me=[],Lt=/^m(i|n|o|s|text|space)$/,et=Array.isArray,Re=me.slice,Q=Object.assign;function K(e){e&&e.parentNode&&e.remove()}function tt(e,t,n){var o,s,a,r={},u=arguments.length;for(a in t)a=="key"?o=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:r[a]=t[a];return u>2&&(r.children=u>3?Re.call(arguments,2):n),re(e,r,o,s,null)}function re(e,t,n,o,s){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ie,__v:s||++Ke,__i:-1,__u:0};return!s&&x.vnode&&x.vnode(a),a}function he(e){return e.children}function de(e,t){this.props=e,this.context=t,this.__g=0}function Z(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Z(e.__,e.__i+1)}function Xe(e){(8&e.__g||(e.__g|=8,V.push(e),$e++))&&Ie==x.debounceRendering||((Ie=x.debounceRendering)||queueMicrotask)(nt)}function nt(){try{for(var e,t,n,o,s,a,r,u=1;V.length;)if(x.__k&&x.__k(),V.length>u&&V.sort(Qe),e=V.shift(),u=V.length,e&&8&e.__g&&(s=e.__P)&&(o=(t=e.__v).__e,a=[],r=[],(n=Q({constructor:ie},t)).__v=t.__v+1,x.vnode&&x.vnode(n),je(s,n,t,e.__n,s.namespaceURI,32&t.__u?[o]:null,a,o||Z(t),32&t.__u,r),n.__v=t.__v,n.__.__k[n.__i]=n,rt(a,n,r),t.__=t.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(d){return d&&(n.__e=d.__e)})}finally{($e=V.length)&&(Ie||queueMicrotask)(nt)}}function at(e,t,n,o,s,a,r,u,d,p,l){var h,f,c,_,$,m,g,y=o.__k||me;for(et(t)||(t=[t]),d=Dt(n,t,y,d,m=t.length),h=0;h<m;h++)(c=n.__k[h])!=null&&(f=~c.__i&&y[c.__i]||ve,c.__i=h,g=je(e,c,f,s,a,r,u,d,p,l),_=c.__e,(f.ref!=c.ref||8&f.__u)&&(f.ref&&Pe(f.ref,null,c,f),c.ref&&l.push(c.ref,c.__c||_,c)),$=$||_,!(4&c.__u)||c.__v&&d&&d==f.__e&&typeof c.type=="function"?typeof c.type=="function"&&g!==void 0?d=g:_&&(d=_.nextSibling):d=st(c,d,e,!f.__v),f.__&&(f.__=f.__e=null),c.__u&=-21);return n.__e=$,d}function Dt(e,t,n,o,s){var a,r,u,d,p,l,h,f,c,_=n.length,$=_,m=0,g=0,y=e.__k=Array(s);for(a=0;a<s;a++)(r=t[a])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r!="object"||r.constructor===String?r=y[a]=re(null,r):et(r)?r=y[a]=re(he,{children:r}):r.constructor===ie&&r.__b?r=y[a]=re(r.type,r.props,r.key,r.ref,r.__v):y[a]=r,d=a+m,r.__=e,r.__b=e.__b+1,u=null,~(p=r.__i=Mt(r,n,d,$))&&($--,(u=n[p])&&(u.__u|=2)),u&&u.__v?(r.__u|=16,p==d-1?m--:p==d+1?m++:p!=d&&(p>d?m--:m++,g=1)):(~p||(s>_?m--:s<_&&m++),typeof r.type!="function"&&(r.__u|=4))):y[a]=null;if(g){for(l=[],h=[],a=0;a<s;a++)if((r=y[a])&&16&r.__u){for(m=0,f=l.length;m<f;)l[c=m+f>>1]<r.__i?m=c+1:f=c;l[m]=r.__i,h[a]=m+1}for(m=l.length;a--;)h[a]&&(h[a]==m?m--:y[a].__u|=4)}if($)for(a=0;a<_;a++)!(u=n[a])||2&u.__u||(u.__e==o&&(o=Z(u)),Ue(u,u));return o}function st(e,t,n,o){var s,a,r,u,d;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(r=s[a])&&(r.__=e,t=st(r,t,n,!1));return t}for(t&&!t.parentNode&&(t=Z(e))&&!t.parentNode&&(t=null),u=e.__e,d=t;d&&d.nodeType==8;)d=d.nextSibling;for(u!=d&&(!o&&n.moveBefore&&u.parentNode?n.moveBefore(u,t):n.insertBefore(u,t||null)),t=u;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Mt(e,t,n,o){var s,a=e.key,r=e.type,u=t[n],d=u&&!(2&u.__u);if(u===null&&a==null||d&&a==u.key&&r==u.type)return n;if(o>(d?1:0)){for(s=n-1;s>=0;s--)if((u=t[s])&&!(2&u.__u)&&a==u.key&&r==u.type)return s;for(s=n+1;s<t.length;s++)if((u=t[s])&&!(2&u.__u)&&a==u.key&&r==u.type)return s}return-1}function Ge(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function pe(e,t,n,o,s){var a,r;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Ge(e.style,t);if(n)for(t in n)o&&n[t]===o[t]||Ge(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof o=="function"||(r=Ee[t]||(Ee[t]=Ht(t)),(e.__a||(e.__a={}))[t]=Te,a=t!=(t=t.replace(Ze,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,r,a):e.removeEventListener(t,r,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Ht(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[_e]==null)t[_e]=Te++;else if(t[_e]<this.__a[e])return;return n(x.event?x.event(t):t)}}}function je(e,t,n,o,s,a,r,u,d,p){var l,h,f,c,_,$,m,g,y,C,b,Y,We,ze,X,Ve,z,G,J=t.type;if(t.constructor!==ie)return null;128&n.__u&&(d=32&n.__u,l=n.__c.__z)&&(t.__u|=d,h=a=[],l.nodeType==8?u=fe(l,a):a.push(l),u=a[0]||u),(l=x.__b)&&l(t);e:if(typeof J=="function"){f=r.length;try{if(g=t.props,y=(l=J.prototype)&&l.render,C=(l=J.contextType)&&o[l.__c],b=l?C?C.props.value:l.__:o,(c=n.__c)?(t.__c=c,2&c.__g&&(c.__g|=1)):(y?t.__c=c=new J(g,b):(t.__c=c=new de(g,b),c.constructor=J,c.render=Ft),C&&C.sub(c),c.state||(c.state={}),c.__n=o,c.__g|=8,c.__h=[],c.__k=[]),y&&(c.__s||(c.__s=c.state),J.getDerivedStateFromProps&&(c.__s==c.state&&(c.__s=Q({},c.__s)),Q(c.__s,J.getDerivedStateFromProps(g,c.__s)))),_=c.props,$=c.state,c.__v=t,n.__c){if(g!==_&&y&&!J.getDerivedStateFromProps&&c.componentWillReceiveProps&&c.componentWillReceiveProps(g,b),t.__v==n.__v&&!(8&c.__g)||!(4&c.__g)&&c.shouldComponentUpdate&&c.shouldComponentUpdate(g,c.__s,b)===!1){t.__v!=n.__v&&(c.props=g,c.state=c.__s,c.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(L){L&&(L.__=t)}),me.push.apply(c.__h,c.__k),c.__k=[],c.__h.length&&r.push(c),u=Z(n);break e}c.componentWillUpdate&&c.componentWillUpdate(g,c.__s,b),y&&c.componentDidUpdate&&c.__h.push(function(){c.componentDidUpdate(_,$,m)})}else y&&!J.getDerivedStateFromProps&&c.componentWillMount&&c.componentWillMount(),y&&c.componentDidMount&&c.__h.push(c.componentDidMount);c.context=b,c.props=g,c.__P=e,c.__g&=-5,Y=x.__r,We=y?1:25;do c.__g&=-9,Y&&Y(t),l=c.render(c.props,c.state=c.__s,c.context);while(8&c.__g&&--We);y&&(me.push.apply(c.__h,c.__k),c.__k=[]),c.state=c.__s,c.getChildContext&&(o=Q({},o,c.getChildContext())),y&&n.__c&&c.getSnapshotBeforeUpdate&&(m=c.getSnapshotBeforeUpdate(_,$)),ze=l&&l.type===he&&l.key==null?l.props.children:l,g.__P&&(l=u,s=(e=g.__P).namespaceURI,d=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(L){L&&Ue(L,L)}),n.__k=null),u=n.__k&&Z(n,0)),u=at(e,ze,t,n,o,s,a,r,u,d,p),g.__P&&(t.__e=null,u=l),t.__u&=-161,h&&h.some(K),c.__h.length&&r.push(c),1&c.__g&&(c.__g&=-4)}catch(L){if(r.length=f,t.__v=null,d||a)if(L&&L.then){if(t.__u|=128|d,a){for(~(z=a.indexOf(u||void 0))||(z=a.length);(G=a[z-1])&&G.nodeType==8;)z--;for(;z<a.length;z++)if(G=a[z])if(a[z]=null,X){if(G==Ve)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(Ve=fe(X=G))}}if(!X){for(;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;X=u}(l=fe(X=t.__c.__z||(t.__c.__z=X)))?(t.__e=X,u=l):t.__e=u,u=u&&u.nextSibling}else a&&a.some(K);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(Ye){Ye&&(Ye.__=t)}),L&&L.then||ot(t),(l=n.__c)&&l.__v!=t&&((t.__c=l).__v=t),x.__e(L,t,n)}}else u=t.__e=Jt(n.__e,t,n,o,s,a,r,d,p,e);return(l=x.diffed)&&l(t),u}function fe(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function ot(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ot))}function rt(e,t,n){for(var o=0;o<n.length;)Pe(n[o++],n[o++],n[o++]);x.__c&&x.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){x.__e(a,s.__v)}})}function Jt(e,t,n,o,s,a,r,u,d,p){var l,h,f,c,_,$,m,g,y=n.props||ve,C=t.props,b=t.type;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(l=0;l<a.length;l++)if((_=a[l])&&(b?_.localName==b:_.nodeType==3)){e=_,a[l]=null;break}}if(!e){if(g=p.ownerDocument||document,!b)return g.createTextNode(C);e=g.createElementNS(s,b,C.is?C:p),u&&(x.__m&&x.__m(t,a),u=!1),a=null}if(b){if(p=b=="template"&&e.content||e,a=b=="textarea"&&C.defaultValue!=null?null:a&&Re.call(p.childNodes),!u&&a)for(y={},l=0;l<e.attributes.length;l++)y[(_=e.attributes[l]).name]=_.value;for(l in y)_=y[l],l=="dangerouslySetInnerHTML"?f=_:l=="children"||l in C||l=="value"&&"defaultValue"in C||l=="checked"&&"defaultChecked"in C||pe(e,l,null,_,s);for(l in C)_=C[l],l=="children"?c=_:l=="dangerouslySetInnerHTML"?h=_:l=="value"?$=_:l=="checked"?m=_:u&&typeof _!="function"||y[l]===_||pe(e,l,_,y[l],s);h?(u||f&&(h.__html==f.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[]):(f&&(e.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Lt.test(b))&&(s="http://www.w3.org/1999/xhtml"),at(p,c,t,n,o,s,a,r,a?a[0]:n.__k&&Z(n,0),u,d),a&&a.some(K)),u&&b!="textarea"||(l="value",b=="progress"&&$==null?e.removeAttribute(l):$==null||$===e[l]&&(b!="progress"||$)||pe(e,l,$,y[l],s),l="checked",m!=null&&m!=e[l]&&pe(e,l,m,y[l],s))}else y===C||u&&e.data==C||(e.data=C);return e}function Pe(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){x.__e(s,n)}}function Ue(e,t,n){var o,s,a,r;if(x.unmount&&x.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||Pe(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(u){x.__e(u,t)}o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&Ue(o[r],t,typeof e.type!="function"||n&&!e.props.__P);n||((o=e.__c)&&(o=o.__z)&&(s=fe(o,a=[]))&&(o==e.__e&&a.some(K),K(s),K(o)),K(e.__e)),e.__e=e.__c=e.__=null}function Ft(e,t,n){return this.constructor(e,n)}function it(e,t){var n,o,s,a;x.__&&x.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=re(he,{children:[e]}),s=[],a=[],je(t,t.__k,o||ve,ve,t.namespaceURI,o?null:t.firstChild?Re.call(t.childNodes):null,s,o?o.__e:t.firstChild,n,a),rt(s,t.__k,a),t.__k.props.children=null}x={__e:function(e,t,n,o){for(var s,a,r;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((r=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,o||{}),r=1),r&&8&s.__g)return void(s.__g|=2)}catch(u){e=u}}throw $e=0,e}},Ke=0,qt=function(e){return e!=null&&e.constructor===ie},de.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Q({},this.state)),typeof e=="function"&&(e=e(Q({},n),this.props)),e&&(Q(n,e),this.__v&&(t&&this.__k.push(t),Xe(this)))},de.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Xe(this))},de.prototype.render=he,V=[],$e=0,Qe=function(e,t){return e.__v.__b-t.__v.__b},_e=Symbol(),Ze=/(PointerCapture)$|Capture$/i,Te=0,Ee={},Bt=0;var $t,D,lt,Ne=Object.is,Oe=0,vt=[],ye=[],j=x,ct=j.__r,ut=j.diffed,pt=j.__c,_t=j.unmount;function mt(e){var t=$t++;j.__h&&j.__h(D,t,Oe||e),Oe=0;var n=D.__H||(D.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function v(e){return Oe=1,Wt(yt,e)}function Wt(e,t,n){var o,s=mt(2);return s.t=e,s.__c||(s.__=[n?n(t):yt(void 0,t),function(a){var r=(s.__N||s.__)[0],u=s.t(r,a);Ne(r,u)||(s.__N=[u,s.__[1]],s.__c.setState({}))}],s.__c=D,D.__f||(D.__f=!0,D.shouldComponentUpdate=(o=D.shouldComponentUpdate,function(a,r,u){var d=this.__H;if(!d)return!0;var p=!1,l=this.props!=a;if(d.__.some(function(f){f.__N&&(p=!0,Ne(f.__[0],f.__N[0])||(l=!0))}),o){var h=o.call(this,a,r,u);return p?h||l:h}return!p||l}))),s.__}function I(e,t){var n=mt(3);!j.__s&&Yt(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,D.__H.__h.push(n))}function ht(e){for(var t,n=[],o=function(){try{le(t)}catch(s){e?j.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=ye.shift();)o();ye=n}function zt(){var e;do for(ht(1);e=vt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(le),t.__h.some(qe),t.__h=[]}catch(n){t.__h=[],j.__e(n,e.__v)}}while(ye.length)}j.__k=ht,j.__r=function(e){ct&&ct(e);var t=e.__c,n=t.__H;n&&(D==t?t.__h=[]:(n.__h.some(le),n.__h.some(qe)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),D=t,$t=0},j.diffed=function(e){ut&&ut(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&ft(vt.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),D=null},j.__c=function(e,t){t.some(function(n){try{n.__h.some(le),n.__h=n.__h.filter(function(o){return!o.__||qe(o)})}catch(o){n.__h=[function(){throw o}]}}),pt&&pt(e,t)},j.unmount=function(e){_t&&_t(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,ft(ye.push(s))}else le(s)}catch(a){t=a}}),o.__H=void 0,t&&j.__e(t,o.__v))};var dt=typeof requestAnimationFrame=="function";function Vt(e){var t=function(){clearTimeout(n),dt&&cancelAnimationFrame(o),setTimeout(e)},n=setTimeout(t,35),o=dt&&requestAnimationFrame(t)}function ft(e){e!=1&&lt==j.requestAnimationFrame||((lt=j.requestAnimationFrame)||Vt)(zt)}function le(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function qe(e){e.__c=e.__()}function Yt(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!Ne(n,e[o])})}function yt(e,t){return typeof t=="function"?t(e):t}var bt=function(e,t,n,o){var s;t[0]=0;for(var a=1;a<t.length;a++){var r=t[a++],u=t[a]?(t[0]|=r?1:2,n[t[a++]]):t[++a];r===3?o[0]=u:r===4?o[1]=Object.assign(o[1]||{},u):r===5?(o[1]=o[1]||{})[t[++a]]=u:r===6?o[1][t[++a]]+=u+"":r?(s=e.apply(u,bt(e,u,n,["",null])),o.push(s),u[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):o.push(u)}return o},gt=new Map;function kt(e){var t=gt.get(this);return t||(t=new Map,gt.set(this,t)),(t=bt(this,t.get(e)||(t.set(e,t=(function(n){for(var o,s,a=1,r="",u="",d=[0],p=function(f){a===1&&(f||(r=r.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,f,r):a===3&&(f||r)?(d.push(3,f,r),a=2):a===2&&r==="..."&&f?d.push(4,f,0):a===2&&r&&!f?d.push(5,0,!0,r):a>=5&&((r||!f&&a===5)&&(d.push(a,0,r,s),a=6),f&&(d.push(a,f,0,s),a=6)),r=""},l=0;l<n.length;l++){l&&(a===1&&p(),p(l));for(var h=0;h<n[l].length;h++)o=n[l][h],a===1?o==="<"?(p(),d=[d],a=3):r+=o:a===4?r==="--"&&o===">"?(a=1,r=""):r=o+r[0]:u?o===u?u="":r+=o:o==='"'||o==="'"?u=o:o===">"?(p(),a=1):a&&(o==="="?(a=5,s=r,r=""):o==="/"&&(a<5||n[l][h+1]===">")?(p(),a===3&&(d=d[0]),a=d,(d=d[0]).push(2,0,a),a=0):o===" "||o==="	"||o===`
`||o==="\r"?(p(),a=2):r+=o),a===3&&r==="!--"&&(a=4,d=d[0])}return p(),d})(e)),t),arguments,[])).length>1?t:t[0]}var O={name:"\u0648\u0638\u064A\u0641\u0629",tagline:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0635\u0631 \u0648\u0627\u0644\u062E\u0644\u064A\u062C \u2014 \u0628\u0648\u0633\u064A\u0637 \u0628\u0634\u0631\u064A",email:"ahmedhr.business@gmail.com",url:"https://khabeeralbeit.com/wazeefa",supabaseUrl:"https://cbbjiucmzadwrrejamxs.supabase.co",supabaseKey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNiYmppdWNtemFkd3JyZWphbXhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwMjM5NDIsImV4cCI6MjExMzU5OTk0Mn0.0Ar0cMeWAr7U3kNfR2rdJL9L_b2NEJOGr7T8-mDblJU"},R={level:{ar:"\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0648\u0638\u064A\u0641\u064A",values:[{key:"workers",ar:"\u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",slug:"workers",search:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",top:!0},{key:"specialists",ar:"\u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646",slug:"specialists",search:"\u0648\u0638\u0627\u064A\u0641 \u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646"},{key:"managers",ar:"\u0645\u062F\u064A\u0631\u064A\u0646",slug:"managers",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062F\u064A\u0631\u064A\u0646"},{key:"executive",ar:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",slug:"executive",search:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"}]},place:{ar:"\u0627\u0644\u0645\u0643\u0627\u0646",values:[{key:"from_home",ar:"\u0634\u063A\u0644 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",slug:"from-home",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",top:!0},{key:"remote",ar:"\u0634\u063A\u0644 \u0639\u0646 \u0628\u0639\u062F",slug:"remote",search:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0646 \u0628\u0639\u062F",top:!0},{key:"abroad",ar:"\u062A\u0648\u0638\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",slug:"abroad",search:"\u0648\u0638\u0627\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",top:!0}]},type:{ar:"\u0646\u0648\u0639 \u0627\u0644\u0634\u063A\u0644",values:[{key:"full_time",ar:"\u062F\u0627\u0626\u0645",slug:"full-time",search:"\u0648\u0638\u0627\u064A\u0641 \u062F\u0627\u0626\u0645\u0629"},{key:"seasonal",ar:"\u0645\u0648\u0633\u0645\u064A",slug:"seasonal",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0648\u0633\u0645\u064A\u0629"},{key:"part_time",ar:"\u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A",slug:"part-time",search:"\u0648\u0638\u0627\u064A\u0641 \u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A"},{key:"freelance",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633",slug:"freelance",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u0631\u064A\u0644\u0627\u0646\u0633"}]},sector:{ar:"\u0627\u0644\u0645\u062C\u0627\u0644",values:[{key:"health",ar:"\u0637\u0628\u064A \u0648\u0635\u062D\u0629",slug:"health",search:"\u0648\u0638\u0627\u064A\u0641 \u062A\u0645\u0631\u064A\u0636 \u0648\u0635\u062D\u0629",top:!0},{key:"contracting",ar:"\u0645\u0642\u0627\u0648\u0644\u0627\u062A",slug:"contracting",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0642\u0627\u0648\u0644\u0627\u062A",top:!0},{key:"education",ar:"\u0645\u062F\u0627\u0631\u0633 \u0648\u062A\u0639\u0644\u064A\u0645",slug:"education",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062F\u0627\u0631\u0633 \u0648\u062A\u0639\u0644\u064A\u0645",top:!0},{key:"maintenance",ar:"\u0635\u064A\u0627\u0646\u0629 \u0648\u0623\u062C\u0647\u0632\u0629 \u0645\u0646\u0632\u0644\u064A\u0629",slug:"maintenance",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u0646\u064A\u064A\u0646 \u0648\u0635\u064A\u0627\u0646\u0629",top:!0},{key:"hr",ar:"\u0645\u0648\u0627\u0631\u062F \u0628\u0634\u0631\u064A\u0629 \u0648\u062A\u0648\u0638\u064A\u0641",slug:"hr",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0648\u0627\u0631\u062F \u0628\u0634\u0631\u064A\u0629"},{key:"security",ar:"\u0623\u0645\u0646 \u0648\u062D\u0631\u0627\u0633\u0629",slug:"security",search:"\u0648\u0638\u0627\u064A\u0641 \u0623\u0645\u0646 \u0648\u062D\u0631\u0627\u0633\u0629",top:!0},{key:"call_center",ar:"\u0643\u0648\u0644 \u0633\u0646\u062A\u0631 \u0648\u062F\u0639\u0645 \u0639\u0645\u0644\u0627\u0621",slug:"call-center",search:"\u0648\u0638\u0627\u064A\u0641 \u0643\u0648\u0644 \u0633\u0646\u062A\u0631",top:!0},{key:"restaurants",ar:"\u0645\u0637\u0627\u0639\u0645 \u0648\u0643\u0627\u0641\u064A\u0647\u0627\u062A",slug:"restaurants",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0637\u0627\u0639\u0645 \u0648\u0643\u0627\u0641\u064A\u0647\u0627\u062A"},{key:"tourism",ar:"\u0633\u064A\u0627\u062D\u0629 \u0648\u0641\u0646\u0627\u062F\u0642",slug:"tourism",search:"\u0648\u0638\u0627\u064A\u0641 \u0633\u064A\u0627\u062D\u0629 \u0648\u0641\u0646\u0627\u062F\u0642"},{key:"sales",ar:"\u062A\u062C\u0627\u0631\u0629 \u0648\u0645\u0628\u064A\u0639\u0627\u062A",slug:"sales",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0628\u064A\u0639\u0627\u062A"},{key:"transport",ar:"\u0646\u0642\u0644 \u0648\u0634\u062D\u0646",slug:"transport",search:"\u0648\u0638\u0627\u064A\u0641 \u0646\u0642\u0644 \u0648\u0634\u062D\u0646"},{key:"agriculture",ar:"\u0632\u0631\u0627\u0639\u0629",slug:"agriculture",search:"\u0648\u0638\u0627\u064A\u0641 \u0632\u0631\u0627\u0639\u0629"},{key:"crafts",ar:"\u062D\u0631\u0641 \u0648\u0635\u0646\u0627\u0639\u0627\u062A",slug:"crafts",search:"\u0648\u0638\u0627\u064A\u0641 \u062D\u0631\u0641 \u0648\u0635\u0646\u0627\u0639\u0627\u062A"},{key:"general",ar:"\u0628\u0627\u0642\u064A \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A",slug:"general",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062A\u0646\u0648\u0639\u0629"}]}};var F=[{key:"sa",ar:"\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",gulf:!0,cities:["\u0627\u0644\u0631\u064A\u0627\u0636","\u062C\u062F\u0629","\u0627\u0644\u062F\u0645\u0627\u0645","\u0645\u0643\u0629","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"]},{key:"ae",ar:"\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",gulf:!0,cities:["\u062F\u0628\u064A","\u0623\u0628\u0648\u0638\u0628\u064A","\u0627\u0644\u0634\u0627\u0631\u0642\u0629"]},{key:"kw",ar:"\u0627\u0644\u0643\u0648\u064A\u062A",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0643\u0648\u064A\u062A",gulf:!0,cities:["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A","\u062D\u0648\u0644\u064A","\u0627\u0644\u0641\u0631\u0648\u0627\u0646\u064A\u0629"]},{key:"qa",ar:"\u0642\u0637\u0631",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0642\u0637\u0631",gulf:!0,cities:["\u0627\u0644\u062F\u0648\u062D\u0629","\u0627\u0644\u0648\u0643\u0631\u0629"]},{key:"om",ar:"\u0639\u0645\u0627\u0646",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0639\u0645\u0627\u0646",gulf:!0,cities:["\u0645\u0633\u0642\u0637","\u0635\u0644\u0627\u0644\u0629"]},{key:"bh",ar:"\u0627\u0644\u0628\u062D\u0631\u064A\u0646",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0628\u062D\u0631\u064A\u0646",gulf:!0,cities:["\u0627\u0644\u0645\u0646\u0627\u0645\u0629","\u0627\u0644\u0645\u062D\u0631\u0642"]},{key:"eg",ar:"\u0645\u0635\u0631",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0645\u0635\u0631",gulf:!1,cities:["\u0627\u0644\u0642\u0627\u0647\u0631\u0629","\u0627\u0644\u062C\u064A\u0632\u0629","\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629","\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629","\u0637\u0646\u0637\u0627"]},{key:"ca",ar:"\u0643\u0646\u062F\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0643\u0646\u062F\u0627",gulf:!1,cities:["\u062A\u0648\u0631\u0648\u0646\u062A\u0648","\u0645\u0648\u0646\u062A\u0631\u064A\u0627\u0644","\u0641\u0627\u0646\u0643\u0648\u0641\u0631"]},{key:"de",ar:"\u0623\u0644\u0645\u0627\u0646\u064A\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0623\u0644\u0645\u0627\u0646\u064A\u0627",gulf:!1,cities:["\u0628\u0631\u0644\u064A\u0646","\u0645\u064A\u0648\u0646\u062E"]},{key:"gb",ar:"\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",gulf:!1,cities:["\u0644\u0646\u062F\u0646","\u0645\u0627\u0646\u0634\u0633\u062A\u0631"]}],ge={onsite:"\u0641\u064A \u0645\u0642\u0631 \u0627\u0644\u0634\u0631\u0643\u0629",from_home:"\u0634\u063A\u0644 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",remote:"\u0634\u063A\u0644 \u0639\u0646 \u0628\u0639\u062F",abroad:"\u0628\u0627\u0644\u062E\u0627\u0631\u062C"},be={full_time:"\u062F\u0627\u0626\u0645",seasonal:"\u0645\u0648\u0633\u0645\u064A",part_time:"\u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A",freelance:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633"},ke={workers:"\u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",specialists:"\u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646",managers:"\u0645\u062F\u064A\u0631\u064A\u0646",executive:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},we=Object.fromEntries(R.sector.values.map(e=>[e.key,e.ar])),ee=Object.fromEntries(F.map(e=>[e.key,e.ar])),xe=[{key:"home",ar:"\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",url:"/"},{key:"workers",ar:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646",url:"/jobs/workers/"},{key:"from-home",ar:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",url:"/jobs/from-home/"},{key:"remote",ar:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0646 \u0628\u0639\u062F",url:"/jobs/remote/"},{key:"abroad",ar:"\u0648\u0638\u0627\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",url:"/jobs/abroad/"},{key:"training",ar:"\u0643\u0648\u0631\u0633\u0627\u062A \u062A\u062F\u0631\u064A\u0628",url:"/training/"},{key:"freelancers",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631\u0632",url:"/freelancers/"}],wt={new:"\u062C\u062F\u064A\u062F",reviewed:"\u0627\u062A\u0634\u0627\u0641",shortlisted:"\u0645\u0631\u0634\u0651\u062D",rejected:"\u0645\u0631\u0641\u0648\u0636",hired:"\u0627\u062A\u0639\u064A\u0651\u0646"};var i=kt.bind(tt);function w({children:e,onClick:t,kind:n="primary",type:o="button",disabled:s,cls:a=""}){return i`<button type=${o} class=${"btn "+n+" "+a} onClick=${t} disabled=${s}>${e}</button>`}function Be({label:e,children:t,hint:n}){return i`<label class="field"><span class="lbl">${e}</span>${t}${n?i`<span class="hint">${n}</span>`:null}</label>`}function k({label:e,value:t,onInput:n,type:o="text",ph:s,required:a,hint:r}){return i`<${Be} label=${e} hint=${r}>
    <input class="inp" type=${o} value=${t||""} placeholder=${s||""} required=${a}
      onInput=${u=>n(u.currentTarget.value)} />
  <//>`}function M({label:e,value:t,onInput:n,ph:o,rows:s=4,hint:a}){return i`<${Be} label=${e} hint=${a}>
    <textarea class="inp" rows=${s} placeholder=${o||""} onInput=${r=>n(r.currentTarget.value)}>${t||""}</textarea>
  <//>`}function S({label:e,value:t,onInput:n,options:o,hint:s}){return i`<${Be} label=${e} hint=${s}>
    <select class="inp" value=${t||""} onChange=${a=>n(a.currentTarget.value)}>
      ${o.map(a=>i`<option value=${a.key}>${a.ar}</option>`)}
    </select>
  <//>`}function U({children:e,tone:t="muted"}){return i`<span class=${"badge "+t}>${e}</span>`}function T({title:e,children:t}){return i`<div class="empty"><b>${e}</b>${t?i`<p>${t}</p>`:null}</div>`}function E(){return i`<div class="spinner">بتحمّل…</div>`}function P({msg:e}){return e?i`<div class="err">${e}</div>`:null}function Le(e,t,n){let o=n==="SAR"?"\u0631\u064A\u0627\u0644":n==="AED"?"\u062F\u0631\u0647\u0645":n==="KWD"?"\u062F\u064A\u0646\u0627\u0631":n==="QAR"?"\u0631\u064A\u0627\u0644 \u0642\u0637\u0631\u064A":n==="OMR"?"\u0631\u064A\u0627\u0644 \u0639\u0645\u0627\u0646\u064A":n==="BHD"?"\u062F\u064A\u0646\u0627\u0631 \u0628\u062D\u0631\u064A\u0646\u064A":n==="USD"?"\u062F\u0648\u0644\u0627\u0631":n==="EUR"?"\u064A\u0648\u0631\u0648":"\u062C\u0646\u064A\u0647",s=a=>Number(a).toLocaleString("en-US");return e&&t?s(e)+" \u2014 "+s(t)+" "+o:e?"\u0645\u0646 "+s(e)+" "+o:t?"\u0644\u062D\u062F "+s(t)+" "+o:"\u0627\u0644\u0631\u0627\u062A\u0628 \u062D\u0633\u0628 \u0627\u0644\u062E\u0628\u0631\u0629"}function H(e){if(!e)return"";let t=new Date(e),n=Math.floor((Date.now()-t.getTime())/864e5);return n<=0?"\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629":n===1?"\u0627\u0645\u0628\u0627\u0631\u062D":n<30?"\u0645\u0646 "+n+" \u064A\u0648\u0645":t.toLocaleDateString("ar-EG",{day:"numeric",month:"long"})}function De(e){return[we[e.sector]||"",ke[e.level]||"",ge[e.place]||"",be[e.job_type]||"",ee[e.country]||e.country||""].filter(Boolean)}function Se({job:e,onOpen:t}){return i`<div class="card jobcard" onClick=${()=>t&&t(e)}>
    <div class="jobtop">
      <h3>${e.title}</h3>
      <span class="when">${H(e.posted_at)}</span>
    </div>
    <div class="co">${e.company_name||"\u0634\u0631\u0643\u0629"}${e.city?" \xB7 "+e.city:""}</div>
    <div class="tags">${De(e).map(n=>i`<${U}>${n}<//>`)}</div>
    <div class="pay">${Le(e.salary_min,e.salary_max,e.currency)}</div>
  </div>`}function Ce({status:e}){return i`<${U} tone=${e==="shortlisted"||e==="hired"?"ok":e==="rejected"?"bad":e==="new"?"warn":"muted"}>${wt[e]||e}<//>`}var Me="wz_session",B=null;try{B=JSON.parse(localStorage.getItem(Me)||"null")}catch{B=null}function ae(e){B=e;try{e?localStorage.setItem(Me,JSON.stringify(e)):localStorage.removeItem(Me)}catch{}}async function He(e,t={}){let n=await fetch(O.supabaseUrl+"/auth/v1"+e,{...t,headers:{apikey:O.supabaseKey,"Content-Type":"application/json",...t.headers||{}}}),o=await n.json().catch(()=>({}));if(!n.ok){let s=o.msg||o.error_description||o.message||o.error||"\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629",a=new Error(Xt(s));throw a.raw=s,a.status=n.status,a}return o}function Xt(e){let t=String(e).toLowerCase();return t.includes("already registered")||t.includes("already exists")?"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u062A\u0633\u062C\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647. \u062C\u0631\u0651\u0628 \u062A\u062F\u062E\u0644.":t.includes("invalid login")||t.includes("invalid_grant")?"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u0644\u0637.":t.includes("password")&&t.includes("6")?"\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0644\u0627\u0632\u0645 \u0666 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.":t.includes("unable to validate email")||t.includes("invalid email")?"\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0635\u062D\u064A\u062D.":t.includes("email not confirmed")?"\u0644\u0627\u0632\u0645 \u062A\u0623\u0643\u062F \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0627\u0644\u0623\u0648\u0644.":e}async function xt(e,t,n){let o=await He("/signup",{method:"POST",body:JSON.stringify({email:e,password:t,data:n})});return o.access_token&&ae({...o,email:e}),o}async function Je(e,t){let n=await He("/token?grant_type=password",{method:"POST",body:JSON.stringify({email:e,password:t})});return ae({...n,email:e}),n}function St(){ae(null)}function N(){return B?B.user:null}async function Gt(){if(!B||!B.refresh_token)return ae(null),null;try{let e=await He("/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:B.refresh_token})});return ae({...B,...e}),e.access_token}catch{return ae(null),null}}async function Kt(){if(!B)return null;let e=B.expires_at?B.expires_at*1e3:0;return e&&Date.now()>e-6e4?await Gt():B.access_token}async function Ae(e,t={}){let n=await Kt(),o={apikey:O.supabaseKey,"Content-Type":"application/json",...n?{Authorization:"Bearer "+n}:{Authorization:"Bearer "+O.supabaseKey},...t.headers||{}},s=await fetch(O.supabaseUrl+"/rest/v1"+e,{...t,headers:o}),a=await s.text(),r=null;try{r=a?JSON.parse(a):null}catch{r=a}if(!s.ok){let u=r&&(r.message||r.hint||r.details)||"\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644",d=new Error(u);throw d.status=s.status,d.data=r,d}return r}function A(e,t="",n={}){return Ae("/"+e+(t?"?"+t:""),n)}function W(e,t){return Ae("/"+e,{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify(t)})}function q(e,t,n){return Ae("/"+e+"?"+t,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(n)})}function Ct(e,t={}){return Ae("/rpc/"+e,{method:"POST",body:JSON.stringify(t)})}async function se(){let e=N();if(!e)return null;let t=await A("profiles","id=eq."+e.id+"&select=*");return t&&t[0]?t[0]:null}var ue=(e,t)=>[{key:"",ar:t}].concat(e.map(n=>({key:n.key,ar:n.ar})));function At({initial:e}){let[t,n]=v(""),[o,s]=v(e&&e.sector||""),[a,r]=v(e&&e.level||""),[u,d]=v(e&&e.place||""),[p,l]=v(e&&e.type||""),[h,f]=v(e&&e.country||""),[c,_]=v(null),[$,m]=v(""),[g,y]=v(!1);async function C(){y(!0),m("");try{let b="status=eq.active&select=id,slug,title,company_name,sector,level,place,job_type,country,city,salary_min,salary_max,currency,posted_at,source_kind&order=posted_at.desc&limit=40";o&&(b+="&sector=eq."+o),a&&(b+="&level=eq."+a),u&&(b+="&place=eq."+u),p&&(b+="&job_type=eq."+p),h&&(b+="&country=eq."+h),t.trim()&&(b+="&title=ilike.*"+encodeURIComponent(t.trim())+"*");let Y=await A("jobs",b);_(Y||[])}catch(b){m(b.message)}finally{y(!1)}}return I(()=>{C()},[]),i`<div class="wrap">
    <h1>دوّر على شغل</h1>
    <div class="filters card">
      <input class="inp" placeholder="اسم الوظيفة (مثال: فني تكييف)" value=${t}
        onInput=${b=>n(b.currentTarget.value)} onKeyDown=${b=>b.key==="Enter"&&C()} />
      <${S} label="المجال" value=${o} onInput=${s} options=${ue(R.sector.values,"\u0643\u0644 \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A")} />
      <${S} label="المستوى" value=${a} onInput=${r} options=${ue(R.level.values,"\u0643\u0644 \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A")} />
      <${S} label="المكان" value=${u} onInput=${d} options=${ue(R.place.values,"\u0643\u0644 \u0627\u0644\u0623\u0645\u0627\u0643\u0646")} />
      <${S} label="النوع" value=${p} onInput=${l} options=${ue(R.type.values,"\u0643\u0644 \u0627\u0644\u0623\u0646\u0648\u0627\u0639")} />
      <${S} label="البلد" value=${h} onInput=${f} options=${ue(F,"\u0643\u0644 \u0627\u0644\u0628\u0644\u062F\u0627\u0646")} />
      <${w} onClick=${C} disabled=${g}>${g?"\u0628\u064A\u062F\u0648\u0651\u0631\u2026":"\u062F\u0648\u0651\u0631"}<//>
    </div>
    <${P} msg=${$} />
    ${c===null?i`<${E} />`:c.length===0?i`<${T} title="مفيش وظايف مطابقة دلوقتي">جرّب تشيل فلتر أو تدوّر بكلمة أوسع. الوظايف بتتحدّث كل يوم.</${T}>`:i`<div class="list">${c.map(b=>i`<${Se} job=${b} onOpen=${Y=>{location.hash="#/job/"+Y.id}} />`)}</div>`}
  </div>`}function It({id:e,go:t}){let[n,o]=v(null),[s,a]=v(""),[r,u]=v(""),[d,p]=v(!1),[l,h]=v(!1),f=N();I(()=>{(async()=>{try{let _=await A("jobs","id=eq."+e+"&select=*");o(_&&_[0]?_[0]:null)}catch(_){a(_.message)}})()},[e]);async function c(){h(!0),a("");try{let _=await se();if(!_||!_.full_name){t("#/profile");return}await W("applications",{job_id:n.id,seeker_id:f.id,cover_note:r,cv_snapshot:{profile:_,at:new Date().toISOString()}}),p(!0)}catch(_){a(_.message.includes("duplicate")?"\u0627\u0646\u062A \u0642\u062F\u0651\u0645\u062A \u0639\u0644\u0649 \u0627\u0644\u0648\u0638\u064A\u0641\u0629 \u062F\u064A \u0642\u0628\u0644 \u0643\u062F\u0647.":_.message)}finally{h(!1)}}return s&&!n?i`<div class="wrap"><${P} msg=${s} /></div>`:n?i`<div class="wrap">
    <a class="back" href="javascript:history.back()">رجوع</a>
    <div class="card">
      <h1>${n.title}</h1>
      <div class="co big">${n.company_name||""}</div>
      <div class="tags">${De(n).map(_=>i`<${U}>${_}<//>`)}</div>
      <div class="pay">${Le(n.salary_min,n.salary_max,n.currency)}</div>
      <p class="when">اتنشرت ${H(n.posted_at)}${n.views?" \xB7 "+n.views+" \u0645\u0634\u0627\u0647\u062F\u0629":""}</p>

      ${n.description?i`<h2>الوصف</h2><p class="pre">${n.description}</p>`:null}
      ${n.requirements?i`<h2>المتطلبات</h2><p class="pre">${n.requirements}</p>`:null}

      ${n.source_kind==="aggregated"?i`
        <div class="note">
          <b>الوظيفة دي منشورة عند ${n.source_name}.</b>
          <p>إحنا بنعرض ملخصها وبنودّيك على صفحة التقديم الأصلية عند الشركة. التقديم بيحصل هناك.</p>
          <a class="btn primary" href=${n.apply_url} target="_blank" rel="noopener nofollow">قدّم على موقع الشركة</a>
          <p class="src">المصدر: <a href=${n.source_url} target="_blank" rel="noopener nofollow">${n.source_name}</a></p>
        </div>`:i`
        <div class="applybox">
          <h2>قدّم على الوظيفة</h2>
          ${f?null:i`<p>لازم تدخل الأول عشان تقدّم بسيرتك.</p><${w} onClick=${()=>t("#/login")}>دخول أو حساب جديد<//>`}
          ${f&&d?i`<div class="ok">تم استلام طلبك. أحمد بيراجع الطلبات ويوصلها للشركة.</div>`:null}
          ${f&&!d?i`
            <${M} label="كلمة لصاحب العمل (اختياري)" value=${r} onInput=${u} rows=3 ph="اكتب في سطرين ليه انت مناسب للوظيفة" />
            <${w} onClick=${c} disabled=${l}>${l?"\u0628\u064A\u062A\u0628\u0639\u062A\u2026":"\u0627\u0628\u0639\u062A \u0637\u0644\u0628\u0643"}<//>`:null}
          <${P} msg=${s} />
        </div>`}
    </div>
  </div>`:i`<div class="wrap"><${E} /></div>`}function Et(){let[e,t]=v(null),[n,o]=v(""),[s,a]=v(!1),[r,u]=v(!1),d=N();if(I(()=>{(async()=>{try{t(await se())}catch(_){o(_.message)}})()},[]),!e)return i`<div class="wrap"><${E} /></div>`;let p=(_,$)=>t({...e,[_]:$}),l=Array.isArray(e.experience)?e.experience:[],h=Array.isArray(e.education)?e.education:[];async function f(){u(!0),o(""),a(!1);try{await q("profiles","id=eq."+d.id,{full_name:e.full_name,phone:e.phone,country:e.country,city:e.city,headline:e.headline,summary:e.summary,skills:e.skills,languages:e.languages,experience:e.experience,education:e.education,links:e.links,cv_language:e.cv_language}),a(!0)}catch(_){o(_.message)}finally{u(!1)}}let c=(_,$,m,g)=>{let y=_.slice();return y[$]={...y[$],[m]:g},y};return i`<div class="wrap">
    <h1>بياناتي وسيرتي</h1>
    <p class="muted">كل ما تكتبه هنا بيظهر في السيرة اللي بتتبعت مع طلباتك.</p>
    <div class="card">
      <${k} label="الاسم بالكامل" value=${e.full_name} onInput=${_=>p("full_name",_)} />
      <${k} label="المسمى الوظيفي" value=${e.headline} onInput=${_=>p("headline",_)} ph="مثال: فني تكييف وتبريد" />
      <div class="row2">
        <${k} label="الموبايل" value=${e.phone} onInput=${_=>p("phone",_)} />
        <${S} label="البلد" value=${e.country} onInput=${_=>p("country",_)} options=${F} />
      </div>
      <div class="row2">
        <${k} label="المدينة" value=${e.city} onInput=${_=>p("city",_)} />
        <${S} label="لغة السيرة" value=${e.cv_language} onInput=${_=>p("cv_language",_)}
          options=${[{key:"ar",ar:"\u0639\u0631\u0628\u064A"},{key:"en",ar:"\u0625\u0646\u062C\u0644\u064A\u0632\u064A"}]} />
      </div>
      <${M} label="نبذة عنك" value=${e.summary} onInput=${_=>p("summary",_)} rows=3 ph="٣ سطور عن خبرتك وأقوى حاجة فيك" />

      <h2>الخبرة</h2>
      ${l.map((_,$)=>i`<div class="sub card">
        <div class="row2">
          <${k} label="المسمى" value=${_.title} onInput=${m=>p("experience",c(l,$,"title",m))} />
          <${k} label="الشركة" value=${_.company} onInput=${m=>p("experience",c(l,$,"company",m))} />
        </div>
        <div class="row2">
          <${k} label="من" value=${_.from} onInput=${m=>p("experience",c(l,$,"from",m))} ph="2019" />
          <${k} label="لحد" value=${_.to} onInput=${m=>p("experience",c(l,$,"to",m))} ph="2024 أو الحالي" />
        </div>
        <${M} label="المهام" value=${_.details} onInput=${m=>p("experience",c(l,$,"details",m))} rows=3 />
        <${w} kind="ghost" onClick=${()=>p("experience",l.filter((m,g)=>g!==$))}>امسح<//>
      </div>`)}
      <${w} kind="soft" onClick=${()=>p("experience",l.concat([{title:"",company:"",from:"",to:"",details:""}]))}>+ ضيف خبرة<//>

      <h2>التعليم</h2>
      ${h.map((_,$)=>i`<div class="sub card">
        <div class="row2">
          <${k} label="المؤهل" value=${_.degree} onInput=${m=>p("education",c(h,$,"degree",m))} />
          <${k} label="الجهة" value=${_.school} onInput=${m=>p("education",c(h,$,"school",m))} />
        </div>
        <${k} label="سنة التخرج" value=${_.year} onInput=${m=>p("education",c(h,$,"year",m))} />
        <${w} kind="ghost" onClick=${()=>p("education",h.filter((m,g)=>g!==$))}>امسح<//>
      </div>`)}
      <${w} kind="soft" onClick=${()=>p("education",h.concat([{degree:"",school:"",year:""}]))}>+ ضيف مؤهل<//>

      <h2>المهارات واللغات</h2>
      <${k} label="المهارات (افصل بينهم بفاصلة)" value=${(e.skills||[]).join("\u060C ")}
        onInput=${_=>p("skills",_.split(/[،,]/).map($=>$.trim()).filter(Boolean))} />
      <${k} label="اللغات" value=${(e.languages||[]).join("\u060C ")}
        onInput=${_=>p("languages",_.split(/[،,]/).map($=>$.trim()).filter(Boolean))} />

      <${P} msg=${n} />
      ${s?i`<div class="ok">اتحفظ. <a href="#/cv">شوف السيرة</a></div>`:null}
      <div class="actions">
        <${w} onClick=${f} disabled=${r}>${r?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":"\u0627\u062D\u0641\u0638"}<//>
        <a class="btn soft" href="#/cv">معاينة السيرة</a>
      </div>
    </div>
  </div>`}function Tt(){let[e,t]=v(null);if(I(()=>{(async()=>t(await se()))()},[]),!e)return i`<div class="wrap"><${E} /></div>`;let n=e.cv_language==="en",o=Array.isArray(e.experience)?e.experience:[],s=Array.isArray(e.education)?e.education:[];return i`<div class="wrap">
    <div class="actions noprint">
      <${w} onClick=${()=>window.print()}>طباعة أو حفظ بي دي إف<//>
      <a class="btn soft" href="#/profile">تعديل البيانات</a>
    </div>
    <div class=${"cv "+(n?"ltr":"rtl")} dir=${n?"ltr":"rtl"}>
      <header>
        <h1>${e.full_name||"\u0627\u0633\u0645\u0643"}</h1>
        <div class="role">${e.headline||""}</div>
        <div class="contact">${[e.phone,e.email,e.city,e.country?ee[e.country]||e.country:""].filter(Boolean).join(" \xB7 ")}</div>
      </header>
      ${e.summary?i`<section><h2>${n?"Summary":"\u0646\u0628\u0630\u0629"}</h2><p>${e.summary}</p></section>`:null}
      ${o.length?i`<section><h2>${n?"Experience":"\u0627\u0644\u062E\u0628\u0631\u0629"}</h2>
        ${o.map(a=>i`<div class="item">
          <div class="itemhead"><b>${a.title||""}</b><span>${[a.from,a.to].filter(Boolean).join(" \u2014 ")}</span></div>
          <div class="co">${a.company||""}</div>
          ${a.details?i`<p>${a.details}</p>`:null}
        </div>`)}
      </section>`:null}
      ${s.length?i`<section><h2>${n?"Education":"\u0627\u0644\u062A\u0639\u0644\u064A\u0645"}</h2>
        ${s.map(a=>i`<div class="item"><div class="itemhead"><b>${a.degree||""}</b><span>${a.year||""}</span></div><div class="co">${a.school||""}</div></div>`)}
      </section>`:null}
      ${(e.skills||[]).length?i`<section><h2>${n?"Skills":"\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062A"}</h2><p>${e.skills.join(" \xB7 ")}</p></section>`:null}
      ${(e.languages||[]).length?i`<section><h2>${n?"Languages":"\u0627\u0644\u0644\u063A\u0627\u062A"}</h2><p>${e.languages.join(" \xB7 ")}</p></section>`:null}
      <footer class="cvfoot">اتعملت على ${O.name} — منصة التوظيف العربية</footer>
    </div>
  </div>`}function Rt(){let[e,t]=v(null);return I(()=>{(async()=>{let n=N(),o=await A("applications","seeker_id=eq."+n.id+"&select=*,jobs(title,company_name,id)&order=created_at.desc");t(o||[])})()},[]),e?i`<div class="wrap">
    <h1>طلباتي</h1>
    ${e.length===0?i`<${T} title="لسه مبعتّش طلبات">افتح أي وظيفة وابعت طلبك بسيرتك.</${T}>`:i`<div class="list">${e.map(n=>i`<div class="card">
        <div class="jobtop"><h3>${n.jobs?n.jobs.title:"\u0648\u0638\u064A\u0641\u0629"}</h3><${U} tone=${n.status==="shortlisted"?"ok":n.status==="rejected"?"bad":"muted"}>${STATUS_AR[n.status]}<//></div>
        <div class="co">${n.jobs?n.jobs.company_name:""}</div>
        <p class="when">${H(n.created_at)}</p>
      </div>`)}</div>`}
  </div>`:i`<div class="wrap"><${E} /></div>`}function jt({go:e}){let[t,n]=v(null),[o,s]=v(null),[a,r]=v(null),u=N();async function d(){let p=await A("companies","owner_id=eq."+u.id+"&select=*"),l=p&&p[0]?p[0]:null;if(n(l),l){let h=await A("jobs","company_id=eq."+l.id+"&select=*&order=created_at.desc");s(h||[]);let f=await A("applications","select=*,jobs!inner(title,company_id)&jobs.company_id=eq."+l.id+"&order=created_at.desc");r(f||[])}else s([]),r([])}return I(()=>{d()},[]),o===null?i`<div class="wrap"><${E} /></div>`:i`<div class="wrap">
    <h1>لوحة الشركة</h1>
    ${t?i`
      <div class="card">
        <div class="jobtop"><h2>${t.name}</h2><a class="btn soft" href="#/company/edit">تعديل بيانات الشركة</a></div>
        <p class="muted">${we[t.sector]||""} · ${t.city||""} ${t.country?"\xB7 "+(ee[t.country]||""):""}</p>
        <div class="actions"><a class="btn primary" href="#/company/new-job">+ انشر وظيفة</a></div>
      </div>

      <h2>وظايفي (${o.length})</h2>
      ${o.length===0?i`<${T} title="لسه منشرتش وظيفة">انشر أول وظيفة وهتظهر للناس في نفس اللحظة.</${T}>`:i`<div class="list">${o.map(p=>i`<div class="card">
          <div class="jobtop"><h3>${p.title}</h3><${U} tone=${p.status==="active"?"ok":"muted"}>${p.status==="active"?"\u0645\u0646\u0634\u0648\u0631\u0629":p.status==="closed"?"\u0645\u0642\u0641\u0648\u0644\u0629":p.status}<//></div>
          <p class="muted">${[ke[p.level],ge[p.place],be[p.job_type],ee[p.country]].filter(Boolean).join(" \xB7 ")}</p>
          <div class="actions">
            <a class="btn soft" href=${"#/company/applicants/"+p.id}>المتقدمين (${(a||[]).filter(l=>l.job_id===p.id).length})</a>
            ${p.status==="active"?i`<${w} kind="ghost" onClick=${async()=>{await q("jobs","id=eq."+p.id,{status:"closed"}),d()}}>اقفل الوظيفة<//>`:null}
          </div>
        </div>`)}</div>`}
    `:i`<${Fe} onSaved=${d} />`}
  </div>`}function Fe({onSaved:e}){let t=N(),[n,o]=v({name:"",sector:"general",country:"eg",city:"",website:"",about:"",contact_email:""}),[s,a]=v(""),[r,u]=v(!1),d=(l,h)=>o({...n,[l]:h});async function p(){u(!0),a("");try{let l=await A("companies","owner_id=eq."+t.id+"&select=id");l&&l[0]?await q("companies","id=eq."+l[0].id,n):await W("companies",{...n,owner_id:t.id}),e?e():location.hash="#/company"}catch(l){a(l.message)}finally{u(!1)}}return i`<div class="card">
    <h2>بيانات الشركة</h2>
    <${k} label="اسم الشركة" value=${n.name} onInput=${l=>d("name",l)} />
    <div class="row2">
      <${S} label="المجال" value=${n.sector} onInput=${l=>d("sector",l)} options=${R.sector.values} />
      <${S} label="البلد" value=${n.country} onInput=${l=>d("country",l)} options=${F} />
    </div>
    <div class="row2">
      <${k} label="المدينة" value=${n.city} onInput=${l=>d("city",l)} />
      <${k} label="الموقع الإلكتروني (اختياري)" value=${n.website} onInput=${l=>d("website",l)} />
    </div>
    <${k} label="إيميل التواصل (اختياري)" value=${n.contact_email} onInput=${l=>d("contact_email",l)} />
    <${M} label="عن الشركة" value=${n.about} onInput=${l=>d("about",l)} rows=3 />
    <${P} msg=${s} />
    <${w} onClick=${p} disabled=${r||!n.name}>${r?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":"\u0627\u062D\u0641\u0638"}<//>
  </div>`}function Pt({go:e}){let t=N(),[n,o]=v(null),[s,a]=v({title:"",sector:"general",level:"specialists",place:"onsite",job_type:"full_time",country:"eg",city:"",description:"",requirements:"",salary_min:"",salary_max:"",currency:"EGP"}),[r,u]=v(""),[d,p]=v(!1),l=(f,c)=>a({...s,[f]:c});I(()=>{(async()=>{let f=await A("companies","owner_id=eq."+t.id+"&select=*");o(f&&f[0]?f[0]:null)})()},[]);async function h(){p(!0),u("");try{let f="job-"+Math.random().toString(36).slice(2,9);await W("jobs",{...s,company_id:n.id,company_name:n.name,created_by:t.id,source_kind:"platform",status:"active",salary_min:s.salary_min?Number(s.salary_min):null,salary_max:s.salary_max?Number(s.salary_max):null,slug:f}),e("#/company")}catch(f){u(f.message)}finally{p(!1)}}return n?i`<div class="wrap">
    <h1>وظيفة جديدة</h1>
    <div class="card">
      <${k} label="اسم الوظيفة" value=${s.title} onInput=${f=>l("title",f)} ph="مثال: فني تكييف — الرياض" />
      <div class="row2">
        <${S} label="المجال" value=${s.sector} onInput=${f=>l("sector",f)} options=${R.sector.values} />
        <${S} label="المستوى" value=${s.level} onInput=${f=>l("level",f)} options=${R.level.values} />
      </div>
      <div class="row2">
        <${S} label="المكان" value=${s.place} onInput=${f=>l("place",f)} options=${R.place.values} />
        <${S} label="النوع" value=${s.job_type} onInput=${f=>l("job_type",f)} options=${R.type.values} />
      </div>
      <div class="row2">
        <${S} label="البلد" value=${s.country} onInput=${f=>l("country",f)} options=${F} />
        <${k} label="المدينة" value=${s.city} onInput=${f=>l("city",f)} />
      </div>
      <div class="row2">
        <${k} label="الراتب من" value=${s.salary_min} onInput=${f=>l("salary_min",f)} />
        <${k} label="لحد" value=${s.salary_max} onInput=${f=>l("salary_max",f)} />
      </div>
      <${S} label="العملة" value=${s.currency} onInput=${f=>l("currency",f)}
        options=${[{key:"EGP",ar:"\u062C\u0646\u064A\u0647 \u0645\u0635\u0631\u064A"},{key:"SAR",ar:"\u0631\u064A\u0627\u0644 \u0633\u0639\u0648\u062F\u064A"},{key:"AED",ar:"\u062F\u0631\u0647\u0645 \u0625\u0645\u0627\u0631\u0627\u062A\u064A"},{key:"KWD",ar:"\u062F\u064A\u0646\u0627\u0631 \u0643\u0648\u064A\u062A\u064A"},{key:"QAR",ar:"\u0631\u064A\u0627\u0644 \u0642\u0637\u0631\u064A"},{key:"USD",ar:"\u062F\u0648\u0644\u0627\u0631"}]} />
      <${M} label="الوصف" value=${s.description} onInput=${f=>l("description",f)} rows=5 />
      <${M} label="المتطلبات" value=${s.requirements} onInput=${f=>l("requirements",f)} rows=4 />
      <${P} msg=${r} />
      <${w} onClick=${h} disabled=${d||!s.title}>${d?"\u0628\u064A\u062A\u0646\u0634\u0631\u2026":"\u0627\u0646\u0634\u0631 \u0627\u0644\u0648\u0638\u064A\u0641\u0629"}<//>
    </div>
  </div>`:i`<div class="wrap"><p>لازم تسجل بيانات الشركة الأول.</p><a class="btn" href="#/company">روح للوحة الشركة</a></div>`}function Ut({jobId:e}){let[t,n]=v(null),[o,s]=v(null),[a,r]=v(""),[u,d]=v("");async function p(){let c=await A("jobs","id=eq."+e+"&select=*");s(c&&c[0]?c[0]:null);let _=await A("applications","job_id=eq."+e+"&select=*&order=created_at.desc");n(_||[])}if(I(()=>{p()},[e]),!t)return i`<div class="wrap"><${E} /></div>`;async function l(c,_){await q("applications","id=eq."+c.id,{status:_}),p()}let h=t.filter(c=>{let _=c.cv_snapshot&&c.cv_snapshot.profile||{};return!(a&&c.status!==a||u.trim()&&![_.full_name,_.headline,_.city,_.phone,_.email].filter(Boolean).join(" ").toLowerCase().includes(u.trim().toLowerCase()))}),f=(c,_)=>{let $=c.cv_snapshot&&c.cv_snapshot.profile||{},m=$.full_name||"",g=o?o.title:"",y=o&&o.company_name||"",C=_==="interview"?"\u062F\u0639\u0648\u0629 \u0644\u0645\u0642\u0627\u0628\u0644\u0629 \u2014 "+g:"\u0628\u062E\u0635\u0648\u0635 \u0637\u0644\u0628\u0643 \u0639\u0644\u0649 \u0648\u0638\u064A\u0641\u0629 "+g,b=_==="interview"?"\u0623\u0647\u0644\u0627\u064B "+m+`\u060C

\u0634\u0643\u0631\u064B\u0627 \u0644\u062A\u0642\u062F\u064A\u0645\u0643 \u0639\u0644\u0649 \u0648\u0638\u064A\u0641\u0629 `+g+" \u0641\u064A "+y+`.
\u064A\u0633\u0639\u062F\u0646\u0627 \u062F\u0639\u0648\u062A\u0643 \u0644\u0645\u0642\u0627\u0628\u0644\u0629\u060C \u0648\u0646\u0631\u062C\u0648 \u0625\u0628\u0644\u0627\u063A\u0646\u0627 \u0628\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0643 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.

\u0645\u0639 \u0627\u0644\u062A\u062D\u064A\u0629\u060C
`+y:"\u0623\u0647\u0644\u0627\u064B "+m+`\u060C

\u0634\u0643\u0631\u064B\u0627 \u0644\u062A\u0642\u062F\u064A\u0645\u0643 \u0639\u0644\u0649 \u0648\u0638\u064A\u0641\u0629 `+g+" \u0641\u064A "+y+`.
\u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0637\u0644\u0628\u0627\u062A\u060C \u0627\u062E\u062A\u0631\u0646\u0627 \u0645\u0631\u0634\u062D\u064A\u0646 \u0622\u062E\u0631\u064A\u0646 \u0641\u064A \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629\u060C \u0648\u0647\u0646\u062D\u062A\u0641\u0638 \u0628\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0644\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0642\u0627\u062F\u0645\u0629.

\u0645\u0639 \u0627\u0644\u062A\u062D\u064A\u0629\u060C
`+y;return"mailto:"+($.email||"")+"?subject="+encodeURIComponent(C)+"&body="+encodeURIComponent(b)};return i`<div class="wrap">
    <a class="back noprint" href="#/company">رجوع</a>
    <h1>${o?o.title:""} — المتقدمين (${t.length})</h1>
    <div class="filters card noprint">
      <input class="inp" placeholder="دوّر بالاسم أو الموبايل أو الإيميل" value=${u} onInput=${c=>d(c.currentTarget.value)} />
      <select class="inp" value=${a} onChange=${c=>r(c.currentTarget.value)}>
        <option value="">كل الحالات</option>
        <option value="new">جديد</option>
        <option value="reviewed">اتشاف</option>
        <option value="shortlisted">مرشّح</option>
        <option value="hired">اتعيّن</option>
        <option value="rejected">مرفوض</option>
      </select>
      <${w} kind="soft" onClick=${()=>window.print()}>اطبع القايمة<//>
    </div>
    ${h.length===0?i`<${T} title="مفيش متقدمين مطابقين" />`:i`<div class="list">${h.map(c=>{let _=c.cv_snapshot&&c.cv_snapshot.profile||{};return i`<div class="card">
        <div class="jobtop"><h3>${_.full_name||"\u0645\u062A\u0642\u062F\u0645"}</h3><${Ce} status=${c.status} /></div>
        <p class="muted">${[_.headline,_.city,_.phone,_.email].filter(Boolean).join(" \xB7 ")}</p>
        ${c.cover_note?i`<p class="pre">${c.cover_note}</p>`:null}
        ${(_.experience||[]).length?i`<p class="muted">آخر خبرة: ${_.experience[0].title||""} — ${_.experience[0].company||""}</p>`:null}
        <div class="actions noprint">
          <${w} kind="soft" onClick=${()=>l(c,"shortlisted")}>رشّحه<//>
          <${w} kind="ghost" onClick=${()=>l(c,"rejected")}>ارفضه<//>
          <${w} kind="ghost" onClick=${()=>l(c,"hired")}>اتعيّن<//>
          ${_.email?i`<a class="btn ghost" href=${f(c,"interview")}>دعوة مقابلة</a>`:null}
          ${_.email?i`<a class="btn ghost" href=${f(c,"reject")}>اعتذار<//>`:null}
        </div>
      </div>`})}</div>`}
  </div>`}function Nt(){let e=N(),[t,n]=v(null),[o,s]=v(null),[a,r]=v(""),[u,d]=v(!1),[p,l]=v({title:"",category:"general",description:"",price:"",currency:"EGP",delivery_days:"",country:"eg",city:""}),h=($,m)=>l({...p,[$]:m});async function f(){let $=await A("services","owner_id=eq."+e.id+"&select=*"),m=$&&$[0]?$[0]:null;n(m),m&&l({...m,price:m.price||"",delivery_days:m.delivery_days||""});let g=await A("service_requests","select=*&order=created_at.desc");s(g||[])}if(I(()=>{f()},[]),o===null)return i`<div class="wrap"><${E} /></div>`;async function c(){d(!0),r("");try{let $={...p,price:p.price?Number(p.price):null,delivery_days:p.delivery_days?Number(p.delivery_days):null};delete $.id,delete $.created_at,delete $.owner_id,t?await q("services","id=eq."+t.id,$):await W("services",{...$,owner_id:e.id,status:"active"}),await f()}catch($){r($.message)}finally{d(!1)}}async function _($,m){await q("service_requests","id=eq."+$.id,{status:m}),f()}return i`<div class="wrap">
    <h1>خدماتي كفريلانسر</h1>
    <div class="card">
      <h2>${t?"\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062E\u062F\u0645\u0629":"\u0627\u0639\u0631\u0636 \u062E\u062F\u0645\u062A\u0643"}</h2>
      <${k} label="اسم الخدمة" value=${p.title} onInput=${$=>h("title",$)} ph="مثال: تصميم سيرة ذاتية احترافية" />
      <div class="row2">
        <${S} label="المجال" value=${p.category} onInput=${$=>h("category",$)} options=${R.sector.values} />
        <${S} label="البلد" value=${p.country} onInput=${$=>h("country",$)} options=${F} />
      </div>
      <${M} label="وصف الخدمة" value=${p.description} onInput=${$=>h("description",$)} rows=4 />
      <div class="row2">
        <${k} label="السعر" value=${p.price} onInput=${$=>h("price",$)} />
        <${k} label="مدة التسليم (أيام)" value=${p.delivery_days} onInput=${$=>h("delivery_days",$)} />
      </div>
      <${P} msg=${a} />
      <${w} onClick=${c} disabled=${u||!p.title}>${u?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":t?"\u0627\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644":"\u0627\u0646\u0634\u0631 \u0627\u0644\u062E\u062F\u0645\u0629"}<//>
      ${t?i`<${w} kind="ghost" onClick=${async()=>{await q("services","id=eq."+t.id,{status:t.status==="active"?"paused":"active"}),f()}}>
        ${t.status==="active"?"\u0648\u0642\u0641 \u0627\u0644\u062E\u062F\u0645\u0629 \u0645\u0624\u0642\u062A\u064B\u0627":"\u0634\u063A\u0651\u0644 \u0627\u0644\u062E\u062F\u0645\u0629"}<//>`:null}
    </div>

    <h2>طلبات العملاء (${o.length})</h2>
    ${o.length===0?i`<${T} title="مفيش طلبات لسه">لما حد يطلب خدمتك هيظهر هنا.</${T}>`:i`<div class="list">${o.map($=>i`<div class="card">
        <div class="jobtop"><h3>${$.client_name}</h3><${U} tone=${$.status==="new"?"warn":"muted"}>${$.status==="new"?"\u062C\u062F\u064A\u062F":$.status==="contacted"?"\u0627\u062A\u0648\u0627\u0635\u0644\u062A":"\u0645\u0642\u0641\u0648\u0644"}<//></div>
        <p class="muted">${$.client_contact} · ${H($.created_at)}</p>
        ${$.message?i`<p class="pre">${$.message}</p>`:null}
        ${$.budget?i`<p class="muted">الميزانية: ${$.budget}</p>`:null}
        <div class="actions">
          <${w} kind="soft" onClick=${()=>_($,"contacted")}>اتواصلت<//>
          <${w} kind="ghost" onClick=${()=>_($,"closed")}>اقفل<//>
        </div>
      </div>`)}</div>`}
  </div>`}function Ot({go:e}){let[t,n]=v(null),[o,s]=v("apps"),[a,r]=v("");return I(()=>{(async()=>{try{n(await Ct("admin_stats"))}catch(u){r(u.message)}})()},[]),a?i`<div class="wrap"><${P} msg=${a} /></div>`:i`<div class="wrap">
    <h1>لوحة الإدارة</h1>
    ${t?i`<div class="stats">
      <div class="stat"><b>${t.jobs_active}</b><span>وظيفة منشورة</span></div>
      <div class="stat"><b>${t.applications_new}</b><span>طلب جديد</span></div>
      <div class="stat"><b>${t.shortlisted}</b><span>مرشّح</span></div>
      <div class="stat"><b>${t.seekers}</b><span>باحث عن عمل</span></div>
      <div class="stat"><b>${t.companies}</b><span>شركة</span></div>
      <div class="stat"><b>${t.services}</b><span>خدمة فريلانس</span></div>
    </div>`:i`<${E} />`}
    <div class="tabs">
      ${[["apps","\u0627\u0644\u0637\u0644\u0628\u0627\u062A"],["jobs","\u0627\u0644\u0648\u0638\u0627\u064A\u0641"],["courses","\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"],["users","\u0627\u0644\u0646\u0627\u0633"]].map(([u,d])=>i`<button class=${"tab "+(o===u?"on":"")} onClick=${()=>s(u)}>${d}</button>`)}
    </div>
    ${o==="apps"?i`<${Qt} />`:null}
    ${o==="jobs"?i`<${Zt} />`:null}
    ${o==="courses"?i`<${en} />`:null}
    ${o==="users"?i`<${tn} />`:null}
  </div>`}function Qt(){let[e,t]=v(null);async function n(){let s=await A("applications","select=*,jobs(title,company_name,id)&order=created_at.desc&limit=100");t(s||[])}if(I(()=>{n()},[]),!e)return i`<${E} />`;async function o(s,a){await q("applications","id=eq."+s.id,{status:a}),n()}return i`<div class="list">
    ${e.length===0?i`<${T} title="مفيش طلبات لسه" />`:e.map(s=>{let a=s.cv_snapshot&&s.cv_snapshot.profile||{};return i`<div class="card">
        <div class="jobtop">
          <h3>${a.full_name||"\u0645\u062A\u0642\u062F\u0645"} <span class="muted">→ ${s.jobs?s.jobs.title:""}</span></h3>
          <${Ce} status=${s.status} />
        </div>
        <p class="muted">${[a.headline,a.city,a.phone,a.email].filter(Boolean).join(" \xB7 ")} · ${H(s.created_at)}</p>
        ${s.cover_note?i`<p class="pre">${s.cover_note}</p>`:null}
        ${(a.experience||[]).length?i`<p class="muted">الخبرة: ${a.experience.map(r=>(r.title||"")+(r.company?" \u2014 "+r.company:"")).join(" / ")}</p>`:null}
        <div class="actions">
          <${w} kind="soft" onClick=${()=>o(s,"shortlisted")}>رشّحه للشركة<//>
          <${w} kind="ghost" onClick=${()=>o(s,"rejected")}>ارفض<//>
          <${w} kind="ghost" onClick=${()=>o(s,"hired")}>اتعيّن<//>
        </div>
      </div>`})}
  </div>`}function Zt(){let[e,t]=v(null),[n,o]=v("");async function s(){let a="select=id,title,company_name,status,source_kind,country,city,created_at,posted_at,views&order=created_at.desc&limit=100";n.trim()&&(a+="&title=ilike.*"+encodeURIComponent(n.trim())+"*"),t(await A("jobs",a)||[])}return I(()=>{s()},[]),e?i`<div>
    <div class="actions">
      <input class="inp" placeholder="دوّر باسم الوظيفة" value=${n} onInput=${a=>o(a.currentTarget.value)} />
      <${w} kind="soft" onClick=${s}>دوّر<//>
    </div>
    <div class="list">
      ${e.map(a=>i`<div class="card">
        <div class="jobtop"><h3>${a.title}</h3><${U} tone=${a.status==="active"?"ok":"muted"}>${a.status}<//></div>
        <p class="muted">${a.company_name||""} · ${a.source_kind==="aggregated"?"\u0645\u062C\u0645\u0651\u0639\u0629 \u0645\u0646 \u0645\u0635\u062F\u0631":"\u0645\u0646\u0634\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"} · ${H(a.created_at)} · ${a.views||0} مشاهدة</p>
        <div class="actions">
          ${a.status!=="active"?i`<${w} kind="soft" onClick=${async()=>{await q("jobs","id=eq."+a.id,{status:"active"}),s()}}>انشرها<//>`:null}
          ${a.status==="active"?i`<${w} kind="ghost" onClick=${async()=>{await q("jobs","id=eq."+a.id,{status:"closed"}),s()}}>اقفلها<//>`:null}
        </div>
      </div>`)}
    </div>
  </div>`:i`<${E} />`}function en(){let[e,t]=v(null),[n,o]=v({title:"",provider:"",category:"general",mode:"online",country:"eg",city:"",duration:"",price:"",currency:"EGP",link:"",description:""}),[s,a]=v(""),r=(p,l)=>o({...n,[p]:l});async function u(){t(await A("courses","select=*&order=created_at.desc")||[])}if(I(()=>{u()},[]),!e)return i`<${E} />`;async function d(){a("");try{let p=N();await W("courses",{...n,price:n.price?Number(n.price):null,created_by:p.id,status:"active"}),o({...n,title:"",provider:"",duration:"",price:"",link:"",description:""}),u()}catch(p){a(p.message)}}return i`<div>
    <div class="card">
      <h2>ضيف كورس</h2>
      <${k} label="اسم الكورس" value=${n.title} onInput=${p=>r("title",p)} />
      <div class="row2">
        <${k} label="الجهة المقدمة" value=${n.provider} onInput=${p=>r("provider",p)} />
        <${S} label="المجال" value=${n.category} onInput=${p=>r("category",p)} options=${R.sector.values} />
      </div>
      <div class="row2">
        <${S} label="النوع" value=${n.mode} onInput=${p=>r("mode",p)} options=${[{key:"online",ar:"\u0623\u0648\u0646\u0644\u0627\u064A\u0646"},{key:"onsite",ar:"\u0641\u064A \u0645\u0643\u0627\u0646"}]} />
        <${k} label="المدة" value=${n.duration} onInput=${p=>r("duration",p)} ph="٦ أسابيع" />
      </div>
      <div class="row2">
        <${k} label="السعر" value=${n.price} onInput=${p=>r("price",p)} />
        <${k} label="لينك التسجيل" value=${n.link} onInput=${p=>r("link",p)} />
      </div>
      <${M} label="وصف" value=${n.description} onInput=${p=>r("description",p)} rows=3 />
      <${P} msg=${s} />
      <${w} onClick=${d} disabled=${!n.title}>ضيف الكورس<//>
    </div>
    <div class="list">${e.map(p=>i`<div class="card">
      <div class="jobtop"><h3>${p.title}</h3><${U}>${p.mode==="online"?"\u0623\u0648\u0646\u0644\u0627\u064A\u0646":"\u062D\u0636\u0648\u0631\u064A"}<//></div>
      <p class="muted">${[p.provider,p.duration,p.price?p.price+" "+p.currency:""].filter(Boolean).join(" \xB7 ")}</p>
    </div>`)}</div>
  </div>`}function tn(){let[e,t]=v(null);return I(()=>{(async()=>t(await A("profiles","select=id,full_name,email,role,phone,city,is_admin,created_at&order=created_at.desc&limit=100")||[]))()},[]),e?i`<div class="list">${e.map(n=>i`<div class="card">
    <div class="jobtop"><h3>${n.full_name||"\u0628\u062F\u0648\u0646 \u0627\u0633\u0645"}</h3><${U}>${n.role==="company"?"\u0634\u0631\u0643\u0629":n.role==="freelancer"?"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631":"\u0628\u0627\u062D\u062B"}<//></div>
    <p class="muted">${[n.email,n.phone,n.city,H(n.created_at)].filter(Boolean).join(" \xB7 ")}</p>
  </div>`)}</div>`:i`<${E} />`}function nn(){let[e,t]=v(location.hash||"#/");return I(()=>{let n=()=>t(location.hash||"#/");return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),e}var ne=e=>{location.hash=e},te=location.pathname.replace(/\/app\/.*$/,"");function an({me:e,prof:t}){let[n,o]=v(!1);return i`<header class="top">
    <a class="brand" href="#/"><span class="logo">و</span><span>${O.name}</span></a>
    <nav class="mainnav">
      ${xe.slice(1,5).map(s=>i`<a href=${te+s.url}>${s.ar}</a>`)}
    </nav>
    <div class="acct">
      ${e?i`<button class="btn ghost" onClick=${()=>o(!n)}>${t&&t.full_name||e.email}</button>
        ${n?i`<div class="menu card">
          ${t&&t.role==="company"?i`<a href="#/company">لوحة الشركة</a>`:null}
          ${t&&t.role==="freelancer"?i`<a href="#/freelance">خدماتي</a>`:null}
          ${t&&t.is_admin?i`<a href="#/admin">الإدارة</a>`:null}
          <a href="#/profile">بياناتي</a>
          <a href="#/cv">سيرتي</a>
          <a href="#/applications">طلباتي</a>
          <a href="#/" onClick=${()=>{St(),setTimeout(()=>location.reload(),50)}}>خروج</a>
        </div>`:null}`:i`<a class="btn ghost" href="#/login">دخول</a><a class="btn primary" href="#/signup">حساب جديد</a>`}
    </div>
  </header>`}function sn(){return i`<footer class="foot">
    <div>
      <b>${O.name}</b> — ${O.tagline}
      <p class="muted">إحنا وسيط: بنعرض الوظايف وبنوصّل طلبات المتقدمين للشركات. التواصل: <a href=${"mailto:"+O.email}>${O.email}</a></p>
    </div>
    <div class="cols">
      <div>
        <b>أقسام</b>
        ${xe.map(e=>i`<a href=${te+e.url}>${e.ar}</a>`)}
      </div>
      <div>
        <b>مجالات</b>
        ${R.sector.values.slice(0,6).map(e=>i`<a href=${te+"/jobs/"+e.slug+"/"}>${e.ar}</a>`)}
      </div>
      <div>
        <b>قانوني</b>
        <a href=${te+"/privacy/"}>سياسة الخصوصية</a>
        <a href=${te+"/terms/"}>الشروط</a>
        <a href=${te+"/about/"}>عن المنصة</a>
      </div>
    </div>
  </footer>`}function oe(){let[e,t]=v(""),[n,o]=v(""),[s,a]=v(""),[r,u]=v(!1);async function d(p){p&&p.preventDefault(),u(!0),a("");try{await Je(e.trim(),n),ne("#/"),location.reload()}catch(l){a(l.message)}finally{u(!1)}}return i`<div class="wrap narrow">
    <h1>دخول</h1>
    <form class="card" onSubmit=${d}>
      <${k} label="الإيميل" value=${e} onInput=${t} type="email" />
      <${k} label="كلمة السر" value=${n} onInput=${o} type="password" />
      <${P} msg=${s} />
      <${w} type="submit" disabled=${r}>${r?"\u0628\u064A\u062F\u062E\u0644\u2026":"\u062F\u062E\u0648\u0644"}<//>
      <p class="muted">معندكش حساب؟ <a href="#/signup">اعمل حساب</a></p>
    </form>
  </div>`}function on(){let[e,t]=v({name:"",email:"",pw:"",role:"seeker"}),[n,o]=v(""),[s,a]=v(!1),r=(d,p)=>t({...e,[d]:p});async function u(d){d&&d.preventDefault(),a(!0),o("");try{(await xt(e.email.trim(),e.pw,{full_name:e.name,role:e.role})).access_token||await Je(e.email.trim(),e.pw),ne(e.role==="company"?"#/company":e.role==="freelancer"?"#/freelance":"#/profile"),location.reload()}catch(p){o(p.message)}finally{a(!1)}}return i`<div class="wrap narrow">
    <h1>حساب جديد</h1>
    <form class="card" onSubmit=${u}>
      <${S} label="انت مين؟" value=${e.role} onInput=${d=>r("role",d)}
        options=${[{key:"seeker",ar:"\u0628\u0627\u062D\u062B \u0639\u0646 \u0639\u0645\u0644"},{key:"company",ar:"\u0634\u0631\u0643\u0629 \u0628\u062A\u0628\u062D\u062B \u0639\u0646 \u0645\u0648\u0638\u0641\u064A\u0646"},{key:"freelancer",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631 \u0628\u0639\u0631\u0636 \u062E\u062F\u0645\u0629"}]} />
      <${k} label="الاسم" value=${e.name} onInput=${d=>r("name",d)} />
      <${k} label="الإيميل" value=${e.email} onInput=${d=>r("email",d)} type="email" />
      <${k} label="كلمة السر" value=${e.pw} onInput=${d=>r("pw",d)} type="password" hint="٦ حروف على الأقل" />
      <${P} msg=${n} />
      <${w} type="submit" disabled=${s}>${s?"\u0628\u064A\u0639\u0645\u0644 \u0627\u0644\u062D\u0633\u0627\u0628\u2026":"\u0627\u0639\u0645\u0644 \u0627\u0644\u062D\u0633\u0627\u0628"}<//>
      <p class="muted">عندك حساب؟ <a href="#/login">دخول</a></p>
    </form>
  </div>`}function rn({me:e,prof:t}){let[n,o]=v(null);return I(()=>{(async()=>o(await A("jobs","status=eq.active&select=id,slug,title,company_name,sector,level,place,job_type,country,city,salary_min,salary_max,currency,posted_at&order=posted_at.desc&limit=8")||[]))()},[]),i`<div>
    <section class="hero">
      <h1>وظايف مصر والخليج — من أول العمال والفنيين للوظايف الكبيرة</h1>
      <p>وظايف حقيقية بمصدرها، وسيرة واحدة تبعتها لكل الشركات. إحنا الوسيط اللي بيراجع ويوصّل.</p>
      <div class="actions center">
        <a class="btn primary big" href="#/jobs">دوّر على شغل</a>
        <a class="btn soft big" href="#/signup">اعمل سيرتك مجانًا</a>
      </div>
      ${e?i`<div class="card dashboard">
        <h2>أهلاً ${t&&t.full_name||""}</h2>
        <div class="actions">
          ${t&&t.role==="company"?i`<a class="btn" href="#/company">لوحة الشركة</a><a class="btn soft" href="#/company/new-job">انشر وظيفة</a>`:null}
          ${t&&t.role==="freelancer"?i`<a class="btn" href="#/freelance">خدماتي</a>`:null}
          <a class="btn soft" href="#/profile">بياناتي وسيرتي</a>
          <a class="btn soft" href="#/applications">طلباتي</a>
          ${t&&t.is_admin?i`<a class="btn soft" href="#/admin">الإدارة</a>`:null}
        </div>
      </div>`:null}
    </section>

    <section class="wrap">
      <h2>أقسام الناس بتدوّر عليها</h2>
      <div class="grid">
        ${xe.slice(1).map(s=>i`<a class="tile" href=${te+s.url}>${s.ar}</a>`)}
      </div>
      <h2>أحدث الوظايف</h2>
      ${n===null?i`<${E} />`:n.length===0?i`<${T} title="الوظايف بتتجمع كل يوم">المنصة لسه بتفتح. سجّل حسابك وانشر سيرتك، ولما تنزل وظايف في مجالك هيوصلك.</${T}>`:i`<div class="list">${n.map(s=>i`<${Se} job=${s} onOpen=${a=>ne("#/job/"+a.id)} />`)}</div>`}
    </section>
  </div>`}function ln(){let[e,t]=v(null);return I(()=>{(async()=>t(await A("courses","status=eq.active&select=*&order=created_at.desc&limit=50")||[]))()},[]),i`<div class="wrap">
    <h1>كورسات تدريب</h1>
    <p class="muted">كورسات وبرامج تدريب بتزود فرصك في السوق.</p>
    ${e===null?i`<${E} />`:e.length===0?i`<${T} title="لسه مفيش كورسات منشورة">قريبًا.</${T}>`:i`<div class="list">${e.map(n=>i`<div class="card">
        <div class="jobtop"><h3>${n.title}</h3><${U}>${n.mode==="online"?"\u0623\u0648\u0646\u0644\u0627\u064A\u0646":"\u062D\u0636\u0648\u0631\u064A"}<//></div>
        <p class="muted">${[n.provider,n.duration,n.price?n.price+" "+n.currency:"\u0645\u062C\u0627\u0646\u064A"].filter(Boolean).join(" \xB7 ")}</p>
        ${n.description?i`<p class="pre">${n.description}</p>`:null}
        ${n.link?i`<a class="btn soft" href=${n.link} target="_blank" rel="noopener">التفاصيل والتسجيل</a>`:null}
      </div>`)}</div>`}
  </div>`}function cn(){let e=nn(),t=N(),[n,o]=v(null);I(()=>{(async()=>{if(t)try{o(await se())}catch{}})()},[e,t&&t.id]);let s=e.replace(/^#\/?/,"").split("/"),a=null;return s[0]==="login"?a=i`<${oe} />`:s[0]==="signup"?a=i`<${on} />`:s[0]==="jobs"?a=i`<${At} />`:s[0]==="job"?a=i`<${It} id=${s[1]} go=${ne} />`:s[0]==="profile"?a=t?i`<${Et} />`:i`<${oe} />`:s[0]==="cv"?a=t?i`<${Tt} />`:i`<${oe} />`:s[0]==="applications"?a=t?i`<${Rt} />`:i`<${oe} />`:s[0]==="company"?t?s[1]==="new-job"?a=i`<${Pt} go=${ne} />`:s[1]==="edit"?a=i`<${Fe} />`:s[1]==="applicants"?a=i`<${Ut} jobId=${s[2]} />`:a=i`<${jt} go=${ne} />`:a=i`<${oe} />`:s[0]==="freelance"?a=t?i`<${Nt} />`:i`<${oe} />`:s[0]==="admin"?a=t&&n&&n.is_admin?i`<${Ot} go=${ne} />`:i`<div class="wrap"><p>الصفحة دي للإدارة بس.</p></div>`:s[0]==="training"?a=i`<${ln} />`:a=i`<${rn} me=${t} prof=${n} />`,i`<div>
    <${an} me=${t} prof=${n} />
    <main>${a}</main>
    <${sn} />
  </div>`}it(i`<${cn} />`,document.getElementById("root"));
