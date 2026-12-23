var x,Ke,qt,V,Ee,$e,Qe,_e,Ze,Te,Ie,Bt,ie=Symbol.for("pv"),ve={},me=[],Lt=/^m(i|n|o|s|text|space)$/,et=Array.isArray,Re=me.slice,Q=Object.assign;function K(e){e&&e.parentNode&&e.remove()}function tt(e,t,n){var o,s,a,r={},l=arguments.length;for(a in t)a=="key"?o=t[a]:a=="ref"&&typeof e!="function"?s=t[a]:r[a]=t[a];return l>2&&(r.children=l>3?Re.call(arguments,2):n),re(e,r,o,s,null)}function re(e,t,n,o,s){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ie,__v:s||++Ke,__i:-1,__u:0};return!s&&x.vnode&&x.vnode(a),a}function he(e){return e.children}function de(e,t){this.props=e,this.context=t,this.__g=0}function Z(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&Z(e.__,e.__i+1)}function Xe(e){(8&e.__g||(e.__g|=8,V.push(e),$e++))&&Ee==x.debounceRendering||((Ee=x.debounceRendering)||queueMicrotask)(nt)}function nt(){try{for(var e,t,n,o,s,a,r,l=1;V.length;)if(x.__k&&x.__k(),V.length>l&&V.sort(Qe),e=V.shift(),l=V.length,e&&8&e.__g&&(s=e.__P)&&(o=(t=e.__v).__e,a=[],r=[],(n=Q({constructor:ie},t)).__v=t.__v+1,x.vnode&&x.vnode(n),je(s,n,t,e.__n,s.namespaceURI,32&t.__u?[o]:null,a,o||Z(t),32&t.__u,r),n.__v=t.__v,n.__.__k[n.__i]=n,rt(a,n,r),t.__=t.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(_){return _&&(n.__e=_.__e)})}finally{($e=V.length)&&(Ee||queueMicrotask)(nt)}}function at(e,t,n,o,s,a,r,l,_,u,c){var h,d,p,f,$,m,k,g=o.__k||me;for(et(t)||(t=[t]),_=Dt(n,t,g,_,m=t.length),h=0;h<m;h++)(p=n.__k[h])!=null&&(d=~p.__i&&g[p.__i]||ve,p.__i=h,k=je(e,p,d,s,a,r,l,_,u,c),f=p.__e,(d.ref!=p.ref||8&d.__u)&&(d.ref&&Pe(d.ref,null,p,d),p.ref&&c.push(p.ref,p.__c||f,p)),$=$||f,!(4&p.__u)||p.__v&&_&&_==d.__e&&typeof p.type=="function"?typeof p.type=="function"&&k!==void 0?_=k:f&&(_=f.nextSibling):_=st(p,_,e,!d.__v),d.__&&(d.__=d.__e=null),p.__u&=-21);return n.__e=$,_}function Dt(e,t,n,o,s){var a,r,l,_,u,c,h,d,p,f=n.length,$=f,m=0,k=0,g=e.__k=Array(s);for(a=0;a<s;a++)(r=t[a])!=null&&typeof r!="boolean"&&typeof r!="function"?(typeof r!="object"||r.constructor===String?r=g[a]=re(null,r):et(r)?r=g[a]=re(he,{children:r}):r.constructor===ie&&r.__b?r=g[a]=re(r.type,r.props,r.key,r.ref,r.__v):g[a]=r,_=a+m,r.__=e,r.__b=e.__b+1,l=null,~(u=r.__i=Mt(r,n,_,$))&&($--,(l=n[u])&&(l.__u|=2)),l&&l.__v?(r.__u|=16,u==_-1?m--:u==_+1?m++:u!=_&&(u>_?m--:m++,k=1)):(~u||(s>f?m--:s<f&&m++),typeof r.type!="function"&&(r.__u|=4))):g[a]=null;if(k){for(c=[],h=[],a=0;a<s;a++)if((r=g[a])&&16&r.__u){for(m=0,d=c.length;m<d;)c[p=m+d>>1]<r.__i?m=p+1:d=p;c[m]=r.__i,h[a]=m+1}for(m=c.length;a--;)h[a]&&(h[a]==m?m--:g[a].__u|=4)}if($)for(a=0;a<f;a++)!(l=n[a])||2&l.__u||(l.__e==o&&(o=Z(l)),Ue(l,l));return o}function st(e,t,n,o){var s,a,r,l,_;if(typeof e.type=="function"){if(e.props.__P)return t;if(s=e.__k)for(a=0;a<s.length;a++)(r=s[a])&&(r.__=e,t=st(r,t,n,!1));return t}for(t&&!t.parentNode&&(t=Z(e))&&!t.parentNode&&(t=null),l=e.__e,_=t;_&&_.nodeType==8;)_=_.nextSibling;for(l!=_&&(!o&&n.moveBefore&&l.parentNode?n.moveBefore(l,t):n.insertBefore(l,t||null)),t=l;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Mt(e,t,n,o){var s,a=e.key,r=e.type,l=t[n],_=l&&!(2&l.__u);if(l===null&&a==null||_&&a==l.key&&r==l.type)return n;if(o>(_?1:0)){for(s=n-1;s>=0;s--)if((l=t[s])&&!(2&l.__u)&&a==l.key&&r==l.type)return s;for(s=n+1;s<t.length;s++)if((l=t[s])&&!(2&l.__u)&&a==l.key&&r==l.type)return s}return-1}function Ge(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function pe(e,t,n,o,s){var a,r;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Ge(e.style,t);if(n)for(t in n)o&&n[t]===o[t]||Ge(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof o=="function"||(r=Ie[t]||(Ie[t]=Ht(t)),(e.__a||(e.__a={}))[t]=Te,a=t!=(t=t.replace(Ze,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,r,a):e.removeEventListener(t,r,a));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n==null?"":n)}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Ht(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[_e]==null)t[_e]=Te++;else if(t[_e]<this.__a[e])return;return n(x.event?x.event(t):t)}}}function je(e,t,n,o,s,a,r,l,_,u){var c,h,d,p,f,$,m,k,g,E,b,Y,We,ze,X,Ve,z,G,J=t.type;if(t.constructor!==ie)return null;128&n.__u&&(_=32&n.__u,c=n.__c.__z)&&(t.__u|=_,h=a=[],c.nodeType==8?l=fe(c,a):a.push(c),l=a[0]||l),(c=x.__b)&&c(t);e:if(typeof J=="function"){d=r.length;try{if(k=t.props,g=(c=J.prototype)&&c.render,E=(c=J.contextType)&&o[c.__c],b=c?E?E.props.value:c.__:o,(p=n.__c)?(t.__c=p,2&p.__g&&(p.__g|=1)):(g?t.__c=p=new J(k,b):(t.__c=p=new de(k,b),p.constructor=J,p.render=Ft),E&&E.sub(p),p.state||(p.state={}),p.__n=o,p.__g|=8,p.__h=[],p.__k=[]),g&&(p.__s||(p.__s=p.state),J.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=Q({},p.__s)),Q(p.__s,J.getDerivedStateFromProps(k,p.__s)))),f=p.props,$=p.state,p.__v=t,n.__c){if(k!==f&&g&&!J.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(k,b),t.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&p.shouldComponentUpdate(k,p.__s,b)===!1){t.__v!=n.__v&&(p.props=k,p.state=p.__s,p.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(L){L&&(L.__=t)}),me.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&r.push(p),l=Z(n);break e}p.componentWillUpdate&&p.componentWillUpdate(k,p.__s,b),g&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(f,$,m)})}else g&&!J.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),g&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=b,p.props=k,p.__P=e,p.__g&=-5,Y=x.__r,We=g?1:25;do p.__g&=-9,Y&&Y(t),c=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&--We);g&&(me.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(o=Q({},o,p.getChildContext())),g&&n.__c&&p.getSnapshotBeforeUpdate&&(m=p.getSnapshotBeforeUpdate(f,$)),ze=c&&c.type===he&&c.key==null?c.props.children:c,k.__P&&(c=l,s=(e=k.__P).namespaceURI,_=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(L){L&&Ue(L,L)}),n.__k=null),l=n.__k&&Z(n,0)),l=at(e,ze,t,n,o,s,a,r,l,_,u),k.__P&&(t.__e=null,l=c),t.__u&=-161,h&&h.some(K),p.__h.length&&r.push(p),1&p.__g&&(p.__g&=-4)}catch(L){if(r.length=d,t.__v=null,_||a)if(L&&L.then){if(t.__u|=128|_,a){for(~(z=a.indexOf(l||void 0))||(z=a.length);(G=a[z-1])&&G.nodeType==8;)z--;for(;z<a.length;z++)if(G=a[z])if(a[z]=null,X){if(G==Ve)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(Ve=fe(X=G))}}if(!X){for(;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;X=l}(c=fe(X=t.__c.__z||(t.__c.__z=X)))?(t.__e=X,l=c):t.__e=l,l=l&&l.nextSibling}else a&&a.some(K);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(Ye){Ye&&(Ye.__=t)}),L&&L.then||ot(t),(c=n.__c)&&c.__v!=t&&((t.__c=c).__v=t),x.__e(L,t,n)}}else l=t.__e=Jt(n.__e,t,n,o,s,a,r,_,u,e);return(c=x.diffed)&&c(t),l}function fe(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function ot(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ot))}function rt(e,t,n){for(var o=0;o<n.length;)Pe(n[o++],n[o++],n[o++]);x.__c&&x.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(a){a.call(s)})}catch(a){x.__e(a,s.__v)}})}function Jt(e,t,n,o,s,a,r,l,_,u){var c,h,d,p,f,$,m,k,g=n.props||ve,E=t.props,b=t.type;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),a){for(c=0;c<a.length;c++)if((f=a[c])&&(b?f.localName==b:f.nodeType==3)){e=f,a[c]=null;break}}if(!e){if(k=u.ownerDocument||document,!b)return k.createTextNode(E);e=k.createElementNS(s,b,E.is?E:u),l&&(x.__m&&x.__m(t,a),l=!1),a=null}if(b){if(u=b=="template"&&e.content||e,a=b=="textarea"&&E.defaultValue!=null?null:a&&Re.call(u.childNodes),!l&&a)for(g={},c=0;c<e.attributes.length;c++)g[(f=e.attributes[c]).name]=f.value;for(c in g)f=g[c],c=="dangerouslySetInnerHTML"?d=f:c=="children"||c in E||c=="value"&&"defaultValue"in E||c=="checked"&&"defaultChecked"in E||pe(e,c,null,f,s);for(c in E)f=E[c],c=="children"?p=f:c=="dangerouslySetInnerHTML"?h=f:c=="value"?$=f:c=="checked"?m=f:l&&typeof f!="function"||g[c]===f||pe(e,c,f,g[c],s);h?(l||d&&(h.__html==d.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[]):(d&&(e.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Lt.test(b))&&(s="http://www.w3.org/1999/xhtml"),at(u,p,t,n,o,s,a,r,a?a[0]:n.__k&&Z(n,0),l,_),a&&a.some(K)),l&&b!="textarea"||(c="value",b=="progress"&&$==null?e.removeAttribute(c):$==null||$===e[c]&&(b!="progress"||$)||pe(e,c,$,g[c],s),c="checked",m!=null&&m!=e[c]&&pe(e,c,m,g[c],s))}else g===E||l&&e.data==E||(e.data=E);return e}function Pe(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(s){x.__e(s,n)}}function Ue(e,t,n){var o,s,a,r;if(x.unmount&&x.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||Pe(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(l){x.__e(l,t)}o.__P=o.__n=null}if(o=e.__k)for(r=0;r<o.length;r++)o[r]&&Ue(o[r],t,typeof e.type!="function"||n&&!e.props.__P);n||((o=e.__c)&&(o=o.__z)&&(s=fe(o,a=[]))&&(o==e.__e&&a.some(K),K(s),K(o)),K(e.__e)),e.__e=e.__c=e.__=null}function Ft(e,t,n){return this.constructor(e,n)}function it(e,t){var n,o,s,a;x.__&&x.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=re(he,{children:[e]}),s=[],a=[],je(t,t.__k,o||ve,ve,t.namespaceURI,o?null:t.firstChild?Re.call(t.childNodes):null,s,o?o.__e:t.firstChild,n,a),rt(s,t.__k,a),t.__k.props.children=null}x={__e:function(e,t,n,o){for(var s,a,r;t=t.__;)if((s=t.__c)&&(t=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((r=(a=s.constructor)&&a.getDerivedStateFromError)&&s.setState(a.getDerivedStateFromError(e)),s.componentDidCatch&&(s.componentDidCatch(e,o||{}),r=1),r&&8&s.__g)return void(s.__g|=2)}catch(l){e=l}}throw $e=0,e}},Ke=0,qt=function(e){return e!=null&&e.constructor===ie},de.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Q({},this.state)),typeof e=="function"&&(e=e(Q({},n),this.props)),e&&(Q(n,e),this.__v&&(t&&this.__k.push(t),Xe(this)))},de.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Xe(this))},de.prototype.render=he,V=[],$e=0,Qe=function(e,t){return e.__v.__b-t.__v.__b},_e=Symbol(),Ze=/(PointerCapture)$|Capture$/i,Te=0,Ie={},Bt=0;var $t,D,lt,Ne=Object.is,Oe=0,vt=[],ye=[],j=x,ct=j.__r,ut=j.diffed,pt=j.__c,_t=j.unmount;function mt(e){var t=$t++;j.__h&&j.__h(D,t,Oe||e),Oe=0;var n=D.__H||(D.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function v(e){return Oe=1,Wt(yt,e)}function Wt(e,t,n){var o,s=mt(2);return s.t=e,s.__c||(s.__=[n?n(t):yt(void 0,t),function(a){var r=(s.__N||s.__)[0],l=s.t(r,a);Ne(r,l)||(s.__N=[l,s.__[1]],s.__c.setState({}))}],s.__c=D,D.__f||(D.__f=!0,D.shouldComponentUpdate=(o=D.shouldComponentUpdate,function(a,r,l){var _=this.__H;if(!_)return!0;var u=!1,c=this.props!=a;if(_.__.some(function(d){d.__N&&(u=!0,Ne(d.__[0],d.__N[0])||(c=!0))}),o){var h=o.call(this,a,r,l);return u?h||c:h}return!u||c}))),s.__}function C(e,t){var n=mt(3);!j.__s&&Yt(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,D.__H.__h.push(n))}function ht(e){for(var t,n=[],o=function(){try{le(t)}catch(s){e?j.__e(s,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw s},n.push(t))}};t=ye.shift();)o();ye=n}function zt(){var e;do for(ht(1);e=vt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(le),t.__h.some(qe),t.__h=[]}catch(n){t.__h=[],j.__e(n,e.__v)}}while(ye.length)}j.__k=ht,j.__r=function(e){ct&&ct(e);var t=e.__c,n=t.__H;n&&(D==t?t.__h=[]:(n.__h.some(le),n.__h.some(qe)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),D=t,$t=0},j.diffed=function(e){ut&&ut(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&ft(vt.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),D=null},j.__c=function(e,t){t.some(function(n){try{n.__h.some(le),n.__h=n.__h.filter(function(o){return!o.__||qe(o)})}catch(o){n.__h=[function(){throw o}]}}),pt&&pt(e,t)},j.unmount=function(e){_t&&_t(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(s){try{if(s.__P&&s.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}s.__P=n,ft(ye.push(s))}else le(s)}catch(a){t=a}}),o.__H=void 0,t&&j.__e(t,o.__v))};var dt=typeof requestAnimationFrame=="function";function Vt(e){var t=function(){clearTimeout(n),dt&&cancelAnimationFrame(o),setTimeout(e)},n=setTimeout(t,35),o=dt&&requestAnimationFrame(t)}function ft(e){e!=1&&lt==j.requestAnimationFrame||((lt=j.requestAnimationFrame)||Vt)(zt)}function le(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function qe(e){e.__c=e.__()}function Yt(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!Ne(n,e[o])})}function yt(e,t){return typeof t=="function"?t(e):t}var bt=function(e,t,n,o){var s;t[0]=0;for(var a=1;a<t.length;a++){var r=t[a++],l=t[a]?(t[0]|=r?1:2,n[t[a++]]):t[++a];r===3?o[0]=l:r===4?o[1]=Object.assign(o[1]||{},l):r===5?(o[1]=o[1]||{})[t[++a]]=l:r===6?o[1][t[++a]]+=l+"":r?(s=e.apply(l,bt(e,l,n,["",null])),o.push(s),l[0]?t[0]|=2:(t[a-2]=0,t[a]=s)):o.push(l)}return o},gt=new Map;function kt(e){var t=gt.get(this);return t||(t=new Map,gt.set(this,t)),(t=bt(this,t.get(e)||(t.set(e,t=(function(n){for(var o,s,a=1,r="",l="",_=[0],u=function(d){a===1&&(d||(r=r.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?_.push(0,d,r):a===3&&(d||r)?(_.push(3,d,r),a=2):a===2&&r==="..."&&d?_.push(4,d,0):a===2&&r&&!d?_.push(5,0,!0,r):a>=5&&((r||!d&&a===5)&&(_.push(a,0,r,s),a=6),d&&(_.push(a,d,0,s),a=6)),r=""},c=0;c<n.length;c++){c&&(a===1&&u(),u(c));for(var h=0;h<n[c].length;h++)o=n[c][h],a===1?o==="<"?(u(),_=[_],a=3):r+=o:a===4?r==="--"&&o===">"?(a=1,r=""):r=o+r[0]:l?o===l?l="":r+=o:o==='"'||o==="'"?l=o:o===">"?(u(),a=1):a&&(o==="="?(a=5,s=r,r=""):o==="/"&&(a<5||n[c][h+1]===">")?(u(),a===3&&(_=_[0]),a=_,(_=_[0]).push(2,0,a),a=0):o===" "||o==="	"||o===`
`||o==="\r"?(u(),a=2):r+=o),a===3&&r==="!--"&&(a=4,_=_[0])}return u(),_})(e)),t),arguments,[])).length>1?t:t[0]}var O={name:"\u0648\u0638\u064A\u0641\u0629",tagline:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0635\u0631 \u0648\u0627\u0644\u062E\u0644\u064A\u062C \u2014 \u0628\u0648\u0633\u064A\u0637 \u0628\u0634\u0631\u064A",email:"ahmedhr.business@gmail.com",url:"https://khabeeralbeit.com/wazeefa",supabaseUrl:"https://cbbjiucmzadwrrejamxs.supabase.co",supabaseKey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNiYmppdWNtemFkd3JyZWphbXhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwMjM5NDIsImV4cCI6MjExMzU5OTk0Mn0.0Ar0cMeWAr7U3kNfR2rdJL9L_b2NEJOGr7T8-mDblJU"},R={level:{ar:"\u0627\u0644\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u0648\u0638\u064A\u0641\u064A",values:[{key:"workers",ar:"\u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",slug:"workers",search:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",top:!0},{key:"specialists",ar:"\u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646",slug:"specialists",search:"\u0648\u0638\u0627\u064A\u0641 \u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646"},{key:"managers",ar:"\u0645\u062F\u064A\u0631\u064A\u0646",slug:"managers",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062F\u064A\u0631\u064A\u0646"},{key:"executive",ar:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",slug:"executive",search:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"}]},place:{ar:"\u0627\u0644\u0645\u0643\u0627\u0646",values:[{key:"from_home",ar:"\u0634\u063A\u0644 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",slug:"from-home",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",top:!0},{key:"remote",ar:"\u0634\u063A\u0644 \u0639\u0646 \u0628\u0639\u062F",slug:"remote",search:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0646 \u0628\u0639\u062F",top:!0},{key:"abroad",ar:"\u062A\u0648\u0638\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",slug:"abroad",search:"\u0648\u0638\u0627\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",top:!0}]},type:{ar:"\u0646\u0648\u0639 \u0627\u0644\u0634\u063A\u0644",values:[{key:"full_time",ar:"\u062F\u0627\u0626\u0645",slug:"full-time",search:"\u0648\u0638\u0627\u064A\u0641 \u062F\u0627\u0626\u0645\u0629"},{key:"seasonal",ar:"\u0645\u0648\u0633\u0645\u064A",slug:"seasonal",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0648\u0633\u0645\u064A\u0629"},{key:"part_time",ar:"\u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A",slug:"part-time",search:"\u0648\u0638\u0627\u064A\u0641 \u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A"},{key:"freelance",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633",slug:"freelance",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u0631\u064A\u0644\u0627\u0646\u0633"}]},sector:{ar:"\u0627\u0644\u0645\u062C\u0627\u0644",values:[{key:"health",ar:"\u0637\u0628\u064A \u0648\u0635\u062D\u0629",slug:"health",search:"\u0648\u0638\u0627\u064A\u0641 \u062A\u0645\u0631\u064A\u0636 \u0648\u0635\u062D\u0629",top:!0},{key:"contracting",ar:"\u0645\u0642\u0627\u0648\u0644\u0627\u062A",slug:"contracting",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0642\u0627\u0648\u0644\u0627\u062A",top:!0},{key:"education",ar:"\u0645\u062F\u0627\u0631\u0633 \u0648\u062A\u0639\u0644\u064A\u0645",slug:"education",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062F\u0627\u0631\u0633 \u0648\u062A\u0639\u0644\u064A\u0645",top:!0},{key:"maintenance",ar:"\u0635\u064A\u0627\u0646\u0629 \u0648\u0623\u062C\u0647\u0632\u0629 \u0645\u0646\u0632\u0644\u064A\u0629",slug:"maintenance",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u0646\u064A\u064A\u0646 \u0648\u0635\u064A\u0627\u0646\u0629",top:!0},{key:"hr",ar:"\u0645\u0648\u0627\u0631\u062F \u0628\u0634\u0631\u064A\u0629 \u0648\u062A\u0648\u0638\u064A\u0641",slug:"hr",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0648\u0627\u0631\u062F \u0628\u0634\u0631\u064A\u0629"},{key:"security",ar:"\u0623\u0645\u0646 \u0648\u062D\u0631\u0627\u0633\u0629",slug:"security",search:"\u0648\u0638\u0627\u064A\u0641 \u0623\u0645\u0646 \u0648\u062D\u0631\u0627\u0633\u0629",top:!0},{key:"call_center",ar:"\u0643\u0648\u0644 \u0633\u0646\u062A\u0631 \u0648\u062F\u0639\u0645 \u0639\u0645\u0644\u0627\u0621",slug:"call-center",search:"\u0648\u0638\u0627\u064A\u0641 \u0643\u0648\u0644 \u0633\u0646\u062A\u0631",top:!0},{key:"restaurants",ar:"\u0645\u0637\u0627\u0639\u0645 \u0648\u0643\u0627\u0641\u064A\u0647\u0627\u062A",slug:"restaurants",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0637\u0627\u0639\u0645 \u0648\u0643\u0627\u0641\u064A\u0647\u0627\u062A"},{key:"tourism",ar:"\u0633\u064A\u0627\u062D\u0629 \u0648\u0641\u0646\u0627\u062F\u0642",slug:"tourism",search:"\u0648\u0638\u0627\u064A\u0641 \u0633\u064A\u0627\u062D\u0629 \u0648\u0641\u0646\u0627\u062F\u0642"},{key:"sales",ar:"\u062A\u062C\u0627\u0631\u0629 \u0648\u0645\u0628\u064A\u0639\u0627\u062A",slug:"sales",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0628\u064A\u0639\u0627\u062A"},{key:"transport",ar:"\u0646\u0642\u0644 \u0648\u0634\u062D\u0646",slug:"transport",search:"\u0648\u0638\u0627\u064A\u0641 \u0646\u0642\u0644 \u0648\u0634\u062D\u0646"},{key:"agriculture",ar:"\u0632\u0631\u0627\u0639\u0629",slug:"agriculture",search:"\u0648\u0638\u0627\u064A\u0641 \u0632\u0631\u0627\u0639\u0629"},{key:"crafts",ar:"\u062D\u0631\u0641 \u0648\u0635\u0646\u0627\u0639\u0627\u062A",slug:"crafts",search:"\u0648\u0638\u0627\u064A\u0641 \u062D\u0631\u0641 \u0648\u0635\u0646\u0627\u0639\u0627\u062A"},{key:"general",ar:"\u0628\u0627\u0642\u064A \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A",slug:"general",search:"\u0648\u0638\u0627\u064A\u0641 \u0645\u062A\u0646\u0648\u0639\u0629"}]}};var F=[{key:"sa",ar:"\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",gulf:!0,cities:["\u0627\u0644\u0631\u064A\u0627\u0636","\u062C\u062F\u0629","\u0627\u0644\u062F\u0645\u0627\u0645","\u0645\u0643\u0629","\u0627\u0644\u0645\u062F\u064A\u0646\u0629"]},{key:"ae",ar:"\u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",gulf:!0,cities:["\u062F\u0628\u064A","\u0623\u0628\u0648\u0638\u0628\u064A","\u0627\u0644\u0634\u0627\u0631\u0642\u0629"]},{key:"kw",ar:"\u0627\u0644\u0643\u0648\u064A\u062A",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0643\u0648\u064A\u062A",gulf:!0,cities:["\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0648\u064A\u062A","\u062D\u0648\u0644\u064A","\u0627\u0644\u0641\u0631\u0648\u0627\u0646\u064A\u0629"]},{key:"qa",ar:"\u0642\u0637\u0631",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0642\u0637\u0631",gulf:!0,cities:["\u0627\u0644\u062F\u0648\u062D\u0629","\u0627\u0644\u0648\u0643\u0631\u0629"]},{key:"om",ar:"\u0639\u0645\u0627\u0646",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0639\u0645\u0627\u0646",gulf:!0,cities:["\u0645\u0633\u0642\u0637","\u0635\u0644\u0627\u0644\u0629"]},{key:"bh",ar:"\u0627\u0644\u0628\u062D\u0631\u064A\u0646",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0627\u0644\u0628\u062D\u0631\u064A\u0646",gulf:!0,cities:["\u0627\u0644\u0645\u0646\u0627\u0645\u0629","\u0627\u0644\u0645\u062D\u0631\u0642"]},{key:"eg",ar:"\u0645\u0635\u0631",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0645\u0635\u0631",gulf:!1,cities:["\u0627\u0644\u0642\u0627\u0647\u0631\u0629","\u0627\u0644\u062C\u064A\u0632\u0629","\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629","\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629","\u0637\u0646\u0637\u0627"]},{key:"ca",ar:"\u0643\u0646\u062F\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0643\u0646\u062F\u0627",gulf:!1,cities:["\u062A\u0648\u0631\u0648\u0646\u062A\u0648","\u0645\u0648\u0646\u062A\u0631\u064A\u0627\u0644","\u0641\u0627\u0646\u0643\u0648\u0641\u0631"]},{key:"de",ar:"\u0623\u0644\u0645\u0627\u0646\u064A\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0623\u0644\u0645\u0627\u0646\u064A\u0627",gulf:!1,cities:["\u0628\u0631\u0644\u064A\u0646","\u0645\u064A\u0648\u0646\u062E"]},{key:"gb",ar:"\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",search:"\u0648\u0638\u0627\u064A\u0641 \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",gulf:!1,cities:["\u0644\u0646\u062F\u0646","\u0645\u0627\u0646\u0634\u0633\u062A\u0631"]}],ge={onsite:"\u0641\u064A \u0645\u0642\u0631 \u0627\u0644\u0634\u0631\u0643\u0629",from_home:"\u0634\u063A\u0644 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",remote:"\u0634\u063A\u0644 \u0639\u0646 \u0628\u0639\u062F",abroad:"\u0628\u0627\u0644\u062E\u0627\u0631\u062C"},be={full_time:"\u062F\u0627\u0626\u0645",seasonal:"\u0645\u0648\u0633\u0645\u064A",part_time:"\u062F\u0648\u0627\u0645 \u062C\u0632\u0626\u064A",freelance:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633"},ke={workers:"\u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646 \u0648\u0623\u0648\u0641 \u0628\u0648\u064A",specialists:"\u0623\u062E\u0635\u0627\u0626\u064A\u064A\u0646",managers:"\u0645\u062F\u064A\u0631\u064A\u0646",executive:"\u0627\u0644\u0648\u0638\u0627\u064A\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},we=Object.fromEntries(R.sector.values.map(e=>[e.key,e.ar])),ee=Object.fromEntries(F.map(e=>[e.key,e.ar])),xe=[{key:"home",ar:"\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",url:"/"},{key:"workers",ar:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0645\u0627\u0644 \u0648\u062D\u0631\u0641\u064A\u064A\u0646",url:"/jobs/workers/"},{key:"from-home",ar:"\u0648\u0638\u0627\u064A\u0641 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A",url:"/jobs/from-home/"},{key:"remote",ar:"\u0648\u0638\u0627\u064A\u0641 \u0639\u0646 \u0628\u0639\u062F",url:"/jobs/remote/"},{key:"abroad",ar:"\u0648\u0638\u0627\u064A\u0641 \u0628\u0627\u0644\u062E\u0627\u0631\u062C",url:"/jobs/abroad/"},{key:"training",ar:"\u0643\u0648\u0631\u0633\u0627\u062A \u062A\u062F\u0631\u064A\u0628",url:"/training/"},{key:"freelancers",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631\u0632",url:"/freelancers/"}],wt={new:"\u062C\u062F\u064A\u062F",reviewed:"\u0627\u062A\u0634\u0627\u0641",shortlisted:"\u0645\u0631\u0634\u0651\u062D",rejected:"\u0645\u0631\u0641\u0648\u0636",hired:"\u0627\u062A\u0639\u064A\u0651\u0646"};var i=kt.bind(tt);function w({children:e,onClick:t,kind:n="primary",type:o="button",disabled:s,cls:a=""}){return i`<button type=${o} class=${"btn "+n+" "+a} onClick=${t} disabled=${s}>${e}</button>`}function Be({label:e,children:t,hint:n}){return i`<label class="field"><span class="lbl">${e}</span>${t}${n?i`<span class="hint">${n}</span>`:null}</label>`}function y({label:e,value:t,onInput:n,type:o="text",ph:s,required:a,hint:r}){return i`<${Be} label=${e} hint=${r}>
    <input class="inp" type=${o} value=${t||""} placeholder=${s||""} required=${a}
      onInput=${l=>n(l.currentTarget.value)} />
  <//>`}function M({label:e,value:t,onInput:n,ph:o,rows:s=4,hint:a}){return i`<${Be} label=${e} hint=${a}>
    <textarea class="inp" rows=${s} placeholder=${o||""} onInput=${r=>n(r.currentTarget.value)}>${t||""}</textarea>
  <//>`}function S({label:e,value:t,onInput:n,options:o,hint:s}){return i`<${Be} label=${e} hint=${s}>
    <select class="inp" value=${t||""} onChange=${a=>n(a.currentTarget.value)}>
      ${o.map(a=>i`<option value=${a.key}>${a.ar}</option>`)}
    </select>
  <//>`}function U({children:e,tone:t="muted"}){return i`<span class=${"badge "+t}>${e}</span>`}function T({title:e,children:t}){return i`<div class="empty"><b>${e}</b>${t?i`<p>${t}</p>`:null}</div>`}function I(){return i`<div class="spinner">بتحمّل…</div>`}function P({msg:e}){return e?i`<div class="err">${e}</div>`:null}function Le(e,t,n){let o=n==="SAR"?"\u0631\u064A\u0627\u0644":n==="AED"?"\u062F\u0631\u0647\u0645":n==="KWD"?"\u062F\u064A\u0646\u0627\u0631":n==="QAR"?"\u0631\u064A\u0627\u0644 \u0642\u0637\u0631\u064A":n==="OMR"?"\u0631\u064A\u0627\u0644 \u0639\u0645\u0627\u0646\u064A":n==="BHD"?"\u062F\u064A\u0646\u0627\u0631 \u0628\u062D\u0631\u064A\u0646\u064A":n==="USD"?"\u062F\u0648\u0644\u0627\u0631":n==="EUR"?"\u064A\u0648\u0631\u0648":"\u062C\u0646\u064A\u0647",s=a=>Number(a).toLocaleString("en-US");return e&&t?s(e)+" \u2014 "+s(t)+" "+o:e?"\u0645\u0646 "+s(e)+" "+o:t?"\u0644\u062D\u062F "+s(t)+" "+o:"\u0627\u0644\u0631\u0627\u062A\u0628 \u062D\u0633\u0628 \u0627\u0644\u062E\u0628\u0631\u0629"}function H(e){if(!e)return"";let t=new Date(e),n=Math.floor((Date.now()-t.getTime())/864e5);return n<=0?"\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629":n===1?"\u0627\u0645\u0628\u0627\u0631\u062D":n<30?"\u0645\u0646 "+n+" \u064A\u0648\u0645":t.toLocaleDateString("ar-EG",{day:"numeric",month:"long"})}function De(e){return[we[e.sector]||"",ke[e.level]||"",ge[e.place]||"",be[e.job_type]||"",ee[e.country]||e.country||""].filter(Boolean)}function Se({job:e,onOpen:t}){return i`<div class="card jobcard" onClick=${()=>t&&t(e)}>
    <div class="jobtop">
      <h3>${e.title}</h3>
      <span class="when">${H(e.posted_at)}</span>
    </div>
    <div class="co">${e.company_name||"\u0634\u0631\u0643\u0629"}${e.city?" \xB7 "+e.city:""}</div>
    <div class="tags">${De(e).map(n=>i`<${U}>${n}<//>`)}</div>
    <div class="pay">${Le(e.salary_min,e.salary_max,e.currency)}</div>
  </div>`}function Ae({status:e}){return i`<${U} tone=${e==="shortlisted"||e==="hired"?"ok":e==="rejected"?"bad":e==="new"?"warn":"muted"}>${wt[e]||e}<//>`}var Me="wz_session",B=null;try{B=JSON.parse(localStorage.getItem(Me)||"null")}catch{B=null}function ae(e){B=e;try{e?localStorage.setItem(Me,JSON.stringify(e)):localStorage.removeItem(Me)}catch{}}async function He(e,t={}){let n=await fetch(O.supabaseUrl+"/auth/v1"+e,{...t,headers:{apikey:O.supabaseKey,"Content-Type":"application/json",...t.headers||{}}}),o=await n.json().catch(()=>({}));if(!n.ok){let s=o.msg||o.error_description||o.message||o.error||"\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629",a=new Error(Xt(s));throw a.raw=s,a.status=n.status,a}return o}function Xt(e){let t=String(e).toLowerCase();return t.includes("already registered")||t.includes("already exists")?"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u062A\u0633\u062C\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647. \u062C\u0631\u0651\u0628 \u062A\u062F\u062E\u0644.":t.includes("invalid login")||t.includes("invalid_grant")?"\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u0644\u0637.":t.includes("password")&&t.includes("6")?"\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0644\u0627\u0632\u0645 \u0666 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.":t.includes("unable to validate email")||t.includes("invalid email")?"\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0635\u062D\u064A\u062D.":t.includes("email not confirmed")?"\u0644\u0627\u0632\u0645 \u062A\u0623\u0643\u062F \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0627\u0644\u0623\u0648\u0644.":e}async function xt(e,t,n){let o=await He("/signup",{method:"POST",body:JSON.stringify({email:e,password:t,data:n})});return o.access_token&&ae({...o,email:e}),o}async function Je(e,t){let n=await He("/token?grant_type=password",{method:"POST",body:JSON.stringify({email:e,password:t})});return ae({...n,email:e}),n}function St(){ae(null)}function N(){return B?B.user:null}async function Gt(){if(!B||!B.refresh_token)return ae(null),null;try{let e=await He("/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:B.refresh_token})});return ae({...B,...e}),e.access_token}catch{return ae(null),null}}async function Kt(){if(!B)return null;let e=B.expires_at?B.expires_at*1e3:0;return e&&Date.now()>e-6e4?await Gt():B.access_token}async function Ce(e,t={}){let n=await Kt(),o={apikey:O.supabaseKey,"Content-Type":"application/json",...n?{Authorization:"Bearer "+n}:{Authorization:"Bearer "+O.supabaseKey},...t.headers||{}},s=await fetch(O.supabaseUrl+"/rest/v1"+e,{...t,headers:o}),a=await s.text(),r=null;try{r=a?JSON.parse(a):null}catch{r=a}if(!s.ok){let l=r&&(r.message||r.hint||r.details)||"\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644",_=new Error(l);throw _.status=s.status,_.data=r,_}return r}function A(e,t="",n={}){return Ce("/"+e+(t?"?"+t:""),n)}function W(e,t){return Ce("/"+e,{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify(t)})}function q(e,t,n){return Ce("/"+e+"?"+t,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(n)})}function At(e,t={}){return Ce("/rpc/"+e,{method:"POST",body:JSON.stringify(t)})}async function se(){let e=N();if(!e)return null;let t=await A("profiles","id=eq."+e.id+"&select=*");return t&&t[0]?t[0]:null}var ue=(e,t)=>[{key:"",ar:t}].concat(e.map(n=>({key:n.key,ar:n.ar})));function Ct({initial:e}){let[t,n]=v(""),[o,s]=v(e&&e.sector||""),[a,r]=v(e&&e.level||""),[l,_]=v(e&&e.place||""),[u,c]=v(e&&e.type||""),[h,d]=v(e&&e.country||""),[p,f]=v(null),[$,m]=v(""),[k,g]=v(!1);async function E(){g(!0),m("");try{let b="status=eq.active&select=id,slug,title,company_name,sector,level,place,job_type,country,city,salary_min,salary_max,currency,posted_at,source_kind&order=posted_at.desc&limit=40";o&&(b+="&sector=eq."+o),a&&(b+="&level=eq."+a),l&&(b+="&place=eq."+l),u&&(b+="&job_type=eq."+u),h&&(b+="&country=eq."+h),t.trim()&&(b+="&title=ilike.*"+encodeURIComponent(t.trim())+"*");let Y=await A("jobs",b);f(Y||[])}catch(b){m(b.message)}finally{g(!1)}}return C(()=>{E()},[]),i`<div class="wrap">
    <h1>دوّر على شغل</h1>
    <div class="filters card">
      <input class="inp" placeholder="اسم الوظيفة (مثال: فني تكييف)" value=${t}
        onInput=${b=>n(b.currentTarget.value)} onKeyDown=${b=>b.key==="Enter"&&E()} />
      <${S} label="المجال" value=${o} onInput=${s} options=${ue(R.sector.values,"\u0643\u0644 \u0627\u0644\u0645\u062C\u0627\u0644\u0627\u062A")} />
      <${S} label="المستوى" value=${a} onInput=${r} options=${ue(R.level.values,"\u0643\u0644 \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A")} />
      <${S} label="المكان" value=${l} onInput=${_} options=${ue(R.place.values,"\u0643\u0644 \u0627\u0644\u0623\u0645\u0627\u0643\u0646")} />
      <${S} label="النوع" value=${u} onInput=${c} options=${ue(R.type.values,"\u0643\u0644 \u0627\u0644\u0623\u0646\u0648\u0627\u0639")} />
      <${S} label="البلد" value=${h} onInput=${d} options=${ue(F,"\u0643\u0644 \u0627\u0644\u0628\u0644\u062F\u0627\u0646")} />
      <${w} onClick=${E} disabled=${k}>${k?"\u0628\u064A\u062F\u0648\u0651\u0631\u2026":"\u062F\u0648\u0651\u0631"}<//>
    </div>
    <${P} msg=${$} />
    ${p===null?i`<${I} />`:p.length===0?i`<${T} title="مفيش وظايف مطابقة دلوقتي">جرّب تشيل فلتر أو تدوّر بكلمة أوسع. الوظايف بتتحدّث كل يوم.</${T}>`:i`<div class="list">${p.map(b=>i`<${Se} job=${b} onOpen=${Y=>{location.hash="#/job/"+Y.id}} />`)}</div>`}
  </div>`}function Et({id:e,go:t}){let[n,o]=v(null),[s,a]=v(""),[r,l]=v(""),[_,u]=v(!1),[c,h]=v(!1),d=N();C(()=>{(async()=>{try{let f=await A("jobs","id=eq."+e+"&select=*");o(f&&f[0]?f[0]:null)}catch(f){a(f.message)}})()},[e]);async function p(){h(!0),a("");try{let f=await se();if(!f||!f.full_name){t("#/profile");return}await W("applications",{job_id:n.id,seeker_id:d.id,cover_note:r,cv_snapshot:{profile:f,at:new Date().toISOString()}}),u(!0)}catch(f){a(f.message.includes("duplicate")?"\u0627\u0646\u062A \u0642\u062F\u0651\u0645\u062A \u0639\u0644\u0649 \u0627\u0644\u0648\u0638\u064A\u0641\u0629 \u062F\u064A \u0642\u0628\u0644 \u0643\u062F\u0647.":f.message)}finally{h(!1)}}return s&&!n?i`<div class="wrap"><${P} msg=${s} /></div>`:n?i`<div class="wrap">
    <a class="back" href="javascript:history.back()">رجوع</a>
    <div class="card">
      <h1>${n.title}</h1>
      <div class="co big">${n.company_name||""}</div>
      <div class="tags">${De(n).map(f=>i`<${U}>${f}<//>`)}</div>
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
          ${d?null:i`<p>لازم تدخل الأول عشان تقدّم بسيرتك.</p><${w} onClick=${()=>t("#/login")}>دخول أو حساب جديد<//>`}
          ${d&&_?i`<div class="ok">تم استلام طلبك. أحمد بيراجع الطلبات ويوصلها للشركة.</div>`:null}
          ${d&&!_?i`
            <${M} label="كلمة لصاحب العمل (اختياري)" value=${r} onInput=${l} rows=3 ph="اكتب في سطرين ليه انت مناسب للوظيفة" />
            <${w} onClick=${p} disabled=${c}>${c?"\u0628\u064A\u062A\u0628\u0639\u062A\u2026":"\u0627\u0628\u0639\u062A \u0637\u0644\u0628\u0643"}<//>`:null}
          <${P} msg=${s} />
        </div>`}
    </div>
  </div>`:i`<div class="wrap"><${I} /></div>`}function It(){let[e,t]=v(null),[n,o]=v(""),[s,a]=v(!1),[r,l]=v(!1),_=N();if(C(()=>{(async()=>{try{t(await se())}catch(f){o(f.message)}})()},[]),!e)return i`<div class="wrap"><${I} /></div>`;let u=(f,$)=>t({...e,[f]:$}),c=Array.isArray(e.experience)?e.experience:[],h=Array.isArray(e.education)?e.education:[];async function d(){l(!0),o(""),a(!1);try{await q("profiles","id=eq."+_.id,{full_name:e.full_name,phone:e.phone,country:e.country,city:e.city,headline:e.headline,summary:e.summary,skills:e.skills,languages:e.languages,experience:e.experience,education:e.education,links:e.links,cv_language:e.cv_language}),a(!0)}catch(f){o(f.message)}finally{l(!1)}}let p=(f,$,m,k)=>{let g=f.slice();return g[$]={...g[$],[m]:k},g};return i`<div class="wrap">
    <h1>بياناتي وسيرتي</h1>
    <p class="muted">كل ما تكتبه هنا بيظهر في السيرة اللي بتتبعت مع طلباتك.</p>
    <div class="card">
      <${y} label="الاسم بالكامل" value=${e.full_name} onInput=${f=>u("full_name",f)} />
      <${y} label="المسمى الوظيفي" value=${e.headline} onInput=${f=>u("headline",f)} ph="مثال: فني تكييف وتبريد" />
      <div class="row2">
        <${y} label="الموبايل" value=${e.phone} onInput=${f=>u("phone",f)} />
        <${S} label="البلد" value=${e.country} onInput=${f=>u("country",f)} options=${F} />
      </div>
      <div class="row2">
        <${y} label="المدينة" value=${e.city} onInput=${f=>u("city",f)} />
        <${S} label="لغة السيرة" value=${e.cv_language} onInput=${f=>u("cv_language",f)}
          options=${[{key:"ar",ar:"\u0639\u0631\u0628\u064A"},{key:"en",ar:"\u0625\u0646\u062C\u0644\u064A\u0632\u064A"}]} />
      </div>
      <${M} label="نبذة عنك" value=${e.summary} onInput=${f=>u("summary",f)} rows=3 ph="٣ سطور عن خبرتك وأقوى حاجة فيك" />

      <h2>الخبرة</h2>
      ${c.map((f,$)=>i`<div class="sub card">
        <div class="row2">
          <${y} label="المسمى" value=${f.title} onInput=${m=>u("experience",p(c,$,"title",m))} />
          <${y} label="الشركة" value=${f.company} onInput=${m=>u("experience",p(c,$,"company",m))} />
        </div>
        <div class="row2">
          <${y} label="من" value=${f.from} onInput=${m=>u("experience",p(c,$,"from",m))} ph="2019" />
          <${y} label="لحد" value=${f.to} onInput=${m=>u("experience",p(c,$,"to",m))} ph="2024 أو الحالي" />
        </div>
        <${M} label="المهام" value=${f.details} onInput=${m=>u("experience",p(c,$,"details",m))} rows=3 />
        <${w} kind="ghost" onClick=${()=>u("experience",c.filter((m,k)=>k!==$))}>امسح<//>
      </div>`)}
      <${w} kind="soft" onClick=${()=>u("experience",c.concat([{title:"",company:"",from:"",to:"",details:""}]))}>+ ضيف خبرة<//>

      <h2>التعليم</h2>
      ${h.map((f,$)=>i`<div class="sub card">
        <div class="row2">
          <${y} label="المؤهل" value=${f.degree} onInput=${m=>u("education",p(h,$,"degree",m))} />
          <${y} label="الجهة" value=${f.school} onInput=${m=>u("education",p(h,$,"school",m))} />
        </div>
        <${y} label="سنة التخرج" value=${f.year} onInput=${m=>u("education",p(h,$,"year",m))} />
        <${w} kind="ghost" onClick=${()=>u("education",h.filter((m,k)=>k!==$))}>امسح<//>
      </div>`)}
      <${w} kind="soft" onClick=${()=>u("education",h.concat([{degree:"",school:"",year:""}]))}>+ ضيف مؤهل<//>

      <h2>المهارات واللغات</h2>
      <${y} label="المهارات (افصل بينهم بفاصلة)" value=${(e.skills||[]).join("\u060C ")}
        onInput=${f=>u("skills",f.split(/[،,]/).map($=>$.trim()).filter(Boolean))} />
      <${y} label="اللغات" value=${(e.languages||[]).join("\u060C ")}
        onInput=${f=>u("languages",f.split(/[،,]/).map($=>$.trim()).filter(Boolean))} />

      <${P} msg=${n} />
      ${s?i`<div class="ok">اتحفظ. <a href="#/cv">شوف السيرة</a></div>`:null}
      <div class="actions">
        <${w} onClick=${d} disabled=${r}>${r?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":"\u0627\u062D\u0641\u0638"}<//>
        <a class="btn soft" href="#/cv">معاينة السيرة</a>
      </div>
    </div>
  </div>`}function Tt(){let[e,t]=v(null);if(C(()=>{(async()=>t(await se()))()},[]),!e)return i`<div class="wrap"><${I} /></div>`;let n=e.cv_language==="en",o=Array.isArray(e.experience)?e.experience:[],s=Array.isArray(e.education)?e.education:[];return i`<div class="wrap">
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
  </div>`}function Rt(){let[e,t]=v(null);return C(()=>{(async()=>{let n=N(),o=await A("applications","seeker_id=eq."+n.id+"&select=*,jobs(title,company_name,id)&order=created_at.desc");t(o||[])})()},[]),e?i`<div class="wrap">
    <h1>طلباتي</h1>
    ${e.length===0?i`<${T} title="لسه مبعتّش طلبات">افتح أي وظيفة وابعت طلبك بسيرتك.</${T}>`:i`<div class="list">${e.map(n=>i`<div class="card">
        <div class="jobtop"><h3>${n.jobs?n.jobs.title:"\u0648\u0638\u064A\u0641\u0629"}</h3><${U} tone=${n.status==="shortlisted"?"ok":n.status==="rejected"?"bad":"muted"}>${STATUS_AR[n.status]}<//></div>
        <div class="co">${n.jobs?n.jobs.company_name:""}</div>
        <p class="when">${H(n.created_at)}</p>
      </div>`)}</div>`}
  </div>`:i`<div class="wrap"><${I} /></div>`}function jt({go:e}){let[t,n]=v(null),[o,s]=v(null),[a,r]=v(null),l=N();async function _(){let u=await A("companies","owner_id=eq."+l.id+"&select=*"),c=u&&u[0]?u[0]:null;if(n(c),c){let h=await A("jobs","company_id=eq."+c.id+"&select=*&order=created_at.desc");s(h||[]);let d=await A("applications","select=*,jobs!inner(title,company_id)&jobs.company_id=eq."+c.id+"&order=created_at.desc");r(d||[])}else s([]),r([])}return C(()=>{_()},[]),o===null?i`<div class="wrap"><${I} /></div>`:i`<div class="wrap">
    <h1>لوحة الشركة</h1>
    ${t?i`
      <div class="card">
        <div class="jobtop"><h2>${t.name}</h2><a class="btn soft" href="#/company/edit">تعديل بيانات الشركة</a></div>
        <p class="muted">${we[t.sector]||""} · ${t.city||""} ${t.country?"\xB7 "+(ee[t.country]||""):""}</p>
        <div class="actions"><a class="btn primary" href="#/company/new-job">+ انشر وظيفة</a></div>
      </div>

      <h2>وظايفي (${o.length})</h2>
      ${o.length===0?i`<${T} title="لسه منشرتش وظيفة">انشر أول وظيفة وهتظهر للناس في نفس اللحظة.</${T}>`:i`<div class="list">${o.map(u=>i`<div class="card">
          <div class="jobtop"><h3>${u.title}</h3><${U} tone=${u.status==="active"?"ok":"muted"}>${u.status==="active"?"\u0645\u0646\u0634\u0648\u0631\u0629":u.status==="closed"?"\u0645\u0642\u0641\u0648\u0644\u0629":u.status}<//></div>
          <p class="muted">${[ke[u.level],ge[u.place],be[u.job_type],ee[u.country]].filter(Boolean).join(" \xB7 ")}</p>
          <div class="actions">
            <a class="btn soft" href=${"#/company/applicants/"+u.id}>المتقدمين (${(a||[]).filter(c=>c.job_id===u.id).length})</a>
            ${u.status==="active"?i`<${w} kind="ghost" onClick=${async()=>{await q("jobs","id=eq."+u.id,{status:"closed"}),_()}}>اقفل الوظيفة<//>`:null}
          </div>
        </div>`)}</div>`}
    `:i`<${Fe} onSaved=${_} />`}
  </div>`}function Fe({onSaved:e}){let t=N(),[n,o]=v({name:"",sector:"general",country:"eg",city:"",website:"",about:"",contact_email:""}),[s,a]=v(""),[r,l]=v(!1),_=(c,h)=>o({...n,[c]:h});async function u(){l(!0),a("");try{let c=await A("companies","owner_id=eq."+t.id+"&select=id");c&&c[0]?await q("companies","id=eq."+c[0].id,n):await W("companies",{...n,owner_id:t.id}),e?e():location.hash="#/company"}catch(c){a(c.message)}finally{l(!1)}}return i`<div class="card">
    <h2>بيانات الشركة</h2>
    <${y} label="اسم الشركة" value=${n.name} onInput=${c=>_("name",c)} />
    <div class="row2">
      <${S} label="المجال" value=${n.sector} onInput=${c=>_("sector",c)} options=${R.sector.values} />
      <${S} label="البلد" value=${n.country} onInput=${c=>_("country",c)} options=${F} />
    </div>
    <div class="row2">
      <${y} label="المدينة" value=${n.city} onInput=${c=>_("city",c)} />
      <${y} label="الموقع الإلكتروني (اختياري)" value=${n.website} onInput=${c=>_("website",c)} />
    </div>
    <${y} label="إيميل التواصل (اختياري)" value=${n.contact_email} onInput=${c=>_("contact_email",c)} />
    <${M} label="عن الشركة" value=${n.about} onInput=${c=>_("about",c)} rows=3 />
    <${P} msg=${s} />
    <${w} onClick=${u} disabled=${r||!n.name}>${r?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":"\u0627\u062D\u0641\u0638"}<//>
  </div>`}function Pt({go:e}){let t=N(),[n,o]=v(null),[s,a]=v({title:"",sector:"general",level:"specialists",place:"onsite",job_type:"full_time",country:"eg",city:"",description:"",requirements:"",salary_min:"",salary_max:"",currency:"EGP"}),[r,l]=v(""),[_,u]=v(!1),c=(d,p)=>a({...s,[d]:p});C(()=>{(async()=>{let d=await A("companies","owner_id=eq."+t.id+"&select=*");o(d&&d[0]?d[0]:null)})()},[]);async function h(){u(!0),l("");try{let d="job-"+Math.random().toString(36).slice(2,9);await W("jobs",{...s,company_id:n.id,company_name:n.name,created_by:t.id,source_kind:"platform",status:"active",salary_min:s.salary_min?Number(s.salary_min):null,salary_max:s.salary_max?Number(s.salary_max):null,slug:d}),e("#/company")}catch(d){l(d.message)}finally{u(!1)}}return n?i`<div class="wrap">
    <h1>وظيفة جديدة</h1>
    <div class="card">
      <${y} label="اسم الوظيفة" value=${s.title} onInput=${d=>c("title",d)} ph="مثال: فني تكييف — الرياض" />
      <div class="row2">
        <${S} label="المجال" value=${s.sector} onInput=${d=>c("sector",d)} options=${R.sector.values} />
        <${S} label="المستوى" value=${s.level} onInput=${d=>c("level",d)} options=${R.level.values} />
      </div>
      <div class="row2">
        <${S} label="المكان" value=${s.place} onInput=${d=>c("place",d)} options=${R.place.values} />
        <${S} label="النوع" value=${s.job_type} onInput=${d=>c("job_type",d)} options=${R.type.values} />
      </div>
      <div class="row2">
        <${S} label="البلد" value=${s.country} onInput=${d=>c("country",d)} options=${F} />
        <${y} label="المدينة" value=${s.city} onInput=${d=>c("city",d)} />
      </div>
      <div class="row2">
        <${y} label="الراتب من" value=${s.salary_min} onInput=${d=>c("salary_min",d)} />
        <${y} label="لحد" value=${s.salary_max} onInput=${d=>c("salary_max",d)} />
      </div>
      <${S} label="العملة" value=${s.currency} onInput=${d=>c("currency",d)}
        options=${[{key:"EGP",ar:"\u062C\u0646\u064A\u0647 \u0645\u0635\u0631\u064A"},{key:"SAR",ar:"\u0631\u064A\u0627\u0644 \u0633\u0639\u0648\u062F\u064A"},{key:"AED",ar:"\u062F\u0631\u0647\u0645 \u0625\u0645\u0627\u0631\u0627\u062A\u064A"},{key:"KWD",ar:"\u062F\u064A\u0646\u0627\u0631 \u0643\u0648\u064A\u062A\u064A"},{key:"QAR",ar:"\u0631\u064A\u0627\u0644 \u0642\u0637\u0631\u064A"},{key:"USD",ar:"\u062F\u0648\u0644\u0627\u0631"}]} />
      <${M} label="الوصف" value=${s.description} onInput=${d=>c("description",d)} rows=5 />
      <${M} label="المتطلبات" value=${s.requirements} onInput=${d=>c("requirements",d)} rows=4 />
      <${P} msg=${r} />
      <${w} onClick=${h} disabled=${_||!s.title}>${_?"\u0628\u064A\u062A\u0646\u0634\u0631\u2026":"\u0627\u0646\u0634\u0631 \u0627\u0644\u0648\u0638\u064A\u0641\u0629"}<//>
    </div>
  </div>`:i`<div class="wrap"><p>لازم تسجل بيانات الشركة الأول.</p><a class="btn" href="#/company">روح للوحة الشركة</a></div>`}function Ut({jobId:e}){let[t,n]=v(null),[o,s]=v(null);async function a(){let l=await A("jobs","id=eq."+e+"&select=*");s(l&&l[0]?l[0]:null);let _=await A("applications","job_id=eq."+e+"&select=*&order=created_at.desc");n(_||[])}if(C(()=>{a()},[e]),!t)return i`<div class="wrap"><${I} /></div>`;async function r(l,_){await q("applications","id=eq."+l.id,{status:_}),a()}return i`<div class="wrap">
    <a class="back" href="#/company">رجوع</a>
    <h1>${o?o.title:""} — المتقدمين (${t.length})</h1>
    ${t.length===0?i`<${T} title="مفيش متقدمين لسه" />`:i`<div class="list">${t.map(l=>{let _=l.cv_snapshot&&l.cv_snapshot.profile||{};return i`<div class="card">
        <div class="jobtop"><h3>${_.full_name||"\u0645\u062A\u0642\u062F\u0645"}</h3><${Ae} status=${l.status} /></div>
        <p class="muted">${[_.headline,_.city,_.phone,_.email].filter(Boolean).join(" \xB7 ")}</p>
        ${l.cover_note?i`<p class="pre">${l.cover_note}</p>`:null}
        ${(_.experience||[]).length?i`<p class="muted">آخر خبرة: ${_.experience[0].title||""} — ${_.experience[0].company||""}</p>`:null}
        <div class="actions">
          <${w} kind="soft" onClick=${()=>r(l,"shortlisted")}>رشّحه<//>
          <${w} kind="ghost" onClick=${()=>r(l,"rejected")}>ارفضه<//>
          <${w} kind="ghost" onClick=${()=>r(l,"hired")}>اتعيّن<//>
        </div>
      </div>`})}</div>`}
  </div>`}function Nt(){let e=N(),[t,n]=v(null),[o,s]=v(null),[a,r]=v(""),[l,_]=v(!1),[u,c]=v({title:"",category:"general",description:"",price:"",currency:"EGP",delivery_days:"",country:"eg",city:""}),h=($,m)=>c({...u,[$]:m});async function d(){let $=await A("services","owner_id=eq."+e.id+"&select=*"),m=$&&$[0]?$[0]:null;n(m),m&&c({...m,price:m.price||"",delivery_days:m.delivery_days||""});let k=await A("service_requests","select=*&order=created_at.desc");s(k||[])}if(C(()=>{d()},[]),o===null)return i`<div class="wrap"><${I} /></div>`;async function p(){_(!0),r("");try{let $={...u,price:u.price?Number(u.price):null,delivery_days:u.delivery_days?Number(u.delivery_days):null};delete $.id,delete $.created_at,delete $.owner_id,t?await q("services","id=eq."+t.id,$):await W("services",{...$,owner_id:e.id,status:"active"}),await d()}catch($){r($.message)}finally{_(!1)}}async function f($,m){await q("service_requests","id=eq."+$.id,{status:m}),d()}return i`<div class="wrap">
    <h1>خدماتي كفريلانسر</h1>
    <div class="card">
      <h2>${t?"\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062E\u062F\u0645\u0629":"\u0627\u0639\u0631\u0636 \u062E\u062F\u0645\u062A\u0643"}</h2>
      <${y} label="اسم الخدمة" value=${u.title} onInput=${$=>h("title",$)} ph="مثال: تصميم سيرة ذاتية احترافية" />
      <div class="row2">
        <${S} label="المجال" value=${u.category} onInput=${$=>h("category",$)} options=${R.sector.values} />
        <${S} label="البلد" value=${u.country} onInput=${$=>h("country",$)} options=${F} />
      </div>
      <${M} label="وصف الخدمة" value=${u.description} onInput=${$=>h("description",$)} rows=4 />
      <div class="row2">
        <${y} label="السعر" value=${u.price} onInput=${$=>h("price",$)} />
        <${y} label="مدة التسليم (أيام)" value=${u.delivery_days} onInput=${$=>h("delivery_days",$)} />
      </div>
      <${P} msg=${a} />
      <${w} onClick=${p} disabled=${l||!u.title}>${l?"\u0628\u064A\u062A\u062D\u0641\u0638\u2026":t?"\u0627\u062D\u0641\u0638 \u0627\u0644\u062A\u0639\u062F\u064A\u0644":"\u0627\u0646\u0634\u0631 \u0627\u0644\u062E\u062F\u0645\u0629"}<//>
      ${t?i`<${w} kind="ghost" onClick=${async()=>{await q("services","id=eq."+t.id,{status:t.status==="active"?"paused":"active"}),d()}}>
        ${t.status==="active"?"\u0648\u0642\u0641 \u0627\u0644\u062E\u062F\u0645\u0629 \u0645\u0624\u0642\u062A\u064B\u0627":"\u0634\u063A\u0651\u0644 \u0627\u0644\u062E\u062F\u0645\u0629"}<//>`:null}
    </div>

    <h2>طلبات العملاء (${o.length})</h2>
    ${o.length===0?i`<${T} title="مفيش طلبات لسه">لما حد يطلب خدمتك هيظهر هنا.</${T}>`:i`<div class="list">${o.map($=>i`<div class="card">
        <div class="jobtop"><h3>${$.client_name}</h3><${U} tone=${$.status==="new"?"warn":"muted"}>${$.status==="new"?"\u062C\u062F\u064A\u062F":$.status==="contacted"?"\u0627\u062A\u0648\u0627\u0635\u0644\u062A":"\u0645\u0642\u0641\u0648\u0644"}<//></div>
        <p class="muted">${$.client_contact} · ${H($.created_at)}</p>
        ${$.message?i`<p class="pre">${$.message}</p>`:null}
        ${$.budget?i`<p class="muted">الميزانية: ${$.budget}</p>`:null}
        <div class="actions">
          <${w} kind="soft" onClick=${()=>f($,"contacted")}>اتواصلت<//>
          <${w} kind="ghost" onClick=${()=>f($,"closed")}>اقفل<//>
        </div>
      </div>`)}</div>`}
  </div>`}function Ot({go:e}){let[t,n]=v(null),[o,s]=v("apps"),[a,r]=v("");return C(()=>{(async()=>{try{n(await At("admin_stats"))}catch(l){r(l.message)}})()},[]),a?i`<div class="wrap"><${P} msg=${a} /></div>`:i`<div class="wrap">
    <h1>لوحة الإدارة</h1>
    ${t?i`<div class="stats">
      <div class="stat"><b>${t.jobs_active}</b><span>وظيفة منشورة</span></div>
      <div class="stat"><b>${t.applications_new}</b><span>طلب جديد</span></div>
      <div class="stat"><b>${t.shortlisted}</b><span>مرشّح</span></div>
      <div class="stat"><b>${t.seekers}</b><span>باحث عن عمل</span></div>
      <div class="stat"><b>${t.companies}</b><span>شركة</span></div>
      <div class="stat"><b>${t.services}</b><span>خدمة فريلانس</span></div>
    </div>`:i`<${I} />`}
    <div class="tabs">
      ${[["apps","\u0627\u0644\u0637\u0644\u0628\u0627\u062A"],["jobs","\u0627\u0644\u0648\u0638\u0627\u064A\u0641"],["courses","\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"],["users","\u0627\u0644\u0646\u0627\u0633"]].map(([l,_])=>i`<button class=${"tab "+(o===l?"on":"")} onClick=${()=>s(l)}>${_}</button>`)}
    </div>
    ${o==="apps"?i`<${Qt} />`:null}
    ${o==="jobs"?i`<${Zt} />`:null}
    ${o==="courses"?i`<${en} />`:null}
    ${o==="users"?i`<${tn} />`:null}
  </div>`}function Qt(){let[e,t]=v(null);async function n(){let s=await A("applications","select=*,jobs(title,company_name,id)&order=created_at.desc&limit=100");t(s||[])}if(C(()=>{n()},[]),!e)return i`<${I} />`;async function o(s,a){await q("applications","id=eq."+s.id,{status:a}),n()}return i`<div class="list">
    ${e.length===0?i`<${T} title="مفيش طلبات لسه" />`:e.map(s=>{let a=s.cv_snapshot&&s.cv_snapshot.profile||{};return i`<div class="card">
        <div class="jobtop">
          <h3>${a.full_name||"\u0645\u062A\u0642\u062F\u0645"} <span class="muted">→ ${s.jobs?s.jobs.title:""}</span></h3>
          <${Ae} status=${s.status} />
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
  </div>`}function Zt(){let[e,t]=v(null),[n,o]=v("");async function s(){let a="select=id,title,company_name,status,source_kind,country,city,created_at,posted_at,views&order=created_at.desc&limit=100";n.trim()&&(a+="&title=ilike.*"+encodeURIComponent(n.trim())+"*"),t(await A("jobs",a)||[])}return C(()=>{s()},[]),e?i`<div>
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
  </div>`:i`<${I} />`}function en(){let[e,t]=v(null),[n,o]=v({title:"",provider:"",category:"general",mode:"online",country:"eg",city:"",duration:"",price:"",currency:"EGP",link:"",description:""}),[s,a]=v(""),r=(u,c)=>o({...n,[u]:c});async function l(){t(await A("courses","select=*&order=created_at.desc")||[])}if(C(()=>{l()},[]),!e)return i`<${I} />`;async function _(){a("");try{let u=N();await W("courses",{...n,price:n.price?Number(n.price):null,created_by:u.id,status:"active"}),o({...n,title:"",provider:"",duration:"",price:"",link:"",description:""}),l()}catch(u){a(u.message)}}return i`<div>
    <div class="card">
      <h2>ضيف كورس</h2>
      <${y} label="اسم الكورس" value=${n.title} onInput=${u=>r("title",u)} />
      <div class="row2">
        <${y} label="الجهة المقدمة" value=${n.provider} onInput=${u=>r("provider",u)} />
        <${S} label="المجال" value=${n.category} onInput=${u=>r("category",u)} options=${R.sector.values} />
      </div>
      <div class="row2">
        <${S} label="النوع" value=${n.mode} onInput=${u=>r("mode",u)} options=${[{key:"online",ar:"\u0623\u0648\u0646\u0644\u0627\u064A\u0646"},{key:"onsite",ar:"\u0641\u064A \u0645\u0643\u0627\u0646"}]} />
        <${y} label="المدة" value=${n.duration} onInput=${u=>r("duration",u)} ph="٦ أسابيع" />
      </div>
      <div class="row2">
        <${y} label="السعر" value=${n.price} onInput=${u=>r("price",u)} />
        <${y} label="لينك التسجيل" value=${n.link} onInput=${u=>r("link",u)} />
      </div>
      <${M} label="وصف" value=${n.description} onInput=${u=>r("description",u)} rows=3 />
      <${P} msg=${s} />
      <${w} onClick=${_} disabled=${!n.title}>ضيف الكورس<//>
    </div>
    <div class="list">${e.map(u=>i`<div class="card">
      <div class="jobtop"><h3>${u.title}</h3><${U}>${u.mode==="online"?"\u0623\u0648\u0646\u0644\u0627\u064A\u0646":"\u062D\u0636\u0648\u0631\u064A"}<//></div>
      <p class="muted">${[u.provider,u.duration,u.price?u.price+" "+u.currency:""].filter(Boolean).join(" \xB7 ")}</p>
    </div>`)}</div>
  </div>`}function tn(){let[e,t]=v(null);return C(()=>{(async()=>t(await A("profiles","select=id,full_name,email,role,phone,city,is_admin,created_at&order=created_at.desc&limit=100")||[]))()},[]),e?i`<div class="list">${e.map(n=>i`<div class="card">
    <div class="jobtop"><h3>${n.full_name||"\u0628\u062F\u0648\u0646 \u0627\u0633\u0645"}</h3><${U}>${n.role==="company"?"\u0634\u0631\u0643\u0629":n.role==="freelancer"?"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631":"\u0628\u0627\u062D\u062B"}<//></div>
    <p class="muted">${[n.email,n.phone,n.city,H(n.created_at)].filter(Boolean).join(" \xB7 ")}</p>
  </div>`)}</div>`:i`<${I} />`}function nn(){let[e,t]=v(location.hash||"#/");return C(()=>{let n=()=>t(location.hash||"#/");return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),e}var ne=e=>{location.hash=e},te=location.pathname.replace(/\/app\/.*$/,"");function an({me:e,prof:t}){let[n,o]=v(!1);return i`<header class="top">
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
  </footer>`}function oe(){let[e,t]=v(""),[n,o]=v(""),[s,a]=v(""),[r,l]=v(!1);async function _(u){u&&u.preventDefault(),l(!0),a("");try{await Je(e.trim(),n),ne("#/"),location.reload()}catch(c){a(c.message)}finally{l(!1)}}return i`<div class="wrap narrow">
    <h1>دخول</h1>
    <form class="card" onSubmit=${_}>
      <${y} label="الإيميل" value=${e} onInput=${t} type="email" />
      <${y} label="كلمة السر" value=${n} onInput=${o} type="password" />
      <${P} msg=${s} />
      <${w} type="submit" disabled=${r}>${r?"\u0628\u064A\u062F\u062E\u0644\u2026":"\u062F\u062E\u0648\u0644"}<//>
      <p class="muted">معندكش حساب؟ <a href="#/signup">اعمل حساب</a></p>
    </form>
  </div>`}function on(){let[e,t]=v({name:"",email:"",pw:"",role:"seeker"}),[n,o]=v(""),[s,a]=v(!1),r=(_,u)=>t({...e,[_]:u});async function l(_){_&&_.preventDefault(),a(!0),o("");try{(await xt(e.email.trim(),e.pw,{full_name:e.name,role:e.role})).access_token||await Je(e.email.trim(),e.pw),ne(e.role==="company"?"#/company":e.role==="freelancer"?"#/freelance":"#/profile"),location.reload()}catch(u){o(u.message)}finally{a(!1)}}return i`<div class="wrap narrow">
    <h1>حساب جديد</h1>
    <form class="card" onSubmit=${l}>
      <${S} label="انت مين؟" value=${e.role} onInput=${_=>r("role",_)}
        options=${[{key:"seeker",ar:"\u0628\u0627\u062D\u062B \u0639\u0646 \u0639\u0645\u0644"},{key:"company",ar:"\u0634\u0631\u0643\u0629 \u0628\u062A\u0628\u062D\u062B \u0639\u0646 \u0645\u0648\u0638\u0641\u064A\u0646"},{key:"freelancer",ar:"\u0641\u0631\u064A\u0644\u0627\u0646\u0633\u0631 \u0628\u0639\u0631\u0636 \u062E\u062F\u0645\u0629"}]} />
      <${y} label="الاسم" value=${e.name} onInput=${_=>r("name",_)} />
      <${y} label="الإيميل" value=${e.email} onInput=${_=>r("email",_)} type="email" />
      <${y} label="كلمة السر" value=${e.pw} onInput=${_=>r("pw",_)} type="password" hint="٦ حروف على الأقل" />
      <${P} msg=${n} />
      <${w} type="submit" disabled=${s}>${s?"\u0628\u064A\u0639\u0645\u0644 \u0627\u0644\u062D\u0633\u0627\u0628\u2026":"\u0627\u0639\u0645\u0644 \u0627\u0644\u062D\u0633\u0627\u0628"}<//>
      <p class="muted">عندك حساب؟ <a href="#/login">دخول</a></p>
    </form>
  </div>`}function rn({me:e,prof:t}){let[n,o]=v(null);return C(()=>{(async()=>o(await A("jobs","status=eq.active&select=id,slug,title,company_name,sector,level,place,job_type,country,city,salary_min,salary_max,currency,posted_at&order=posted_at.desc&limit=8")||[]))()},[]),i`<div>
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
      ${n===null?i`<${I} />`:n.length===0?i`<${T} title="الوظايف بتتجمع كل يوم">المنصة لسه بتفتح. سجّل حسابك وانشر سيرتك، ولما تنزل وظايف في مجالك هيوصلك.</${T}>`:i`<div class="list">${n.map(s=>i`<${Se} job=${s} onOpen=${a=>ne("#/job/"+a.id)} />`)}</div>`}
    </section>
  </div>`}function ln(){let[e,t]=v(null);return C(()=>{(async()=>t(await A("courses","status=eq.active&select=*&order=created_at.desc&limit=50")||[]))()},[]),i`<div class="wrap">
    <h1>كورسات تدريب</h1>
    <p class="muted">كورسات وبرامج تدريب بتزود فرصك في السوق.</p>
    ${e===null?i`<${I} />`:e.length===0?i`<${T} title="لسه مفيش كورسات منشورة">قريبًا.</${T}>`:i`<div class="list">${e.map(n=>i`<div class="card">
        <div class="jobtop"><h3>${n.title}</h3><${U}>${n.mode==="online"?"\u0623\u0648\u0646\u0644\u0627\u064A\u0646":"\u062D\u0636\u0648\u0631\u064A"}<//></div>
        <p class="muted">${[n.provider,n.duration,n.price?n.price+" "+n.currency:"\u0645\u062C\u0627\u0646\u064A"].filter(Boolean).join(" \xB7 ")}</p>
        ${n.description?i`<p class="pre">${n.description}</p>`:null}
        ${n.link?i`<a class="btn soft" href=${n.link} target="_blank" rel="noopener">التفاصيل والتسجيل</a>`:null}
      </div>`)}</div>`}
  </div>`}function cn(){let e=nn(),t=N(),[n,o]=v(null);C(()=>{(async()=>{if(t)try{o(await se())}catch{}})()},[e,t&&t.id]);let s=e.replace(/^#\/?/,"").split("/"),a=null;return s[0]==="login"?a=i`<${oe} />`:s[0]==="signup"?a=i`<${on} />`:s[0]==="jobs"?a=i`<${Ct} />`:s[0]==="job"?a=i`<${Et} id=${s[1]} go=${ne} />`:s[0]==="profile"?a=t?i`<${It} />`:i`<${oe} />`:s[0]==="cv"?a=t?i`<${Tt} />`:i`<${oe} />`:s[0]==="applications"?a=t?i`<${Rt} />`:i`<${oe} />`:s[0]==="company"?t?s[1]==="new-job"?a=i`<${Pt} go=${ne} />`:s[1]==="edit"?a=i`<${Fe} />`:s[1]==="applicants"?a=i`<${Ut} jobId=${s[2]} />`:a=i`<${jt} go=${ne} />`:a=i`<${oe} />`:s[0]==="freelance"?a=t?i`<${Nt} />`:i`<${oe} />`:s[0]==="admin"?a=t&&n&&n.is_admin?i`<${Ot} go=${ne} />`:i`<div class="wrap"><p>الصفحة دي للإدارة بس.</p></div>`:s[0]==="training"?a=i`<${ln} />`:a=i`<${rn} me=${t} prof=${n} />`,i`<div>
    <${an} me=${t} prof=${n} />
    <main>${a}</main>
    <${sn} />
  </div>`}it(i`<${cn} />`,document.getElementById("root"));
