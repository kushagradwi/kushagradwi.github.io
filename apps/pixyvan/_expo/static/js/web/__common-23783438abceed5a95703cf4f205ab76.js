__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,o){for(var n in o)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(o,n).get})})(e,{get BottomTabBar(){return n.BottomTabBar},get BottomTabBarHeightCallbackContext(){return n.BottomTabBarHeightCallbackContext},get BottomTabBarHeightContext(){return n.BottomTabBarHeightContext},get BottomTabView(){return n.BottomTabView},get SceneStyleInterpolators(){return u},get Tabs(){return n.default},get TransitionPresets(){return c},get TransitionSpecs(){return f},get createJSTabsProps(){return n.createJSTabsProps},get createStandardBottomTabNavigator(){return n.createStandardBottomTabNavigator},get default(){return s},get useBottomTabBarHeight(){return n.useBottomTabBarHeight}});const t=r(d[0]),o=r(d[1]),n=b(r(d[2])),u=b(r(d[3])),c=b(r(d[4])),f=b(r(d[5]));function l(t){if("function"!=typeof WeakMap)return null;var o=new WeakMap,n=new WeakMap;return(l=function(t){return t?n:o})(t)}function b(t,o){if(!o&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var n=l(o);if(n&&n.has(t))return n.get(t);var u={__proto__:null},c=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var f in t)if("default"!==f&&Object.prototype.hasOwnProperty.call(t,f)){var b=c?Object.getOwnPropertyDescriptor(t,f):null;b&&(b.get||b.set)?Object.defineProperty(u,f,b):u[f]=t[f]}return u.default=t,n&&n.set(t,u),u}n.default.Screen=o.Screen,n.default.Protected=t.Protected;const s=n.default},779,[702,703,861,530,531,532]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"colors",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"font",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"weight",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"em",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"shadow",{enumerable:!0,get:function(){return l}});const t={ink:'#111111',page:'#F7F7F7',panel:'#E4E4E4',card:'#FFFFFF',adBlack:'#0A0A0A',secondary:'#6B6B6B',bodyOnGrey:'#3D3D3D',charcoal:'#3D3D3D',tips:'#4A4A4A',muted:'#8A8A8A',divider:'#E6E6E6',dividerStrong:'#D4D4D4',hairline:'#EDEDED',soft:'#EBEBEB',softer:'#DCDCDC',onDarkMuted:'#CFCFCF',adSubline:'#D9D9D9',adFootnote:'#BDBDBD',adPinkAccent:'#F2A6BC',white:'#FFFFFF'},o={regular:'Inter_400Regular',medium:'Inter_500Medium',semibold:'Inter_600SemiBold',bold:'Inter_700Bold',extrabold:'Inter_800ExtraBold'},n=t=>({400:o.regular,500:o.medium,600:o.semibold,700:o.bold,800:o.extrabold}[t]),s=(t,o)=>t*o,l={card:{shadowColor:'#111111',shadowOpacity:.08,shadowRadius:12,shadowOffset:{width:0,height:2},elevation:3},cardSoft:{shadowColor:'#111111',shadowOpacity:.06,shadowRadius:12,shadowOffset:{width:0,height:2},elevation:2},float:{shadowColor:'#111111',shadowOpacity:.15,shadowRadius:18,shadowOffset:{width:0,height:6},elevation:6},knob:{shadowColor:'#111111',shadowOpacity:.3,shadowRadius:6,shadowOffset:{width:0,height:2},elevation:3}}},780,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.T=function({size:e=16,w:n="400",color:c=l.colors.ink,ls:s,lh:f,align:h,underline:_,style:v,...M}){return(0,o.jsx)(t.default,{...M,style:[u.base,{fontSize:e,fontFamily:(0,l.weight)(n),color:c,letterSpacing:null!=s?s*e:void 0,lineHeight:null!=f?Math.round(f*e):void 0,textAlign:h,textDecorationLine:_?'underline':void 0},v]})},_e.fitSize=function(e,t,n){return Math.min(n,Math.floor(t/(.54*e.length)))};var t=e(r(d[0])),n=e(r(d[1])),l=r(d[2]),o=r(d[3]);const u=n.default.create({base:{includeFontPadding:!1}})},781,[188,28,780,6]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.BackIcon=function({color:e=n.colors.ink,size:l=18,strokeWidth:c=1.8}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 18 18",fill:"none",children:(0,s.jsx)(o.Path,{d:"M11.5 3.5 L6 9 L11.5 14.5",stroke:e,strokeWidth:c,strokeLinecap:"round",strokeLinejoin:"round"})})},_e.CloseIcon=function({color:e=n.colors.ink,size:l=16}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 16 16",fill:"none",children:(0,s.jsx)(o.Path,{d:"M3 3 L13 13 M13 3 L3 13",stroke:e,strokeWidth:1.8,strokeLinecap:"round"})})},_e.ArrowRightIcon=function({color:e=n.colors.white,size:l=18}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 18 18",fill:"none",children:(0,s.jsx)(o.Path,{d:"M3.5 9 H14.5 M10 4.5 L14.5 9 L10 13.5",stroke:e,strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"})})},_e.PlusIcon=function({color:e=n.colors.ink,size:l=16}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 16 16",fill:"none",children:(0,s.jsx)(o.Path,{d:"M8 2.5 V13.5 M2.5 8 H13.5",stroke:e,strokeWidth:2.2,strokeLinecap:"round"})})},_e.UploadIcon=function({color:e=n.colors.ink,size:l=24}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 24 24",fill:"none",children:(0,s.jsx)(o.Path,{d:"M12 17 V5 M6.5 10.5 L12 5 L17.5 10.5 M5 19.5 H19",stroke:e,strokeWidth:2.2,strokeLinecap:"round",strokeLinejoin:"round"})})},_e.ChevronRightIcon=function({color:e=n.colors.ink,size:l=14}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 14 14",fill:"none",children:(0,s.jsx)(o.Path,{d:"M5 2.5 L9.5 7 L5 11.5",stroke:e,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"})})},_e.PlayIcon=function({color:e=n.colors.white,size:l=16}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 16 16",children:(0,s.jsx)(o.Path,{d:"M5 3 L13 8 L5 13 Z",fill:e})})},_e.SmallTickIcon=function({color:e=n.colors.white,size:l=14}){return(0,s.jsx)(t.default,{width:l,height:l,viewBox:"0 0 14 14",children:(0,s.jsx)(o.Path,{d:"M3 7.2 L5.8 10 L11 4.5",stroke:e,strokeWidth:2,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})},_e.CheckCircle=function({size:e=22,strokeWidth:l=2.2}){return(0,s.jsxs)(t.default,{width:e,height:e,viewBox:"0 0 22 22",children:[(0,s.jsx)(o.Circle,{cx:11,cy:11,r:11,fill:n.colors.ink}),(0,s.jsx)(o.Path,{d:"M6.5 11.3 L9.5 14.3 L15.5 8",stroke:n.colors.white,strokeWidth:l,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})]})},_e.WaitingCircle=function({size:e=22,filled:l=!1}){return(0,s.jsx)(t.default,{width:e,height:e,viewBox:"0 0 22 22",children:l?(0,s.jsx)(o.Circle,{cx:11,cy:11,r:10,fill:n.colors.page,stroke:n.colors.dividerStrong,strokeWidth:2}):(0,s.jsx)(o.Circle,{cx:11,cy:11,r:9.5,fill:"none",stroke:n.colors.dividerStrong,strokeWidth:2})})},_e.SearchIcon=function({color:e=n.colors.ink,size:l=20,strokeWidth:c=2}){return(0,s.jsxs)(t.default,{width:l,height:l,viewBox:"0 0 22 22",fill:"none",children:[(0,s.jsx)(o.Circle,{cx:10,cy:10,r:6.5,stroke:e,strokeWidth:c}),(0,s.jsx)(o.Path,{d:"M15 15 L19.5 19.5",stroke:e,strokeWidth:c,strokeLinecap:"round"})]})},_e.ScreenIcon=function({color:e=n.colors.ink,size:l=20,strokeWidth:c=1.8}){return(0,s.jsxs)(t.default,{width:l,height:l,viewBox:"0 0 22 22",fill:"none",children:[(0,s.jsx)(o.Rect,{x:3,y:5,width:16,height:11,rx:2,stroke:e,strokeWidth:c,strokeLinejoin:"round"}),(0,s.jsx)(o.Path,{d:"M8 19.5 H14",stroke:e,strokeWidth:c,strokeLinejoin:"round"})]})},_e.PersonIcon=function({color:e=n.colors.ink,size:l=20,strokeWidth:c=1.8}){return(0,s.jsxs)(t.default,{width:l,height:l,viewBox:"0 0 22 22",fill:"none",children:[(0,s.jsx)(o.Circle,{cx:11,cy:8,r:3.8,stroke:e,strokeWidth:c}),(0,s.jsx)(o.Path,{d:"M4 19 Q11 12.5 18 19",stroke:e,strokeWidth:c,strokeLinecap:"round"})]})},_e.FailCircle=function({size:e=22}){return(0,s.jsxs)(t.default,{width:e,height:e,viewBox:"0 0 22 22",children:[(0,s.jsx)(o.Circle,{cx:11,cy:11,r:10,fill:n.colors.white,stroke:n.colors.ink,strokeWidth:2}),(0,s.jsx)(o.Path,{d:"M7.5 7.5 L14.5 14.5 M14.5 7.5 L7.5 14.5",stroke:n.colors.ink,strokeWidth:2,strokeLinecap:"round"})]})};var e,o=r(d[0]),t=(e=o)&&e.__esModule?e:{default:e},n=r(d[1]),s=r(d[2])},782,[790,780,6]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.Screen=function({children:e,bg:u=n.colors.page,padTop:f=!0,padBottom:p=!0,statusBar:h="dark",scroll:x=!0,style:y}){const b=(0,s.useSafeAreaInsets)(),S={flexGrow:1,paddingTop:f?b.top:0,paddingBottom:p?Math.max(0,b.bottom-12):0};return(0,c.jsxs)(o.default,{style:{flex:1,backgroundColor:u},children:[(0,c.jsx)(l.StatusBar,{style:h}),x?(0,c.jsx)(t.default,{bounces:!1,showsVerticalScrollIndicator:!1,keyboardShouldPersistTaps:"handled",contentContainerStyle:[S,y],children:e}):(0,c.jsx)(o.default,{style:[{flex:1},S,y],children:e})]})};var t=e(r(d[0])),o=e(r(d[1])),l=r(d[2]),s=r(d[3]),n=r(d[4]),c=r(d[5])},783,[133,109,551,271,780,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"pricing",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"tiers",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"defaultTier",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"tierById",{enumerable:!0,get:function(){return s}}),e.clampDays=u,e.quote=function(t,o){const c=s(t),l=u(o),p=l*c.pricePerDay,y=Math.round(p-p/(1+n.gstRate)),f=l*c.minutesPerDay;return{tier:c.id,days:l,total:p,gst:y,plays:Math.floor(60*f/n.adSeconds),people:{min:f*n.peoplePerScreenMinute.min,max:f*n.peoplePerScreenMinute.max},minBooking:c.minBooking,meetsMinimum:p>=c.minBooking,minDays:c.minBooking&&c.pricePerDay?Math.ceil(c.minBooking/c.pricePerDay):l}},e.inr=function(n){const t=String(Math.round(n));if(t.length<=3)return t;const o=t.slice(-3);return`${t.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,',')},${o}`},e.compact=c,e.peopleRange=function(n){return`${c(n.people.min)}\u2013${c(n.people.max)}`},e.gstPercent=function(){return`${Math.round(100*n.gstRate)}%`};const n={currency:'INR',gstRate:.18,shiftHours:8,adSeconds:10,peoplePerScreenMinute:{min:40,max:70},days:{min:1,max:30,default:7},presets:[1,3,7,14,30],vansPerCampaign:3},t=[{id:'free',name:'Free spot',slotsPerDay:0,minutesPerDay:0,pricePerDay:0,minBooking:0,line:'Your logo for 3 seconds between ads'},{id:'share',name:'Share',slotsPerDay:20,minutesPerDay:24,pricePerDay:500,minBooking:0,line:'20 slots a day \xb7 24 min of each shift'},{id:'standard',name:'Standard',slotsPerDay:10,minutesPerDay:48,pricePerDay:1e3,minBooking:0,line:'10 slots a day \xb7 48 min of each shift'},{id:'prime',name:'Prime',slotsPerDay:4,minutesPerDay:120,pricePerDay:4e3,minBooking:2e4,line:'4 slots a day \xb7 2 hours of each shift'}],o='standard',s=n=>t.find(t=>t.id===n)??t[2];function u(t){return Math.min(n.days.max,Math.max(n.days.min,Math.round(t)))}function c(n){return n<1e3?String(n):`${(Math.round(n/100)/10).toString().replace(/\.0$/,'')}k`}},784,[]);
__d(function(g,r,i,_a,m,e,_d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"business",{enumerable:!0,get:function(){return a}}),Object.defineProperty(e,"mockAds",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"areas",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"areaByName",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"shopPin",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"areaNames",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"firstPlay",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"moderation",{enumerable:!0,get:function(){return d}}),Object.defineProperty(e,"liveProgress",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"pastCampaigns",{enumerable:!0,get:function(){return f}}),Object.defineProperty(e,"report",{enumerable:!0,get:function(){return y}}),e.fmtDay=h,e.addDays=j,e.fmtRange=function(a,t){if(t<=1)return h(a);const n=j(a,t-1);if(n.getMonth()===a.getMonth())return`${p[a.getDay()]} ${a.getDate()} \u2013 ${h(n)}`;return`${h(a)} \u2013 ${h(n)}`},e.greeting=function(a=new Date){const t=a.getHours();return t<12?'Good morning':t<17?'Good afternoon':'Good evening'},e.campaignStartDate=function(a,t=new Date){if(!a)return c.date;const n=new Date(t.getTime()+198e5+864e5).toISOString().slice(0,10);return new Date(`${n}T00:00:00`)};const a={name:'Royal Caf\xe9',initials:'RC',phone:'98765 43210',homeArea:'Hazratganj',credit:700},t=[{id:'ad-video',headline:'Royal Caf\xe9',offer:'20% off coffee',note:'Next to Sahu Cinema',fileName:'royal-cafe.mp4',meta:'10 sec \xb7 8 MB'},{id:'ad-poster',headline:'Royal Caf\xe9',offer:'Fresh samosas daily',note:'Next to Sahu Cinema',fileName:'royal-cafe-poster.jpg',meta:'Poster \xb7 1.4 MB'}],n=[{name:'Hazratganj',vansToday:12,van:'sky',tone:'charcoal',etaMin:4,map:{x:145,y:375,r:95}},{name:'Aliganj',vansToday:9,van:'yellow',tone:'grey',etaMin:6,map:{x:80,y:80,r:85}},{name:'Gomti Nagar',vansToday:7,van:'lilac',tone:'black',etaMin:8,map:{x:300,y:250,r:85}}],o=a=>n.find(t=>t.name===a)??n[0],u={x:150,y:372},s=n.map(a=>a.name),c={date:new Date(2026,11,7),time:'11 am',area:'Hazratganj'},d={checks:['Right shape and 10 seconds long','Text readable from the road','Follows ad rules: no political, adult, alcohol or tobacco','No flashing that could distract drivers'],tickMs:680,approvedIn:'38 seconds'},l={tickMs:1100,payTime:'3:12 pm',sendTime:'3:13 pm',scheduleTime:'3:14 pm',defaultNotify:{Hazratganj:!0,Aliganj:!0,'Gomti Nagar':!1}},f=[{id:'aliganj-mornings',title:'Aliganj mornings',when:'23\u201327 Nov',plays:600,thumb:'#DCDCDC'},{id:'hazratganj-evening',title:'Hazratganj evening',when:'14 Nov',plays:120,thumb:'#E0E0E0'}],y={headline:'Your ad ran all 5 evenings',sub:'Royal Caf\xe9 \xb7 Hazratganj \xb7 7\u201311 Dec',plays:'600',onAir:'1 h 40 m',pastShop:'21',reach:'About 4,000\u20137,000 people saw it (estimate).',days:['Mon','Tue','Wed','Thu','Fri'],dayNames:['Monday','Tuesday','Wednesday','Thursday','Friday']},p=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],b=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];function h(a){return`${p[a.getDay()]} ${a.getDate()} ${b[a.getMonth()]}`}function j(a,t){const n=new Date(a);return n.setDate(n.getDate()+t),n}},785,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n){return Object.keys(t).forEach(function(c){"default"===c||Object.prototype.hasOwnProperty.call(n,c)||Object.defineProperty(n,c,{enumerable:!0,get:function(){return t[c]}})}),t}Object.defineProperty(e,"__esModule",{value:!0}),r(d[0]),t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e)},786,[887,888,894,895,897]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.useLiveSession=function(){const{live:o,refresh:u}=(0,s.useBooking)(),[l,c]=(0,e.useState)(null);return(0,t.useFocusEffect)((0,e.useCallback)(()=>{o&&u().then(()=>c(null)).catch(e=>{e instanceof n.ApiError&&401===e.status?t.router.replace('/login'):c(e.message)})},[o,u])),l},_e.initials=function(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t[0]?.[0]??'')+(t[1]?.[0]??'')).toUpperCase()||'P'};var e=r(d[0]),t=r(d[1]),s=r(d[2]),n=r(d[3])},787,[12,786,788,849]);
__d(function(g,r,_i,a,m,e,_d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"upiOptions",{enumerable:!0,get:function(){return d}}),e.BookingProvider=function({children:d}){const[h,k]=(0,t.useState)(n.live?'':'9876543210'),[y,v]=(0,t.useState)(0),[P,b]=(0,t.useState)(null),[S,A]=(0,t.useState)(null),[w,I]=(0,t.useState)(i.business.homeArea),[B,N]=(0,t.useState)(s.defaultTier),[j,x]=(0,t.useState)(s.pricing.days.default),[D,O]=(0,t.useState)('Google Pay'),[T,C]=(0,t.useState)(n.live?null:{id:'current',ad:i.mockAds[0],area:'Hazratganj',tier:s.defaultTier,days:s.pricing.days.default,start:i.firstPlay.date,status:'scheduled'}),[$,_]=(0,t.useState)(null),[z,M]=(0,t.useState)([]),[q,E]=(0,t.useState)(i.liveProgress.defaultNotify),G=n.live?$?.businessName??'Your shop':i.mockAds[0].headline,H=(0,t.useCallback)(async()=>{if(!n.live)return;const[t,s]=await Promise.all([o.api.me(),o.api.listBookings()]);_(t.shop),t.shop.phone&&k(t.shop.phone.replace(/^\+91/,'')),M(s.bookings)},[]),U=(0,t.useCallback)(async()=>{await(0,u.signOut)(),_(null),M([]),b(null),A(null)},[]),Y=(0,t.useMemo)(()=>{const t=n.live?f(G,P,S?.adId):i.mockAds[y%i.mockAds.length],s=z.find(t=>'paid'===t.status),u=n.live?s?p(s,G):null:T;return{live:n.live,phone:h,setPhone:k,ad:t,nextAd:()=>v(t=>(t+1)%i.mockAds.length),picked:P,setPicked:b,serverAd:S,setServerAd:A,area:w,setArea:I,tier:B,setTier:N,days:j,setDays:x,upi:D,setUpi:O,pay:async()=>{if(!n.live){const s={id:'current',ad:t,area:w,tier:B,days:j,start:i.firstPlay.date,status:'scheduled'};return C(s),s}if(!S||'approved'!==S.status)throw new Error('The ad must pass its check first.');const{booking:s}=await o.api.createBooking(S.adId,j,B,w),u='paid'===s.status?s:(await o.api.mockPay(s.bookingId)).booking;return M(t=>[u,...t.filter(t=>t.bookingId!==u.bookingId)]),p(u,G)},campaign:u,profile:$,businessName:G,refresh:H,signOut:U,notify:q,toggleNotify:t=>E(s=>({...s,[t]:!s[t]}))}},[h,y,P,S,w,B,j,D,T,z,$,G,H,U,q]);return(0,l.jsx)(c.Provider,{value:Y,children:d})},e.useBooking=function(){const s=(0,t.useContext)(c);if(!s)throw new Error('useBooking must be used inside BookingProvider');return s},e.formatPhone=function(t){const s=t.replace(/\D/g,'').slice(0,10);return s.length>5?`${s.slice(0,5)} ${s.slice(5)}`:s};var t=r(_d[0]),s=r(_d[1]),i=r(_d[2]),n=r(_d[3]),o=r(_d[4]),u=r(_d[5]),l=r(_d[6]);const d=['Google Pay','PhonePe','Paytm','Another UPI ID'],c=(0,t.createContext)(null),f=(t,s,i="live")=>({id:i,headline:t,offer:s?s.fileName:'Your ad',note:'',fileName:s?.fileName??'',meta:s?`${(s.sizeBytes/1e6).toFixed(1)} MB`:''});function p(t,s){return{id:t.bookingId,ad:f(s,null,t.adId),area:t.area??'Hazratganj',tier:t.quote.tier,days:t.quote.days,start:new Date(`${t.startDate}T00:00:00`),status:'scheduled'}}},788,[12,784,785,851,849,852,6]);
__d(function(g,r,i,a,m,_e,_d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"vans",{enumerable:!0,get:function(){return h}}),_e.Van=function({color:e,width:t,style:n}){return(0,f.jsx)(s.Image,{source:h[e],contentFit:"contain",style:[{width:t,height:Math.round(t*p)},n]})},Object.defineProperty(_e,"vanBack",{enumerable:!0,get:function(){return v}}),Object.defineProperty(_e,"FACE_FRAME",{enumerable:!0,get:function(){return M}}),Object.defineProperty(_e,"HERO_FRAME",{enumerable:!0,get:function(){return x}}),_e.InteractiveVan=F,_e.VanTurntable=function({width:e=390,label:t}){return(0,f.jsx)(F,{width:e,autoSpin:!0,startFrame:0,label:t})};var t=r(_d[0]),n=e(r(_d[1])),o=e(r(_d[2]));r(_d[3]);var u=e(r(_d[4])),s=r(_d[5]),l=r(_d[6]),c=r(_d[7]),d=r(_d[8]),f=r(_d[9]);const h={pink:r(_d[10]),yellow:r(_d[11]),mint:r(_d[12]),lilac:r(_d[13]),sky:r(_d[14])},p=.7228682170542635;const v=r(_d[15]),b=r(_d[16]),w=6,y=4,R=24,M=20,x=22,j=12,S=170,V=2500,T=!1,A=['Beep beep!',"Hi, I'm Pixi!",'Your ad goes here','Wheee!','Vroom vroom!'],E=e=>(Math.round(e)%R+R)%R;function F({width:e=390,startFrame:h=x,autoSpin:p=!1,hint:v,label:F="Pixi van with your ad on its side screen",style:D}){const _=(0,l.useReducedMotion)(),[q,I]=(0,t.useState)(h),[P,X]=(0,t.useState)(null),[O,k]=(0,t.useState)(!1),N=(0,t.useState)(()=>new n.default.Value(0))[0],z=(0,t.useState)(()=>new n.default.Value(0))[0],B=(0,t.useRef)(h),H=(0,t.useRef)({x0:0,t0:0,pos0:0,lastX:0,lastT:0,v:0}),C=(0,t.useRef)(null),L=(0,t.useRef)(0),Y=(0,t.useRef)(0),G=(0,t.useRef)(null),W=e=>{B.current=e,I(e)},$=()=>{null!=C.current&&cancelAnimationFrame(C.current),C.current=null};(0,t.useEffect)(()=>{if(!p||_)return;const e=setInterval(()=>{null!=C.current||Date.now()-L.current<V||W(Math.round(B.current)+1)},S);return()=>clearInterval(e)},[p,_]),(0,t.useEffect)(()=>()=>{$(),G.current&&clearTimeout(G.current)},[]);const J=(e,t=420)=>{$();const n=B.current;let o=(e-E(n))%R;if(o>12&&(o-=R),o<-12&&(o+=R),_||0===o)return W(n+o);const u=performance.now(),s=e=>{const l=Math.min(1,(e-u)/t),c=1-Math.pow(1-l,3);W(n+o*c),C.current=l<1?requestAnimationFrame(s):null};C.current=requestAnimationFrame(s)},K=e=>{if(_||Math.abs(e)<.004)return W(Math.round(B.current));let t=performance.now(),n=e;const o=e=>{const u=Math.min(48,e-t);t=e,n*=Math.pow(.94,u/16);const s=B.current+n*u;if(Math.abs(n)<.003)return W(Math.round(s)),void(C.current=null);W(s),C.current=requestAnimationFrame(o)};C.current=requestAnimationFrame(o)},Q=()=>{const e=A[Y.current%A.length];Y.current+=1,X(e),J(M),_||(N.setValue(0),n.default.sequence([n.default.timing(N,{toValue:1,duration:140,easing:o.default.out(o.default.quad),useNativeDriver:T}),n.default.spring(N,{toValue:0,friction:4,tension:160,useNativeDriver:T})]).start()),z.setValue(_?1:0),_||n.default.spring(z,{toValue:1,friction:6,tension:140,useNativeDriver:T}).start(),G.current&&clearTimeout(G.current),G.current=setTimeout(()=>X(null),1600)},U=E(q),Z=e,ee=520*e/780,te=N.interpolate({inputRange:[0,1],outputRange:[0,-16]}),ne=z.interpolate({inputRange:[0,1],outputRange:[.6,1]});return(0,f.jsxs)(u.default,{style:[{width:Z,alignItems:'center'},D],children:[(0,f.jsxs)(u.default,{accessible:!0,accessibilityRole:"adjustable",accessibilityLabel:`${F}. Swipe up or down to spin it, double tap to say hi.`,accessibilityActions:[{name:'increment'},{name:'decrement'},{name:'activate'}],onAccessibilityAction:e=>{const t=e.nativeEvent.actionName;'increment'===t&&J(E(B.current+3)),'decrement'===t&&J(E(B.current-3)),'activate'===t&&Q()},onStartShouldSetResponder:()=>!0,onMoveShouldSetResponder:()=>!0,onResponderTerminationRequest:()=>!1,onResponderGrant:e=>{$();const t=Date.now();L.current=t;const n=e.nativeEvent.pageX;H.current={x0:n,t0:t,pos0:B.current,lastX:n,lastT:t,v:0}},onResponderMove:e=>{const t=Date.now(),n=H.current,o=e.nativeEvent.pageX,u=Math.max(1,t-n.lastT);n.v=(o-n.lastX)/j/u*.7+.3*n.v,n.lastX=o,n.lastT=t,L.current=t,W(n.pos0+(o-n.x0)/j)},onResponderRelease:e=>{const t=H.current;L.current=Date.now(),O||k(!0);if(Math.abs(e.nativeEvent.pageX-t.x0)<6&&Date.now()-t.t0<350)return Q();K(Date.now()-t.lastT>80?0:t.v)},style:[{width:Z,height:ee},{cursor:'grab',userSelect:'none',touchAction:'pan-y'}],children:[(0,f.jsx)(n.default.View,{pointerEvents:"none",style:{width:Z,height:ee,overflow:'hidden',transform:[{translateY:te}]},children:(0,f.jsx)(s.Image,{source:b,priority:"high",contentFit:"fill",draggable:!1,style:{position:'absolute',width:Z*w,height:ee*y,left:-U%w*Z,top:-Math.floor(U/w)*ee}})}),P?(0,f.jsx)(n.default.View,{pointerEvents:"none",accessibilityLiveRegion:"polite",style:[{position:'absolute',top:.06*ee,right:.14*Z,paddingVertical:8,paddingHorizontal:14,borderRadius:16,borderBottomRightRadius:4,backgroundColor:c.colors.white,opacity:z,transform:[{scale:ne}]},c.shadow.float],children:(0,f.jsx)(d.T,{size:15,w:"800",children:P})}):null]}),v?(0,f.jsx)(d.T,{size:12,w:"600",color:c.colors.secondary,style:{marginTop:2,opacity:O?0:1},children:v}):null]})}},789,[12,102,206,104,109,860,915,780,781,6,943,944,945,946,947,948,949]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return n.default}});var e=r(d[0]);Object.keys(e).forEach(function(t){'default'===t||Object.prototype.hasOwnProperty.call(_e,t)||Object.defineProperty(_e,t,{enumerable:!0,get:function(){return e[t]}})});var t,n=(t=e)&&t.__esModule?t:{default:t}},790,[864]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.MapButton=function({kind:e="back",label:o,onPress:s,fallback:l="/home",children:n}){const u=s??(()=>c.router.canGoBack()?c.router.back():c.router.replace(l));return(0,x.jsx)(t.default,{accessibilityRole:"button",accessibilityLabel:o??('close'===e?'Close':'Back'),onPress:u,style:({pressed:e})=>[{width:46,height:46,borderRadius:23,alignItems:'center',justifyContent:'center',opacity:e?.85:1},w],children:'back'===e?(0,x.jsx)(b.BackIcon,{}):'close'===e?(0,x.jsx)(b.CloseIcon,{}):n})},_e.MapPill=function({children:e,live:o=!1}){return(0,x.jsxs)(l.default,{style:[{flexDirection:'row',alignItems:'center',gap:8,paddingVertical:10,paddingHorizontal:16,borderRadius:999},w],children:[o?(0,x.jsx)(f.PulseDot,{size:8}):null,(0,x.jsx)(p.T,{size:14,w:"700",children:e})]})},_e.MapScreen=function({children:e,top:t,focus:c,ring:b,route:p,mine:f,mineBig:w,shopLabel:j,loop:k,padBottom:C=!0,sheetStyle:R}){const S=(0,u.useSafeAreaInsets)(),[v,B]=(0,o.useState)(800),[T,I]=(0,o.useState)(380),M=Math.max(160,v-T);return(0,x.jsxs)(l.default,{style:{flex:1,backgroundColor:'#ECEBE7'},onLayout:e=>B(e.nativeEvent.layout.height),children:[(0,x.jsx)(n.StatusBar,{style:"dark"}),(0,x.jsx)(h.CityMap,{focus:c,visibleHeight:M+S.top/2,ring:b,route:p,mine:f,mineBig:w,shopLabel:j,loop:k}),t?(0,x.jsx)(l.default,{pointerEvents:"box-none",style:{position:'absolute',left:16,right:16,top:S.top+14,flexDirection:'row',alignItems:'center',gap:12},children:t}):null,(0,x.jsxs)(l.default,{onLayout:e=>I(e.nativeEvent.layout.height),style:[{position:'absolute',left:0,right:0,bottom:0,maxHeight:'84%',backgroundColor:y.colors.white,borderTopLeftRadius:26,borderTopRightRadius:26,shadowColor:y.colors.ink,shadowOpacity:.14,shadowRadius:28,shadowOffset:{width:0,height:-6},elevation:12},R],children:[(0,x.jsx)(l.default,{style:{alignSelf:'center',width:40,height:5,borderRadius:3,backgroundColor:y.colors.dividerStrong,marginTop:10}}),(0,x.jsx)(s.default,{bounces:!1,showsVerticalScrollIndicator:!1,keyboardShouldPersistTaps:"handled",contentContainerStyle:{paddingTop:14,paddingHorizontal:20,paddingBottom:C?Math.max(22,S.bottom+8):18,gap:14},children:e})]})]})},_e.SheetTitle=function({children:e,sub:o}){return(0,x.jsxs)(l.default,{style:{gap:4},children:[(0,x.jsx)(p.T,{accessibilityRole:"header",size:22,w:"800",ls:-.02,lh:1.15,children:e}),o?(0,x.jsx)(p.T,{size:14,lh:1.45,color:y.colors.secondary,children:o}):null]})},_e.ChoiceRow=function({selected:e,onPress:o,label:s,children:l}){return(0,x.jsx)(t.default,{accessibilityRole:"radio",accessibilityState:{checked:e},accessibilityLabel:s,onPress:o,style:({pressed:o})=>({flexDirection:'row',alignItems:'center',gap:12,minHeight:64,paddingHorizontal:14,borderRadius:14,borderWidth:2,borderColor:e?y.colors.ink:y.colors.hairline,backgroundColor:e?'#F4F4F4':y.colors.white,opacity:o?.85:1}),children:l})};var o=r(d[0]),t=e(r(d[1])),s=e(r(d[2])),l=e(r(d[3])),n=r(d[4]),c=r(d[5]),u=r(d[6]),h=r(d[7]),b=r(d[8]),p=r(d[9]),f=r(d[10]),y=r(d[11]),x=r(d[12]);const w={backgroundColor:y.colors.white,shadowColor:y.colors.ink,shadowOpacity:.15,shadowRadius:10,shadowOffset:{width:0,height:2},elevation:4}},791,[12,245,133,109,551,786,271,950,782,781,847,780,6]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.Logo=function({size:e=34,color:s=o.colors.ink}){return(0,h.jsxs)(l.default,{width:e,height:e,viewBox:"0 0 240 240",children:[(0,h.jsx)(t.Path,{d:"M36 64 Q36 44 56 44 H184 Q204 44 204 64 V146 Q204 162 190 166 Q120 206 50 166 Q36 162 36 146 Z",fill:s}),(0,h.jsx)(t.Rect,{x:88,y:84,width:20,height:44,rx:10,fill:o.colors.white}),(0,h.jsx)(t.Rect,{x:132,y:84,width:20,height:44,rx:10,fill:o.colors.white})]})};var e,t=r(d[0]),l=(e=t)&&e.__esModule?e:{default:e},o=r(d[1]),h=r(d[2])},843,[790,780,6]);
__d(function(g,r,_i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.Button=function({label:e,onPress:o,height:i=58,radius:c=16,size:u=17,w:h="700",variant:b="dark",fg:f,padX:y=0,iconRight:k,iconLeft:p,style:w,accessibilityHint:x}){const j='dark'===b?s.colors.ink:'light'===b?s.colors.white:s.colors.dividerStrong,C=f??('dark'===b?s.colors.white:'light'===b?s.colors.ink:s.colors.secondary),R='disabled'===b;return(0,n.jsxs)(t.default,{accessibilityRole:"button",accessibilityState:{disabled:R},accessibilityHint:x,disabled:R,onPress:o,style:({pressed:e})=>[{height:i,borderRadius:c,backgroundColor:j,paddingHorizontal:y,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:10,opacity:e?.86:1},w],children:[p,(0,n.jsx)(l.T,{size:u,w:h,color:C,children:e}),k]})},_e.TextButton=function({label:e,onPress:o,size:i=14,color:c=s.colors.ink,height:u=44,padX:h=0,style:b}){return(0,n.jsx)(t.default,{accessibilityRole:"button",onPress:o,hitSlop:4,style:({pressed:e})=>[{height:u,paddingHorizontal:h,justifyContent:'center',opacity:e?.6:1},b],children:(0,n.jsx)(l.T,{size:i,w:"600",color:c,underline:!0,children:e})})},_e.NavIcon=function({kind:e="back",color:o=s.colors.ink,onPress:l,fallback:u="/"}){const h=l??(()=>i.router.canGoBack()?i.router.back():i.router.replace(u));return(0,n.jsx)(t.default,{accessibilityRole:"button",accessibilityLabel:'back'===e?'Back':'Close',onPress:h,style:({pressed:e})=>({width:44,height:44,alignItems:'center',justifyContent:'center',opacity:e?.6:1}),children:'back'===e?(0,n.jsx)(c.BackIcon,{color:o}):(0,n.jsx)(c.CloseIcon,{color:o})})},_e.StepBar=function({step:e,dark:t=!1}){const i=t?s.colors.white:s.colors.ink,l=t?'rgba(255,255,255,0.2)':s.colors.divider;return(0,n.jsx)(o.default,{accessible:!0,accessibilityLabel:`Step ${e} of 3`,style:{flex:1,flexDirection:'row',gap:6,marginRight:44},children:[1,2,3].map(t=>(0,n.jsx)(o.default,{style:{flex:1,height:4,borderRadius:2,backgroundColor:t<=e?i:l}},t))})},_e.PageDots=function({index:e,count:t=5}){return(0,n.jsx)(o.default,{accessible:!0,accessibilityLabel:`Step ${e+1} of ${t}`,style:{flexDirection:'row',justifyContent:'center',gap:8},children:Array.from({length:t},(t,i)=>(0,n.jsx)(o.default,{style:{width:i===e?24:8,height:8,borderRadius:4,backgroundColor:i===e?s.colors.ink:s.colors.dividerStrong}},i))})},_e.Switch=function({value:e,onToggle:i,label:l}){return(0,n.jsx)(t.default,{accessibilityRole:"switch",accessibilityState:{checked:e},accessibilityLabel:l,onPress:i,hitSlop:8,style:{width:50,height:30,borderRadius:15,backgroundColor:e?s.colors.ink:'rgba(17,17,17,0.2)'},children:(0,n.jsx)(o.default,{style:{position:'absolute',top:3,left:e?23:3,width:24,height:24,borderRadius:12,backgroundColor:s.colors.white,shadowColor:'#000',shadowOpacity:.25,shadowRadius:3,shadowOffset:{width:0,height:1},elevation:2}})})},_e.RadioDot=function({checked:e}){return(0,n.jsx)(o.default,{style:{width:20,height:20,borderRadius:10,borderWidth:2,borderColor:e?s.colors.ink:s.colors.muted,alignItems:'center',justifyContent:'center',backgroundColor:s.colors.white},children:e?(0,n.jsx)(o.default,{style:{width:10,height:10,borderRadius:5,backgroundColor:s.colors.ink}}):null})};var t=e(r(d[0])),o=e(r(d[1])),i=r(d[2]),s=r(d[3]),l=r(d[4]),c=r(d[5]),n=r(d[6])},844,[245,109,786,780,781,782,6]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.Spinner=function({size:e=22,track:o=c.colors.divider,label:v}){const R=(0,f.useReducedMotion)(),b=(0,t.useState)(()=>new u.default.Value(0))[0];(0,t.useEffect)(()=>{if(R)return void b.setValue(0);const e=u.default.loop(u.default.timing(b,{toValue:1,duration:900,easing:n.default.linear,useNativeDriver:p}));return e.start(),()=>e.stop()},[R,b]);const y=b.interpolate({inputRange:[0,1],outputRange:['0deg','360deg']});return(0,h.jsx)(u.default.View,{accessible:!!v,accessibilityRole:"image",accessibilityLabel:v,style:{width:e,height:e,transform:[{rotate:y}]},children:(0,h.jsxs)(l.default,{width:e,height:e,viewBox:"0 0 22 22",children:[(0,h.jsx)(s.Circle,{cx:11,cy:11,r:9,fill:"none",stroke:o,strokeWidth:2.5}),(0,h.jsx)(s.Path,{d:"M11 2 A9 9 0 0 1 20 11",fill:"none",stroke:c.colors.ink,strokeWidth:2.5,strokeLinecap:"round"})]})})},_e.PulseDot=function({size:e=9,color:s=c.colors.ink,ringColor:l="rgba(17,17,17,0.5)",spread:v=8}){const R=(0,f.useReducedMotion)(),b=(0,t.useState)(()=>new u.default.Value(0))[0];(0,t.useEffect)(()=>{if(R)return void b.setValue(1);const e=u.default.loop(u.default.sequence([u.default.timing(b,{toValue:1,duration:1120,easing:n.default.out(n.default.ease),useNativeDriver:p}),u.default.delay(480),u.default.timing(b,{toValue:0,duration:0,useNativeDriver:p})]));return e.start(),()=>e.stop()},[R,b]);const y=b.interpolate({inputRange:[0,1],outputRange:[1,(e+2*v)/e]}),V=b.interpolate({inputRange:[0,1],outputRange:[1,0]});return(0,h.jsxs)(o.default,{style:{width:e,height:e},children:[(0,h.jsx)(u.default.View,{style:{position:'absolute',width:e,height:e,borderRadius:e/2,backgroundColor:l,opacity:V,transform:[{scale:y}]}}),(0,h.jsx)(o.default,{style:{width:e,height:e,borderRadius:e/2,backgroundColor:s}})]})},_e.SlideIn=function({children:e,style:o,trigger:s}){const l=(0,f.useReducedMotion)(),c=(0,t.useState)(()=>new u.default.Value(1))[0];(0,t.useEffect)(()=>{l||(c.setValue(0),u.default.timing(c,{toValue:1,duration:320,easing:n.default.out(n.default.cubic),useNativeDriver:p}).start())},[s,l,c]);const v=c.interpolate({inputRange:[0,1],outputRange:[24,0]});return(0,h.jsx)(u.default.View,{style:[o,{opacity:c,transform:[{translateX:v}]}],children:e})};var t=r(d[0]),u=e(r(d[1])),n=e(r(d[2]));r(d[3]);var o=e(r(d[4])),s=r(d[5]),l=e(s),c=r(d[6]),f=r(d[7]),h=r(d[8]);const p=!1},847,[12,102,206,104,109,790,780,915,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.useTicker=function(n,u,c){const s=(0,t.useRef)(n);(0,t.useEffect)(()=>{s.current=n}),(0,t.useEffect)(()=>{if(!c)return;const t=setInterval(()=>s.current(),u);return()=>clearInterval(t)},[u,c])};var t=r(d[0])},848,[12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ApiError",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"api",{enumerable:!0,get:function(){return c}}),e.uploadAd=async function(t,n){const{ad:s,upload:u}=await c.createAd({fileName:t.fileName,contentType:t.contentType,sizeBytes:t.sizeBytes,...n?{category:n}:{}}),h=await(await fetch(t.uri)).blob(),p=await fetch(u.url,{method:'PUT',headers:u.headers,body:h});if(!p.ok)throw new o(p.status,'upload_failed','The upload didn\u2019t finish. Try again.');return s};var t=r(d[0]),n=r(d[1]);class o extends Error{constructor(t,n,o){super(o),this.status=t,this.code=n}}async function s(s,c,u){if(!t.apiUrl)throw new o(0,'no_api','This build has no API configured.');const h=await(0,n.getIdToken)();if(!h)throw new o(401,'unauthenticated','Sign in again.');let p;try{p=await fetch(`${t.apiUrl}${c}`,{method:s,headers:{authorization:`Bearer ${h}`,...void 0!==u?{'content-type':'application/json'}:{}},body:void 0!==u?JSON.stringify(u):void 0})}catch{throw new o(0,'network','No connection. Check your internet and try again.')}const f=await p.json().catch(()=>({}));if(!p.ok){if(401===p.status)throw new o(401,'unauthenticated','Sign in again.');throw new o(p.status,f.error?.code??'error',f.error?.message??'Something went wrong. Try again.')}return f}const c={me:()=>s('GET','/me'),updateMe:t=>s('PATCH','/me',t),createAd:t=>s('POST','/ads',t),getAd:t=>s('GET',`/ads/${encodeURIComponent(t)}`),listAds:()=>s('GET','/ads'),createBooking:(t,n,o,c)=>s('POST','/bookings',{adId:t,days:n,tier:o,area:c}),getBooking:t=>s('GET',`/bookings/${encodeURIComponent(t)}`),listBookings:()=>s('GET','/bookings'),getAirtime:t=>s('GET',`/bookings/${encodeURIComponent(t)}/airtime`),mockPay:t=>s('POST',`/bookings/${encodeURIComponent(t)}/mock-pay`)}},849,[851,852]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.Glow=function({style:e,rgb:c="255,255,255",alpha:p=.95}){const u=`g${(0,t.useId)().replace(/[^a-zA-Z0-9]/g,'')}`;return(0,l.jsx)(s.default,{pointerEvents:"none",style:[{position:'absolute'},e],children:(0,l.jsxs)(n.default,{width:"100%",height:"100%",preserveAspectRatio:"none",viewBox:"0 0 100 100",children:[(0,l.jsx)(o.Defs,{children:(0,l.jsxs)(o.RadialGradient,{id:u,cx:"50",cy:"50",rx:"50",ry:"50",fx:"50",fy:"50",gradientUnits:"userSpaceOnUse",children:[(0,l.jsx)(o.Stop,{offset:"0",stopColor:`rgb(${c})`,stopOpacity:p}),(0,l.jsx)(o.Stop,{offset:"1",stopColor:`rgb(${c})`,stopOpacity:0})]})}),(0,l.jsx)(o.Ellipse,{cx:50,cy:50,rx:50,ry:50,fill:`url(#${u})`})]})})};var t=r(d[0]),s=e(r(d[1])),o=r(d[2]),n=e(o),l=r(d[3])},850,[12,109,790,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"apiUrl",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"firebaseConfig",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"firebaseAuthEmulator",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"live",{enumerable:!0,get:function(){return o}});const t=null,n={apiKey:'',authDomain:'',projectId:'',appId:''},u=null,o=null!==t},851,[]);
__d(function(g,r,i,_a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"AuthError",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"authSupported",{enumerable:!0,get:function(){return a}}),_e.sendCode=async function(e){const t=f();try{s=await(0,n.signInWithPhoneNumber)(t,e,h(t))}catch(e){throw c?.clear(),c=void 0,l(e)}},_e.confirmCode=async function(e){if(!s)throw new o('no_code_sent','Ask for a code first.');try{await s.confirm(e),s=void 0}catch(e){throw l(e)}},_e.getIdToken=async function(){if(!t.firebaseConfig.apiKey)return null;const e=f();if(await e.authStateReady(),!e.currentUser)return null;try{return await e.currentUser.getIdToken()}catch{return await(0,n.signOut)(e).catch(()=>{}),null}},_e.currentPhone=function(){return u?.currentUser?.phoneNumber??null},_e.signOut=async function(){u&&await(0,n.signOut)(u)},_e.onSignedInChange=function(e){if(!t.firebaseConfig.apiKey)return e(!1),()=>{};return(0,n.onAuthStateChanged)(f(),n=>e(!!n))};var e=r(d[0]),n=r(d[1]),t=r(d[2]);class o extends Error{constructor(e,n){super(n),this.code=e}}const a=!0;let u,c,s;function f(){if(u)return u;if(!t.firebaseConfig.apiKey||!t.firebaseConfig.projectId)throw new o('not_configured','Firebase is not set up for this build (see .env.example).');const a=(0,e.getApps)()[0]??(0,e.initializeApp)(t.firebaseConfig);return u=(0,n.getAuth)(a),t.firebaseAuthEmulator&&(0,n.connectAuthEmulator)(u,t.firebaseAuthEmulator,{disableWarnings:!0}),u.languageCode='en',(0,n.setPersistence)(u,n.browserLocalPersistence),u}function h(e){if(c)return c;let t=document.getElementById('pixi-recaptcha');return t||(t=document.createElement('div'),t.id='pixi-recaptcha',document.body.appendChild(t)),c=new n.RecaptchaVerifier(e,t,{size:'invisible'}),c}function l(e){const n=e.code??'unknown';return new o(n,{'auth/invalid-phone-number':'That mobile number doesn\u2019t look right.','auth/too-many-requests':'Too many tries. Wait a few minutes and try again.','auth/invalid-verification-code':'That code isn\u2019t right. Check the SMS and try again.','auth/code-expired':'That code has expired. Ask for a new one.','auth/missing-verification-code':'Enter the 6-digit code.','auth/network-request-failed':'No connection. Check your internet and try again.'}[n]??'Sign-in didn\u2019t work. Try again.')}},852,[904,912,851]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.AdPreview=function({ad:e,headline:o=34,offer:t=19,note:f,offerColor:u=s.colors.adSubline,gap:h=4,style:b,label:j}){return(0,c.jsxs)(l.default,{accessible:!0,accessibilityRole:"image",accessibilityLabel:j??`Your ad: ${e.headline}, ${e.offer}${f?`, ${e.note}`:''}`,style:[{backgroundColor:s.colors.adBlack,alignItems:'center',justifyContent:'center',gap:h,overflow:'hidden'},b],children:[(0,c.jsx)(n.T,{size:o,w:"800",color:s.colors.white,ls:-.01,children:e.headline}),(0,c.jsx)(n.T,{size:t,w:"600",color:u,children:e.offer}),f?(0,c.jsx)(n.T,{size:f,w:"500",color:s.colors.adFootnote,children:e.note}):null]})};var e,o=r(d[0]),l=(e=o)&&e.__esModule?e:{default:e},s=r(d[1]),n=r(d[2]),c=r(d[3])},854,[109,780,781,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"Image",{enumerable:!0,get:function(){return u.Image}}),Object.defineProperty(e,"ImageBackground",{enumerable:!0,get:function(){return o.ImageBackground}}),Object.defineProperty(e,"useImage",{enumerable:!0,get:function(){return c.useImage}});var t=r(d[0]),n=r(d[1]);Object.keys(n).forEach(function(t){'default'===t||Object.prototype.hasOwnProperty.call(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:function(){return n[t]}})});var u=r(d[2]),o=r(d[3]),c=r(d[4]);'undefined'!=typeof window&&(0,t.initObserveIntegrationIfNeeded)()},860,[916,917,918,941,942]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}function n(){const t=r(d[1]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get createJSTabsProps(){return h},get default(){return y}});const o=r(d[2]),s=r(d[3]),c=r(d[4]),u=r(d[5]),p=r(d[6]),f=r(d[7]);var l,b;function h(t){const{dispatch:n,state:o}=t;return{...(0,f.createBaseTabProps)(t),popNestedStackToTop:t=>{const s=o.routes.find(n=>n.key===t)?.state;s?.key&&n({...c.StackActions.popToTop(),target:s.key})}}}l=r(d[8]),b=e,Object.keys(l).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(b,t)||Object.defineProperty(b,t,{enumerable:!0,get:function(){return l[t]}})});const y=(0,u.integrateWithRouter)(s.createStandardBottomTabNavigator,c.TabRouter,{activityDefaultThreshold:1,processDescriptors:p.appendMissingPlaceholderTabDescriptors,processState:p.appendMissingPlaceholderTabRoutes,createProps:h,processScreens:s=>s.map(s=>{if('function'!=typeof s.options&&void 0!==s.options?.href){const{href:c,...u}=s.options;if(u.tabBarButton)throw new Error('Cannot use `href` and `tabBarButton` together.');return null===c?{...s,options:{...u,hidden:!0}}:{...s,options:{...u,tabBarButton:s=>{const u='web'===n().Platform.OS?s.children:(0,t().jsx)(n().Pressable,{children:s.children});return(0,t().jsx)(o.Link,{...s,style:[{display:'flex'},s.style],href:c,asChild:'web'!==n().Platform.OS,children:u})}}}}return s})})},861,[6,15,492,637,412,695,862,863,529]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n,o){const s=n.routeNames.filter(t=>!n.routes.some(n=>n.name===t));if(0===s.length)return t;const u=s.reduce((t,n)=>(t[n]=o({key:void 0,name:n}),t),{});return{...t,...u}}function n(t,n){if(!t.routeNames.some(n=>!t.routes.some(t=>t.name===n)))return t;const s=t.routes[t.index]?.key,u=t.routeNames.map(s=>{const u=t.routes.find(t=>t.name===s);return u||o(s,n)}),c=Math.max(0,u.findIndex(t=>t.key===s));return{...t,index:c,routes:u}}function o(t,n){const o=n[t];if(!o)throw new Error(`Could not find a descriptor for route "${t}". This is most likely a bug in expo-router. Please report it at https://github.com/expo/expo/issues.`);return{...o.route,key:t,name:t}}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get appendMissingPlaceholderTabDescriptors(){return t},get appendMissingPlaceholderTabRoutes(){return n}})},862,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function t({dispatch:t,isPreloaded:o,isRemovalPrevented:n,state:s}){return{isPreloaded:o,isRemovalPrevented:n,routeNames:s.routeNames,preload:o=>t({type:'PRELOAD',payload:{name:o}})}}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"createBaseTabProps",{enumerable:!0,get:function(){return t}})},863,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"inlineStyles",{enumerable:!0,get:function(){return n.inlineStyles}}),Object.defineProperty(_e,"loadLocalRawResource",{enumerable:!0,get:function(){return n.loadLocalRawResource}}),Object.defineProperty(_e,"LocalSvg",{enumerable:!0,get:function(){return n.LocalSvg}}),Object.defineProperty(_e,"SvgCss",{enumerable:!0,get:function(){return n.SvgCss}}),Object.defineProperty(_e,"SvgCssUri",{enumerable:!0,get:function(){return n.SvgCssUri}}),Object.defineProperty(_e,"SvgWithCss",{enumerable:!0,get:function(){return n.SvgWithCss}}),Object.defineProperty(_e,"SvgWithCssUri",{enumerable:!0,get:function(){return n.SvgWithCssUri}}),Object.defineProperty(_e,"WithLocalSvg",{enumerable:!0,get:function(){return n.WithLocalSvg}}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return f.default}}),Object.defineProperty(_e,"camelCase",{enumerable:!0,get:function(){return e.camelCase}}),Object.defineProperty(_e,"fetchText",{enumerable:!0,get:function(){return t.fetchText}}),Object.defineProperty(_e,"parse",{enumerable:!0,get:function(){return e.parse}}),Object.defineProperty(_e,"SvgAst",{enumerable:!0,get:function(){return e.SvgAst}}),Object.defineProperty(_e,"SvgFromUri",{enumerable:!0,get:function(){return e.SvgFromUri}}),Object.defineProperty(_e,"SvgFromXml",{enumerable:!0,get:function(){return e.SvgFromXml}}),Object.defineProperty(_e,"SvgUri",{enumerable:!0,get:function(){return e.SvgUri}}),Object.defineProperty(_e,"SvgXml",{enumerable:!0,get:function(){return e.SvgXml}});var e=r(d[0]),t=r(d[1]),n=r(d[2]),u=r(d[3]);Object.keys(u).forEach(function(e){'default'===e||Object.prototype.hasOwnProperty.call(_e,e)||Object.defineProperty(_e,e,{enumerable:!0,get:function(){return u[e]}})});var o=r(d[4]);Object.keys(o).forEach(function(e){'default'===e||Object.prototype.hasOwnProperty.call(_e,e)||Object.defineProperty(_e,e,{enumerable:!0,get:function(){return o[e]}})});var c,f=(c=o)&&c.__esModule?c:{default:c}},864,[865,866,885,886,868]);
__d(function(g,_r,_i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.SvgAst=c,_e.SvgXml=l,_e.SvgUri=function(r){const{onError:o=i,uri:s,onLoad:c,fallback:u}=r,[f,p]=(0,t.useState)(null),[d,h]=(0,t.useState)(!1);if((0,t.useEffect)(()=>{s?(0,n.fetchText)(s).then(t=>{p(t),d&&h(!1),c?.()}).catch(t=>{o(t),h(!0)}):p(null)},[o,s,c]),d)return u??null;return e.createElement(l,{xml:f,override:r,fallback:u})},Object.defineProperty(_e,"SvgFromXml",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"SvgFromUri",{enumerable:!0,get:function(){return f}}),Object.defineProperty(_e,"camelCase",{enumerable:!0,get:function(){return d}}),_e.getStyle=h,_e.astToReact=x,_e.parse=j,Object.defineProperty(_e,"tags",{enumerable:!0,get:function(){return r.tags}});var t=_r(_d[0]),e=(function(t){if(t&&t.__esModule)return t;var e={};return t&&Object.keys(t).forEach(function(n){if('default'!==n){var r=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,r.get?r:{enumerable:!0,get:function(){return t[n]}})}}),e.default=t,e})(t),n=_r(_d[1]),r=_r(_d[2]);function o(){return o=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)({}).hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},o.apply(null,arguments)}function s(){return null}function c({ast:t,override:n}){if(!t)return null;const{props:s,children:c}=t,i=r.tags.svg;return e.createElement(i,o({},s,n),c)}const i=console.error.bind(console);function l(n){const{onError:r=i,xml:o,override:s,fallback:l}=n;try{const r=(0,t.useMemo)(()=>null!==o?j(o):null,[o]);return e.createElement(c,{ast:r,override:s||n})}catch(t){return r(t),l??null}}class u extends t.Component{state={ast:null};componentDidMount(){this.parse(this.props.xml)}componentDidUpdate(t){const{xml:e}=this.props;e!==t.xml&&this.parse(e)}parse(t){const{onError:e=i}=this.props;try{this.setState({ast:t?j(t):null})}catch(t){const n=t;e({...n,message:`[RNSVG] Couldn't parse SVG, reason: ${n.message}`})}}render(){const{props:t,state:{ast:n}}=this;return e.createElement(c,{ast:n,override:t.override||t})}}class f extends t.Component{state={xml:null};componentDidMount(){this.fetch(this.props.uri)}componentDidUpdate(t){const{uri:e}=this.props;e!==t.uri&&this.fetch(e)}async fetch(t){try{this.setState({xml:t?await(0,n.fetchText)(t):null})}catch(t){console.error(t)}}render(){const{props:t,state:{xml:n}}=this;return e.createElement(u,{xml:n,override:t,onError:t.onError})}}const p=(t,e)=>e.toUpperCase(),d=t=>t.replace(/[:-]([a-z])/g,p);function h(t){const e={},n=t.split(';').filter(t=>t.trim()),{length:r}=n;for(let t=0;t<r;t++){const r=n[t];if(0!==r.length){const t=r.split(':'),n=t[0],o=t[1];e[d(n.trim())]=o.trim()}}return e}function x(t,n){if('object'==typeof t){const{Tag:r,props:s,children:c}=t;return s?.class&&(s.className=s.class,delete s.class),e.createElement(r,o({key:n},s),c.map(x))}return t}function b(t,e){let n='';for(;e--;)n+=t;return n}const y=t=>b('  ',t.length);function v(t,e){const n=t.split('\n'),r=n.length;let o=e,s=0;for(;s<r;s++){const{length:t}=n[s];if(!(o>=t))break;o-=t}const c=t.slice(0,e).replace(/^\t+/,y),i=/(^|\n).*$/.exec(c),l=i&&i[0]||'',u=t.slice(e),f=/.*(\n|$)/.exec(u);return{line:s,column:o,snippet:`${l}${f&&f[0]}\n${b(' ',l.length)}^`}}const E=/[a-zA-Z0-9:_-]/,O=/<!--/,S=/[\s\t\r\n]/,$=/['"]/;function j(t,e){const n=t.length;let o,c=null,i=function(){for(;M+1<n&&('<'!==t[M]||!E.test(t[M+1])&&!O.test(t.slice(M,M+4)));)M++;return p()},l=null;const u=[];function f(e){const{line:n,column:r,snippet:o}=v(t,M);throw new Error(`${e} (${n}:${r}). If this is valid SVG, it's probably a bug. Please raise an issue\n\n${o}`)}function p(){let e,r='';for(;M<n&&'<'!==(e=t[M]);)r+=e,M+=1;return/\S/.test(r)&&l.push(r),'<'===t[M]?b:p}function b(){const e=t[M];if('?'===e)return p;if('!'===e){const e=M+1;if('--'===t.slice(e,M+3))return y;const n=M+8;if('[CDATA['===t.slice(e,n))return j;if(/doctype/i.test(t.slice(e,n)))return P}if('/'===e)return U;const n=_(),i={},d={tag:n,props:i,children:[],parent:c,Tag:r.tags[n]||s};c?l.push(d):o=d,k(i);const{style:x}=i;'string'==typeof x&&(d.styles=x,i.style=h(x));let b=!1;return'/'===t[M]&&(M+=1,b=!0),'>'!==t[M]&&f('Expected >'),b||(c=d,({children:l}=d),u.push(d)),p}function y(){const e=t.indexOf('--\x3e',M);return~e||f('expected --\x3e'),M=e+2,p}function j(){const e=t.indexOf(']]>',M);return~e||f('expected ]]>'),l.push(t.slice(M+7,e)),M=e+2,p}function P(){const e=t.indexOf('>',M);return-1===e&&f('expected >'),M=e,p}function U(){const e=_();return e||f('Expected tag name'),c&&e!==c.tag&&f(`Expected closing tag </${e}> to match opening tag <${c.tag}>`),T(),'>'!==t[M]&&f('Expected >'),u.pop(),c=u[u.length-1],c&&({children:l}=c),p}function _(){let e,r='';for(;M<n&&E.test(e=t[M]);)r+=e,M+=1;return r}function k(e){for(;M<n;){if(!S.test(t[M]))return;T();const n=_();if(!n)return;let r=!0;T(),'='===t[M]&&(M+=1,T(),r=w(),'id'===n||isNaN(+r)||''===r.trim()||(r=+r)),e[d(n)]=r}}function w(){return $.test(t[M])?D():C()}function C(){let e='';do{const n=t[M];if(' '===n||'>'===n||'/'===n)return e;e+=n,M+=1}while(M<n);return e}function D(){const e=t[M++];let r='',o=!1;for(;M<n;){const n=t[M++];if(n===e&&!o)return r;'\\'!==n||o||(o=!0),r+=o?`\\${n}`:n,o=!1}return r}function T(){for(;M<n&&S.test(t[M]);)M+=1}let M=0;for(;M<n;)i||f('Unexpected character'),i=i(),M+=1;if(i!==p&&f('Unexpected end of input'),o){const t=(e?e(o):o)||o,n=t.children.map(x),r=t;return r.children=n,r}return null}},865,[12,866,867]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.fetchText=async function(n){if(!n)return null;return n.startsWith('data:image/svg+xml;utf8'),n.startsWith('data:image/svg+xml;base64')?t(n):s(n)},r(d[0]);const t=t=>{const s=decodeURIComponent(t).split(';')[1].split(',').slice(1).join(',');return atob(s)};async function s(t){const s=await fetch(t);if(s.ok||0===s.status&&t.startsWith('file://'))return await s.text();throw new Error(`Fetching ${t} failed with status ${s.status}`)}},866,[104]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"tags",{enumerable:!0,get:function(){return o}});var t=r(d[0]);const o={circle:t.Circle,clipPath:t.ClipPath,defs:t.Defs,ellipse:t.Ellipse,filter:t.Filter,feBlend:t.FeBlend,feColorMatrix:t.FeColorMatrix,feComponentTransfer:t.FeComponentTransfer,feComposite:t.FeComposite,feConvolveMatrix:t.FeConvolveMatrix,feDiffuseLighting:t.FeDiffuseLighting,feDisplacementMap:t.FeDisplacementMap,feDistantLight:t.FeDistantLight,feDropShadow:t.FeDropShadow,feFlood:t.FeFlood,feGaussianBlur:t.FeGaussianBlur,feImage:t.FeImage,feMerge:t.FeMerge,feMergeNode:t.FeMergeNode,feMorphology:t.FeMorphology,feOffset:t.FeOffset,fePointLight:t.FePointLight,feSpecularLighting:t.FeSpecularLighting,feSpotLight:t.FeSpotLight,feTile:t.FeTile,feTurbulence:t.FeTurbulence,foreignObject:t.ForeignObject,g:t.G,image:t.Image,line:t.Line,linearGradient:t.LinearGradient,marker:t.Marker,mask:t.Mask,path:t.Path,pattern:t.Pattern,polygon:t.Polygon,polyline:t.Polyline,radialGradient:t.RadialGradient,rect:t.Rect,stop:t.Stop,svg:t.Svg,symbol:t.Symbol,text:t.Text,textPath:t.TextPath,tspan:t.TSpan,use:t.Use}},867,[868]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return se}}),Object.defineProperty(e,"Circle",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"ClipPath",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"Defs",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"Ellipse",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"FeBlend",{enumerable:!0,get:function(){return b}}),Object.defineProperty(e,"FeColorMatrix",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"FeComponentTransfer",{enumerable:!0,get:function(){return f}}),Object.defineProperty(e,"FeComposite",{enumerable:!0,get:function(){return p}}),Object.defineProperty(e,"FeConvolveMatrix",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"FeDiffuseLighting",{enumerable:!0,get:function(){return S}}),Object.defineProperty(e,"FeDisplacementMap",{enumerable:!0,get:function(){return P}}),Object.defineProperty(e,"FeDistantLight",{enumerable:!0,get:function(){return x}}),Object.defineProperty(e,"FeDropShadow",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"FeFlood",{enumerable:!0,get:function(){return O}}),Object.defineProperty(e,"FeFuncA",{enumerable:!0,get:function(){return j}}),Object.defineProperty(e,"FeFuncB",{enumerable:!0,get:function(){return W}}),Object.defineProperty(e,"FeFuncG",{enumerable:!0,get:function(){return F}}),Object.defineProperty(e,"FeFuncR",{enumerable:!0,get:function(){return w}}),Object.defineProperty(e,"FeGaussianBlur",{enumerable:!0,get:function(){return M}}),Object.defineProperty(e,"FeImage",{enumerable:!0,get:function(){return v}}),Object.defineProperty(e,"FeMerge",{enumerable:!0,get:function(){return L}}),Object.defineProperty(e,"FeMergeNode",{enumerable:!0,get:function(){return C}}),Object.defineProperty(e,"FeMorphology",{enumerable:!0,get:function(){return D}}),Object.defineProperty(e,"FeOffset",{enumerable:!0,get:function(){return T}}),Object.defineProperty(e,"FePointLight",{enumerable:!0,get:function(){return G}}),Object.defineProperty(e,"FeSpecularLighting",{enumerable:!0,get:function(){return B}}),Object.defineProperty(e,"FeSpotLight",{enumerable:!0,get:function(){return R}}),Object.defineProperty(e,"FeTile",{enumerable:!0,get:function(){return N}}),Object.defineProperty(e,"FeTurbulence",{enumerable:!0,get:function(){return A}}),Object.defineProperty(e,"Filter",{enumerable:!0,get:function(){return I}}),Object.defineProperty(e,"ForeignObject",{enumerable:!0,get:function(){return $}}),Object.defineProperty(e,"G",{enumerable:!0,get:function(){return k}}),Object.defineProperty(e,"Image",{enumerable:!0,get:function(){return _}}),Object.defineProperty(e,"Line",{enumerable:!0,get:function(){return E}}),Object.defineProperty(e,"LinearGradient",{enumerable:!0,get:function(){return U}}),Object.defineProperty(e,"Marker",{enumerable:!0,get:function(){return z}}),Object.defineProperty(e,"Mask",{enumerable:!0,get:function(){return X}}),Object.defineProperty(e,"Path",{enumerable:!0,get:function(){return q}}),Object.defineProperty(e,"Pattern",{enumerable:!0,get:function(){return H}}),Object.defineProperty(e,"Polygon",{enumerable:!0,get:function(){return J}}),Object.defineProperty(e,"Polyline",{enumerable:!0,get:function(){return K}}),Object.defineProperty(e,"RadialGradient",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(e,"Rect",{enumerable:!0,get:function(){return V}}),Object.defineProperty(e,"Stop",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(e,"Svg",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(e,"Symbol",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(e,"TSpan",{enumerable:!0,get:function(){return te}}),Object.defineProperty(e,"Text",{enumerable:!0,get:function(){return ne}}),Object.defineProperty(e,"TextPath",{enumerable:!0,get:function(){return re}}),Object.defineProperty(e,"Use",{enumerable:!0,get:function(){return ae}});var t=r(d[0]),n=r(d[1]);class s extends n.WebShape{tag='circle'}class c extends n.WebShape{tag='clipPath'}class u extends n.WebShape{tag='defs'}class o extends n.WebShape{tag='ellipse'}class b extends n.WebShape{tag='feBlend'}class l extends n.WebShape{tag='feColorMatrix'}class f extends n.WebShape{tag='feComponentTransfer'}class p extends n.WebShape{tag='feComposite'}class h extends n.WebShape{tag='feConvolveMatrix'}class S extends n.WebShape{tag='feDiffuseLighting'}class P extends n.WebShape{tag='feDisplacementMap'}class x extends n.WebShape{tag='feDistantLight'}class y extends n.WebShape{tag='feDropShadow'}class O extends n.WebShape{tag='feFlood'}class j extends n.WebShape{tag='feFuncA'}class W extends n.WebShape{tag='feFuncB'}class F extends n.WebShape{tag='feFuncG'}class w extends n.WebShape{tag='feFuncR'}class M extends n.WebShape{tag='feGaussianBlur'}class v extends n.WebShape{tag='feImage'}class L extends n.WebShape{tag='feMerge'}class C extends n.WebShape{tag='feMergeNode'}class D extends n.WebShape{tag='feMorphology'}class T extends n.WebShape{tag='feOffset'}class G extends n.WebShape{tag='fePointLight'}class B extends n.WebShape{tag='feSpecularLighting'}class R extends n.WebShape{tag='feSpotLight'}class N extends n.WebShape{tag='feTile'}class A extends n.WebShape{tag='feTurbulence'}class I extends n.WebShape{tag='filter'}class $ extends n.WebShape{tag='foreignObject'}class k extends n.WebShape{tag='g';prepareProps(t){const{x:n,y:s,...c}=t;return!n&&!s||c.translate||(c.translate=`${n||0}, ${s||0}`),c}}class _ extends n.WebShape{tag='image'}class E extends n.WebShape{tag='line'}class U extends n.WebShape{tag='linearGradient'}class z extends n.WebShape{tag='marker'}class X extends n.WebShape{tag='mask'}class q extends n.WebShape{tag='path'}class H extends n.WebShape{tag='pattern'}class J extends n.WebShape{tag='polygon'}class K extends n.WebShape{tag='polyline'}class Q extends n.WebShape{tag='radialGradient'}class V extends n.WebShape{tag='rect'}class Y extends n.WebShape{tag='stop'}class Z extends n.WebShape{tag='svg';toDataURL(n,s={}){const c=this.elementRef.current;if(null===c)return;const u=(0,t.getBoundingClientRect)(c),o=Number(s.width)||u.width,b=Number(s.height)||u.height,l=document.createElementNS('http://www.w3.org/2000/svg','svg');l.setAttribute('viewBox',`0 0 ${u.width} ${u.height}`),l.setAttribute('width',String(o)),l.setAttribute('height',String(b)),l.appendChild(c.cloneNode(!0));const f=new window.Image;f.onload=()=>{const t=document.createElement('canvas');t.width=o,t.height=b;const s=t.getContext('2d');s?.drawImage(f,0,0),n(t.toDataURL().replace('data:image/png;base64,',''))},f.src=`data:image/svg+xml;utf8,${(0,t.encodeSvg)((new window.XMLSerializer).serializeToString(l))}`}}class ee extends n.WebShape{tag='symbol'}class te extends n.WebShape{tag='tspan'}class ne extends n.WebShape{tag='text'}class re extends n.WebShape{tag='textPath'}class ae extends n.WebShape{tag='use'}var se=Z},868,[869,870]);
__d(function(g,r,i,a,_m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"camelCaseToDashed",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"getBoundingClientRect",{enumerable:!0,get:function(){return n}}),e.remeasure=function(){const t=this.state.touchable.responderID;if(null===t)return;s(t,this._handleQueryLayout)},e.encodeSvg=function(t){return t.replace('<svg',~t.indexOf('xmlns')?'<svg':'<svg xmlns="http://www.w3.org/2000/svg"').replace(/"/g,"'").replace(/%/g,'%25').replace(/#/g,'%23').replace(/{/g,'%7B').replace(/}/g,'%7D').replace(/</g,'%3C').replace(/>/g,'%3E').replace(/\s+/g,' ')},Object.defineProperty(e,"getAttributeName",{enumerable:!0,get:function(){return c}});const t=t=>t.replace(/[A-Z]/g,t=>'-'+t.toLowerCase()),n=t=>{if(t){if(1===t.nodeType&&'function'==typeof t.getBoundingClientRect)return t.getBoundingClientRect()}throw new Error('Can not get boundingClientRect of '+t||'undefined')},s=(t,s)=>{const o=t?.parentNode;o&&setTimeout(()=>{const c=n(o),{height:l,left:u,top:p,width:f}=n(t),h=u-c.left,m=p-c.top;s(h,m,f,l,u,p)},0)};const o=new Set(['stdDeviation','edgeMode','kernelMatrix','kernelUnitLength','preserveAlpha','baseFrequency','targetX','targetY','numOctaves','stitchTiles','filterUnits','primitiveUnits','pathLength','gradientUnits','gradientTransform','spreadMethod','markerHeight','markerUnits','markerWidth','viewBox','refX','refY','maskContentUnits','maskUnits','patternContentUnits','patternTransform','patternUnits','textLength','lengthAdjust','startOffset','clipPathUnits']),c=n=>o.has(n)?n:t(n)},869,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"WebShape",{enumerable:!0,get:function(){return u}});var t=e(r(d[0])),s=e(r(d[1])),o=r(d[2]),n=r(d[3]),c=r(d[4]),p=r(d[5]),l=e(r(d[6]));class u extends t.default.Component{prepareProps(e){return e}elementRef=t.default.createRef();lastMergedProps={};setNativeProps(e){const t=Object.assign({},this.props,this.lastMergedProps,e.style);this.lastMergedProps=t;const s=(0,o.prepare)(this,this.prepareProps(t)),p=this.elementRef.current;if(p)for(const e of Object.keys(s)){const t=s[e];switch(e){case'ref':case'children':break;case'style':for(const e of[].concat(s.style??[]))Object.assign(p.style,e);break;case'fill':if(t&&'object'==typeof t){const e=t;p.setAttribute('fill',(0,n.convertInt32ColorToRGBA)(e.payload))}break;case'stroke':if(t&&'object'==typeof t){const e=t;p.setAttribute('stroke',(0,n.convertInt32ColorToRGBA)(e.payload))}break;default:p.setAttribute((0,c.getAttributeName)(e),t)}}}constructor(e){super(e),(0,p.hasTouchableProperty)(e)&&(0,l.default)(this),this._remeasureMetricsOnActivation=c.remeasure.bind(this)}render(){if(!this.tag)throw new Error('When extending `WebShape` you need to overwrite either `tag` or `render`!');return this.lastMergedProps={},(0,s.default)(this.tag,(0,o.prepare)(this,this.prepareProps(this.props)))}}},870,[12,16,871,883,869,872,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"prepare",{enumerable:!0,get:function(){return s}});var n=r(d[0]),o=r(d[1]),t=r(d[2]),l=r(d[3]);const s=(s,f=s.props)=>{const{transform:u,origin:p,originX:c,originY:R,fontFamily:h,fontSize:T,fontWeight:S,fontStyle:b,style:y,forwardedRef:P,gradientTransform:v,patternTransform:H,onPress:_,...M}=f,j={...(0,n.hasTouchableProperty)(f)?{onStartShouldSetResponder:s.touchableHandleStartShouldSetResponder,onResponderTerminationRequest:s.touchableHandleResponderTerminationRequest,onResponderGrant:s.touchableHandleResponderGrant,onResponderMove:s.touchableHandleResponderMove,onResponderRelease:s.touchableHandleResponderRelease,onResponderTerminate:s.touchableHandleResponderTerminate}:null,...M};null!=p?j['transform-origin']=p.toString().replace(',',' '):null==c&&null==R||(j['transform-origin']=`${c||0} ${R||0}`);const q=(0,o.parseTransformProp)(u,f);q&&(j.transform=q);const z=(0,o.parseTransformProp)(v);z&&(j.gradientTransform=z);const F=(0,o.parseTransformProp)(H);F&&(j.patternTransform=F),j.ref=n=>{s.elementRef.current=n,'function'==typeof P?P(n):P&&(P.current=n)};const G={};return null!=h&&(G.fontFamily=h),null!=T&&(G.fontSize=T),null!=S&&(G.fontWeight=S),null!=b&&(G.fontStyle=b),j.style=(0,t.resolve)(y,G),null!==_&&(j.onClick=f.onPress),null!==f.href&&void 0!==f.href&&(j.href=(0,l.resolveAssetUri)(f.href)?.uri),j}},871,[872,873,878,879]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.hasTouchableProperty=function(n){return!!(n.onPress||n.onPressIn||n.onPressOut||n.onLongPress)}},872,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.parseTransformProp=function(n,l){const u=[];if(l&&u.push(...t(l)),Array.isArray(n))if('number'==typeof n[0])u.push(`matrix(${n.join(' ')})`);else{const t=(0,s.stringifyTransformArrayProps)(n).split(' ');u.push(...t)}else'string'==typeof n&&u.push(n);return u.length?u.join(' '):void 0},e.stringifyTransformProps=t;var s=r(d[0]);function t(s){const t=[];return null!=s.translate&&t.push(`translate(${s.translate})`),null==s.translateX&&null==s.translateY||t.push(`translate(${s.translateX||0}, ${s.translateY||0})`),null!=s.scale&&t.push(`scale(${s.scale})`),null==s.scaleX&&null==s.scaleY||t.push(`scale(${s.scaleX||1}, ${s.scaleY||1})`),null!=s.rotation&&t.push(`rotate(${s.rotation})`),null!=s.skewX&&t.push(`skewX(${s.skewX})`),null!=s.skewY&&t.push(`skewY(${s.skewY})`),t}},873,[874]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return c}}),_e.props2transform=o,_e.transformToMatrix=u,_e.extractTransformSvgView=function(e){if('string'==typeof e.transform)return(0,t.parse)(e.transform);return e.transform},_e.stringifyTransformArrayProps=y;var e=r(d[0]),n=r(d[1]),t=r(d[2]);function s(n){const{x:t,y:s,originX:l,originY:o,scaleX:u,scaleY:c,rotation:f,skewX:y,skewY:p}=n;(0,e.appendTransform)(t+l,s+o,u,c,f,y,p,l,o)}function l(e,n,t,s){let l,o;if('number'==typeof e)l=o=e;else if('string'==typeof e){const n=e.split(/\s*,\s*/);2===n.length?(l=+n[0],o=+n[1]):1===n.length&&(l=o=+n[0])}else Array.isArray(e)&&(2===e.length?(l=+e[0],o=+e[1]):1===e.length&&(l=o=+e[0]));return n=+n,isNaN(n)||(l=n),t=+t,isNaN(t)||(o=t),[l||s||0,o||s||0]}function o(e){if(!e)return null;const{rotation:n,translate:t,translateX:s,translateY:o,origin:u,originX:c,originY:f,scale:y,scaleX:p,scaleY:A,skew:w,skewX:X,skewY:Y,x:h,y:k}=e;if(null==n&&null==t&&null==s&&null==o&&null==u&&null==c&&null==f&&null==y&&null==p&&null==A&&null==w&&null==X&&null==Y&&null==h&&null==k)return null;(Array.isArray(h)||Array.isArray(k))&&console.warn('Passing SvgLengthList to x or y attribute where SvgLength expected');const x=l(t,s||(Array.isArray(h)?h[0]:h),o||(Array.isArray(k)?k[0]:k)),$=l(u,c,f),b=l(y,p,A,1),v=l(w,X,Y);return{rotation:null==n?0:+n||0,originX:$[0],originY:$[1],scaleX:b[0],scaleY:b[1],skewX:v[0],skewY:v[1],x:x[0],y:x[1]}}function u(t,l){if(!t&&!l)return null;if((0,e.reset)(),t&&s(t),l)if(Array.isArray(l))if('number'==typeof l[0]){const n=l;(0,e.append)(n[0],n[1],n[2],n[3],n[4],n[5])}else{const t=y(l),s=(0,n.parse)(t);(0,e.append)(s[0],s[3],s[1],s[4],s[2],s[5])}else if('string'==typeof l)try{const t=(0,n.parse)(l);(0,e.append)(t[0],t[3],t[1],t[4],t[2],t[5])}catch(e){console.error(e)}else{const e=o(l);e&&s(e)}return(0,e.toArray)()}function c(t){if(Array.isArray(t)&&'number'==typeof t[0])return t;if('string'==typeof t)try{const e=(0,n.parse)(t);return[e[0],e[3],e[1],e[4],e[2],e[5]]}catch(n){return console.error(n),e.identity}const s=t;return u(o(s),s?.transform)}const f=e=>e.endsWith('rad')?parseFloat(e)*(180/Math.PI):e.endsWith('deg')?parseFloat(e):void 0;function y(e){return e?e.map(e=>{const[n,t]=Object.entries(e)[0];switch(n){case'translateX':return`translate(${t}, 0)`;case'translateY':return`translate(0, ${t})`;case'rotate':return`rotate(${f(t)})`;case'scale':return`scale(${t})`;case'scaleX':return`scale(${t}, 1)`;case'scaleY':return`scale(1, ${t})`;case'skewX':return`skewX(${f(t)})`;case'skewY':return`skewY(${f(t)})`;case'matrix':return`matrix(${t.join(', ')})`;default:return''}}).join(' '):''}},874,[875,876,877]);
__d(function(g,_r,i,_a,m,e,_d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"identity",{enumerable:!0,get:function(){return n}}),e.reset=function(){if(a)return;r=c=1,o=u=f=s=0,a=!0},e.toArray=function(){if(a)return n;return[r,o,u,c,f,s]},e.append=d,e.appendTransform=function(n,l,p,M,h,y,_,b,P){if(0===n&&0===l&&1===p&&1===M&&0===h&&0===y&&0===_&&0===b&&0===P)return;let j,v;if(h%360){const n=h*t;j=Math.cos(n),v=Math.sin(n)}else j=1,v=0;const O=j*p,A=v*p,I=-v*M,T=j*M;if(y||_){const r=Math.tan(_*t),o=Math.tan(y*t);d(O+o*A,r*O+A,I+o*T,r*I+T,n,l)}else d(O,A,I,T,n,l);(b||P)&&(f-=b*r+P*u,s-=b*o+P*c,a=!1)};const t=Math.PI/180,n=[1,0,0,1,0,0];let r=1,o=0,u=0,c=1,f=0,s=0,a=!0;function d(t,n,d,l,p,M){const h=1!==t||0!==n||0!==d||1!==l,y=0!==p||0!==M;if(!h&&!y)return;if(a)return a=!1,r=t,o=n,u=d,c=l,f=p,void(s=M);const _=r,b=o,P=u,j=c;h&&(r=_*t+P*n,o=b*t+j*n,u=_*d+P*l,c=b*d+j*l),y&&(f=_*p+P*M+f,s=b*p+j*M+s)}},875,[]);
__d(function(g,_r,_i,_a,m,_e,_d){"use strict";function e(r,n,t,u){this.message=r,this.expected=n,this.found=t,this.location=u,this.name="SyntaxError","function"==typeof Error.captureStackTrace&&Error.captureStackTrace(this,e)}!(function(e,r){function n(){this.constructor=e}n.prototype=r.prototype,e.prototype=new n})(e,Error),e.buildMessage=function(e,r){var n={literal:function(e){return"\""+u(e.text)+"\""},class:function(e){var r,n="";for(r=0;r<e.parts.length;r++)n+=e.parts[r]instanceof Array?o(e.parts[r][0])+"-"+o(e.parts[r][1]):o(e.parts[r]);return"["+(e.inverted?"^":"")+n+"]"},any:function(e){return"any character"},end:function(e){return"end of input"},other:function(e){return e.description}};function t(e){return e.charCodeAt(0).toString(16).toUpperCase()}function u(e){return e.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\0/g,'\\0').replace(/\t/g,'\\t').replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/[\x00-\x0F]/g,function(e){return'\\x0'+t(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return'\\x'+t(e)})}function o(e){return e.replace(/\\/g,'\\\\').replace(/\]/g,'\\]').replace(/\^/g,'\\^').replace(/-/g,'\\-').replace(/\0/g,'\\0').replace(/\t/g,'\\t').replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/[\x00-\x0F]/g,function(e){return'\\x0'+t(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return'\\x'+t(e)})}function i(e){return n[e.type](e)}return"Expected "+(function(e){var r,n,t=new Array(e.length);for(r=0;r<e.length;r++)t[r]=i(e[r]);if(t.sort(),t.length>0){for(r=1,n=1;r<t.length;r++)t[r-1]!==t[r]&&(t[n]=t[r],n++);t.length=n}switch(t.length){case 1:return t[0];case 2:return t[0]+" or "+t[1];default:return t.slice(0,-1).join(", ")+", or "+t[t.length-1]}})(e)+" but "+(function(e){return e?"\""+u(e)+"\"":"end of input"})(r)+" found."},m.exports={SyntaxError:e,parse:function(r,n){n=void 0!==n?n:{};var t,u={},o={transformList:ae},i=ae,f=function(e){return e},s=function(e,r){return t=r,u=(n=e)[0],o=n[1],i=n[2],f=n[3],s=n[4],l=n[5],c=t[0],a=t[1],h=t[2],p=t[3],d=t[4],v=t[5],[u*c+o*p,u*a+o*d,u*h+o*v+i,f*c+s*p,f*a+s*d,f*h+s*v+l];var n,t,u,o,i,f,s,l,c,a,h,p,d,v},l="matrix",c=ie("matrix",!1),a="(",h=ie("(",!1),p=")",d=ie(")",!1),v=function(e,r,n,t,u,o){return[e,n,u,r,t,o]},A="translate",x=ie("translate",!1),C=function(e,r){return[1,0,e,0,1,r||0]},y="scale",j=ie("scale",!1),w=function(e,r){return[e,0,0,0,null===r?e:r,0]},b="rotate",E=ie("rotate",!1),F=function(e,r){var n=Math.cos(Pe*e),t=Math.sin(Pe*e);if(null!==r){var u=r[0],o=r[1];return[n,-t,n*-u+-t*-o+u,t,n,t*-u+n*-o+o]}return[n,-t,0,t,n,0]},M="skewX",k=ie("skewX",!1),S=function(e){return[1,Math.tan(Pe*e),0,0,1,0]},R="skewY",I=ie("skewY",!1),T=function(e){return[1,0,0,Math.tan(Pe*e),1,0]},X=function(e){return parseFloat(e.join(""))},Y=function(e){return parseInt(e.join(""))},_=function(e){return e},L=function(e,r){return[e,r]},P=",",U=ie(",",!1),q=function(e){return e.join("")},z=function(e){return e.join("")},B=function(e){return e.join("")},D={type:"other",description:"fractionalConstant"},G=".",H=ie(".",!1),J=function(e,r){return[e?e.join(""):null,".",r.join("")].join("")},K=/^[eE]/,N=fe(["e","E"],!1,!1),O=function(e){return[e[0],e[1],e[2].join("")].join("")},Q=/^[+\-]/,V=fe(["+","-"],!1,!1),W=/^[0-9]/,Z=fe([["0","9"]],!1,!1),$=/^[ \t\r\n]/,ee=fe([" ","\t","\r","\n"],!1,!1),re=0,ne=[{line:1,column:1}],te=0,ue=[],oe=0;if("startRule"in n){if(!(n.startRule in o))throw new Error("Can't start parsing from rule \""+n.startRule+"\".");i=o[n.startRule]}function ie(e,r){return{type:"literal",text:e,ignoreCase:r}}function fe(e,r,n){return{type:"class",parts:e,inverted:r,ignoreCase:n}}function se(e){var n,t=ne[e];if(t)return t;for(n=e-1;!ne[n];)n--;for(t={line:(t=ne[n]).line,column:t.column};n<e;)10===r.charCodeAt(n)?(t.line++,t.column=1):t.column++,n++;return ne[e]=t,t}function le(e,r){var n=se(e),t=se(r);return{start:{offset:e,line:n.line,column:n.column},end:{offset:r,line:t.line,column:t.column}}}function ce(e){re<te||(re>te&&(te=re,ue=[]),ue.push(e))}function ae(){var e,r,n,t,o;for(e=re,r=[],n=Te();n!==u;)r.push(n),n=Te();if(r!==u)if((n=he())===u&&(n=null),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();t!==u?e=r=f(n):(re=e,e=u)}else re=e,e=u;else re=e,e=u;return e}function he(){var e,r,n,t;if(e=re,(r=pe())!==u){for(n=[],t=we();t!==u;)n.push(t),t=we();n!==u&&(t=he())!==u?e=r=s(r,t):(re=e,e=u)}else re=e,e=u;return e===u&&(e=pe()),e}function pe(){var e;return(e=ge())===u&&(e=de())===u&&(e=ve())===u&&(e=Ae())===u&&(e=xe())===u&&(e=Ce()),e}function ge(){var e,n,t,o,i,f,s,A,x,C,y,j,w;if(e=re,r.substr(re,6)===l?(n=l,re+=6):(n=u,0===oe&&ce(c)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u)if(we()!==u)if((s=me())!==u)if(we()!==u)if((A=me())!==u)if(we()!==u)if((x=me())!==u)if(we()!==u)if((C=me())!==u)if(we()!==u)if((y=me())!==u){for(j=[],w=Te();w!==u;)j.push(w),w=Te();j!==u?(41===r.charCodeAt(re)?(w=p,re++):(w=u,0===oe&&ce(d)),w!==u?e=n=v(f,s,A,x,C,y):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function de(){var e,n,t,o,i,f,s,l,c;if(e=re,r.substr(re,9)===A?(n=A,re+=9):(n=u,0===oe&&ce(x)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u)if((s=ye())===u&&(s=null),s!==u){for(l=[],c=Te();c!==u;)l.push(c),c=Te();l!==u?(41===r.charCodeAt(re)?(c=p,re++):(c=u,0===oe&&ce(d)),c!==u?e=n=C(f,s):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function ve(){var e,n,t,o,i,f,s,l,c;if(e=re,r.substr(re,5)===y?(n=y,re+=5):(n=u,0===oe&&ce(j)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u)if((s=ye())===u&&(s=null),s!==u){for(l=[],c=Te();c!==u;)l.push(c),c=Te();l!==u?(41===r.charCodeAt(re)?(c=p,re++):(c=u,0===oe&&ce(d)),c!==u?e=n=w(f,s):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function Ae(){var e,n,t,o,i,f,s,l,c;if(e=re,r.substr(re,6)===b?(n=b,re+=6):(n=u,0===oe&&ce(E)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u)if((s=je())===u&&(s=null),s!==u){for(l=[],c=Te();c!==u;)l.push(c),c=Te();l!==u?(41===r.charCodeAt(re)?(c=p,re++):(c=u,0===oe&&ce(d)),c!==u?e=n=F(f,s):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function xe(){var e,n,t,o,i,f,s,l;if(e=re,r.substr(re,5)===M?(n=M,re+=5):(n=u,0===oe&&ce(k)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u){for(s=[],l=Te();l!==u;)s.push(l),l=Te();s!==u?(41===r.charCodeAt(re)?(l=p,re++):(l=u,0===oe&&ce(d)),l!==u?e=n=S(f):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function Ce(){var e,n,t,o,i,f,s,l;if(e=re,r.substr(re,5)===R?(n=R,re+=5):(n=u,0===oe&&ce(I)),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();if(t!==u)if(40===r.charCodeAt(re)?(o=a,re++):(o=u,0===oe&&ce(h)),o!==u){for(i=[],f=Te();f!==u;)i.push(f),f=Te();if(i!==u)if((f=me())!==u){for(s=[],l=Te();l!==u;)s.push(l),l=Te();s!==u?(41===r.charCodeAt(re)?(l=p,re++):(l=u,0===oe&&ce(d)),l!==u?e=n=T(f):(re=e,e=u)):(re=e,e=u)}else re=e,e=u;else re=e,e=u}else re=e,e=u;else re=e,e=u}else re=e,e=u;return e}function me(){var e,r,n,t;return e=re,r=re,(n=Se())===u&&(n=null),n!==u&&(t=Fe())!==u?r=n=[n,t]:(re=r,r=u),r!==u&&(r=X(r)),(e=r)===u&&(e=re,r=re,(n=Se())===u&&(n=null),n!==u&&(t=Ee())!==u?r=n=[n,t]:(re=r,r=u),r!==u&&(r=Y(r)),e=r),e}function ye(){var e,r;return e=re,we()!==u&&(r=me())!==u?e=_(r):(re=e,e=u),e}function je(){var e,r,n;return e=re,we()!==u&&(r=me())!==u&&we()!==u&&(n=me())!==u?e=L(r,n):(re=e,e=u),e}function we(){var e,r,n,t,o;if(e=re,r=[],(n=Te())!==u)for(;n!==u;)r.push(n),n=Te();else r=u;if(r!==u)if((n=be())===u&&(n=null),n!==u){for(t=[],o=Te();o!==u;)t.push(o),o=Te();t!==u?e=r=[r,n,t]:(re=e,e=u)}else re=e,e=u;else re=e,e=u;if(e===u)if(e=re,(r=be())!==u){for(n=[],t=Te();t!==u;)n.push(t),t=Te();n!==u?e=r=[r,n]:(re=e,e=u)}else re=e,e=u;return e}function be(){var e;return 44===r.charCodeAt(re)?(e=P,re++):(e=u,0===oe&&ce(U)),e}function Ee(){var e,r;return e=re,(r=Re())!==u&&(r=q(r)),e=r}function Fe(){var e,r,n,t;return e=re,r=re,(n=Me())!==u?((t=ke())===u&&(t=null),t!==u?r=n=[n,t]:(re=r,r=u)):(re=r,r=u),r!==u&&(r=z(r)),(e=r)===u&&(e=re,r=re,(n=Re())!==u&&(t=ke())!==u?r=n=[n,t]:(re=r,r=u),r!==u&&(r=B(r)),e=r),e}function Me(){var e,n,t,o;return oe++,e=re,(n=Re())===u&&(n=null),n!==u?(46===r.charCodeAt(re)?(t=G,re++):(t=u,0===oe&&ce(H)),t!==u&&(o=Re())!==u?e=n=J(n,o):(re=e,e=u)):(re=e,e=u),e===u&&(e=re,(n=Re())!==u?(46===r.charCodeAt(re)?(t=G,re++):(t=u,0===oe&&ce(H)),t!==u?e=n=B(n):(re=e,e=u)):(re=e,e=u)),oe--,e===u&&(n=u,0===oe&&ce(D)),e}function ke(){var e,n,t,o,i;return e=re,n=re,K.test(r.charAt(re))?(t=r.charAt(re),re++):(t=u,0===oe&&ce(N)),t!==u?((o=Se())===u&&(o=null),o!==u&&(i=Re())!==u?n=t=[t,o,i]:(re=n,n=u)):(re=n,n=u),n!==u&&(n=O(n)),e=n}function Se(){var e;return Q.test(r.charAt(re))?(e=r.charAt(re),re++):(e=u,0===oe&&ce(V)),e}function Re(){var e,r;if(e=[],(r=Ie())!==u)for(;r!==u;)e.push(r),r=Ie();else e=u;return e}function Ie(){var e;return W.test(r.charAt(re))?(e=r.charAt(re),re++):(e=u,0===oe&&ce(Z)),e}function Te(){var e;return $.test(r.charAt(re))?(e=r.charAt(re),re++):(e=u,0===oe&&ce(ee)),e}var Xe,Ye,Le,Pe=Math.PI/180;if((t=i())!==u&&re===r.length)return t;throw t!==u&&re<r.length&&ce({type:"end"}),Xe=ue,Ye=te<r.length?r.charAt(te):null,Le=te<r.length?le(te,te+1):le(te,te),new e(e.buildMessage(Xe,Ye),Xe,Ye,Le)}}},876,[]);
__d(function(_g,r,_i,_a,m,_e,_d){'use strict';function t(e,n,o,u){var a=Error.call(this,e);return Object.setPrototypeOf&&Object.setPrototypeOf(a,t.prototype),a.expected=n,a.found=o,a.location=u,a.name='SyntaxError',a}function e(t,e,n){return n=n||' ',t.length>e?t:(e-=t.length,t+(n+=n.repeat(e)).slice(0,e))}!(function(t,e){function n(){this.constructor=t}n.prototype=e.prototype,t.prototype=new n})(t,Error),t.prototype.format=function(t){var n='Error: '+this.message;if(this.location){var o,u=null;for(o=0;o<t.length;o++)if(t[o].source===this.location.source){u=t[o].text.split(/\r\n|\n|\r/g);break}var a=this.location.start,c=this.location.source&&'function'==typeof this.location.source.offset?this.location.source.offset(a):a,s=this.location.source+':'+c.line+':'+c.column;if(u){var i=this.location.end,l=e('',c.line.toString().length,' '),f=u[a.line-1],p=(a.line===i.line?i.column:f.length+1)-a.column||1;n+='\n --\x3e '+s+'\n'+l+' |\n'+c.line+' | '+f+'\n'+l+' | '+e('',a.column-1,' ')+e('',p,'^')}else n+='\n at '+s}return n},t.buildMessage=function(t,e){var n={literal:function(t){return'"'+u(t.text)+'"'},class:function(t){var e=t.parts.map(function(t){return Array.isArray(t)?a(t[0])+'-'+a(t[1]):a(t)});return'['+(t.inverted?'^':'')+e.join('')+']'},any:function(){return'any character'},end:function(){return'end of input'},other:function(t){return t.description}};function o(t){return t.charCodeAt(0).toString(16).toUpperCase()}function u(t){return t.replace(/\\/g,'\\\\').replace(/"/g,'\\"').replace(/\0/g,'\\0').replace(/\t/g,'\\t').replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/[\x00-\x0F]/g,function(t){return'\\x0'+o(t)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(t){return'\\x'+o(t)})}function a(t){return t.replace(/\\/g,'\\\\').replace(/\]/g,'\\]').replace(/\^/g,'\\^').replace(/-/g,'\\-').replace(/\0/g,'\\0').replace(/\t/g,'\\t').replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/[\x00-\x0F]/g,function(t){return'\\x0'+o(t)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(t){return'\\x'+o(t)})}function c(t){return n[t.type](t)}return'Expected '+(function(t){var e,n,o=t.map(c);if(o.sort(),o.length>0){for(e=1,n=1;e<o.length;e++)o[e-1]!==o[e]&&(o[n]=o[e],n++);o.length=n}switch(o.length){case 1:return o[0];case 2:return o[0]+' or '+o[1];default:return o.slice(0,-1).join(', ')+', or '+o[o.length-1]}})(t)+' but '+(function(t){return t?'"'+u(t)+'"':'end of input'})(e)+' found.'},m.exports={StartRules:['start'],SyntaxError:t,parse:function(e,n){var o,u,a,c,s={},i=(n=void 0!==n?n:{}).grammarSource,l={start:At},f=At,p='matrix(',h=')',g='translate(',d='scale(',x='rotate(',A='skewX(',v='skewY(',y='.',w='e',F=/^[ \t\n\r,]/,b=/^[ \t\n\r]/,C=/^[+\-]/,$=/^[0-9]/,E=gt('transform functions'),k=gt('transformFunctions'),S=gt('transform function'),P=gt('matrix'),R=pt('matrix(',!1),X=pt(')',!1),Y=gt('translate'),j=pt('translate(',!1),O=gt('scale'),M=pt('scale(',!1),_=gt('rotate'),D=pt('rotate(',!1),I=gt('x, y'),L=gt('skewX'),U=pt('skewX(',!1),q=gt('skewY'),z=pt('skewY(',!1),B=gt('space or comma'),G=ht([' ','\t','\n','\r',','],!1,!1),H=gt('whitespace'),J=ht([' ','\t','\n','\r'],!1,!1),K=ht(['+','-'],!1,!1),N=ht([['0','9']],!1,!1),Q=pt('.',!1),T=pt('e',!1),V=function(t,e){const n=Array.isArray(t)?t:[t];return e.forEach(t=>{Array.isArray(t[1])?n.push(...t[1]):n.push(t[1])}),n},W=function(t,e,n,o,u,a,c,s,i){return{matrix:[t,e,n,o,u,a,c,s,i]}},Z=function(t,e){return null==e?{translate:t}:{translate:[t,e]}},tt=function(t,e){return null==e?{scale:t}:[{scaleX:t},{scaleY:e}]},rt=function(t,e){return null!==e?{rotate:`${t}deg`}:[{rotate:`${t}deg`}]},et=function(t,e){return[t,e]},nt=function(t){return[{skewX:`${t}deg`}]},ot=function(t){return[{skewY:`${t}deg`}]},ut=function(){return parseFloat(e.substring(ct,at))},at=0|n.peg$currPos,ct=at,st=[{line:1,column:1}],it=at,lt=n.peg$maxFailExpected||[],ft=0|n.peg$silentFails;if(n.startRule){if(!(n.startRule in l))throw new Error('Can\'t start parsing from rule "'+n.startRule+'".');f=l[n.startRule]}function pt(t,e){return{type:'literal',text:t,ignoreCase:e}}function ht(t,e,n){return{type:'class',parts:t,inverted:e,ignoreCase:n}}function gt(t){return{type:'other',description:t}}function dt(t){var n,o=st[t];if(o)return o;if(t>=st.length)n=st.length-1;else for(n=t;!st[--n];);for(o={line:(o=st[n]).line,column:o.column};n<t;)10===e.charCodeAt(n)?(o.line++,o.column=1):o.column++,n++;return st[t]=o,o}function xt(t,e,n){var o=dt(t),u=dt(e),a={source:i,start:{offset:t,line:o.line,column:o.column},end:{offset:e,line:u.line,column:u.column}};return n&&i&&'function'==typeof i.offset&&(a.start=i.offset(a.start),a.end=i.offset(a.end)),a}function mt(t){at<it||(at>it&&(it=at,lt=[]),lt.push(t))}function At(){var t;return ft++,t=vt(),ft--,t===s&&(0===ft&&mt(E)),t}function vt(){var t,e,n,o,u,a;if(ft++,t=at,(e=yt())!==s){for(n=[],o=at,u=Pt(),(a=yt())!==s?o=u=[u,a]:(at=o,o=s);o!==s;)n.push(o),o=at,u=Pt(),(a=yt())!==s?o=u=[u,a]:(at=o,o=s);ct=t,t=V(e,n)}else at=t,t=s;return ft--,t===s&&(e=s,0===ft&&mt(k)),t}function yt(){var t;return ft++,(t=wt())===s&&(t=Ft())===s&&(t=bt())===s&&(t=Ct())===s&&(t=Et())===s&&(t=kt()),ft--,t===s&&(0===ft&&mt(S)),t}function wt(){var t,n,o,u,a,c,i,l,f,g,d,x;return ft++,t=at,Pt(),e.substr(at,7)===p?(n=p,at+=7):(n=s,0===ft&&mt(R)),n!==s?(Pt(),(o=Rt())!==s?(St(),(u=Rt())!==s?(St(),(a=Rt())!==s?(St(),(c=Rt())!==s?(St(),(i=Rt())!==s?(St(),(l=Rt())!==s?(St(),(f=Rt())!==s?(St(),(g=Rt())!==s?(St(),(d=Rt())!==s?(Pt(),41===e.charCodeAt(at)?(x=h,at++):(x=s,0===ft&&mt(X)),x!==s?(Pt(),ct=t,t=W(o,u,a,c,i,l,f,g,d)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(P)),t}function Ft(){var t,n,o,u,a;return ft++,t=at,Pt(),e.substr(at,10)===g?(n=g,at+=10):(n=s,0===ft&&mt(j)),n!==s?(Pt(),(o=Rt())!==s?(St(),(u=Rt())===s&&(u=null),Pt(),41===e.charCodeAt(at)?(a=h,at++):(a=s,0===ft&&mt(X)),a!==s?(Pt(),ct=t,t=Z(o,u)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(Y)),t}function bt(){var t,n,o,u,a;return ft++,t=at,Pt(),e.substr(at,6)===d?(n=d,at+=6):(n=s,0===ft&&mt(M)),n!==s?(Pt(),(o=Rt())!==s?(St(),(u=Rt())===s&&(u=null),Pt(),41===e.charCodeAt(at)?(a=h,at++):(a=s,0===ft&&mt(X)),a!==s?(Pt(),ct=t,t=tt(o,u)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(O)),t}function Ct(){var t,n,o,u,a;return ft++,t=at,Pt(),e.substr(at,7)===x?(n=x,at+=7):(n=s,0===ft&&mt(D)),n!==s?(Pt(),(o=Rt())!==s?((u=$t())===s&&(u=null),Pt(),41===e.charCodeAt(at)?(a=h,at++):(a=s,0===ft&&mt(X)),a!==s?(Pt(),ct=t,t=rt(o,u)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(_)),t}function $t(){var t,e,n;return ft++,t=at,St(),(e=Rt())!==s?(St(),(n=Rt())!==s?(ct=t,t=et(e,n)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(I)),t}function Et(){var t,n,o,u;return ft++,t=at,Pt(),e.substr(at,6)===A?(n=A,at+=6):(n=s,0===ft&&mt(U)),n!==s?(Pt(),(o=Rt())!==s?(Pt(),41===e.charCodeAt(at)?(u=h,at++):(u=s,0===ft&&mt(X)),u!==s?(Pt(),ct=t,t=nt(o)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(L)),t}function kt(){var t,n,o,u;return ft++,t=at,Pt(),e.substr(at,6)===v?(n=v,at+=6):(n=s,0===ft&&mt(z)),n!==s?(Pt(),(o=Rt())!==s?(Pt(),41===e.charCodeAt(at)?(u=h,at++):(u=s,0===ft&&mt(X)),u!==s?(Pt(),ct=t,t=ot(o)):(at=t,t=s)):(at=t,t=s)):(at=t,t=s),ft--,t===s&&(0===ft&&mt(q)),t}function St(){var t,n;for(ft++,t=[],n=e.charAt(at),F.test(n)?at++:(n=s,0===ft&&mt(G));n!==s;)t.push(n),n=e.charAt(at),F.test(n)?at++:(n=s,0===ft&&mt(G));return ft--,n=s,0===ft&&mt(B),t}function Pt(){var t,n;for(ft++,t=[],n=e.charAt(at),b.test(n)?at++:(n=s,0===ft&&mt(J));n!==s;)t.push(n),n=e.charAt(at),b.test(n)?at++:(n=s,0===ft&&mt(J));return ft--,n=s,0===ft&&mt(H),t}function Rt(){var t,n,o,u,a,c,i,l;for(t=at,n=e.charAt(at),C.test(n)?at++:(n=s,0===ft&&mt(K)),n===s&&(n=null),o=at,u=[],a=e.charAt(at),$.test(a)?at++:(a=s,0===ft&&mt(N));a!==s;)u.push(a),a=e.charAt(at),$.test(a)?at++:(a=s,0===ft&&mt(N));if(46===e.charCodeAt(at)?(a=y,at++):(a=s,0===ft&&mt(Q)),a!==s){if(c=[],i=e.charAt(at),$.test(i)?at++:(i=s,0===ft&&mt(N)),i!==s)for(;i!==s;)c.push(i),i=e.charAt(at),$.test(i)?at++:(i=s,0===ft&&mt(N));else c=s;c!==s?o=u=[u,a,c]:(at=o,o=s)}else at=o,o=s;if(o===s)if(o=[],u=e.charAt(at),$.test(u)?at++:(u=s,0===ft&&mt(N)),u!==s)for(;u!==s;)o.push(u),u=e.charAt(at),$.test(u)?at++:(u=s,0===ft&&mt(N));else o=s;if(o!==s){if(u=at,101===e.charCodeAt(at)?(a=w,at++):(a=s,0===ft&&mt(T)),a!==s){if(c=e.charAt(at),C.test(c)?at++:(c=s,0===ft&&mt(K)),c===s&&(c=null),i=[],l=e.charAt(at),$.test(l)?at++:(l=s,0===ft&&mt(N)),l!==s)for(;l!==s;)i.push(l),l=e.charAt(at),$.test(l)?at++:(l=s,0===ft&&mt(N));else i=s;i!==s?u=a=[a,c,i]:(at=u,u=s)}else at=u,u=s;u===s&&(u=null),ct=t,t=ut()}else at=t,t=s;return t}if(o=f(),n.peg$library)return{peg$result:o,peg$currPos:at,peg$FAILED:s,peg$maxFailExpected:lt,peg$maxFailPos:it};if(o!==s&&at===e.length)return o;throw o!==s&&at<e.length&&mt({type:'end'}),u=lt,a=it<e.length?e.charAt(it):null,c=it<e.length?xt(it,it+1):xt(it,it),new t(t.buildMessage(u,a),u,a,c)}}},877,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.resolve=function(e,t){return e?s.default?[e,t]:e[Symbol.iterator]?Object.assign({},...e,t):Object.assign({},e,t):t};var e,t=r(d[0]),s=(e=t)&&e.__esModule?e:{default:e}},878,[28]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.resolveAssetUri=function(e){let t={};if('number'==typeof e){const c=(0,o.getAssetByID)(e);if(null==c)throw new Error(`Image: asset with ID "${e}" could not be found. Please check the image source or packager.`);if(t={width:c.width,height:c.height,scale:c.scales[0]},c.scales.length>1){const e=s.default.get();t.scale=c.scales.reduce((t,s)=>Math.abs(s-e)<Math.abs(t-e)?s:t)}const n=1!==t.scale?`@${t.scale}x`:'';t.uri=c?`${c.httpServerLocation}/${c.name}${n}.${c.type}`:''}else'string'==typeof e?t.uri=e:e&&!Array.isArray(e)&&'string'==typeof e.uri&&(t.uri=e.uri);if(t.uri){const e=t?.uri?.match(c);if(e){const[,s,o]=e,c=encodeURIComponent(o);return t.uri=`${s}${c}`,t}}return t};var e,t=r(d[0]),s=(e=t)&&e.__esModule?e:{default:e},o=r(d[1]);const c=/^(data:image\/svg\+xml;utf8,)(.*)/},879,[181,880]);
__d(function(g,r,i,a,m,e,d){m.exports=r(d[0])},880,[881]);
__d(function(g,r,i,a,m,e,d){"use strict";e.__esModule=!0,e.default=void 0;var t=r(d[0]),s={registerAsset:t.registerAsset,getAssetByID:t.getAssetByID};e.default=s;m.exports=e.default},881,[882]);
__d(function(g,r,i,a,m,e,d){"use strict";e.__esModule=!0,e.getAssetByID=function(t){return s[t-1]},e.registerAsset=function(t){return s.push(t)};var t='undefined'!=typeof globalThis?globalThis:void 0!==g?g:'undefined'!=typeof window?window:{},n=Symbol.for('react-native-web.AssetRegistry');t[n]||(t[n]=[]);var s=t[n]},882,[]);
__d(function(_g,_r,i,_a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.convertInt32ColorToRGBA=function(t){const o=t>>16&255,n=t>>8&255,r=255&t,c=((t>>24&255)/255).toFixed(2);return`rgba(${o},${n},${r},${c})`}},883,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return f}}),r(d[0]);const t={top:20,left:20,right:20,bottom:30},e='NOT_RESPONDER',s='RESPONDER_INACTIVE_PRESS_IN',o='RESPONDER_INACTIVE_PRESS_OUT',E='RESPONDER_ACTIVE_PRESS_IN',n='RESPONDER_ACTIVE_PRESS_OUT',R='RESPONDER_ACTIVE_LONG_PRESS_IN',l='RESPONDER_ACTIVE_LONG_PRESS_OUT',h='ERROR',_={RESPONDER_ACTIVE_PRESS_OUT:!0,RESPONDER_ACTIVE_PRESS_IN:!0},S={RESPONDER_INACTIVE_PRESS_IN:!0,RESPONDER_ACTIVE_PRESS_IN:!0,RESPONDER_ACTIVE_LONG_PRESS_IN:!0},c={RESPONDER_ACTIVE_LONG_PRESS_IN:!0},u='DELAY',T='RESPONDER_GRANT',P='RESPONDER_RELEASE',D='RESPONDER_TERMINATED',N='ENTER_PRESS_RECT',p='LEAVE_PRESS_RECT',O='LONG_PRESS_DETECTED',A={NOT_RESPONDER:{DELAY:h,RESPONDER_GRANT:s,RESPONDER_RELEASE:h,RESPONDER_TERMINATED:h,ENTER_PRESS_RECT:h,LEAVE_PRESS_RECT:h,LONG_PRESS_DETECTED:h},RESPONDER_INACTIVE_PRESS_IN:{DELAY:E,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:s,LEAVE_PRESS_RECT:o,LONG_PRESS_DETECTED:h},RESPONDER_INACTIVE_PRESS_OUT:{DELAY:n,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:s,LEAVE_PRESS_RECT:o,LONG_PRESS_DETECTED:h},RESPONDER_ACTIVE_PRESS_IN:{DELAY:h,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:E,LEAVE_PRESS_RECT:n,LONG_PRESS_DETECTED:R},RESPONDER_ACTIVE_PRESS_OUT:{DELAY:h,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:E,LEAVE_PRESS_RECT:n,LONG_PRESS_DETECTED:h},RESPONDER_ACTIVE_LONG_PRESS_IN:{DELAY:h,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:R,LEAVE_PRESS_RECT:l,LONG_PRESS_DETECTED:R},RESPONDER_ACTIVE_LONG_PRESS_OUT:{DELAY:h,RESPONDER_GRANT:h,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:R,LEAVE_PRESS_RECT:l,LONG_PRESS_DETECTED:h},ERROR:{DELAY:e,RESPONDER_GRANT:s,RESPONDER_RELEASE:e,RESPONDER_TERMINATED:e,ENTER_PRESS_RECT:e,LEAVE_PRESS_RECT:e,LONG_PRESS_DETECTED:e}},L=t=>{const e=t.touches,s=t.changedTouches,o=e&&e.length>0,E=s&&s.length>0;return!o&&E?s[0]:o?e[0]:t},b=t=>null!=t&&'object'==typeof t&&'function'==typeof t.measure,I=()=>({touchable:{touchState:void 0,responderID:null}}),y={componentWillUnmount(){this.touchableDelayTimeout&&clearTimeout(this.touchableDelayTimeout),this.longPressDelayTimeout&&clearTimeout(this.longPressDelayTimeout),this.pressOutDelayTimeout&&clearTimeout(this.pressOutDelayTimeout)},touchableGetInitialState:I,touchableHandleStartShouldSetResponder(t){const{onStartShouldSetResponder:e}=this.props;return e?e(t):!this.props.disabled},touchableHandleResponderTerminationRequest(t){const{onResponderTerminationRequest:e}=this.props;return e?e(t):!this.props.rejectResponderTermination},touchableLongPressCancelsPress:()=>!0,touchableHandleResponderGrant(t){const{onResponderGrant:s}=this.props;if(s)return s(t);const o=t.currentTarget;t.persist(),this.pressOutDelayTimeout&&clearTimeout(this.pressOutDelayTimeout),this.pressOutDelayTimeout=null,this.state.touchable.touchState=e,this.state.touchable.responderID=o,this._receiveSignal(T,t);let E=Math.max(this.touchableGetHighlightDelayMS(),0);E=isNaN(E)?130:E,0!==E?this.touchableDelayTimeout=setTimeout(()=>this._handleDelay(t),E):this._handleDelay(t);let n=Math.max(this.touchableGetLongPressDelayMS(),10);n=isNaN(n)?370:n,this.longPressDelayTimeout=setTimeout(()=>this._handleLongDelay(t),n+E)},touchableHandleResponderRelease(t){const{onResponderRelease:e}=this.props;if(e)return e(t);this.pressInLocation=null,this._receiveSignal(P,t)},touchableHandleResponderTerminate(t){const{onResponderTerminate:e}=this.props;if(e)return e(t);this.pressInLocation=null,this._receiveSignal(D,t)},touchableHandleResponderMove(t){const{onResponderMove:e}=this.props;if(e)return e(t);const{positionOnActivate:o,dimensionsOnActivate:E}=this.state.touchable;if(!o||!E)return;const n=this.touchableGetPressRectOffset();let R=n.left??20,l=n.top??20,h=n.right??20,_=n.bottom??20;const S=this.touchableGetHitSlop();S&&(R+=S.left||0,l+=S.top||0,h+=S.right||0,_+=S.bottom||0);const c=L(t.nativeEvent),u=c&&c.pageX,T=c&&c.pageY;if(this.pressInLocation){this._getDistanceBetweenPoints(u,T,this.pressInLocation.pageX,this.pressInLocation.pageY)>10&&this._cancelLongPressDelayTimeout()}if(u>o.left-R&&T>o.top-l&&u<o.left+E.width+h&&T<o.top+E.height+_){const e=this.state.touchable.touchState;this._receiveSignal(N,t);this.state.touchable.touchState===s&&e!==s&&this._cancelLongPressDelayTimeout()}else this._cancelLongPressDelayTimeout(),this._receiveSignal(p,t)},touchableHandleFocus(t){this.props.onFocus&&this.props.onFocus(t)},touchableHandleBlur(t){this.props.onBlur&&this.props.onBlur(t)},touchableHandlePress(t){const{onPress:e}=this.props;e&&e(t)},touchableHandleActivePressIn(t){const{onPressIn:e}=this.props;e&&e(t)},touchableHandleActivePressOut(t){const{onPressOut:e}=this.props;e&&e(t)},touchableHandleLongPress(t){const{onLongPress:e}=this.props;e&&e(t)},touchableGetPressRectOffset(){const{pressRetentionOffset:e}=this.props;return e||t},touchableGetHitSlop(){const{hitSlop:t}=this.props;return t},touchableGetHighlightDelayMS(){const{delayPressIn:t}=this.props;return t||0},touchableGetLongPressDelayMS(){const{delayLongPress:t}=this.props;return 0===t?0:t||500},touchableGetPressOutDelayMS(){const{delayPressOut:t}=this.props;return t||0},_remeasureMetricsOnActivation(){const t=this.state.touchable.responderID;null!=t&&(b(t)?t.measure(this._handleQueryLayout):b(this.root)&&this.root.measure(this._handleQueryLayout))},_handleQueryLayout(t,e,s,o,E,n){(t||e||s||o||E||n)&&(this.state.touchable.positionOnActivate={left:E,top:n},this.state.touchable.dimensionsOnActivate={width:s,height:o})},_handleDelay(t){this.touchableDelayTimeout=null,this._receiveSignal(u,t)},_handleLongDelay(t){this.longPressDelayTimeout=null;const e=this.state.touchable.touchState;e!==E&&e!==R||this._receiveSignal(O,t)},_receiveSignal(t,e){const s=this.state.touchable.responderID,o=this.state.touchable.touchState,E=o&&A[o][t];if(s||t!==P){if(!E)throw new Error(`Unrecognized signal \`${t}\` or state \`${o}\` for responder`);if(E===h)throw new Error(`Cannot transition from \`${o}\` with signal \`${t}\` for responder`);o!==E&&(this._performSideEffectsForTransition(o,E,t,e),this.state.touchable.touchState=E)}},_cancelLongPressDelayTimeout(){this.longPressDelayTimeout&&clearTimeout(this.longPressDelayTimeout),this.longPressDelayTimeout=null},_isHighlight:t=>t===E||t===R,_savePressInLocation(t){const e=L(t.nativeEvent),s=e&&e.pageX,o=e&&e.pageY,E=e&&e.locationX,n=e&&e.locationY;this.pressInLocation={pageX:s,pageY:o,locationX:E,locationY:n}},_getDistanceBetweenPoints(t,e,s,o){const E=t-s,n=e-o;return Math.sqrt(E*E+n*n)},_performSideEffectsForTransition(t,o,E,n){const R=this._isHighlight(t),l=this._isHighlight(o);(E===D||E===P)&&this._cancelLongPressDelayTimeout();if((t===e&&o===s||!_[t]&&_[o])&&this._remeasureMetricsOnActivation(),S[t]&&E===O&&this.touchableHandleLongPress(n),l&&!R?this._startHighlight(n):!l&&R&&this._endHighlight(n),S[t]&&E===P){const e=!!this.props.onLongPress,s=!(!c[t]||e&&this.touchableLongPressCancelsPress());(!c[t]||s)&&(l||R||(this._startHighlight(n),this._endHighlight(n)),this.touchableHandlePress(n))}this.touchableDelayTimeout&&clearTimeout(this.touchableDelayTimeout),this.touchableDelayTimeout=null},_startHighlight(t){this._savePressInLocation(t),this.touchableHandleActivePressIn(t)},_endHighlight(t){const e=this.touchableGetPressOutDelayMS();e?this.pressOutDelayTimeout=setTimeout(()=>{this.touchableHandleActivePressOut(t)},e):this.touchableHandleActivePressOut(t)}},C=Object.keys(y);var f=t=>{for(const e of C){const s=y[e];t[e]='function'==typeof s?s.bind(t):s}t.state={touchable:{touchState:void 0,responderID:null}}}},884,[104]);
__d(function(g,r,i,a,m,e,d){"use strict";function o(o,n){throw Error(`[react-native-svg] You are trying to import a ${n} \`${o}\` that has been moved to a sub-package. Change your import from \`react-native-svg\` to \`react-native-svg/css\`.`)}Object.defineProperty(e,'__esModule',{value:!0}),e.showErrorCSS=o,e.SvgCss=function(){o('SvgCss','component')},e.SvgCssUri=function(){o('SvgCssUri','component')},e.SvgWithCss=function(){o('SvgWithCss','component')},e.SvgWithCssUri=function(){o('SvgWithCssUri','component')},e.inlineStyles=function(){o('inlineStyles','function')},e.LocalSvg=function(){o('LocalSvg','component')},e.WithLocalSvg=function(){o('WithLocalSvg','component')},e.loadLocalRawResource=function(){o('loadLocalRawResource','function')}},885,[]);
__d(function(g,r,i,a,m,e,d){},886,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},887,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get Badge(){return D.Badge},get DarkTheme(){return y.DarkTheme},get DefaultTheme(){return _.DefaultTheme},get ErrorBoundary(){return v.ErrorBoundary},get ExperimentalStack(){return U.ExperimentalStack},get ExpoRoot(){return c.ExpoRoot},get Icon(){return D.Icon},get IsWithinNativeNavigator(){return x.IsWithinNativeNavigator},get Label(){return D.Label},get LocaleProvider(){return I.LocaleProvider},get NativeStackView(){return E.NativeStackView},get NavigationAwareActivity(){return R.NavigationAwareActivity},get Navigator(){return t.Navigator},get RouterActionHandling(){return W.RouterActionHandling},get Sitemap(){return b.Sitemap},get Slot(){return t.Slot},get SplashScreen(){return S},get StackRouter(){return W.StackRouter},get SuspenseFallback(){return f.SuspenseFallback},get TabRouter(){return W.TabRouter},get Tabs(){return M.Tabs},get ThemeProvider(){return T.ThemeProvider},get Unmatched(){return l.Unmatched},get VectorIcon(){return D.VectorIcon},get attachRouteState(){return W.attachRouteState},get createBaseStackProps(){return C.createBaseStackProps},get createBaseTabProps(){return H.createBaseTabProps},get createNativeStackProps(){return j.createNativeStackProps},get createStandardRouterNavigator(){return x.createStandardRouterNavigator},get enableLegacyHeaderAppearance(){return F.enableLegacyHeaderAppearance},get extendRouter(){return W.extendRouter},get extendRouterActions(){return W.extendRouterActions},get integrateWithRouter(){return x.integrateWithRouter},get isActionHandled(){return W.isActionHandled},get router(){return u.router},get unstable_PerformanceObserver(){return G.unstable_PerformanceObserver},get unstable_createStandardRouterNavigator(){return x.unstable_createStandardRouterNavigator},get unstable_enablePerformanceIntegration(){return G.unstable_enablePerformanceIntegration},get unstable_integrateWithRouter(){return x.unstable_integrateWithRouter},get unstable_performance(){return G.unstable_performance},get unstable_useIsNavigating(){return o.useIsNavigating},get unstable_useReconcileTabHistory(){return B.useReconcileTabHistory},get useCanDismiss(){return n.useCanDismiss},get useCanGoBack(){return n.useCanGoBack},get useCurrentRouteInfo(){return n.useCurrentRouteInfo},get useFocusEffect(){return h.useFocusEffect},get useGlobalSearchParams(){return n.useGlobalSearchParams},get useIsFocused(){return N.useIsFocused},get useLoaderData(){return n.useLoaderData},get useLocalSearchParams(){return n.useLocalSearchParams},get useNavigation(){return P.useNavigation},get useNavigationContainerRef(){return n.useNavigationContainerRef},get usePathname(){return n.usePathname},get usePreventRemove(){return L.usePreventRemove},get useRootNavigation(){return n.useRootNavigation},get useRootNavigationState(){return n.useRootNavigationState},get useRoute(){return A.useRoute},get useRoutePath(){return O.useRoutePath},get useRouter(){return n.useRouter},get useScrollToTop(){return w.useScrollToTop},get useSegments(){return n.useSegments},get useSitemap(){return p.useSitemap},get useTheme(){return k.useTheme},get useUnstableGlobalHref(){return n.useUnstableGlobalHref},get withLayoutContext(){return s.withLayoutContext}});const t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),s=r(d[4]),c=r(d[5]),l=r(d[6]),b=r(d[7]),p=r(d[8]),v=r(d[9]),f=r(d[10]),R=r(d[11]),S=q(r(d[12])),P=r(d[13]),h=r(d[14]),N=r(d[15]),y=r(d[16]),_=r(d[17]),T=r(d[18]),k=r(d[19]),I=r(d[20]),O=r(d[21]),w=r(d[22]),A=r(d[23]),L=r(d[24]),D=r(d[25]),x=r(d[26]),B=r(d[27]),C=r(d[28]),H=r(d[29]),j=r(d[30]),W=r(d[31]),E=r(d[32]),F=r(d[33]),G=r(d[34]),M=r(d[35]),U=r(d[36]);function V(t){if("function"!=typeof WeakMap)return null;var n=new WeakMap,u=new WeakMap;return(V=function(t){return t?u:n})(t)}function q(t,n){if(!n&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var u=V(n);if(u&&u.has(t))return u.get(t);var o={__proto__:null},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var c in t)if("default"!==c&&Object.prototype.hasOwnProperty.call(t,c)){var l=s?Object.getOwnPropertyDescriptor(t,c):null;l&&(l.get||l.set)?Object.defineProperty(o,c,l):o[c]=t[c]}return o.default=t,u&&u.set(t,o),o}},888,[678,403,496,889,696,14,752,743,746,890,648,646,651,517,521,526,465,467,432,433,891,472,473,462,460,508,695,642,710,863,709,342,687,692,362,779,892]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"useIsNavigating",{enumerable:!0,get:function(){return u}});const t=r(d[1]);function u(){return(0,n().use)(t.NavigationPendingContext)}},889,[12,359]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const o=r(d[0]);return t=function(){return o},o}function o(){const t=r(d[1]);return o=function(){return t},t}function n(){const t=r(d[2]);return n=function(){return t},t}function l(){const t=r(d[3]);return l=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"ErrorBoundary",{enumerable:!0,get:function(){return f}});r(d[4]);const s=r(d[5]),c=r(d[6]),u=r(d[7]);function h({error:o}){return(0,t().jsxs)(n().View,{style:{marginBottom:12,gap:4,flexWrap:'wrap'},children:[(0,t().jsx)(n().Text,{role:"heading","aria-level":1,style:y.title,children:"Something went wrong"}),(0,t().jsxs)(n().Text,{testID:"router_error_message",role:"heading","aria-level":2,style:y.errorMessage,children:["Error: ",o.message]})]})}function f({error:f,retry:x}){const w=(0,o().use)(s.BottomTabBarHeightContext)?n().View:l().SafeAreaView,S=f instanceof c.ReactServerError;return(0,t().jsx)(n().View,{style:y.container,children:(0,t().jsxs)(w,{style:{flex:1,gap:8,maxWidth:720,marginHorizontal:'auto'},children:[S?(0,t().jsx)(b,{error:f}):(0,t().jsx)(h,{error:f}),(0,t().jsx)(n().View,{style:{flex:1}}),!1,(0,t().jsx)(u.Pressable,{testID:"router_error_retry",onPress:x,children:({hovered:o,pressed:l})=>(0,t().jsx)(n().View,{style:[y.buttonInner,(o||l)&&{backgroundColor:'white'}],children:(0,t().jsx)(n().Text,{style:[y.buttonText,{color:o||l?'black':'white'}],children:"Retry"})})})]})})}const x={404:'NOT_FOUND',500:'INTERNAL_SERVER_ERROR',503:'SERVICE_UNAVAILABLE',504:'GATEWAY_TIMEOUT'};function b({error:o}){let l=String(o.statusCode);l+=': '+(x[o.statusCode]??'Server Error');const s=o.headers.get('cf-ray'),c=o.headers.get('Date');return(0,t().jsxs)(n().View,{style:{padding:12,gap:8},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:n().Platform.select({web:24,default:16}),fontWeight:'bold',marginBottom:4,color:'white'},children:l}),(0,t().jsx)(n().ScrollView,{style:{borderColor:'rgba(255,255,255,0.5)',borderTopWidth:n().StyleSheet.hairlineWidth,borderBottomWidth:n().StyleSheet.hairlineWidth,maxHeight:150},contentContainerStyle:{paddingVertical:4},children:(0,t().jsx)(n().Text,{testID:"router_error_message",selectable:!0,allowFontScaling:!0,style:{color:'white'},children:o.message})}),(0,t().jsx)(w,{title:"Code",right:o.statusCode}),s&&(0,t().jsx)(w,{title:"ID",right:s}),c&&(0,t().jsx)(w,{title:"Date",right:c}),o.url&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:14,opacity:.5,color:'white'},children:o.url})]})}function w({title:o,right:l}){const s={fontSize:16,color:'white'};return(0,t().jsxs)(n().View,{style:{flexDirection:'row',justifyContent:'space-between'},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:s,children:o}),l&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:[s,y.code],children:l})]})}const y=n().StyleSheet.create({container:{flex:1,backgroundColor:'black',padding:24,alignItems:'stretch',justifyContent:'center'},title:{color:'white',fontSize:n().Platform.select({web:32,default:24}),fontWeight:'bold'},buttonText:{fontSize:18,fontWeight:'bold',color:'black',...n().Platform.select({web:{transitionDuration:'100ms'}})},buttonInner:{...n().Platform.select({web:{transitionDuration:'100ms'}}),paddingVertical:12,paddingHorizontal:24,borderColor:'white',borderWidth:2,marginLeft:8,justifyContent:'center',alignItems:'center'},code:{fontFamily:n().Platform.select({default:'Courier',ios:'Courier New',android:'monospace'}),fontWeight:'500'},errorMessage:{color:'white',fontSize:16},subtitle:{color:'white',fontSize:14,marginBottom:12},link:{color:'rgba(255,255,255,0.4)',textDecorationStyle:'solid',textDecorationLine:'underline',fontSize:14,textAlign:'center'}})},890,[6,12,15,271,492,529,650,745]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"LocaleProvider",{enumerable:!0,get:function(){return o}});const t=r(d[1]);function o({direction:o,children:c}){return(0,n().jsx)(t.LocaleDirContext.Provider,{value:o,children:c})}},891,[6,414]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get ExperimentalStack(){return c},get default(){return o}});const n=u(r(d[1]));function u(t){return t&&t.__esModule?t:{default:t}}const c=Object.assign(u=>(0,t().jsx)(n.default,{...u}),{Screen:n.default.Screen,Protected:n.default.Protected}),o=c},892,[6,893]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,u){for(var n in u)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(u,n).get})})(e,{get Stack(){return t.default},get default(){return l}});const t=c(r(d[0])),u=r(d[1]),n=r(d[2]);function c(t){return t&&t.__esModule?t:{default:t}}t.default.Screen=u.StackScreen,t.default.Header=u.StackHeader,t.default.Title=u.StackTitle,t.default.Toolbar=n.StackToolbar;const l=t.default},893,[679,714,719]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return t.default}});const t=o((n=r(d[0]),u=e,Object.keys(n).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(u,t)||Object.defineProperty(u,t,{enumerable:!0,get:function(){return n[t]}})}),n));var n,u;function o(t){return t&&t.__esModule?t:{default:t}}},894,[893]);
__d(function(g,r,i,a,m,e,d){"use strict";var t,n;Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get useIsPreview(){return s.useIsPreview},get usePreventZoomTransitionDismissal(){return o.usePreventZoomTransitionDismissal}}),t=r(d[0]),n=e,Object.keys(t).forEach(function(o){"default"===o||Object.prototype.hasOwnProperty.call(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:function(){return t[o]}})});const o=r(d[1]),s=r(d[2])},895,[492,896,405]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(n){}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"usePreventZoomTransitionDismissal",{enumerable:!0,get:function(){return n}})},896,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"Color",{enumerable:!0,get:function(){return y}});r(d[0]);function t(t,n){return Object.keys(t).forEach(function(u){"default"===u||Object.prototype.hasOwnProperty.call(n,u)||Object.defineProperty(n,u,{enumerable:!0,get:function(){return t[u]}})}),t}t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e),t(r(d[5]),e);const n=new Proxy({},{get:(t,n)=>null}),u=new Proxy({},{get:(t,n)=>null}),o=new Proxy({},{get:(t,n)=>null}),l=new Proxy({},{get:(t,n)=>null}),c=new Proxy({get attr(){return u},get material(){return o},get dynamic(){return l}},{get:(t,n)=>n in t?t[n]:null}),y={get ios(){return n},get android(){return c}}},897,[898,899,900,901,902,903]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return null}function n(t){return null}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get Material3Color(){return n},get Material3DynamicColor(){return t}})},898,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},899,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},900,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},901,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},902,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},903,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})});
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
(0,t.registerVersion)("firebase","13.4.0",'app')},904,[905]);
__d(function(g,r,_i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return n.FirebaseError}}),Object.defineProperty(_e,"SDK_VERSION",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"_DEFAULT_ENTRY_NAME",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"_addComponent",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"_addOrOverwriteComponent",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"_apps",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"_clearComponents",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"_components",{enumerable:!0,get:function(){return J}}),Object.defineProperty(_e,"_getProvider",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(_e,"_isFirebaseApp",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"_isFirebaseServerApp",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"_isFirebaseServerAppSettings",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"_registerComponent",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"_removeServiceInstance",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"_serverApps",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"_setTrustedScriptSrc",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"deleteApp",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"getApp",{enumerable:!0,get:function(){return pe}}),Object.defineProperty(_e,"getApps",{enumerable:!0,get:function(){return le}}),Object.defineProperty(_e,"initializeApp",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"initializeServerApp",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"onLog",{enumerable:!0,get:function(){return he}}),Object.defineProperty(_e,"registerVersion",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"setLogLevel",{enumerable:!0,get:function(){return de}});var e=r(d[0]),t=r(d[1]),n=r(d[2]),i=r(d[3]);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class o{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(s(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(' ')}}function s(e){const t=e.getComponent();return"VERSION"===t?.type}const c="@firebase/app",p="0.16.7",l=new t.Logger('@firebase/app'),f="@firebase/app-compat",u="@firebase/analytics-compat",h="@firebase/analytics",b="@firebase/app-check-compat",w="@firebase/app-check",y="@firebase/auth",v="@firebase/auth-compat",C="@firebase/crashlytics",_="@firebase/database",D="@firebase/data-connect",O="@firebase/database-compat",P="@firebase/functions",E="@firebase/functions-compat",S="@firebase/installations",j="@firebase/installations-compat",A="@firebase/messaging",I="@firebase/messaging-compat",k="@firebase/performance",$="@firebase/performance-compat",F="@firebase/remote-config",N="@firebase/remote-config-compat",T="@firebase/storage",R="@firebase/storage-compat",x="@firebase/firestore",B="@firebase/ai",L="@firebase/firestore-compat",z="firebase",H='[DEFAULT]',M={[c]:'fire-core',[f]:'fire-core-compat',[h]:'fire-analytics',[u]:'fire-analytics-compat',[w]:'fire-app-check',[b]:'fire-app-check-compat',[y]:'fire-auth',[v]:'fire-auth-compat',[C]:'fire-cls',[_]:'fire-rtdb',[D]:'fire-data-connect',[O]:'fire-rtdb-compat',[P]:'fire-fn',[E]:'fire-fn-compat',[S]:'fire-iid',[j]:'fire-iid-compat',[A]:'fire-fcm',[I]:'fire-fcm-compat',[k]:'fire-perf',[$]:'fire-perf-compat',[F]:'fire-rc',[N]:'fire-rc-compat',[T]:'fire-gcs',[R]:'fire-gcs-compat',[x]:'fire-fst',[L]:'fire-fst-compat',[B]:'fire-vertex','fire-js':'fire-js',[z]:'fire-js-all'},U=new Map,V=new Map,J=new Map;function W(e,t){try{e.container.addComponent(t)}catch(n){l.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function q(e,t){e.container.addOrOverwriteComponent(t)}function K(e){const t=e.name;if(J.has(t))return l.debug(`There were multiple attempts to register component ${t}.`),!1;J.set(t,e);for(const t of U.values())W(t,e);for(const t of V.values())W(t,e);return!0}function Y(e,t){const n=e.container.getProvider('heartbeat').getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function G(e,t,n=H){Y(e,t).clearInstance(n)}function Q(e){return void 0!==e.options}function X(e){return!Q(e)&&('authIdToken'in e||'appCheckToken'in e||'releaseOnDeref'in e||'automaticDataCollectionEnabled'in e)}function Z(e){return null!=e&&void 0!==e.settings}function ee(){J.clear()}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const te={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":'Firebase Server App has been deleted',"no-options":'Need to provide options, when not being deployed to hosting via source.',"invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":'First argument to `onLog` must be null or a function.',"idb-open":'Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.',"idb-get":'Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.',"idb-set":'Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.',"idb-delete":'Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.',"finalization-registry-not-supported":'FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.',"invalid-server-app-environment":'FirebaseServerApp is not for use in browser environments.'},re=new n.ErrorFactory('app','Firebase',te);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class ae{constructor(t,n,i){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new e.Component('app',()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw re.create("app-deleted",{appName:this._name})}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ne(e,t){const i=(0,n.base64Decode)(e.split('.')[1]);if(null===i)return void console.error(`FirebaseServerApp ${t} is invalid: second part could not be parsed.`);if(void 0===JSON.parse(i).exp)return void console.error(`FirebaseServerApp ${t} is invalid: expiration claim could not be parsed`);1e3*JSON.parse(i).exp-(new Date).getTime()<=0&&console.error(`FirebaseServerApp ${t} is invalid: the token has expired.`)}class ie extends ae{constructor(e,t,n,i){const o=void 0===t.automaticDataCollectionEnabled||t.automaticDataCollectionEnabled,s={name:n,automaticDataCollectionEnabled:o};if(void 0!==e.apiKey)super(e,s,i);else{super(e.options,s,i)}this._serverConfig={automaticDataCollectionEnabled:o,...t},this._serverConfig.authIdToken&&ne(this._serverConfig.authIdToken,'authIdToken'),this._serverConfig.appCheckToken&&ne(this._serverConfig.appCheckToken,'appCheckToken'),this._finalizationRegistry=null,'undefined'!=typeof FinalizationRegistry&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,ue(c,p,'serverapp')}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,void 0!==e&&null!==this._finalizationRegistry&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){this.isDeleted||fe(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw re.create("server-app-deleted")}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const oe="13.4.0";function se(t,i={}){let o=t;if('object'!=typeof i){i={name:i}}const s={name:H,automaticDataCollectionEnabled:!0,...i},c=s.name;if('string'!=typeof c||!c)throw re.create("bad-app-name",{appName:String(c)});if(o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const p=U.get(c);if(p){if((0,n.deepEqual)(o,p.options)){if((0,n.deepEqual)(s,p.config))return p;throw re.create("duplicate-app",{appName:c,mismatchedParam:'config',oldValue:JSON.stringify(p.config),newValue:JSON.stringify(s)})}throw re.create("duplicate-app",{appName:c,mismatchedParam:'options',oldValue:JSON.stringify(p.options),newValue:JSON.stringify(o)})}const l=new e.ComponentContainer(c);for(const e of J.values())l.addComponent(e);const f=new ae(o,s,l);return U.set(c,f),f}function ce(t,i={}){if((0,n.isBrowser)()&&!(0,n.isWebWorker)())throw re.create("invalid-server-app-environment");let o,s=i||{};if(t&&(Q(t)?o=t.options:X(t)?s=t:o=t),void 0===s.automaticDataCollectionEnabled&&(s.automaticDataCollectionEnabled=!0),o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const c={...s,...o};void 0!==c.releaseOnDeref&&delete c.releaseOnDeref;if(void 0!==s.releaseOnDeref&&'undefined'==typeof FinalizationRegistry)throw re.create("finalization-registry-not-supported",{});const p=''+(l=JSON.stringify(c),[...l].reduce((e,t)=>Math.imul(31,e)+t.charCodeAt(0)|0,0));var l;const f=V.get(p);if(f)return f.incRefCount(s.releaseOnDeref),f;const u=new e.ComponentContainer(p);for(const e of J.values())u.addComponent(e);const h=new ie(o,s,p,u);return V.set(p,h),h}function pe(e=H){const t=U.get(e);if(!t&&e===H&&(0,n.getDefaultAppConfig)())return se();if(!t)throw re.create("no-app",{appName:e});return t}function le(){return Array.from(U.values())}async function fe(e){let t=!1;const n=e.name;if(U.has(n))t=!0,U.delete(n);else if(V.has(n)){e.decRefCount()<=0&&(V.delete(n),t=!0)}t&&(await Promise.all(e.container.getProviders().map(e=>e.delete())),e.isDeleted=!0)}function ue(t,n,i){let o=M[t]??t;i&&(o+=`-${i}`);const s=o.match(/\s|\//),c=n.match(/\s|\//);if(s||c){const e=[`Unable to register library "${o}" with version "${n}":`];return s&&e.push(`library name "${o}" contains illegal characters (whitespace or "/")`),s&&c&&e.push('and'),c&&e.push(`version name "${n}" contains illegal characters (whitespace or "/")`),void l.warn(e.join(' '))}K(new e.Component(`${o}-version`,()=>({library:o,version:n}),"VERSION"))}function he(e,n){if(null!==e&&'function'!=typeof e)throw re.create("invalid-log-argument");(0,t.setUserLogHandler)(e,n)}function de(e){(0,t.setLogLevel)(e)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const be='firebase-heartbeat-store';let ge=null;function me(){return ge||(ge=(0,i.openDB)("firebase-heartbeat-database",1,{upgrade:(e,t)=>{if(0===t)try{e.createObjectStore(be)}catch(e){console.warn(e)}}}).catch(e=>{throw re.create("idb-open",{originalErrorMessage:e.message})})),ge}async function we(e){try{const t=(await me()).transaction(be),n=await t.objectStore(be).get(ve(e));return await t.done,n}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-get",{originalErrorMessage:e?.message});l.warn(t.message)}}}async function ye(e,t){try{const n=(await me()).transaction(be,'readwrite'),i=n.objectStore(be);await i.put(t,ve(e)),await n.done}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-set",{originalErrorMessage:e?.message});l.warn(t.message)}}}function ve(e){return`${e.name}!${e.options.appId}`}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ce{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider('app').getImmediate();this._storage=new Pe(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{const e=this.container.getProvider('platform-logger').getImmediate().getPlatformInfoString(),t=De();if(null==this._heartbeatsCache?.heartbeats&&(this._heartbeatsCache=await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats))return;if(this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>30){const e=Se(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){l.warn(e)}}async getHeartbeatsHeader(){try{if(null===this._heartbeatsCache&&await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats||0===this._heartbeatsCache.heartbeats.length)return'';const e=De(),{heartbeatsToSend:t,unsentEntries:i}=Oe(this._heartbeatsCache.heartbeats),o=(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return l.warn(e),''}}}function De(){return(new Date).toISOString().substring(0,10)}function Oe(e,t=1024){const n=[];let i=e.slice();for(const o of e){const e=n.find(e=>e.agent===o.agent);if(e){if(e.dates.push(o.date),Ee(n)>t){e.dates.pop();break}}else if(n.push({agent:o.agent,dates:[o.date]}),Ee(n)>t){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}class Pe{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return!!(0,n.isIndexedDBAvailable)()&&(0,n.validateIndexedDBOpenable)().then(()=>!0).catch(()=>!1)}async read(){if(await this._canUseIndexedDBPromise){const e=await we(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}}function Ee(e){return(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:e})).length}function Se(e){if(0===e.length)return-1;let t=0,n=e[0].date;for(let i=1;i<e.length;i++)e[i].date<n&&(n=e[i].date,t=i);return t}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const je='firebase-js-sdk-policy',Ae=['https://www.googletagmanager.com/gtag/js','https://apis.google.com/js/api.js','https://www.google.com/recaptcha/api.js','https://www.google.com/recaptcha/enterprise.js'];let Ie,ke=!1;function $e(e){if(!Ae.some(t=>e.startsWith(t)&&(e.length===t.length||'?'===e.charAt(t.length))))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function Fe(){if(void 0===Ie){Ie=null;const e='undefined'!=typeof window?window.trustedTypes:void 0;if(e?.createPolicy)try{Ie=e.createPolicy(je,{createScriptURL:$e})}catch{ke=!0}}return Ie}function Ne(e,t){$e(t);const n=Fe();if(n)e.src=n.createScriptURL(t);else try{e.src=t}catch(e){throw ke&&l.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${je}" Trusted Types policy. To fix this, add "${je}" to the trusted-types directive of the page's Content-Security-Policy.`),e}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var Te;Te='',K(new e.Component('platform-logger',e=>new o(e),"PRIVATE")),K(new e.Component('heartbeat',e=>new Ce(e),"PRIVATE")),ue(c,p,Te),ue(c,p,'esm2020'),ue('fire-js','')},905,[906,909,907,910]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Component",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"ComponentContainer",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"Provider",{enumerable:!0,get:function(){return s}});var e=r(d[0]);class t{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const n='[DEFAULT]';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class s{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const t=new e.Deferred;if(this.instancesDeferred.set(n,t),this.isInitialized(n)||this.shouldAutoInitialize())try{const e=this.getOrInitializeService({instanceIdentifier:n});e&&t.resolve(e)}catch(e){}}return this.instancesDeferred.get(n).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(!this.isInitialized(t)&&!this.shouldAutoInitialize()){if(n)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:t})}catch(e){if(n)return null;throw e}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(o(e))try{this.getOrInitializeService({instanceIdentifier:n})}catch(e){}for(const[e,t]of this.instancesDeferred.entries()){const n=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:n});t.resolve(e)}catch(e){}}}}clearInstance(e=n){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>'INTERNAL'in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>'_delete'in e).map(e=>e._delete())])}isComponentSet(){return null!=this.component}isInitialized(e=n){return this.instances.has(e)}getOptions(e=n){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[e,t]of this.instancesDeferred.entries()){n===this.normalizeInstanceIdentifier(e)&&t.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const o=this.instances.get(n);return o&&e(o,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:(o=e,o===n?void 0:o),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}var o;return s||null}normalizeInstanceIdentifier(e=n){return this.component?this.component.multipleInstances?e:n:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}function o(e){return"EAGER"===e.instantiationMode}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class c{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new s(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}},906,[907]);
__d(function(g,r,_i,_a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"CONSTANTS",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"DecodeBase64StringError",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"Deferred",{enumerable:!0,get:function(){return v}}),Object.defineProperty(_e,"ErrorFactory",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return z}}),Object.defineProperty(_e,"MAX_VALUE_MILLIS",{enumerable:!0,get:function(){return Ae}}),Object.defineProperty(_e,"RANDOM_FACTOR",{enumerable:!0,get:function(){return we}}),Object.defineProperty(_e,"Sha1",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"areCookiesEnabled",{enumerable:!0,get:function(){return $}}),Object.defineProperty(_e,"assert",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"assertionError",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"async",{enumerable:!0,get:function(){return de}}),Object.defineProperty(_e,"base64",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"base64Decode",{enumerable:!0,get:function(){return l}}),Object.defineProperty(_e,"base64Encode",{enumerable:!0,get:function(){return a}}),Object.defineProperty(_e,"base64urlEncodeWithoutPadding",{enumerable:!0,get:function(){return f}}),Object.defineProperty(_e,"calculateBackoffMillis",{enumerable:!0,get:function(){return Ce}}),Object.defineProperty(_e,"contains",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"createMockUserToken",{enumerable:!0,get:function(){return A}}),Object.defineProperty(_e,"createSubscribe",{enumerable:!0,get:function(){return le}}),Object.defineProperty(_e,"decode",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"deepCopy",{enumerable:!0,get:function(){return h}}),Object.defineProperty(_e,"deepEqual",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"deepExtend",{enumerable:!0,get:function(){return d}}),Object.defineProperty(_e,"errorPrefix",{enumerable:!0,get:function(){return ye}}),Object.defineProperty(_e,"extractQuerystring",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(_e,"generateSHA256Hash",{enumerable:!0,get:function(){return Be}}),Object.defineProperty(_e,"getDefaultAppConfig",{enumerable:!0,get:function(){return S}}),Object.defineProperty(_e,"getDefaultEmulatorHost",{enumerable:!0,get:function(){return j}}),Object.defineProperty(_e,"getDefaultEmulatorHostnameAndPort",{enumerable:!0,get:function(){return E}}),Object.defineProperty(_e,"getDefaults",{enumerable:!0,get:function(){return _}}),Object.defineProperty(_e,"getExperimentalSetting",{enumerable:!0,get:function(){return P}}),Object.defineProperty(_e,"getGlobal",{enumerable:!0,get:function(){return p}}),Object.defineProperty(_e,"getModularInstance",{enumerable:!0,get:function(){return ke}}),Object.defineProperty(_e,"getUA",{enumerable:!0,get:function(){return w}}),Object.defineProperty(_e,"isAdmin",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"isBrowser",{enumerable:!0,get:function(){return T}}),Object.defineProperty(_e,"isBrowserExtension",{enumerable:!0,get:function(){return M}}),Object.defineProperty(_e,"isCloudWorkstation",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"isCloudflareWorker",{enumerable:!0,get:function(){return N}}),Object.defineProperty(_e,"isElectron",{enumerable:!0,get:function(){return x}}),Object.defineProperty(_e,"isEmpty",{enumerable:!0,get:function(){return re}}),Object.defineProperty(_e,"isIE",{enumerable:!0,get:function(){return I}}),Object.defineProperty(_e,"isIndexedDBAvailable",{enumerable:!0,get:function(){return F}}),Object.defineProperty(_e,"isMobileCordova",{enumerable:!0,get:function(){return C}}),Object.defineProperty(_e,"isNode",{enumerable:!0,get:function(){return D}}),Object.defineProperty(_e,"isNodeSdk",{enumerable:!0,get:function(){return L}}),Object.defineProperty(_e,"isReactNative",{enumerable:!0,get:function(){return B}}),Object.defineProperty(_e,"isSafari",{enumerable:!0,get:function(){return R}}),Object.defineProperty(_e,"isSafariOrWebkit",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"isUWP",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"isValidFormat",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(_e,"isValidTimestamp",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"isWebWorker",{enumerable:!0,get:function(){return k}}),Object.defineProperty(_e,"issuedAtTime",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"jsonEval",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"map",{enumerable:!0,get:function(){return ne}}),Object.defineProperty(_e,"ordinal",{enumerable:!0,get:function(){return De}}),Object.defineProperty(_e,"pingServer",{enumerable:!0,get:function(){return Me}}),Object.defineProperty(_e,"promiseWithTimeout",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"querystring",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"querystringDecode",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"safeGet",{enumerable:!0,get:function(){return te}}),Object.defineProperty(_e,"stringLength",{enumerable:!0,get:function(){return Se}}),Object.defineProperty(_e,"stringToByteArray",{enumerable:!0,get:function(){return Ee}}),Object.defineProperty(_e,"stringify",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"validateArgCount",{enumerable:!0,get:function(){return ge}}),Object.defineProperty(_e,"validateCallback",{enumerable:!0,get:function(){return Oe}}),Object.defineProperty(_e,"validateContextObject",{enumerable:!0,get:function(){return je}}),Object.defineProperty(_e,"validateIndexedDBOpenable",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"validateNamespace",{enumerable:!0,get:function(){return me}});var e=r(_d[0]);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const t={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:'${JSCORE_VERSION}'},n=function(e,t){if(!e)throw o(t)},o=function(e){return new Error('Firebase Database ('+t.SDK_VERSION+') INTERNAL ASSERT FAILED: '+e)},i=function(e){const t=[];let n=0;for(let o=0;o<e.length;o++){let i=e.charCodeAt(o);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296==(64512&i)&&o+1<e.length&&56320==(64512&e.charCodeAt(o+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++o)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128)}return t},s=function(e){const t=[];let n=0,o=0;for(;n<e.length;){const i=e[n++];if(i<128)t[o++]=String.fromCharCode(i);else if(i>191&&i<224){const s=e[n++];t[o++]=String.fromCharCode((31&i)<<6|63&s)}else if(i>239&&i<365){const s=((7&i)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[o++]=String.fromCharCode(55296+(s>>10)),t[o++]=String.fromCharCode(56320+(1023&s))}else{const s=e[n++],c=e[n++];t[o++]=String.fromCharCode((15&i)<<12|(63&s)<<6|63&c)}}return t.join('')},c={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+'+/='},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+'-_.'},HAS_NATIVE_SUPPORT:'function'==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error('encodeByteArray takes an array as a parameter');this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,o=[];for(let t=0;t<e.length;t+=3){const i=e[t],s=t+1<e.length,c=s?e[t+1]:0,u=t+2<e.length,a=u?e[t+2]:0,f=i>>2,l=(3&i)<<4|c>>4;let h=(15&c)<<2|a>>6,d=63&a;u||(d=64,s||(h=64)),o.push(n[f],n[l],n[h],n[d])}return o.join('')},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(i(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):s(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,o=[];for(let t=0;t<e.length;){const i=n[e.charAt(t++)],s=t<e.length?n[e.charAt(t)]:0;++t;const c=t<e.length?n[e.charAt(t)]:64;++t;const a=t<e.length?n[e.charAt(t)]:64;if(++t,null==i||null==s||null==c||null==a)throw new u;const f=i<<2|s>>4;if(o.push(f),64!==c){const e=s<<4&240|c>>2;if(o.push(e),64!==a){const e=c<<6&192|a;o.push(e)}}}return o},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class u extends Error{constructor(){super(...arguments),this.name='DecodeBase64StringError'}}const a=function(e){const t=i(e);return c.encodeByteArray(t,!0)},f=function(e){return a(e).replace(/\./g,'')},l=function(e){try{return c.decodeString(e,!0)}catch(e){console.error('base64Decode failed: ',e)}return null};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function h(e){return d(void 0,e)}function d(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&b(n)&&(e[n]=d(e[n],t[n]));return e}function b(e){return'__proto__'!==e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function p(){if('undefined'!=typeof self)return self;if('undefined'!=typeof window)return window;if(void 0!==g)return g;throw new Error('Unable to locate global object.')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const y=()=>{if('undefined'==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0},O=()=>{if('undefined'==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(e){return}const t=e&&l(e[1]);return t&&JSON.parse(t)},_=()=>{try{return(0,e.getDefaultsFromPostinstall)()||p().__FIREBASE_DEFAULTS__||y()||O()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},j=e=>_()?.emulatorHosts?.[e],E=e=>{const t=j(e);if(!t)return;const n=t.lastIndexOf(':');if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const o=parseInt(t.substring(n+1),10);return'['===t[0]?[t.substring(1,n-1),o]:[t.substring(0,n),o]},S=()=>_()?.config,P=e=>_()?.[`_${e}`];
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class v{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),'function'==typeof e&&(this.promise.catch(()=>{}),1===e.length?e(t):e(t,n))}}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function A(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||'demo-project',o=e.iat||0,i=e.sub||e.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const s={iss:`https://securetoken.google.com/${n}`,aud:n,iat:o,exp:o+3600,auth_time:o,sub:i,user_id:i,firebase:{sign_in_provider:'custom',identities:{}},...e};return[f(JSON.stringify({alg:'none',type:'JWT'})),f(JSON.stringify(s)),''].join('.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function w(){return'undefined'!=typeof navigator&&'string'==typeof navigator.userAgent?navigator.userAgent:''}function C(){return'undefined'!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(w())}function D(){const e=_()?.forceEnvironment;if('node'===e)return!0;if('browser'===e)return!1;try{return'[object process]'===Object.prototype.toString.call(g.process)}catch(e){return!1}}function T(){return'undefined'!=typeof window||k()}function k(){return'undefined'!=typeof WorkerGlobalScope&&'undefined'!=typeof self&&self instanceof WorkerGlobalScope}function N(){return'undefined'!=typeof navigator&&'Cloudflare-Workers'===navigator.userAgent}function M(){const e='object'==typeof chrome?chrome.runtime:'object'==typeof browser?browser.runtime:void 0;return'object'==typeof e&&void 0!==e.id}function B(){return'object'==typeof navigator&&'ReactNative'===navigator.product}function x(){return w().indexOf('Electron/')>=0}function I(){const e=w();return e.indexOf('MSIE ')>=0||e.indexOf('Trident/')>=0}function W(){return w().indexOf('MSAppHost/')>=0}function L(){return!0===t.NODE_CLIENT||!0===t.NODE_ADMIN}function R(){return!D()&&!!navigator.userAgent&&navigator.userAgent.includes('Safari')&&!navigator.userAgent.includes('Chrome')}function U(){return!D()&&!!navigator.userAgent&&(navigator.userAgent.includes('Safari')||navigator.userAgent.includes('WebKit'))&&!navigator.userAgent.includes('Chrome')}function F(){try{return'object'==typeof indexedDB}catch(e){return!1}}function V(){return new Promise((e,t)=>{try{let n=!0;const o='validate-browser-context-for-indexeddb-analytics-module',i=self.indexedDB.open(o);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(o),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||'')}}catch(e){t(e)}})}function $(){return!('undefined'==typeof navigator||!navigator.cookieEnabled)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class z extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name="FirebaseError",Object.setPrototypeOf(this,z.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,H.prototype.create)}}class H{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},o=`${this.service}/${e}`,i=this.errors[e],s=i?J(i,n):'Error',c=`${this.serviceName}: ${s} (${o}).`;return new z(o,c,n)}}function J(e,t){try{let n=0,o='';for(;n<e.length;){const i=e.indexOf('{$',n);if(-1===i){o+=e.substring(n);break}const s=e.indexOf('}',i+2);if(-1===s){o+=e.substring(n);break}const c=e.substring(i+2,s),u=t[c];o+=e.substring(n,i)+(null!=u?String(u):`<${c}?>`),n=s+1}return o}catch(t){return e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function G(e){return JSON.parse(e)}function q(e){return JSON.stringify(e)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const K=function(e){let t={},n={},o={},i='';try{const s=e.split('.');t=G(l(s[0])||''),n=G(l(s[1])||''),i=s[2],o=n.d||{},delete n.d}catch(e){}return{header:t,claims:n,data:o,signature:i}},Q=function(e){const t=K(e).claims,n=Math.floor((new Date).getTime()/1e3);let o=0,i=0;return'object'==typeof t&&(t.hasOwnProperty('nbf')?o=t.nbf:t.hasOwnProperty('iat')&&(o=t.iat),i=t.hasOwnProperty('exp')?t.exp:o+86400),!!n&&!!o&&!!i&&n>=o&&n<=i},X=function(e){const t=K(e).claims;return'object'==typeof t&&t.hasOwnProperty('iat')?t.iat:null},Y=function(e){const t=K(e).claims;return!!t&&'object'==typeof t&&t.hasOwnProperty('iat')},Z=function(e){const t=K(e).claims;return'object'==typeof t&&!0===t.admin};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function ee(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function te(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function re(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function ne(e,t,n){const o={};for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(o[i]=t.call(n,e[i],i,e));return o}function oe(e,t){if(e===t)return!0;const n=Object.keys(e),o=Object.keys(t);for(const i of n){if(!o.includes(i))return!1;const n=e[i],s=t[i];if(ie(n)&&ie(s)){if(!oe(n,s))return!1}else if(n!==s)return!1}for(const e of o)if(!n.includes(e))return!1;return!0}function ie(e){return null!==e&&'object'==typeof e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function se(e,t=2e3){const n=new v;return setTimeout(()=>n.reject('timeout!'),t),e.then(n.resolve,n.reject),n.promise}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ce(e){const t=[];for(const[n,o]of Object.entries(e))Array.isArray(o)?o.forEach(e=>{t.push(encodeURIComponent(n)+'='+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+'='+encodeURIComponent(o));return t.length?'&'+t.join('&'):''}function ue(e){const t={};return e.replace(/^\?/,'').split('&').forEach(e=>{if(e){const[n,o]=e.split('=');t[decodeURIComponent(n)]=decodeURIComponent(o)}}),t}function ae(e){const t=e.indexOf('?');if(!t)return'';const n=e.indexOf('#',t);return e.substring(t,n>0?n:void 0)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fe{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const n=this.W_;if('string'==typeof e)for(let o=0;o<16;o++)n[o]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let o=0;o<16;o++)n[o]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){const t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=4294967295&(t<<1|t>>>31)}let o,i,s=this.chain_[0],c=this.chain_[1],u=this.chain_[2],a=this.chain_[3],f=this.chain_[4];for(let e=0;e<80;e++){e<40?e<20?(o=a^c&(u^a),i=1518500249):(o=c^u^a,i=1859775393):e<60?(o=c&u|a&(c|u),i=2400959708):(o=c^u^a,i=3395469782);const t=(s<<5|s>>>27)+o+f+i+n[e]&4294967295;f=a,a=u,u=4294967295&(c<<30|c>>>2),c=s,s=t}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+c&4294967295,this.chain_[2]=this.chain_[2]+u&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+f&4294967295}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let o=0;const i=this.buf_;let s=this.inbuf_;for(;o<t;){if(0===s)for(;o<=n;)this.compress_(e,o),o+=this.blockSize;if('string'==typeof e){for(;o<t;)if(i[s]=e.charCodeAt(o),++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}else for(;o<t;)if(i[s]=e[o],++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}this.inbuf_=s,this.total_+=t}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let o=24;o>=0;o-=8)e[n]=this.chain_[t]>>o&255,++n;return e}}function le(e,t){const n=new he(e,t);return n.subscribe.bind(n)}class he{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(e=>{this.error(e)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let o;if(void 0===e&&void 0===t&&void 0===n)throw new Error('Missing Observer.');o=be(e,['next','error','complete'])?e:{next:e,error:t,complete:n},void 0===o.next&&(o.next=pe),void 0===o.error&&(o.error=pe),void 0===o.complete&&(o.complete=pe);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch(e){}}),this.observers.push(o),i}unsubscribeOne(e){void 0!==this.observers&&void 0!==this.observers[e]&&(delete this.observers[e],this.observerCount-=1,0===this.observerCount&&void 0!==this.onNoObservers&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(void 0!==this.observers&&void 0!==this.observers[e])try{t(this.observers[e])}catch(e){'undefined'!=typeof console&&console.error&&console.error(e)}})}close(e){this.finalized||(this.finalized=!0,void 0!==e&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function de(e,t){return(...n)=>{Promise.resolve(!0).then(()=>{e(...n)}).catch(e=>{t&&t(e)})}}function be(e,t){if('object'!=typeof e||null===e)return!1;for(const n of t)if(n in e&&'function'==typeof e[n])return!0;return!1}function pe(){}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ge=function(e,t,n,o){let i;if(o<t?i='at least '+t:o>n&&(i=0===n?'none':'no more than '+n),i){throw new Error(e+' failed: Was called with '+o+(1===o?' argument.':' arguments.')+' Expects '+i+'.')}};function ye(e,t){return`${e} failed: ${t} argument `}function me(e,t,n){if((!n||t)&&'string'!=typeof t)throw new Error(ye(e,'namespace')+'must be a valid firebase namespace.')}function Oe(e,t,n,o){if((!o||n)&&'function'!=typeof n)throw new Error(ye(e,t)+'must be a valid function.')}function je(e,t,n,o){if((!o||n)&&('object'!=typeof n||null===n))throw new Error(ye(e,t)+'must be a valid context object.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Ee=function(e){const t=[];let o=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);if(s>=55296&&s<=56319){const t=s-55296;i++,n(i<e.length,'Surrogate pair missing trail surrogate.');s=65536+(t<<10)+(e.charCodeAt(i)-56320)}s<128?t[o++]=s:s<2048?(t[o++]=s>>6|192,t[o++]=63&s|128):s<65536?(t[o++]=s>>12|224,t[o++]=s>>6&63|128,t[o++]=63&s|128):(t[o++]=s>>18|240,t[o++]=s>>12&63|128,t[o++]=s>>6&63|128,t[o++]=63&s|128)}return t},Se=function(e){let t=0;for(let n=0;n<e.length;n++){const o=e.charCodeAt(n);o<128?t++:o<2048?t+=2:o>=55296&&o<=56319?(t+=4,n++):t+=3}return t},Pe=1e3,ve=2,Ae=144e5,we=.5;function Ce(e,t=Pe,n=ve){const o=t*Math.pow(n,e),i=Math.round(we*o*(Math.random()-.5)*2);return Math.min(Ae,o+i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function De(e){return Number.isFinite(e)?e+Te(e):`${e}`}function Te(e){const t=(e=Math.abs(e))%100;if(t>=10&&t<=20)return'th';const n=e%10;return 1===n?'st':2===n?'nd':3===n?'rd':'th'}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ke(e){return e&&e._delegate?e._delegate:e}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ne(e){try{return(e.startsWith('http://')||e.startsWith('https://')?new URL(e).hostname:e).endsWith('.cloudworkstations.dev')}catch{return!1}}async function Me(e){return(await fetch(e,{credentials:'include'})).ok}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Be(e){const t=(new TextEncoder).encode(e),n=await crypto.subtle.digest('SHA-256',t);return Array.from(new Uint8Array(n)).map(e=>e.toString(16).padStart(2,'0')).join('')}},907,[908]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"getDefaultsFromPostinstall",{enumerable:!0,get:function(){return t}});const t=()=>{}},908,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"LogLevel",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"Logger",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"setLogLevel",{enumerable:!0,get:function(){return L}}),Object.defineProperty(e,"setUserLogHandler",{enumerable:!0,get:function(){return f}});
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const t=[];var n;!(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(n||(n={}));const o={debug:n.DEBUG,verbose:n.VERBOSE,info:n.INFO,warn:n.WARN,error:n.ERROR,silent:n.SILENT},l=n.INFO,s={[n.DEBUG]:'log',[n.VERBOSE]:'log',[n.INFO]:'info',[n.WARN]:'warn',[n.ERROR]:'error'},u=(t,n,...o)=>{if(n<t.logLevel)return;const l=(new Date).toISOString(),u=s[n];if(!u)throw new Error(`Attempted to log a message with an invalid logType (value: ${n})`);console[u](`[${l}]  ${t.name}:`,...o)};class h{constructor(n){this.name=n,this._logLevel=l,this._logHandler=u,this._userLogHandler=null,t.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in n))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel='string'==typeof t?o[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if('function'!=typeof t)throw new TypeError('Value assigned to `logHandler` must be a function');this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,n.DEBUG,...t),this._logHandler(this,n.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,n.VERBOSE,...t),this._logHandler(this,n.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,n.INFO,...t),this._logHandler(this,n.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,n.WARN,...t),this._logHandler(this,n.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,n.ERROR,...t),this._logHandler(this,n.ERROR,...t)}}function L(n){t.forEach(t=>{t.setLogLevel(n)})}function f(l,s){for(const u of t){let t=null;s&&s.level&&(t=o[s.level]),u.userLogHandler=null===l?null:(o,s,...u)=>{const h=u.map(t=>{if(null==t)return null;if('string'==typeof t)return t;if('number'==typeof t||'boolean'==typeof t)return t.toString();if(t instanceof Error)return t.message;try{return JSON.stringify(t)}catch(t){return null}}).filter(t=>t).join(' ');s>=(t??o.logLevel)&&l({level:n[s].toLowerCase(),message:h,args:u,type:o.name})}}}},909,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"unwrap",{enumerable:!0,get:function(){return n.u}}),Object.defineProperty(e,"wrap",{enumerable:!0,get:function(){return n.w}}),Object.defineProperty(e,"deleteDB",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"openDB",{enumerable:!0,get:function(){return t}});var n=r(d[0]);function t(t,o,{blocked:s,upgrade:c,blocking:u,terminated:l}={}){const f=indexedDB.open(t,o),b=(0,n.w)(f);return c&&f.addEventListener('upgradeneeded',t=>{c((0,n.w)(f.result),t.oldVersion,t.newVersion,(0,n.w)(f.transaction),t)}),s&&f.addEventListener('blocked',n=>s(n.oldVersion,n.newVersion,n)),b.then(n=>{l&&n.addEventListener('close',()=>l()),u&&n.addEventListener('versionchange',n=>u(n.oldVersion,n.newVersion,n))}).catch(()=>{}),b}function o(t,{blocked:o}={}){const s=indexedDB.deleteDatabase(t);return o&&s.addEventListener('blocked',n=>o(n.oldVersion,n)),(0,n.w)(s).then(()=>{})}const s=['get','getKey','getAll','getAllKeys','count'],c=['put','add','delete','clear'],u=new Map;function l(n,t){if(!(n instanceof IDBDatabase)||t in n||'string'!=typeof t)return;if(u.get(t))return u.get(t);const o=t.replace(/FromIndex$/,''),l=t!==o,f=c.includes(o);if(!(o in(l?IDBIndex:IDBObjectStore).prototype)||!f&&!s.includes(o))return;const b=async function(n,...t){const s=this.transaction(n,f?'readwrite':'readonly');let c=s.store;return l&&(c=c.index(t.shift())),(await Promise.all([c[o](...t),f&&s.done]))[0]};return u.set(t,b),b}(0,n.r)(n=>({...n,get:(t,o,s)=>l(t,o)||n.get(t,o,s),has:(t,o)=>!!l(t,o)||n.has(t,o)}))},910,[911]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"a",{enumerable:!0,get:function(){return p}}),Object.defineProperty(e,"i",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"r",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"u",{enumerable:!0,get:function(){return B}}),Object.defineProperty(e,"w",{enumerable:!0,get:function(){return I}});const t=(t,n)=>n.some(n=>t instanceof n);let n,o;const s=new WeakMap,c=new WeakMap,u=new WeakMap,f=new WeakMap,p=new WeakMap;function b(t){const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('success',c),t.removeEventListener('error',u)},c=()=>{n(I(t.result)),s()},u=()=>{o(t.error),s()};t.addEventListener('success',c),t.addEventListener('error',u)});return n.then(n=>{n instanceof IDBCursor&&s.set(n,t)}).catch(()=>{}),p.set(n,t),n}function v(t){if(c.has(t))return;const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('complete',c),t.removeEventListener('error',u),t.removeEventListener('abort',u)},c=()=>{n(),s()},u=()=>{o(t.error||new DOMException('AbortError','AbortError')),s()};t.addEventListener('complete',c),t.addEventListener('error',u),t.addEventListener('abort',u)});c.set(t,n)}let D={get(t,n,o){if(t instanceof IDBTransaction){if('done'===n)return c.get(t);if('objectStoreNames'===n)return t.objectStoreNames||u.get(t);if('store'===n)return o.objectStoreNames[1]?void 0:o.objectStore(o.objectStoreNames[0])}return I(t[n])},set:(t,n,o)=>(t[n]=o,!0),has:(t,n)=>t instanceof IDBTransaction&&('done'===n||'store'===n)||n in t};function l(t){D=t(D)}function y(c){return'function'==typeof c?(f=c)!==IDBDatabase.prototype.transaction||'objectStoreNames'in IDBTransaction.prototype?(o||(o=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])).includes(f)?function(...t){return f.apply(B(this),t),I(s.get(this))}:function(...t){return I(f.apply(B(this),t))}:function(t,...n){const o=f.call(B(this),t,...n);return u.set(o,t.sort?t.sort():[t]),I(o)}:(c instanceof IDBTransaction&&v(c),t(c,n||(n=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]))?new Proxy(c,D):c);var f}function I(t){if(t instanceof IDBRequest)return b(t);if(f.has(t))return f.get(t);const n=y(t);return n!==t&&(f.set(t,n),p.set(n,t)),n}const B=t=>p.get(t)},911,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},912,[913]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ActionCodeOperation",{enumerable:!0,get:function(){return t.A}}),Object.defineProperty(e,"ActionCodeURL",{enumerable:!0,get:function(){return t.a}}),Object.defineProperty(e,"AuthCredential",{enumerable:!0,get:function(){return t.b}}),Object.defineProperty(e,"AuthErrorCodes",{enumerable:!0,get:function(){return t.c}}),Object.defineProperty(e,"EmailAuthCredential",{enumerable:!0,get:function(){return t.E}}),Object.defineProperty(e,"EmailAuthProvider",{enumerable:!0,get:function(){return t.d}}),Object.defineProperty(e,"FacebookAuthProvider",{enumerable:!0,get:function(){return t.F}}),Object.defineProperty(e,"FactorId",{enumerable:!0,get:function(){return t.e}}),Object.defineProperty(e,"GithubAuthProvider",{enumerable:!0,get:function(){return t.G}}),Object.defineProperty(e,"GoogleAuthProvider",{enumerable:!0,get:function(){return t.f}}),Object.defineProperty(e,"OAuthCredential",{enumerable:!0,get:function(){return t.O}}),Object.defineProperty(e,"OAuthProvider",{enumerable:!0,get:function(){return t.g}}),Object.defineProperty(e,"OperationType",{enumerable:!0,get:function(){return t.h}}),Object.defineProperty(e,"PhoneAuthCredential",{enumerable:!0,get:function(){return t.P}}),Object.defineProperty(e,"PhoneAuthProvider",{enumerable:!0,get:function(){return t.i}}),Object.defineProperty(e,"PhoneMultiFactorGenerator",{enumerable:!0,get:function(){return t.j}}),Object.defineProperty(e,"ProviderId",{enumerable:!0,get:function(){return t.k}}),Object.defineProperty(e,"RecaptchaVerifier",{enumerable:!0,get:function(){return t.R}}),Object.defineProperty(e,"SAMLAuthProvider",{enumerable:!0,get:function(){return t.S}}),Object.defineProperty(e,"SignInMethod",{enumerable:!0,get:function(){return t.l}}),Object.defineProperty(e,"TotpMultiFactorGenerator",{enumerable:!0,get:function(){return t.T}}),Object.defineProperty(e,"TotpSecret",{enumerable:!0,get:function(){return t.m}}),Object.defineProperty(e,"TwitterAuthProvider",{enumerable:!0,get:function(){return t.n}}),Object.defineProperty(e,"applyActionCode",{enumerable:!0,get:function(){return t.o}}),Object.defineProperty(e,"beforeAuthStateChanged",{enumerable:!0,get:function(){return t.p}}),Object.defineProperty(e,"browserCookiePersistence",{enumerable:!0,get:function(){return t.q}}),Object.defineProperty(e,"browserLocalPersistence",{enumerable:!0,get:function(){return t.r}}),Object.defineProperty(e,"browserPopupRedirectResolver",{enumerable:!0,get:function(){return t.s}}),Object.defineProperty(e,"browserSessionPersistence",{enumerable:!0,get:function(){return t.t}}),Object.defineProperty(e,"checkActionCode",{enumerable:!0,get:function(){return t.u}}),Object.defineProperty(e,"confirmPasswordReset",{enumerable:!0,get:function(){return t.v}}),Object.defineProperty(e,"connectAuthEmulator",{enumerable:!0,get:function(){return t.w}}),Object.defineProperty(e,"createUserWithEmailAndPassword",{enumerable:!0,get:function(){return t.x}}),Object.defineProperty(e,"debugErrorMap",{enumerable:!0,get:function(){return t.y}}),Object.defineProperty(e,"deleteUser",{enumerable:!0,get:function(){return t.z}}),Object.defineProperty(e,"fetchSignInMethodsForEmail",{enumerable:!0,get:function(){return t.B}}),Object.defineProperty(e,"getAdditionalUserInfo",{enumerable:!0,get:function(){return t.C}}),Object.defineProperty(e,"getAuth",{enumerable:!0,get:function(){return t.D}}),Object.defineProperty(e,"getIdToken",{enumerable:!0,get:function(){return t.H}}),Object.defineProperty(e,"getIdTokenResult",{enumerable:!0,get:function(){return t.I}}),Object.defineProperty(e,"getMultiFactorResolver",{enumerable:!0,get:function(){return t.J}}),Object.defineProperty(e,"getRedirectResult",{enumerable:!0,get:function(){return t.K}}),Object.defineProperty(e,"inMemoryPersistence",{enumerable:!0,get:function(){return t.L}}),Object.defineProperty(e,"indexedDBLocalPersistence",{enumerable:!0,get:function(){return t.M}}),Object.defineProperty(e,"initializeAuth",{enumerable:!0,get:function(){return t.N}}),Object.defineProperty(e,"initializeRecaptchaConfig",{enumerable:!0,get:function(){return t.Q}}),Object.defineProperty(e,"isSignInWithEmailLink",{enumerable:!0,get:function(){return t.U}}),Object.defineProperty(e,"linkWithCredential",{enumerable:!0,get:function(){return t.V}}),Object.defineProperty(e,"linkWithPhoneNumber",{enumerable:!0,get:function(){return t.W}}),Object.defineProperty(e,"linkWithPopup",{enumerable:!0,get:function(){return t.X}}),Object.defineProperty(e,"linkWithRedirect",{enumerable:!0,get:function(){return t.Y}}),Object.defineProperty(e,"multiFactor",{enumerable:!0,get:function(){return t.Z}}),Object.defineProperty(e,"onAuthStateChanged",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(e,"onIdTokenChanged",{enumerable:!0,get:function(){return t.$}}),Object.defineProperty(e,"parseActionCodeURL",{enumerable:!0,get:function(){return t.a0}}),Object.defineProperty(e,"prodErrorMap",{enumerable:!0,get:function(){return t.a1}}),Object.defineProperty(e,"reauthenticateWithCredential",{enumerable:!0,get:function(){return t.a2}}),Object.defineProperty(e,"reauthenticateWithPhoneNumber",{enumerable:!0,get:function(){return t.a3}}),Object.defineProperty(e,"reauthenticateWithPopup",{enumerable:!0,get:function(){return t.a4}}),Object.defineProperty(e,"reauthenticateWithRedirect",{enumerable:!0,get:function(){return t.a5}}),Object.defineProperty(e,"reload",{enumerable:!0,get:function(){return t.a6}}),Object.defineProperty(e,"revokeAccessToken",{enumerable:!0,get:function(){return t.a7}}),Object.defineProperty(e,"sendEmailVerification",{enumerable:!0,get:function(){return t.a8}}),Object.defineProperty(e,"sendPasswordResetEmail",{enumerable:!0,get:function(){return t.a9}}),Object.defineProperty(e,"sendSignInLinkToEmail",{enumerable:!0,get:function(){return t.aa}}),Object.defineProperty(e,"setPersistence",{enumerable:!0,get:function(){return t.ab}}),Object.defineProperty(e,"signInAnonymously",{enumerable:!0,get:function(){return t.ac}}),Object.defineProperty(e,"signInWithCredential",{enumerable:!0,get:function(){return t.ad}}),Object.defineProperty(e,"signInWithCustomToken",{enumerable:!0,get:function(){return t.ae}}),Object.defineProperty(e,"signInWithEmailAndPassword",{enumerable:!0,get:function(){return t.af}}),Object.defineProperty(e,"signInWithEmailLink",{enumerable:!0,get:function(){return t.ag}}),Object.defineProperty(e,"signInWithPhoneNumber",{enumerable:!0,get:function(){return t.ah}}),Object.defineProperty(e,"signInWithPopup",{enumerable:!0,get:function(){return t.ai}}),Object.defineProperty(e,"signInWithRedirect",{enumerable:!0,get:function(){return t.aj}}),Object.defineProperty(e,"signOut",{enumerable:!0,get:function(){return t.ak}}),Object.defineProperty(e,"unlink",{enumerable:!0,get:function(){return t.al}}),Object.defineProperty(e,"updateCurrentUser",{enumerable:!0,get:function(){return t.am}}),Object.defineProperty(e,"updateEmail",{enumerable:!0,get:function(){return t.an}}),Object.defineProperty(e,"updatePassword",{enumerable:!0,get:function(){return t.ao}}),Object.defineProperty(e,"updatePhoneNumber",{enumerable:!0,get:function(){return t.ap}}),Object.defineProperty(e,"updateProfile",{enumerable:!0,get:function(){return t.aq}}),Object.defineProperty(e,"useDeviceLanguage",{enumerable:!0,get:function(){return t.ar}}),Object.defineProperty(e,"validatePassword",{enumerable:!0,get:function(){return t.as}}),Object.defineProperty(e,"verifyBeforeUpdateEmail",{enumerable:!0,get:function(){return t.at}}),Object.defineProperty(e,"verifyPasswordResetCode",{enumerable:!0,get:function(){return t.au}});var t=r(d[0]);r(d[1]),r(d[2]),r(d[3]),r(d[4])},913,[914,905,907,909,906]);
__d(function(e,t,n,r,i,s,o){"use strict";Object.defineProperty(s,'__esModule',{value:!0}),Object.defineProperty(s,"$",{enumerable:!0,get:function(){return Qn}}),Object.defineProperty(s,"A",{enumerable:!0,get:function(){return m}}),Object.defineProperty(s,"B",{enumerable:!0,get:function(){return Dn}}),Object.defineProperty(s,"C",{enumerable:!0,get:function(){return Bn}}),Object.defineProperty(s,"D",{enumerable:!0,get:function(){return Cs}}),Object.defineProperty(s,"E",{enumerable:!0,get:function(){return Rt}}),Object.defineProperty(s,"F",{enumerable:!0,get:function(){return $t}}),Object.defineProperty(s,"G",{enumerable:!0,get:function(){return Jt}}),Object.defineProperty(s,"H",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(s,"I",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(s,"J",{enumerable:!0,get:function(){return cr}}),Object.defineProperty(s,"K",{enumerable:!0,get:function(){return Vi}}),Object.defineProperty(s,"L",{enumerable:!0,get:function(){return Se}}),Object.defineProperty(s,"M",{enumerable:!0,get:function(){return Kr}}),Object.defineProperty(s,"N",{enumerable:!0,get:function(){return dt}}),Object.defineProperty(s,"O",{enumerable:!0,get:function(){return Ct}}),Object.defineProperty(s,"P",{enumerable:!0,get:function(){return Ft}}),Object.defineProperty(s,"Q",{enumerable:!0,get:function(){return Yn}}),Object.defineProperty(s,"R",{enumerable:!0,get:function(){return ri}}),Object.defineProperty(s,"S",{enumerable:!0,get:function(){return Xt}}),Object.defineProperty(s,"T",{enumerable:!0,get:function(){return Ts}}),Object.defineProperty(s,"U",{enumerable:!0,get:function(){return Rn}}),Object.defineProperty(s,"V",{enumerable:!0,get:function(){return pn}}),Object.defineProperty(s,"W",{enumerable:!0,get:function(){return ai}}),Object.defineProperty(s,"X",{enumerable:!0,get:function(){return wi}}),Object.defineProperty(s,"Y",{enumerable:!0,get:function(){return ji}}),Object.defineProperty(s,"Z",{enumerable:!0,get:function(){return fr}}),Object.defineProperty(s,"_",{enumerable:!0,get:function(){return er}}),Object.defineProperty(s,"a",{enumerable:!0,get:function(){return Ht}}),Object.defineProperty(s,"a0",{enumerable:!0,get:function(){return qt}}),Object.defineProperty(s,"a1",{enumerable:!0,get:function(){return _}}),Object.defineProperty(s,"a2",{enumerable:!0,get:function(){return fn}}),Object.defineProperty(s,"a3",{enumerable:!0,get:function(){return ci}}),Object.defineProperty(s,"a4",{enumerable:!0,get:function(){return Ti}}),Object.defineProperty(s,"a5",{enumerable:!0,get:function(){return Mi}}),Object.defineProperty(s,"a6",{enumerable:!0,get:function(){return ge}}),Object.defineProperty(s,"a7",{enumerable:!0,get:function(){return ir}}),Object.defineProperty(s,"a8",{enumerable:!0,get:function(){return Ln}}),Object.defineProperty(s,"a9",{enumerable:!0,get:function(){return wn}}),Object.defineProperty(s,"aA",{enumerable:!0,get:function(){return fs}}),Object.defineProperty(s,"aB",{enumerable:!0,get:function(){return Ve}}),Object.defineProperty(s,"aC",{enumerable:!0,get:function(){return P}}),Object.defineProperty(s,"aD",{enumerable:!0,get:function(){return Ki}}),Object.defineProperty(s,"aE",{enumerable:!0,get:function(){return qi}}),Object.defineProperty(s,"aF",{enumerable:!0,get:function(){return Pe}}),Object.defineProperty(s,"aG",{enumerable:!0,get:function(){return ke}}),Object.defineProperty(s,"aH",{enumerable:!0,get:function(){return xi}}),Object.defineProperty(s,"aI",{enumerable:!0,get:function(){return Ri}}),Object.defineProperty(s,"aJ",{enumerable:!0,get:function(){return Oi}}),Object.defineProperty(s,"aK",{enumerable:!0,get:function(){return $e}}),Object.defineProperty(s,"aL",{enumerable:!0,get:function(){return Ke}}),Object.defineProperty(s,"aM",{enumerable:!0,get:function(){return cs}}),Object.defineProperty(s,"aN",{enumerable:!0,get:function(){return V}}),Object.defineProperty(s,"aO",{enumerable:!0,get:function(){return Yt}}),Object.defineProperty(s,"aP",{enumerable:!0,get:function(){return Ee}}),Object.defineProperty(s,"aQ",{enumerable:!0,get:function(){return Sr}}),Object.defineProperty(s,"aR",{enumerable:!0,get:function(){return qe}}),Object.defineProperty(s,"aa",{enumerable:!0,get:function(){return On}}),Object.defineProperty(s,"ab",{enumerable:!0,get:function(){return Jn}}),Object.defineProperty(s,"ac",{enumerable:!0,get:function(){return nn}}),Object.defineProperty(s,"ad",{enumerable:!0,get:function(){return hn}}),Object.defineProperty(s,"ae",{enumerable:!0,get:function(){return gn}}),Object.defineProperty(s,"af",{enumerable:!0,get:function(){return kn}}),Object.defineProperty(s,"ag",{enumerable:!0,get:function(){return Nn}}),Object.defineProperty(s,"ah",{enumerable:!0,get:function(){return oi}}),Object.defineProperty(s,"ai",{enumerable:!0,get:function(){return vi}}),Object.defineProperty(s,"aj",{enumerable:!0,get:function(){return Di}}),Object.defineProperty(s,"ak",{enumerable:!0,get:function(){return rr}}),Object.defineProperty(s,"al",{enumerable:!0,get:function(){return an}}),Object.defineProperty(s,"am",{enumerable:!0,get:function(){return nr}}),Object.defineProperty(s,"an",{enumerable:!0,get:function(){return Fn}}),Object.defineProperty(s,"ao",{enumerable:!0,get:function(){return Vn}}),Object.defineProperty(s,"ap",{enumerable:!0,get:function(){return di}}),Object.defineProperty(s,"aq",{enumerable:!0,get:function(){return jn}}),Object.defineProperty(s,"ar",{enumerable:!0,get:function(){return tr}}),Object.defineProperty(s,"as",{enumerable:!0,get:function(){return Xn}}),Object.defineProperty(s,"at",{enumerable:!0,get:function(){return Mn}}),Object.defineProperty(s,"au",{enumerable:!0,get:function(){return An}}),Object.defineProperty(s,"av",{enumerable:!0,get:function(){return R}}),Object.defineProperty(s,"aw",{enumerable:!0,get:function(){return C}}),Object.defineProperty(s,"ax",{enumerable:!0,get:function(){return Fe}}),Object.defineProperty(s,"ay",{enumerable:!0,get:function(){return Me}}),Object.defineProperty(s,"az",{enumerable:!0,get:function(){return b}}),Object.defineProperty(s,"b",{enumerable:!0,get:function(){return It}}),Object.defineProperty(s,"c",{enumerable:!0,get:function(){return v}}),Object.defineProperty(s,"d",{enumerable:!0,get:function(){return Wt}}),Object.defineProperty(s,"e",{enumerable:!0,get:function(){return l}}),Object.defineProperty(s,"f",{enumerable:!0,get:function(){return Bt}}),Object.defineProperty(s,"g",{enumerable:!0,get:function(){return Kt}}),Object.defineProperty(s,"h",{enumerable:!0,get:function(){return f}}),Object.defineProperty(s,"i",{enumerable:!0,get:function(){return hi}}),Object.defineProperty(s,"j",{enumerable:!0,get:function(){return vs}}),Object.defineProperty(s,"k",{enumerable:!0,get:function(){return h}}),Object.defineProperty(s,"l",{enumerable:!0,get:function(){return p}}),Object.defineProperty(s,"m",{enumerable:!0,get:function(){return Es}}),Object.defineProperty(s,"n",{enumerable:!0,get:function(){return Qt}}),Object.defineProperty(s,"o",{enumerable:!0,get:function(){return bn}}),Object.defineProperty(s,"p",{enumerable:!0,get:function(){return Zn}}),Object.defineProperty(s,"q",{enumerable:!0,get:function(){return wr}}),Object.defineProperty(s,"r",{enumerable:!0,get:function(){return _r}}),Object.defineProperty(s,"s",{enumerable:!0,get:function(){return Is}}),Object.defineProperty(s,"t",{enumerable:!0,get:function(){return br}}),Object.defineProperty(s,"u",{enumerable:!0,get:function(){return Pn}}),Object.defineProperty(s,"v",{enumerable:!0,get:function(){return En}}),Object.defineProperty(s,"w",{enumerable:!0,get:function(){return ht}}),Object.defineProperty(s,"x",{enumerable:!0,get:function(){return Sn}}),Object.defineProperty(s,"y",{enumerable:!0,get:function(){return I}}),Object.defineProperty(s,"z",{enumerable:!0,get:function(){return sr}});var a=t(o[0]),c=t(o[1]),u=t(o[2]),d=t(o[3]);
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const l={PHONE:'phone',TOTP:'totp'},h={FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PASSWORD:'password',PHONE:'phone',TWITTER:'twitter.com'},p={EMAIL_LINK:'emailLink',EMAIL_PASSWORD:'password',FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PHONE:'phone',TWITTER:'twitter.com'},f={LINK:'link',REAUTHENTICATE:'reauthenticate',SIGN_IN:'signIn'},m={EMAIL_SIGNIN:'EMAIL_SIGNIN',PASSWORD_RESET:'PASSWORD_RESET',RECOVER_EMAIL:'RECOVER_EMAIL',REVERT_SECOND_FACTOR_ADDITION:'REVERT_SECOND_FACTOR_ADDITION',VERIFY_AND_CHANGE_EMAIL:'VERIFY_AND_CHANGE_EMAIL',VERIFY_EMAIL:'VERIFY_EMAIL'};function g(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const I=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(){return{"admin-restricted-operation":'This operation is restricted to administrators only.',"argument-error":'',"app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":'Cordova framework is not ready.',"cors-unsupported":'This browser is not supported.',"credential-already-in-use":'This credential is already associated with a different user account.',"custom-token-mismatch":'The custom token corresponds to a different audience.',"requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":'Multi-factor users must always have a verified email.',"email-already-in-use":'The email address is already in use by another account.',"emulator-config-failed":"Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling \"connectAuthEmulator()\" sooner.","expired-action-code":'The action code has expired.',"cancelled-popup-request":'This operation has been cancelled due to another conflicting popup being opened.',"internal-error":'An internal AuthError has occurred.',"invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":'The mobile app identifier is not registered for the current project.',"invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":'An internal AuthError has occurred.',"invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":'The continue URL provided in the request is invalid.',"invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":'The custom token format is incorrect. Please check the documentation.',"invalid-dynamic-link-domain":'The provided dynamic link domain is not configured or authorized for the current project.',"invalid-email":'The email address is badly formatted.',"invalid-emulator-scheme":'Emulator URL must start with a valid scheme (http:// or https://).',"invalid-api-key":'Your API key is invalid, please check you have copied it correctly.',"invalid-cert-hash":'The SHA-1 certificate hash provided is invalid.',"invalid-credential":'The supplied auth credential is incorrect, malformed or has expired.',"invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":'The request does not contain a valid proof of first factor successful sign-in.',"invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":'The password is invalid or the user does not have a password.',"invalid-persistence-type":'The specified persistence type is invalid. It can only be local, session or none.',"invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":'The specified provider ID is invalid.',"invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":'The verification ID used to create the phone auth credential is invalid.',"invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":'Login blocked by user-provided method: {$originalMessage}',"missing-android-pkg-name":'An Android Package Name must be provided if the Android App is required to be installed.',"auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":'The phone auth credential was created with an empty SMS verification code.',"missing-continue-uri":'A continue URL must be provided in the request.',"missing-iframe-start":'An internal AuthError has occurred.',"missing-ios-bundle-id":'An iOS Bundle ID must be provided if an App Store ID is provided.',"missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":'A non-empty password must be provided',"missing-multi-factor-info":'No second factor identifier is provided.',"missing-multi-factor-session":'The request is missing proof of first factor successful sign-in.',"missing-phone-number":'To send verification codes, provide a phone number for the recipient.',"missing-verification-id":'The phone auth credential was created with an empty verification ID.',"app-deleted":'This instance of FirebaseApp has been deleted.',"multi-factor-info-not-found":'The user does not have a second factor matching the identifier provided.',"multi-factor-auth-required":'Proof of ownership of a second factor is required to complete sign-in.',"account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":'A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.',"no-auth-event":'An internal AuthError has occurred.',"no-such-provider":'User was not linked to an account with the given provider.',"null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":"This operation is not supported in the environment this application is running on. \"location.protocol\" must be http, https or chrome-extension and web storage must be enabled.","popup-blocked":'Unable to establish a connection with the popup. It may have been blocked by the browser.',"popup-closed-by-user":'The popup has been closed by the user before finalizing the operation.',"provider-already-linked":'User can only be linked to one identity for the given provider.',"quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":'The redirect operation has been cancelled by the user before finalizing.',"redirect-operation-pending":'A redirect sign-in operation is already pending.',"rejected-credential":'The request contains malformed or mismatching credentials.',"second-factor-already-in-use":'The second factor is already enrolled on this account.',"maximum-second-factor-count-exceeded":'The maximum allowed number of second factors on a user has been exceeded.',"tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:'The operation has timed out.',"user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":'Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.',"unsupported-persistence-type":'The current environment does not support the specified persistence type.',"unsupported-tenant-operation":'This operation is not supported in a multi-tenant context.',"unverified-email":'The operation requires a verified email.',"user-cancelled":'The user did not grant your application the permissions it requested.',"user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":'The user account has been disabled by an administrator.',"user-mismatch":'The supplied credentials do not correspond to the previously signed in user.',"user-signed-out":'',"weak-password":'The password must be 6 characters long or more.',"web-storage-unsupported":'This browser is not supported or 3rd party cookies and data may be disabled.',"already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":'The reCAPTCHA token is missing when sending request to the backend.',"invalid-recaptcha-token":'The reCAPTCHA token is invalid when sending request to the backend.',"invalid-recaptcha-action":'The reCAPTCHA action is invalid when sending request to the backend.',"recaptcha-not-enabled":'reCAPTCHA Enterprise integration is not enabled for this project.',"missing-client-type":'The reCAPTCHA client type is missing when sending request to the backend.',"missing-recaptcha-version":'The reCAPTCHA version is missing when sending request to the backend.',"invalid-req-type":'Invalid request parameters.',"invalid-recaptcha-version":'The reCAPTCHA version is invalid when sending request to the backend.',"unsupported-password-policy-schema-version":'The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.',"password-does-not-meet-requirements":'The password does not meet the requirements.',"invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}},_=g,y=new c.ErrorFactory('auth','Firebase',{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}),v={ADMIN_ONLY_OPERATION:'auth/admin-restricted-operation',ARGUMENT_ERROR:'auth/argument-error',APP_NOT_AUTHORIZED:'auth/app-not-authorized',APP_NOT_INSTALLED:'auth/app-not-installed',CAPTCHA_CHECK_FAILED:'auth/captcha-check-failed',CODE_EXPIRED:'auth/code-expired',CORDOVA_NOT_READY:'auth/cordova-not-ready',CORS_UNSUPPORTED:'auth/cors-unsupported',CREDENTIAL_ALREADY_IN_USE:'auth/credential-already-in-use',CREDENTIAL_MISMATCH:'auth/custom-token-mismatch',CREDENTIAL_TOO_OLD_LOGIN_AGAIN:'auth/requires-recent-login',DEPENDENT_SDK_INIT_BEFORE_AUTH:'auth/dependent-sdk-initialized-before-auth',DYNAMIC_LINK_NOT_ACTIVATED:'auth/dynamic-link-not-activated',EMAIL_CHANGE_NEEDS_VERIFICATION:'auth/email-change-needs-verification',EMAIL_EXISTS:'auth/email-already-in-use',EMULATOR_CONFIG_FAILED:'auth/emulator-config-failed',EXPIRED_OOB_CODE:'auth/expired-action-code',EXPIRED_POPUP_REQUEST:'auth/cancelled-popup-request',INTERNAL_ERROR:'auth/internal-error',INVALID_API_KEY:'auth/invalid-api-key',INVALID_APP_CREDENTIAL:'auth/invalid-app-credential',INVALID_APP_ID:'auth/invalid-app-id',INVALID_AUTH:'auth/invalid-user-token',INVALID_AUTH_EVENT:'auth/invalid-auth-event',INVALID_CERT_HASH:'auth/invalid-cert-hash',INVALID_CODE:'auth/invalid-verification-code',INVALID_CONTINUE_URI:'auth/invalid-continue-uri',INVALID_CORDOVA_CONFIGURATION:'auth/invalid-cordova-configuration',INVALID_CUSTOM_TOKEN:'auth/invalid-custom-token',INVALID_DYNAMIC_LINK_DOMAIN:'auth/invalid-dynamic-link-domain',INVALID_EMAIL:'auth/invalid-email',INVALID_EMULATOR_SCHEME:'auth/invalid-emulator-scheme',INVALID_IDP_RESPONSE:'auth/invalid-credential',INVALID_LOGIN_CREDENTIALS:'auth/invalid-credential',INVALID_MESSAGE_PAYLOAD:'auth/invalid-message-payload',INVALID_MFA_SESSION:'auth/invalid-multi-factor-session',INVALID_OAUTH_CLIENT_ID:'auth/invalid-oauth-client-id',INVALID_OAUTH_PROVIDER:'auth/invalid-oauth-provider',INVALID_OOB_CODE:'auth/invalid-action-code',INVALID_ORIGIN:'auth/unauthorized-domain',INVALID_PASSWORD:'auth/wrong-password',INVALID_PERSISTENCE:'auth/invalid-persistence-type',INVALID_PHONE_NUMBER:'auth/invalid-phone-number',INVALID_PROVIDER_ID:'auth/invalid-provider-id',INVALID_RECIPIENT_EMAIL:'auth/invalid-recipient-email',INVALID_SENDER:'auth/invalid-sender',INVALID_SESSION_INFO:'auth/invalid-verification-id',INVALID_TENANT_ID:'auth/invalid-tenant-id',MFA_INFO_NOT_FOUND:'auth/multi-factor-info-not-found',MFA_REQUIRED:'auth/multi-factor-auth-required',MISSING_ANDROID_PACKAGE_NAME:'auth/missing-android-pkg-name',MISSING_APP_CREDENTIAL:'auth/missing-app-credential',MISSING_AUTH_DOMAIN:'auth/auth-domain-config-required',MISSING_CODE:'auth/missing-verification-code',MISSING_CONTINUE_URI:'auth/missing-continue-uri',MISSING_IFRAME_START:'auth/missing-iframe-start',MISSING_IOS_BUNDLE_ID:'auth/missing-ios-bundle-id',MISSING_OR_INVALID_NONCE:'auth/missing-or-invalid-nonce',MISSING_MFA_INFO:'auth/missing-multi-factor-info',MISSING_MFA_SESSION:'auth/missing-multi-factor-session',MISSING_PHONE_NUMBER:'auth/missing-phone-number',MISSING_PASSWORD:'auth/missing-password',MISSING_SESSION_INFO:'auth/missing-verification-id',MODULE_DESTROYED:'auth/app-deleted',NEED_CONFIRMATION:'auth/account-exists-with-different-credential',NETWORK_REQUEST_FAILED:'auth/network-request-failed',NULL_USER:'auth/null-user',NO_AUTH_EVENT:'auth/no-auth-event',NO_SUCH_PROVIDER:'auth/no-such-provider',OPERATION_NOT_ALLOWED:'auth/operation-not-allowed',OPERATION_NOT_SUPPORTED:'auth/operation-not-supported-in-this-environment',POPUP_BLOCKED:'auth/popup-blocked',POPUP_CLOSED_BY_USER:'auth/popup-closed-by-user',PROVIDER_ALREADY_LINKED:'auth/provider-already-linked',QUOTA_EXCEEDED:'auth/quota-exceeded',REDIRECT_CANCELLED_BY_USER:'auth/redirect-cancelled-by-user',REDIRECT_OPERATION_PENDING:'auth/redirect-operation-pending',REJECTED_CREDENTIAL:'auth/rejected-credential',SECOND_FACTOR_ALREADY_ENROLLED:'auth/second-factor-already-in-use',SECOND_FACTOR_LIMIT_EXCEEDED:'auth/maximum-second-factor-count-exceeded',TENANT_ID_MISMATCH:'auth/tenant-id-mismatch',TIMEOUT:'auth/timeout',TOKEN_EXPIRED:'auth/user-token-expired',TOO_MANY_ATTEMPTS_TRY_LATER:'auth/too-many-requests',UNAUTHORIZED_DOMAIN:'auth/unauthorized-continue-uri',UNSUPPORTED_FIRST_FACTOR:'auth/unsupported-first-factor',UNSUPPORTED_PERSISTENCE:'auth/unsupported-persistence-type',UNSUPPORTED_TENANT_OPERATION:'auth/unsupported-tenant-operation',UNVERIFIED_EMAIL:'auth/unverified-email',USER_CANCELLED:'auth/user-cancelled',USER_DELETED:'auth/user-not-found',USER_DISABLED:'auth/user-disabled',USER_MISMATCH:'auth/user-mismatch',USER_SIGNED_OUT:'auth/user-signed-out',WEAK_PASSWORD:'auth/weak-password',WEB_STORAGE_UNSUPPORTED:'auth/web-storage-unsupported',ALREADY_INITIALIZED:'auth/already-initialized',RECAPTCHA_NOT_ENABLED:'auth/recaptcha-not-enabled',MISSING_RECAPTCHA_TOKEN:'auth/missing-recaptcha-token',INVALID_RECAPTCHA_TOKEN:'auth/invalid-recaptcha-token',INVALID_RECAPTCHA_ACTION:'auth/invalid-recaptcha-action',MISSING_CLIENT_TYPE:'auth/missing-client-type',MISSING_RECAPTCHA_VERSION:'auth/missing-recaptcha-version',INVALID_RECAPTCHA_VERSION:'auth/invalid-recaptcha-version',INVALID_REQ_TYPE:'auth/invalid-req-type',INVALID_HOSTING_LINK_DOMAIN:'auth/invalid-hosting-link-domain'},T=new u.Logger('@firebase/auth');function w(e,...t){T.logLevel<=u.LogLevel.WARN&&T.warn(`Auth (${a.SDK_VERSION}): ${e}`,...t)}function E(e,...t){T.logLevel<=u.LogLevel.ERROR&&T.error(`Auth (${a.SDK_VERSION}): ${e}`,...t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function b(e,...t){throw O(e,...t)}function P(e,...t){return O(e,...t)}function A(e,t,n){const r={..._(),[t]:n};return new c.ErrorFactory('auth','Firebase',r).create(t,{appName:e.name})}function S(e){return A(e,"operation-not-supported-in-this-environment",'Operations that alter the current user are not supported in conjunction with FirebaseServerApp')}function k(e,t,n){if(!(t instanceof n))throw n.name!==t.constructor.name&&b(e,"argument-error"),A(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function O(e,...t){if('string'!=typeof e){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return y.create(e,...t)}function R(e,t,...n){if(!e)throw O(t,...n)}function N(e){const t="INTERNAL ASSERTION FAILED: "+e;throw E(t),new Error(t)}function C(e,t){e||N(t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function D(){return'undefined'!=typeof self&&self.location?.href||''}function L(){return'http:'===M()||'https:'===M()}function M(){return'undefined'!=typeof self&&self.location?.protocol||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function U(){if('undefined'==typeof navigator)return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class j{constructor(e,t){this.shortDelay=e,this.longDelay=t,C(t>e,'Short delay should be less than long delay!'),this.isMobile=(0,c.isMobileCordova)()||(0,c.isReactNative)()}get(){return'undefined'!=typeof navigator&&navigator&&'onLine'in navigator&&'boolean'==typeof navigator.onLine&&(L()||(0,c.isBrowserExtension)()||'connection'in navigator)&&!navigator.onLine?Math.min(5e3,this.shortDelay):this.isMobile?this.longDelay:this.shortDelay}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function F(e,t){C(e.emulator,'Emulator should always be set here');const{url:n}=e.emulator;return t?`${n}${t.startsWith('/')?t.slice(1):t}`:n}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class V{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){return this.fetchImpl?this.fetchImpl:'undefined'!=typeof self&&'fetch'in self?self.fetch:'undefined'!=typeof globalThis&&globalThis.fetch?globalThis.fetch:'undefined'!=typeof fetch?fetch:void N('Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static headers(){return this.headersImpl?this.headersImpl:'undefined'!=typeof self&&'Headers'in self?self.Headers:'undefined'!=typeof globalThis&&globalThis.Headers?globalThis.Headers:'undefined'!=typeof Headers?Headers:void N('Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static response(){return this.responseImpl?this.responseImpl:'undefined'!=typeof self&&'Response'in self?self.Response:'undefined'!=typeof globalThis&&globalThis.Response?globalThis.Response:'undefined'!=typeof Response?Response:void N('Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const x={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"},H=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],q=new j(3e4,6e4);
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function W(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function z(e,t,n,r,i={}){return G(e,i,async()=>{let i={},s={};r&&("GET"===t?s=r:i={body:JSON.stringify(r)});const o=(0,c.querystring)({...s,key:e.config.apiKey}).slice(1),a=await e._getAdditionalHeaders();a["Content-Type"]='application/json',e.languageCode&&(a["X-Firebase-Locale"]=e.languageCode);const u={method:t,headers:a,...i};return(0,c.isCloudflareWorker)()||(u.referrerPolicy='strict-origin-when-cross-origin'),e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(u.credentials='include'),V.fetch()(await $(e,e.config.apiHost,n,o),u)})}async function G(e,t,n){e._canInitEmulator=!1;const r={...x,...t};try{const t=new J(e),i=await Promise.race([n(),t.promise]);t.clearNetworkTimeout();const s=await i.json();if('needConfirmation'in s)throw Y(e,"account-exists-with-different-credential",s);if(i.ok&&!('errorMessage'in s))return s;{const t=i.ok?s.errorMessage:s.error.message,[n,o]=t.split(' : ');if("FEDERATED_USER_ID_ALREADY_LINKED"===n)throw Y(e,"credential-already-in-use",s);if("EMAIL_EXISTS"===n)throw Y(e,"email-already-in-use",s);if("USER_DISABLED"===n)throw Y(e,"user-disabled",s);const a=r[n]||n.toLowerCase().replace(/[_\s]+/g,'-');if(o)throw A(e,a,o);b(e,a)}}catch(t){if(t instanceof c.FirebaseError)throw t;b(e,"network-request-failed",{message:String(t)})}}async function K(e,t,n,r,i={}){const s=await z(e,t,n,r,i);return'mfaPendingCredential'in s&&b(e,"multi-factor-auth-required",{_serverResponse:s}),s}async function $(e,t,n,r){const i=`${t}${n}?${r}`,s=e,o=s.config.emulator?F(e.config,i):`${e.config.apiScheme}://${i}`;if(H.includes(n)&&(await s._persistenceManagerAvailable,"COOKIE"===s._getPersistenceType())){return s._getPersistence()._getFinalTarget(o).toString()}return o}function B(e){switch(e){case'ENFORCE':return"ENFORCE";case'AUDIT':return"AUDIT";case'OFF':return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class J{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((e,t)=>{this.timer=setTimeout(()=>t(P(this.auth,"network-request-failed")),q.get())})}}function Y(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=P(e,t,r);return i.customData._tokenResponse=n,i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function X(e){return void 0!==e&&void 0!==e.getResponse}function Q(e){return void 0!==e&&void 0!==e.enterprise}class Z{constructor(e){if(this.siteKey='',this.recaptchaEnforcementState=[],void 0===e.recaptchaKey)throw new Error('recaptchaKey undefined');this.siteKey=e.recaptchaKey.split('/')[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||0===this.recaptchaEnforcementState.length)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return B(t.enforcementState);return null}isProviderEnabled(e){return"ENFORCE"===this.getProviderEnforcementState(e)||"AUDIT"===this.getProviderEnforcementState(e)}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ee(e){return(await z(e,"GET","/v1/recaptchaParams")).recaptchaSiteKey||''}async function te(e,t){return z(e,"GET","/v2/recaptchaConfig",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ne(e,t){return z(e,"POST","/v1/accounts:delete",t)}async function re(e,t){return z(e,"POST","/v1/accounts:update",t)}async function ie(e,t){return z(e,"POST","/v1/accounts:lookup",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function se(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch(e){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function oe(e,t=!1){return(0,c.getModularInstance)(e).getIdToken(t)}async function ae(e,t=!1){const n=(0,c.getModularInstance)(e),r=await n.getIdToken(t),i=ue(r);R(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s='object'==typeof i.firebase?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:r,authTime:se(ce(i.auth_time)),issuedAtTime:se(ce(i.iat)),expirationTime:se(ce(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function ce(e){return 1e3*Number(e)}function ue(e){const[t,n,r]=e.split('.');if(void 0===t||void 0===n||void 0===r)return E('JWT malformed, contained fewer than 3 sections'),null;try{const e=(0,c.base64Decode)(n);return e?JSON.parse(e):(E('Failed to decode base64 JWT payload'),null)}catch(e){return E('Caught error parsing JWT payload as JSON',e?.toString()),null}}function de(e){const t=ue(e);return R(t,"internal-error"),R(void 0!==t.exp,"internal-error"),R(void 0!==t.iat,"internal-error"),Number(t.exp)-Number(t.iat)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function le(e,t,n=!1){if(n)return t;try{return await t}catch(t){throw he(t)&&e.auth.currentUser===e&&await e.auth.signOut(),t}}function he(e){return e instanceof c.FirebaseError&&("auth/user-disabled"===e.code||"auth/user-token-expired"===e.code)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class pe{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,null!==this.timerId&&clearTimeout(this.timerId))}getInterval(e){if(e){const e=this.errorBackoff;return this.errorBackoff=Math.min(2*this.errorBackoff,96e4),e}{this.errorBackoff=3e4;const e=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,e)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){return void("auth/network-request-failed"===e?.code&&this.schedule(!0))}this.schedule()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fe{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=se(this.lastLoginAt),this.creationTime=se(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function me(e){const t=e.auth,n=await e.getIdToken(),r=await le(e,ie(t,{idToken:n}));R(r?.users.length,t,"internal-error");const i=r.users[0];e._notifyReloadListener(i);const s=i.providerUserInfo?.length?_e(i.providerUserInfo):[],o=Ie(e.providerData,s),a=e.isAnonymous,c=!(e.email&&i.passwordHash||o?.length),u=!!a&&c,d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new fe(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(e,d)}async function ge(e){const t=(0,c.getModularInstance)(e);await me(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Ie(e,t){return[...e.filter(e=>!t.some(t=>t.providerId===e.providerId)),...t]}function _e(e){return e.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||'',displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ye(e,t){const n=await G(e,{},async()=>{const n=(0,c.querystring)({grant_type:'refresh_token',refresh_token:t}).slice(1),{tokenApiHost:r,apiKey:i}=e.config,s=await $(e,r,"/v1/token",`key=${i}`),o=await e._getAdditionalHeaders();o["Content-Type"]='application/x-www-form-urlencoded';const a={method:"POST",headers:o,body:n};return e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(a.credentials='include'),V.fetch()(s,a)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function ve(e,t){return z(e,"POST","/v2/accounts:revokeToken",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Te{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){R(e.idToken,"internal-error"),R(void 0!==e.idToken,"internal-error"),R(void 0!==e.refreshToken,"internal-error");const t='expiresIn'in e&&void 0!==e.expiresIn?Number(e.expiresIn):de(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){R(0!==e.length,"internal-error");const t=de(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return t||!this.accessToken||this.isExpired?(R(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null):this.accessToken}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:r,expiresIn:i}=await ye(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+1e3*n}static fromJSON(e,t){const{refreshToken:n,accessToken:r,expirationTime:i}=t,s=new Te;return n&&(R('string'==typeof n,"internal-error",{appName:e}),s.refreshToken=n),r&&(R('string'==typeof r,"internal-error",{appName:e}),s.accessToken=r),i&&(R('number'==typeof i,"internal-error",{appName:e}),s.expirationTime=i),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Te,this.toJSON())}_performRefresh(){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function we(e,t){R('string'==typeof e||void 0===e,"internal-error",{appName:t})}class Ee{constructor({uid:e,auth:t,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new pe(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new fe(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await le(this,this.stsTokenManager.getToken(this.auth,e));return R(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ae(this,e)}reload(){return ge(this)}_assign(e){this!==e&&(R(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(e=>({...e})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ee({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){R(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await me(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if((0,a._isFirebaseServerApp)(this.auth.app))return Promise.reject(S(this.auth));const e=await this.getIdToken();return await le(this,ne(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||''}static _fromJSON(e,t){const n=t.displayName??void 0,r=t.email??void 0,i=t.phoneNumber??void 0,s=t.photoURL??void 0,o=t.tenantId??void 0,a=t._redirectEventId??void 0,c=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:d,emailVerified:l,isAnonymous:h,providerData:p,stsTokenManager:f}=t;R(d&&f,e,"internal-error");const m=Te.fromJSON(this.name,f);R('string'==typeof d,e,"internal-error"),we(n,e.name),we(r,e.name),R('boolean'==typeof l,e,"internal-error"),R('boolean'==typeof h,e,"internal-error"),we(i,e.name),we(s,e.name),we(o,e.name),we(a,e.name),we(c,e.name),we(u,e.name);const g=new Ee({uid:d,auth:e,email:r,emailVerified:l,displayName:n,isAnonymous:h,photoURL:s,phoneNumber:i,tenantId:o,stsTokenManager:m,createdAt:c,lastLoginAt:u});return p&&Array.isArray(p)&&(g.providerData=p.map(e=>({...e}))),a&&(g._redirectEventId=a),g}static async _fromIdTokenResponse(e,t,n=!1){const r=new Te;r.updateFromServerResponse(t);const i=new Ee({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await me(i),i}static async _fromGetAccountInfoResponse(e,t,n){const r=t.users[0];R(void 0!==r.localId,"internal-error");const i=void 0!==r.providerUserInfo?_e(r.providerUserInfo):[],s=!(r.email&&r.passwordHash||i?.length),o=new Te;o.updateFromIdToken(n);const a=new Ee({uid:r.localId,auth:e,stsTokenManager:o,isAnonymous:s}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new fe(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash||i?.length)};return Object.assign(a,c),a}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const be=new Map;function Pe(e){C(e instanceof Function,'Expected a class definition');let t=be.get(e);return t?(C(t instanceof e,'Instance stored in cache mismatched with class'),t):(t=new e,be.set(e,t),t)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ae{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return void 0===t?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Ae.type='NONE';const Se=Ae;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ke(e,t,n){return`firebase:${e}:${t}:${n}`}class Oe{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:r,name:i}=this.auth;this.fullUserKey=ke(this.userKey,r.apiKey,i),this.fullPersistenceKey=ke("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if('string'==typeof e){const t=await ie(this.auth,{idToken:e}).catch(()=>{});return t?Ee._fromGetAccountInfoResponse(this.auth,t,e):null}return Ee._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();return await this.removeCurrentUser(),this.persistence=e,t?this.setCurrentUser(t):void 0}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new Oe(Pe(Se),e,n);const r=ke(n,e.config.apiKey,e.name);let i=null,s=null;const o=new Set;for(const n of t){let t=null;try{t=await n._get(r)}catch{o.add(n);continue}try{if(t){let r;if('string'==typeof t){const n=await ie(e,{idToken:t}).catch(()=>{});if(!n)break;r=await Ee._fromGetAccountInfoResponse(e,n,t)}else r=Ee._fromJSON(e,t);i=r,s=n;break}}catch{}}const a=(await Promise.all(t.map(async e=>{try{if(await e._isAvailable())return e;e._lastProbeTimedOut&&o.add(e)}catch{return}}))).filter(e=>e);let c=a[0]||Pe(Se),u=null;s&&i&&(s!==c&&(u=i),c=s);const d=a.filter(e=>e._shouldAllowMigration);return c._shouldAllowMigration&&d.length?(c=d[0],u&&await c._set(r,u.toJSON()),await Promise.all(t.map(async e=>{if(e!==c&&!o.has(e))try{await e._remove(r)}catch{}})),new Oe(c,e,n)):new Oe(c,e,n)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Re(e){const t=e.toLowerCase();if(t.includes('opera/')||t.includes('opr/')||t.includes('opios/'))return"Opera";if(Le(t))return"IEMobile";if(t.includes('msie')||t.includes('trident/'))return"IE";if(t.includes('edge/'))return"Edge";if(Ne(t))return"Firefox";if(t.includes('silk/'))return"Silk";if(Ue(t))return"Blackberry";if(je(t))return"Webos";if(Ce(t))return"Safari";if((t.includes('chrome/')||De(t))&&!t.includes('edge/'))return"Chrome";if(Me(t))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=e.match(t);if(2===n?.length)return n[1]}return"Other"}function Ne(e=(0,c.getUA)()){return/firefox\//i.test(e)}function Ce(e=(0,c.getUA)()){const t=e.toLowerCase();return t.includes('safari/')&&!t.includes('chrome/')&&!t.includes('crios/')&&!t.includes('android')}function De(e=(0,c.getUA)()){return/crios\//i.test(e)}function Le(e=(0,c.getUA)()){return/iemobile/i.test(e)}function Me(e=(0,c.getUA)()){return/android/i.test(e)}function Ue(e=(0,c.getUA)()){return/blackberry/i.test(e)}function je(e=(0,c.getUA)()){return/webos/i.test(e)}function Fe(e=(0,c.getUA)()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function Ve(e=(0,c.getUA)()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(e)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(e)}function xe(e=(0,c.getUA)()){return Fe(e)&&!!window.navigator?.standalone}function He(e=(0,c.getUA)()){return Fe(e)||Me(e)||je(e)||Ue(e)||/windows phone/i.test(e)||Le(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function qe(e,t=[]){let n;switch(e){case"Browser":n=Re((0,c.getUA)());break;case"Worker":n=`${Re((0,c.getUA)())}-${e}`;break;default:n=e}const r=t.length?t.join(','):'FirebaseCore-web';return`${n}/JsCore/${a.SDK_VERSION}/${r}`}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class We{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=t=>new Promise((n,r)=>{try{n(e(t))}catch(e){r(e)}});n.onAbort=t,this.queue.push(n);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(e){t.reverse();for(const e of t)try{e()}catch(e){}throw this.auth._errorFactory.create("login-blocked",{originalMessage:e?.message})}}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ze(e,t={}){return z(e,"GET","/v2/passwordPolicy",W(e,t))}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ge{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??6,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),void 0!==t.containsLowercaseCharacter&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),void 0!==t.containsUppercaseCharacter&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),void 0!==t.containsNumericCharacter&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),void 0!==t.containsNonAlphanumericCharacter&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,'ENFORCEMENT_STATE_UNSPECIFIED'===this.enforcementState&&(this.enforcementState='OFF'),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join('')??'',this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){let n;this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>='a'&&n<='z',n>='A'&&n<='Z',n>='0'&&n<='9',this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ke{constructor(e,t,n,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Be(this),this.idTokenSubscription=new Be(this),this.beforeStateQueue=new We(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=y,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(e=>this._resolvePersistenceManagerAvailable=e)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Pe(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Oe.create(this,e)}catch(e){w(`Failed to initialize persistence: ${e}`),this.persistenceManager=await Oe.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch(e){}try{await this.initializeCurrentUser(t)}catch(e){w(`Failed to initialize current user: ${e}`)}this.lastNotifiedUid=this.currentUser?.uid||null,this._deleted||(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();return this.currentUser||e?this.currentUser&&e&&this.currentUser.uid===e.uid?(this._currentUser._assign(e),void await this.currentUser.getIdToken()):void await this._updateCurrentUser(e,!0):void 0}async initializeCurrentUserFromIdToken(e){try{const t=await ie(this,{idToken:e}),n=await Ee._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(e){console.warn('FirebaseServerApp could not login user with provided authIdToken: ',e),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app)){const e=this.app.settings.authIdToken;return e?new Promise(t=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(e).then(t,t))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let n=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const t=this.redirectUser?._redirectEventId,i=n?._redirectEventId,s=await this.tryRedirectSignIn(e);t&&t!==i||!s?.user||(n=s.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(e){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(e))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return R(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch(e){await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await me(e)}catch(e){if(he(e))return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=U()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app))return Promise.reject(S(this));const t=e?(0,c.getModularInstance)(e):null;return t&&R(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&R(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(S(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(S(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Pe(e))})}_getRecaptchaConfig(){return null==this.tenantId?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return null===this.tenantId?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await ze(this),t=new Ge(e);null===this.tenantId?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new c.ErrorFactory('auth','Firebase',e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t={providerId:'apple.com',tokenType:"ACCESS_TOKEN",token:e,idToken:await this.currentUser.getIdToken()};null!=this.tenantId&&(t.tenantId=this.tenantId),await ve(this,t)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return null===e?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Pe(e)||this._popupRedirectResolver;R(t,this,"argument-error"),this.redirectPersistenceManager=await Oe.create(this,[Pe(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};const i='function'==typeof t?t:t.next.bind(t);let s=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(R(o,this,"internal-error"),o.then(()=>{s||i(this.currentUser)}).catch(e=>{if(!s)if('function'!=typeof t&&t.error)t.error(e);else{if(!n)throw e;n(e)}}),'function'==typeof t){const i=e.addObserver(t,n,r);return()=>{s=!0,i()}}{const n=e.addObserver(t);return()=>{s=!0,n()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(e){const t=A(this,"internal-error",`An internal AuthError has occurred: ${e?.message||String(e)}`);throw t.customData={originalError:e},t}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return R(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){e&&!this.frameworks.includes(e)&&(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=qe(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await(this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if((0,a._isFirebaseServerApp)(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await(this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken());return e?.error&&w(`Error while retrieving App Check token: ${e.error}`),e?.token}}function $e(e){return(0,c.getModularInstance)(e)}class Be{constructor(e){this.auth=e,this.observer=null,this.addObserver=(0,c.createSubscribe)(e=>this.observer=e)}get next(){return R(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Je={async loadJS(){throw new Error('Unable to load external scripts')},recaptchaV2Script:'',recaptchaEnterpriseScript:'',gapiScript:''};function Ye(e){return Je.loadJS(e)}function Xe(e){return`__${e}${Math.floor(1e6*Math.random())}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Qe=1e12;class Ze{constructor(e){this.auth=e,this.counter=Qe,this._widgets=new Map}render(e,t){const n=this.counter;return this._widgets.set(n,new nt(e,this.auth.name,t||{})),this.counter++,n}reset(e){const t=e||Qe;this._widgets.get(t)?.delete(),this._widgets.delete(t)}getResponse(e){const t=e||Qe;return this._widgets.get(t)?.getResponse()||''}async execute(e){const t=e||Qe;return this._widgets.get(t)?.execute(),''}}class et{constructor(){this.enterprise=new tt}ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class tt{ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class nt{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const r='string'==typeof e?document.getElementById(e):e;R(r,"argument-error",{appName:t}),this.container=r,this.isVisible='invisible'!==this.params.size,this.isVisible?this.execute():this.container.addEventListener('click',this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener('click',this.clickHandler)}execute(){this.checkIfDeleted(),this.timerId||(this.timerId=window.setTimeout(()=>{this.responseToken=rt(50);const{callback:e,'expired-callback':t}=this.params;if(e)try{e(this.responseToken)}catch(e){}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch(e){}this.isVisible&&this.execute()},6e4)},500))}checkIfDeleted(){if(this.deleted)throw new Error('reCAPTCHA mock was already deleted!')}}function rt(e){const t=[],n='1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let r=0;r<e;r++)t.push(n.charAt(Math.floor(62*Math.random())));return t.join('')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const it='NO_RECAPTCHA',st='onFirebaseAuthREInstanceReady';class ot{constructor(e){this.type="recaptcha-enterprise",this.auth=$e(e)}async verify(e="verify",t=!1){async function n(e){if(!t){if(null==e.tenantId&&null!=e._agentRecaptchaConfig)return e._agentRecaptchaConfig.siteKey;if(null!=e.tenantId&&void 0!==e._tenantRecaptchaConfigs[e.tenantId])return e._tenantRecaptchaConfigs[e.tenantId].siteKey}return new Promise(async(t,n)=>{te(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(r=>{if(void 0!==r.recaptchaKey){const n=new Z(r);return null==e.tenantId?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,t(n.siteKey)}n(new Error('recaptcha Enterprise site key undefined'))}).catch(e=>{n(e)})})}function r(t,n,r){const i=window.grecaptcha;Q(i)?i.enterprise.ready(()=>{i.enterprise.execute(t,{action:e}).then(e=>{n(e)}).catch(()=>{n(it)})}):r(Error('No reCAPTCHA enterprise script loaded.'))}if(this.auth.settings.appVerificationDisabledForTesting){return(new et).execute('siteKey',{action:'verify'})}return new Promise((e,i)=>{n(this.auth).then(async n=>{if(!t&&Q(window.grecaptcha)&&ot.scriptInjectionDeferred)await ot.scriptInjectionDeferred.promise,r(n,e,i);else{if('undefined'==typeof window)return void i(new Error('RecaptchaVerifier is only supported in browser'));let t=Je.recaptchaEnterpriseScript;0!==t.length&&(t+=n+`&onload=${st}`),ot.scriptInjectionDeferred=new c.Deferred,window[st]=()=>{ot.scriptInjectionDeferred?.resolve()},Ye(t).then(()=>ot.scriptInjectionDeferred?.promise).then(()=>{r(n,e,i)}).catch(e=>{i(e)})}}).catch(e=>{i(e)})})}}async function at(e,t,n,r=!1,i=!1){const s=new ot(e);let o;if(i)o=it;else try{o=await s.verify(n)}catch(e){o=await s.verify(n,!0)}const a={...t};if("mfaSmsEnrollment"===n||"mfaSmsSignIn"===n){if('phoneEnrollmentInfo'in a){const e=a.phoneEnrollmentInfo.phoneNumber,t=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:t,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if('phoneSignInInfo'in a){const e=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:e,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function ct(e,t,n,r,i){if("EMAIL_PASSWORD_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await at(e,t,n,"getOobCode"===n);return r(e,i)}return r(e,t).catch(async i=>{if("auth/missing-recaptcha-token"===i.code){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const i=await at(e,t,n,"getOobCode"===n);return r(e,i)}return Promise.reject(i)})}if("PHONE_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){const i=await at(e,t,n);return r(e,i).catch(async i=>{if("AUDIT"===e._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")&&("auth/missing-recaptcha-token"===i.code||"auth/invalid-app-credential"===i.code)){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const i=await at(e,t,n,!1,!0);return r(e,i)}return Promise.reject(i)})}{const i=await at(e,t,n,!1,!0);return r(e,i)}}return Promise.reject(i+' provider is not supported.')}async function ut(e){const t=$e(e),n=await te(t,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Z(n);if(null==t.tenantId?t._agentRecaptchaConfig=r:t._tenantRecaptchaConfigs[t.tenantId]=r,r.isAnyProviderEnabled()){new ot(t).verify().catch(()=>{})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function dt(e,t){const n=(0,a._getProvider)(e,'auth');if(n.isInitialized()){const e=n.getImmediate(),r=n.getOptions();if((0,c.deepEqual)(r,t??{}))return e;b(e,"already-initialized")}return n.initialize({options:t})}function lt(e,t){const n=t?.persistence||[],r=(Array.isArray(n)?n:[n]).map(Pe);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t?.popupRedirectResolver)}function ht(e,t,n){const r=$e(e);R(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const i=!!n?.disableWarnings,s=pt(t),{host:o,port:a}=ft(t),u=null===a?'':`:${a}`,d={url:`${s}//${o}${u}/`},l=Object.freeze({host:o,port:a,protocol:s.replace(':',''),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator)return R(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),void R((0,c.deepEqual)(d,r.config.emulator)&&(0,c.deepEqual)(l,r.emulatorConfig),r,"emulator-config-failed");r.config.emulator=d,r.emulatorConfig=l,r.settings.appVerificationDisabledForTesting=!0,(0,c.isCloudWorkstation)(o)?(0,c.pingServer)(`${s}//${o}${u}`):i||gt()}function pt(e){const t=e.indexOf(':');return t<0?'':e.substr(0,t+1)}function ft(e){const t=pt(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:'',port:null};const r=n[2].split('@').pop()||'',i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const e=i[1];return{host:e,port:mt(r.substr(e.length+1))}}{const[e,t]=r.split(':');return{host:e,port:mt(t)}}}function mt(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function gt(){function e(){const e=document.createElement('p'),t=e.style;e.innerText='Running in emulator mode. Do not use with production credentials.',t.position='fixed',t.width='100%',t.backgroundColor='#ffffff',t.border='.1em solid #000000',t.color='#b50000',t.bottom='0px',t.left='0px',t.margin='0px',t.zIndex='10000',t.textAlign='center',e.classList.add('firebase-emulator-warning'),document.body.appendChild(e)}'undefined'!=typeof console&&'function'==typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),'undefined'!=typeof window&&'undefined'!=typeof document&&('loading'===document.readyState?window.addEventListener('DOMContentLoaded',e):e())}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */ot.scriptInjectionDeferred=null;class It{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return N('not implemented')}_getIdTokenResponse(e){return N('not implemented')}_linkToIdToken(e,t){return N('not implemented')}_getReauthenticationResolver(e){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function _t(e,t){return z(e,"POST","/v1/accounts:resetPassword",W(e,t))}async function yt(e,t){return z(e,"POST","/v1/accounts:update",t)}async function vt(e,t){return z(e,"POST","/v1/accounts:signUp",t)}async function Tt(e,t){return z(e,"POST","/v1/accounts:update",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function wt(e,t){return K(e,"POST","/v1/accounts:signInWithPassword",W(e,t))}async function Et(e,t){return z(e,"POST","/v1/accounts:sendOobCode",W(e,t))}async function bt(e,t){return Et(e,t)}async function Pt(e,t){return Et(e,t)}async function At(e,t){return Et(e,t)}async function St(e,t){return Et(e,t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function kt(e,t){return K(e,"POST","/v1/accounts:signInWithEmailLink",W(e,t))}async function Ot(e,t){return K(e,"POST","/v1/accounts:signInWithEmailLink",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Rt extends It{constructor(e,t,n,r=null){super("password",n),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Rt(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new Rt(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e;if(t?.email&&t?.password){if("password"===t.signInMethod)return this._fromEmailAndPassword(t.email,t.password);if("emailLink"===t.signInMethod)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return ct(e,{returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signInWithPassword",wt,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return kt(e,{email:this._email,oobCode:this._password});default:b(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":return ct(e,{idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",vt,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Ot(e,{idToken:t,email:this._email,oobCode:this._password});default:b(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Nt(e,t){return K(e,"POST","/v1/accounts:signInWithIdp",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ct extends It{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ct(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):b("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=t;if(!n||!r)return null;const s=new Ct(n,r);return s.idToken=i.idToken||void 0,s.accessToken=i.accessToken||void 0,s.secret=i.secret,s.nonce=i.nonce,s.pendingToken=i.pendingToken||null,s}_getIdTokenResponse(e){return Nt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Nt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Nt(e,t)}buildRequest(){const e={requestUri:"http://localhost",returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=(0,c.querystring)(t)}return e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Dt(e,t){return z(e,"POST","/v1/accounts:sendVerificationCode",W(e,t))}async function Lt(e,t){return K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,t))}async function Mt(e,t){const n=await K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,t));if(n.temporaryProof)throw Y(e,"account-exists-with-different-credential",n);return n}const Ut={USER_NOT_FOUND:"user-not-found"};async function jt(e,t){return K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,{...t,operation:'REAUTH'}),Ut)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ft extends It{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new Ft({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new Ft({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Lt(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Mt(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return jt(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:r}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){'string'==typeof e&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return n||t||r||i?new Ft({verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}):null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Vt(e){switch(e){case'recoverEmail':return"RECOVER_EMAIL";case'resetPassword':return"PASSWORD_RESET";case'signIn':return"EMAIL_SIGNIN";case'verifyEmail':return"VERIFY_EMAIL";case'verifyAndChangeEmail':return"VERIFY_AND_CHANGE_EMAIL";case'revertSecondFactorAddition':return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function xt(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).link,n=t?(0,c.querystringDecode)((0,c.extractQuerystring)(t)).deep_link_id:null,r=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).deep_link_id;return(r?(0,c.querystringDecode)((0,c.extractQuerystring)(r)).link:null)||r||n||t||e}class Ht{constructor(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)),n=t.apiKey??null,r=t.oobCode??null,i=Vt(t.mode??null);R(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=xt(e);try{return new Ht(t)}catch{return null}}}function qt(e){return Ht.parseLink(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Wt{constructor(){this.providerId=Wt.PROVIDER_ID}static credential(e,t){return Rt._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=Ht.parseLink(t);return R(n,"argument-error"),Rt._fromEmailAndCode(e,n.code,n.tenantId)}}Wt.PROVIDER_ID="password",Wt.EMAIL_PASSWORD_SIGN_IN_METHOD="password",Wt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class zt{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Gt extends zt{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Kt extends Gt{static credentialFromJSON(e){const t='string'==typeof e?JSON.parse(e):e;return R('providerId'in t&&'signInMethod'in t,"argument-error"),Ct._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return R(e.idToken||e.accessToken,"argument-error"),Ct._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return Kt.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return Kt.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:r,pendingToken:i,nonce:s,providerId:o}=e;if(!(n||r||t||i))return null;if(!o)return null;try{return new Kt(o)._credential({idToken:t,accessToken:n,nonce:s,pendingToken:i})}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $t extends Gt{constructor(){super("facebook.com")}static credential(e){return Ct._fromParams({providerId:$t.PROVIDER_ID,signInMethod:$t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $t.credentialFromTaggedObject(e)}static credentialFromError(e){return $t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return $t.credential(e.oauthAccessToken)}catch{return null}}}$t.FACEBOOK_SIGN_IN_METHOD="facebook.com",$t.PROVIDER_ID="facebook.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Bt extends Gt{constructor(){super("google.com"),this.addScope('profile')}static credential(e,t){return Ct._fromParams({providerId:Bt.PROVIDER_ID,signInMethod:Bt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Bt.credentialFromTaggedObject(e)}static credentialFromError(e){return Bt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Bt.credential(t,n)}catch{return null}}}Bt.GOOGLE_SIGN_IN_METHOD="google.com",Bt.PROVIDER_ID="google.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Jt extends Gt{constructor(){super("github.com")}static credential(e){return Ct._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return Jt.credential(e.oauthAccessToken)}catch{return null}}}Jt.GITHUB_SIGN_IN_METHOD="github.com",Jt.PROVIDER_ID="github.com";class Yt extends It{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){return Nt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Nt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Nt(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,pendingToken:i}=t;return n&&r&&i&&n===r?new Yt(n,i):null}static _create(e,t){return new Yt(e,t)}buildRequest(){return{requestUri:"http://localhost",returnSecureToken:!0,pendingToken:this.pendingToken}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Xt extends zt{constructor(e){R(e.startsWith("saml."),"argument-error"),super(e)}static credentialFromResult(e){return Xt.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Xt.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=Yt.fromJSON(e);return R(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return Yt._create(n,t)}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Qt extends Gt{constructor(){super("twitter.com")}static credential(e,t){return Ct._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return Qt.credential(t,n)}catch{return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
async function Zt(e,t){return K(e,"POST","/v1/accounts:signUp",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */Qt.TWITTER_SIGN_IN_METHOD="twitter.com",Qt.PROVIDER_ID="twitter.com";class en{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,r=!1){const i=await Ee._fromIdTokenResponse(e,n,r),s=tn(n);return new en({user:i,providerId:s,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const r=tn(n);return new en({user:e,providerId:r,_tokenResponse:n,operationType:t})}}function tn(e){return e.providerId?e.providerId:'phoneNumber'in e?"phone":null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function nn(e){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const t=$e(e);if(await t._initializationPromise,t.currentUser?.isAnonymous)return new en({user:t.currentUser,providerId:null,operationType:"signIn"});const n=await Zt(t,{returnSecureToken:!0}),r=await en._fromIdTokenResponse(t,"signIn",n,!0);return await t._updateCurrentUser(r.user),r}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class rn extends c.FirebaseError{constructor(e,t,n,r){super(t.code,t.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,rn.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,r){return new rn(e,t,n,r)}}function sn(e,t,n,r){return("reauthenticate"===t?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(n=>{if("auth/multi-factor-auth-required"===n.code)throw rn._fromErrorAndOperation(e,n,t,r);throw n})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function on(e){return new Set(e.map(({providerId:e})=>e).filter(e=>!!e))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function an(e,t){const n=(0,c.getModularInstance)(e);await un(!0,n,t);const{providerUserInfo:r}=await re(n.auth,{idToken:await n.getIdToken(),deleteProvider:[t]}),i=on(r||[]);return n.providerData=n.providerData.filter(e=>i.has(e.providerId)),i.has("phone")||(n.phoneNumber=null),await n.auth._persistUserIfCurrent(n),n}async function cn(e,t,n=!1){const r=await le(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return en._forOperation(e,"link",r)}async function un(e,t,n){await me(t);const r=!1===e?"provider-already-linked":"no-such-provider";R(on(t.providerData).has(n)===e,t.auth,r)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function dn(e,t,n=!1){const{auth:r}=e;if((0,a._isFirebaseServerApp)(r.app))return Promise.reject(S(r));const i="reauthenticate";try{const s=await le(e,sn(r,i,t,e),n);R(s.idToken,r,"internal-error");const o=ue(s.idToken);R(o,r,"internal-error");const{sub:a}=o;return R(e.uid===a,r,"user-mismatch"),en._forOperation(e,i,s)}catch(e){throw"auth/user-not-found"===e?.code&&b(r,"user-mismatch"),e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ln(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r="signIn",i=await sn(e,r,t),s=await en._fromIdTokenResponse(e,r,i);return n||await e._updateCurrentUser(s.user),s}async function hn(e,t){return ln($e(e),t)}async function pn(e,t){const n=(0,c.getModularInstance)(e);return await un(!1,n,t.providerId),cn(n,t)}async function fn(e,t){return dn((0,c.getModularInstance)(e),t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function mn(e,t){return K(e,"POST","/v1/accounts:signInWithCustomToken",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function gn(e,t){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const n=$e(e),r=await mn(n,{token:t,returnSecureToken:!0}),i=await en._fromIdTokenResponse(n,"signIn",r);return await n._updateCurrentUser(i.user),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class In{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return'phoneInfo'in t?_n._fromServerResponse(e,t):'totpInfo'in t?yn._fromServerResponse(e,t):b(e,"internal-error")}}class _n extends In{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new _n(t)}}class yn extends In{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new yn(t)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function vn(e,t,n){R(n.url?.length>0,e,"invalid-continue-uri"),R(void 0===n.dynamicLinkDomain||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),R(void 0===n.linkDomain||n.linkDomain.length>0,e,"invalid-hosting-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(R(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(R(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Tn(e){const t=$e(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function wn(e,t,n){const r=$e(e),i={requestType:"PASSWORD_RESET",email:t,clientType:"CLIENT_TYPE_WEB"};n&&vn(r,i,n),await ct(r,i,"getOobCode",Pt,"EMAIL_PASSWORD_PROVIDER")}async function En(e,t,n){await _t((0,c.getModularInstance)(e),{oobCode:t,newPassword:n}).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t})}async function bn(e,t){await Tt((0,c.getModularInstance)(e),{oobCode:t})}async function Pn(e,t){const n=(0,c.getModularInstance)(e),r=await _t(n,{oobCode:t}),i=r.requestType;switch(R(i,n,"internal-error"),i){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":R(r.newEmail,n,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":R(r.mfaInfo,n,"internal-error");default:R(r.email,n,"internal-error")}let s=null;return r.mfaInfo&&(s=In._fromServerResponse($e(n),r.mfaInfo)),{data:{email:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.newEmail:r.email)||null,previousEmail:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.email:r.newEmail)||null,multiFactorInfo:s},operation:i}}async function An(e,t){const{data:n}=await Pn((0,c.getModularInstance)(e),t);return n.email}async function Sn(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=ct(r,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Zt,"EMAIL_PASSWORD_PROVIDER"),s=await i.catch(t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t}),o=await en._fromIdTokenResponse(r,"signIn",s);return await r._updateCurrentUser(o.user),o}function kn(e,t,n){return(0,a._isFirebaseServerApp)(e.app)?Promise.reject(S(e)):hn((0,c.getModularInstance)(e),Wt.credential(t,n)).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function On(e,t,n){const r=$e(e),i={requestType:"EMAIL_SIGNIN",email:t,clientType:"CLIENT_TYPE_WEB"};!(function(e,t){R(t.handleCodeInApp,r,"argument-error"),t&&vn(r,e,t)})(i,n),await ct(r,i,"getOobCode",At,"EMAIL_PASSWORD_PROVIDER")}function Rn(e,t){const n=Ht.parseLink(t);return"EMAIL_SIGNIN"===n?.operation}async function Nn(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=(0,c.getModularInstance)(e),i=Wt.credentialWithLink(t,n||D());return R(i._tenantId===(r.tenantId||null),r,"tenant-id-mismatch"),hn(r,i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Cn(e,t){return z(e,"POST","/v1/accounts:createAuthUri",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Dn(e,t){const n={identifier:t,continueUri:L()?D():'http://localhost'},{signinMethods:r}=await Cn((0,c.getModularInstance)(e),n);return r||[]}async function Ln(e,t){const n=(0,c.getModularInstance)(e),r={requestType:"VERIFY_EMAIL",idToken:await e.getIdToken()};t&&vn(n.auth,r,t);const{email:i}=await bt(n.auth,r);i!==e.email&&await e.reload()}async function Mn(e,t,n){const r=(0,c.getModularInstance)(e),i={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await e.getIdToken(),newEmail:t};n&&vn(r.auth,i,n);const{email:s}=await St(r.auth,i);s!==e.email&&await e.reload()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Un(e,t){return z(e,"POST","/v1/accounts:update",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function jn(e,t){const{displayName:n,photoURL:r}=t;if(void 0===n&&void 0===r)return;const i=(0,c.getModularInstance)(e),s={idToken:await i.getIdToken(),displayName:n,photoUrl:r,returnSecureToken:!0},o=await le(i,Un(i.auth,s));i.displayName=o.displayName||null,i.photoURL=o.photoUrl||null;const a=i.providerData.find(({providerId:e})=>"password"===e);a&&(a.displayName=i.displayName,a.photoURL=i.photoURL),await i._updateTokensIfNecessary(o)}function Fn(e,t){const n=(0,c.getModularInstance)(e);return(0,a._isFirebaseServerApp)(n.auth.app)?Promise.reject(S(n.auth)):xn(n,t,null)}function Vn(e,t){return xn((0,c.getModularInstance)(e),null,t)}async function xn(e,t,n){const{auth:r}=e,i={idToken:await e.getIdToken(),returnSecureToken:!0};t&&(i.email=t),n&&(i.password=n);const s=await le(e,yt(r,i));await e._updateTokensIfNecessary(s,!0)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Hn(e){if(!e)return null;const{providerId:t}=e,n=e.rawUserInfo?JSON.parse(e.rawUserInfo):{},r=e.isNewUser||"identitytoolkit#SignupNewUserResponse"===e.kind;if(!t&&e?.idToken){const t=ue(e.idToken)?.firebase?.sign_in_provider;if(t){return new qn(r,"anonymous"!==t&&"custom"!==t?t:null)}}if(!t)return null;switch(t){case"facebook.com":return new zn(r,n);case"github.com":return new Gn(r,n);case"google.com":return new Kn(r,n);case"twitter.com":return new $n(r,n,e.screenName||null);case"custom":case"anonymous":return new qn(r,null);default:return new qn(r,t,n)}}class qn{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}}class Wn extends qn{constructor(e,t,n,r){super(e,t,n),this.username=r}}class zn extends qn{constructor(e,t){super(e,"facebook.com",t)}}class Gn extends Wn{constructor(e,t){super(e,"github.com",t,'string'==typeof t?.login?t?.login:null)}}class Kn extends qn{constructor(e,t){super(e,"google.com",t)}}class $n extends Wn{constructor(e,t,n){super(e,"twitter.com",t,n)}}function Bn(e){const{user:t,_tokenResponse:n}=e;return t.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:Hn(n)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Jn(e,t){return(0,c.getModularInstance)(e).setPersistence(t)}function Yn(e){return ut(e)}async function Xn(e,t){return $e(e).validatePassword(t)}function Qn(e,t,n,r){return(0,c.getModularInstance)(e).onIdTokenChanged(t,n,r)}function Zn(e,t,n){return(0,c.getModularInstance)(e).beforeAuthStateChanged(t,n)}function er(e,t,n,r){return(0,c.getModularInstance)(e).onAuthStateChanged(t,n,r)}function tr(e){(0,c.getModularInstance)(e).useDeviceLanguage()}function nr(e,t){return(0,c.getModularInstance)(e).updateCurrentUser(t)}function rr(e){return(0,c.getModularInstance)(e).signOut()}function ir(e,t){return $e(e).revokeAccessToken(t)}async function sr(e){return(0,c.getModularInstance)(e).delete()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class or{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new or("enroll",e,t)}static _fromMfaPendingCredential(e){return new or("signin",e)}toJSON(){const e="enroll"===this.type?'idToken':'pendingCredential';return{multiFactorSession:{[e]:this.credential}}}static fromJSON(e){if(e?.multiFactorSession){if(e.multiFactorSession?.pendingCredential)return or._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if(e.multiFactorSession?.idToken)return or._fromIdtoken(e.multiFactorSession.idToken)}return null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ar{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){const n=$e(e),r=t.customData._serverResponse,i=(r.mfaInfo||[]).map(e=>In._fromServerResponse(n,e));R(r.mfaPendingCredential,n,"internal-error");const s=or._fromMfaPendingCredential(r.mfaPendingCredential);return new ar(s,i,async e=>{const i=await e._process(n,s);delete r.mfaInfo,delete r.mfaPendingCredential;const o={...r,idToken:i.idToken,refreshToken:i.refreshToken};switch(t.operationType){case"signIn":const e=await en._fromIdTokenResponse(n,t.operationType,o);return await n._updateCurrentUser(e.user),e;case"reauthenticate":return R(t.user,n,"internal-error"),en._forOperation(t.user,t.operationType,o);default:b(n,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function cr(e,t){const n=(0,c.getModularInstance)(e),r=t;return R(t.customData.operationType,n,"argument-error"),R(r.customData._serverResponse?.mfaPendingCredential,n,"argument-error"),ar._fromError(n,r)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ur(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:start",W(e,t))}function dr(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:finalize",W(e,t))}function lr(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:finalize",W(e,t))}class hr{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(t=>In._fromServerResponse(e.auth,t)))})}static _fromUser(e){return new hr(e)}async getSession(){return or._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const n=e,r=await this.getSession(),i=await le(this.user,n._process(this.user.auth,r,t));return await this.user._updateTokensIfNecessary(i),this.user.reload()}async unenroll(e){const t='string'==typeof e?e:e.uid,n=await this.user.getIdToken();try{const e=await le(this.user,(r=this.user.auth,i={idToken:n,mfaEnrollmentId:t},z(r,"POST","/v2/accounts/mfaEnrollment:withdraw",W(r,i))));this.enrolledFactors=this.enrolledFactors.filter(({uid:e})=>e!==t),await this.user._updateTokensIfNecessary(e),await this.user.reload()}catch(e){throw e}var r,i}}const pr=new WeakMap;function fr(e){const t=(0,c.getModularInstance)(e);return pr.has(t)||pr.set(t,hr._fromUser(t)),pr.get(t)}const mr='__sak';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class gr{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(mr,'1'),this.storage.removeItem(mr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ir extends gr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=He(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key)return void this.forAllChangedKeys((e,t,n)=>{this.notifyListeners(e,n)});const n=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const e=this.storage.getItem(n);(t||this.localCache[n]!==e)&&this.notifyListeners(n,e)},i=this.storage.getItem(n);(0,c.isIE)()&&10===document.documentMode&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,10):r()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t?JSON.parse(t):t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent('storage',{key:e,oldValue:t,newValue:n}),!0)})},1e3)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener('storage',this.boundEventHandler)}detachListener(){window.removeEventListener('storage',this.boundEventHandler)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ir.type='LOCAL';const _r=Ir;
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function yr(e){const t=e.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&'),n=RegExp(`${t}=([^;]+)`);return document.cookie.match(n)?.[1]??null}function vr(e){return`${'http:'===window.location.protocol?'__dev_':'__HOST-'}FIREBASE_${e.split(':')[3]}`}class Tr{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(void 0===typeof window)return e;const t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set('finalTarget',e),t}async _isAvailable(){return!('boolean'==typeof isSecureContext&&!isSecureContext)&&('undefined'!=typeof navigator&&'undefined'!=typeof document&&(navigator.cookieEnabled??!0))}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;const t=vr(e);if(window.cookieStore){const e=await window.cookieStore.get(t);return e?.value}return yr(t)}async _remove(e){if(!this._isAvailable())return;if(!await this._get(e))return;const t=vr(e);document.cookie=`${t}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:'DELETE'}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;const n=vr(e);if(window.cookieStore){const e=e=>{const r=e.changed.find(e=>e.name===n);r&&t(r.value);e.deleted.find(e=>e.name===n)&&t(null)},r=()=>window.cookieStore.removeEventListener('change',e);return this.listenerUnsubscribes.set(t,r),window.cookieStore.addEventListener('change',e)}let r=yr(n);const i=setInterval(()=>{const e=yr(n);e!==r&&(t(e),r=e)},1e3);this.listenerUnsubscribes.set(t,()=>clearInterval(i))}_removeListener(e,t){const n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}}Tr.type='COOKIE';const wr=Tr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Er extends gr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Er.type='SESSION';const br=Er;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Pr(e){return Promise.all(e.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(e){return{fulfilled:!1,reason:e}}}))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ar{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(t=>t.isListeningto(e));if(t)return t;const n=new Ar(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:r,data:i}=t.data,s=this.handlersMap[r];if(!s?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:r});const o=Array.from(s).map(async e=>e(t.origin,i)),a=await Pr(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:a})}_subscribe(e,t){0===Object.keys(this.handlersMap).length&&this.eventTarget.addEventListener('message',this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),t&&0!==this.handlersMap[e].size||delete this.handlersMap[e],0===Object.keys(this.handlersMap).length&&this.eventTarget.removeEventListener('message',this.boundEventHandler)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function Sr(e="",t=10){let n='';for(let e=0;e<t;e++)n+=Math.floor(10*Math.random());return e+n}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */Ar.receivers=[];class kr{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener('message',e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const r='undefined'!=typeof MessageChannel?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,s;return new Promise((o,a)=>{const c=Sr('',20);r.port1.start();const u=setTimeout(()=>{a(new Error("unsupported_event"))},n);s={messageChannel:r,onMessage(e){const t=e;if(t.data.eventId===c)switch(t.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{a(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(t.data.response);break;default:clearTimeout(u),clearTimeout(i),a(new Error("invalid_response"))}}},this.handlers.add(s),r.port1.addEventListener('message',s.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Or(){return window}function Rr(e){Or().location.href=e}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Nr(){return void 0!==Or().WorkerGlobalScope&&'function'==typeof Or().importScripts}async function Cr(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Dr='firebaseLocalStorageDb',Lr='firebaseLocalStorage',Mr='fbase_key',Ur=2500,jr='DB_TIMEOUT';class Fr{constructor(e){this.request=e}toPromise(e=2500){return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}n(new Error(jr))}},e);this.request.addEventListener('success',()=>{r||(r=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(this.request.error))})})}}function Vr(e,t){return e.transaction([Lr],t?'readwrite':'readonly').objectStore(Lr)}function xr(){const e=indexedDB.deleteDatabase(Dr);return new Fr(e).toPromise()}function Hr(){const e=indexedDB.open(Dr,1);return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{r||(r=!0,n(new Error(jr)))},Ur);e.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(e.error))}),e.addEventListener('upgradeneeded',()=>{const t=e.result;try{t.createObjectStore(Lr,{keyPath:Mr})}catch(e){r||(r=!0,clearTimeout(i),n(e))}}),e.addEventListener('success',async()=>{const s=e.result;if(r)s.close();else if(clearTimeout(i),s.objectStoreNames.contains(Lr))r=!0,t(s);else{s.close();try{await xr();const e=await Hr();r=!0,t(e)}catch(e){r||(r=!0,n(e))}}})})}async function qr(e,t,n,r=2500){const i=Vr(e,!0).put({[Mr]:t,value:n});return new Fr(i).toPromise(r)}async function Wr(e,t){const n=Vr(e,!1).get(t),r=await new Fr(n).toPromise();return void 0===r?null:r.value}function zr(e,t,n=2500){const r=Vr(e,!0).delete(t);return new Fr(r).toPromise(n)}class Gr{registerLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.addEventListener&&(window.addEventListener('pagehide',this.onPageHide),window.addEventListener('pageshow',this.onPageShow))}unregisterLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.removeEventListener&&(window.removeEventListener('pagehide',this.onPageHide),window.removeEventListener('pageshow',this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this._lastProbeTimedOut=!1,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Hr();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e){let t=0;for(;;){let n,r=null;try{const t=this._openDb();return r=this.dbPromise,n=await t,await e(n)}catch(e){if(n)n.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const e=this.dbPromise;this.dbPromise=null;try{(await e).close()}catch{}}if(e instanceof Error&&e.message===jr||t++>3)throw e}}}async initializeServiceWorkerMessaging(){return Nr()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ar._getInstance(Nr()?self:null),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Cr(),!this.activeServiceWorker)return;this.sender=new kr(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(this.sender&&this.activeServiceWorker&&(navigator?.serviceWorker?.controller||null)===this.activeServiceWorker)try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){this._lastProbeTimedOut=!1;try{return!!indexedDB&&(await this._withRetries(async e=>{await qr(e,mr,'1',800),await zr(e,mr,800)}),!0)}catch(e){this._lastProbeTimedOut=e instanceof Error&&e.message===jr}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>qr(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){try{const t=await this._withRetries(t=>Wr(t,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===jr&&null!=this.localCache[e])return this.localCache[e];throw t}}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>zr(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(e=>{const t=Vr(e,!1).getAll();return new Fr(t).toPromise()});if(this.isClosing)return[];if(!e)return[];if(0!==this.pendingWrites)return[];const t=[],n=new Set;if(0!==e.length)for(const{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const e of Object.keys(this.localCache))this.localCache[e]&&!n.has(e)&&(this.notifyListeners(e,null),t.push(e));return t}catch(e){return this.isClosing||w(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),800)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.stopPolling(),this.unregisterLifecycleListeners())}}Gr.type='LOCAL';const Kr=Gr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function $r(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:start",W(e,t))}function Br(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:finalize",W(e,t))}function Jr(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:finalize",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Yr=Xe('rcb'),Xr=new j(3e4,6e4);class Qr{constructor(){this.hostLanguage='',this.counter=0,this.librarySeparatelyLoaded=!!Or().grecaptcha?.render}load(e,t=""){return R(Zr(t),e,"argument-error"),this.shouldResolveImmediately(t)&&X(Or().grecaptcha)?Promise.resolve(Or().grecaptcha):new Promise((n,r)=>{const i=Or().setTimeout(()=>{r(P(e,"network-request-failed"))},Xr.get());Or()[Yr]=()=>{Or().clearTimeout(i),delete Or()[Yr];const s=Or().grecaptcha;if(!s||!X(s))return void r(P(e,"internal-error"));const o=s.render;s.render=(e,t)=>{const n=o(e,t);return this.counter++,n},this.hostLanguage=t,n(s)};Ye(`${Je.recaptchaV2Script}?${(0,c.querystring)({onload:Yr,render:'explicit',hl:t})}`).catch(()=>{clearTimeout(i),r(P(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){return!!Or().grecaptcha?.render&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function Zr(e){return e.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(e)}class ei{async load(e){return new Ze(e)}clearedOneInstance(){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ti='recaptcha',ni={theme:'light',type:'image'};class ri{constructor(e,t,n={...ni}){this.parameters=n,this.type=ti,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=$e(e),this.isInvisible='invisible'===this.parameters.size,R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment");const r='string'==typeof t?document.getElementById(t):t;R(r,this.auth,"argument-error"),this.container=r,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new ei:new Qr,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(n=>{const r=e=>{e&&(this.tokenChangeListeners.delete(r),n(e))};this.tokenChangeListeners.add(r),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise||(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e})),this.renderPromise}_reset(){this.assertNotDestroyed(),null!==this.widgetId&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){R(!this.parameters.sitekey,this.auth,"argument-error"),R(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(e=>e(t)),'function'==typeof e)e(t);else if('string'==typeof e){const n=Or()[e];'function'==typeof n&&n(t)}}}assertNotDestroyed(){R(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement('div');e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){R(L()&&!Nr(),this.auth,"internal-error"),await ii(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await ee(this.auth);R(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return R(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}function ii(){let e=null;return new Promise(t=>{'complete'!==document.readyState?(e=()=>t(),window.addEventListener('load',e)):t()}).catch(t=>{throw e&&window.removeEventListener('load',e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class si{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=Ft._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function oi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=await ui(r,t,(0,c.getModularInstance)(n));return new si(i,e=>hn(r,e))}async function ai(e,t,n){const r=(0,c.getModularInstance)(e);await un(!1,r,"phone");const i=await ui(r.auth,t,(0,c.getModularInstance)(n));return new si(i,e=>pn(r,e))}async function ci(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(S(r.auth));const i=await ui(r.auth,t,(0,c.getModularInstance)(n));return new si(i,e=>fn(r,e))}async function ui(e,t,n){if(!e._getRecaptchaConfig())try{await ut(e)}catch(e){console.log('Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.')}try{let r;if(r='string'==typeof t?{phoneNumber:t}:t,'session'in r){const t=r.session;if('phoneNumber'in r){R("enroll"===t.type,e,"internal-error");const i={idToken:t.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}},s=ct(e,i,"mfaSmsEnrollment",async(e,t)=>{if(t.phoneEnrollmentInfo.captchaResponse===it){R(n?.type===ti,e,"argument-error");return ur(e,await li(e,t,n))}return ur(e,t)},"PHONE_PROVIDER");return(await s.catch(e=>Promise.reject(e))).phoneSessionInfo.sessionInfo}{R("signin"===t.type,e,"internal-error");const i=r.multiFactorHint?.uid||r.multiFactorUid;R(i,e,"missing-multi-factor-info");const s={mfaPendingCredential:t.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}},o=ct(e,s,"mfaSmsSignIn",async(e,t)=>{if(t.phoneSignInInfo.captchaResponse===it){R(n?.type===ti,e,"argument-error");return $r(e,await li(e,t,n))}return $r(e,t)},"PHONE_PROVIDER");return(await o.catch(e=>Promise.reject(e))).phoneResponseInfo.sessionInfo}}{const t={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"},i=ct(e,t,"sendVerificationCode",async(e,t)=>{if(t.captchaResponse===it){R(n?.type===ti,e,"argument-error");return Dt(e,await li(e,t,n))}return Dt(e,t)},"PHONE_PROVIDER");return(await i.catch(e=>Promise.reject(e))).sessionInfo}}finally{n?._reset()}}async function di(e,t){const n=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(n.auth.app))return Promise.reject(S(n.auth));await cn(n,t)}async function li(e,t,n){R(n.type===ti,e,"argument-error");const r=await n.verify();R('string'==typeof r,e,"argument-error");const i={...t};if('phoneEnrollmentInfo'in i){const e=i.phoneEnrollmentInfo.phoneNumber,t=i.phoneEnrollmentInfo.captchaResponse,n=i.phoneEnrollmentInfo.clientType,s=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:r,captchaResponse:t,clientType:n,recaptchaVersion:s}}),i}if('phoneSignInInfo'in i){const e=i.phoneSignInInfo.captchaResponse,t=i.phoneSignInInfo.clientType,n=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:e,clientType:t,recaptchaVersion:n}}),i}return Object.assign(i,{recaptchaToken:r}),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class hi{constructor(e){this.providerId=hi.PROVIDER_ID,this.auth=$e(e)}verifyPhoneNumber(e,t){return ui(this.auth,e,(0,c.getModularInstance)(t))}static credential(e,t){return Ft._fromVerification(e,t)}static credentialFromResult(e){const t=e;return hi.credentialFromTaggedObject(t)}static credentialFromError(e){return hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?Ft._fromTokenResponse(t,n):null}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function pi(e,t){return t?Pe(t):(R(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */hi.PROVIDER_ID="phone",hi.PHONE_SIGN_IN_METHOD="phone";class fi extends It{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Nt(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Nt(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Nt(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function mi(e){return ln(e.auth,new fi(e),e.bypassAuthState)}function gi(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),dn(n,new fi(e),e.bypassAuthState)}async function Ii(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),cn(n,new fi(e),e.bypassAuthState)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _i{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise)return;if(await this.onExecution(),!this.pendingPromise)return;this.eventManager.registerConsumer(this)}catch(e){this.pendingPromise&&this.reject(e)}})}async onAuthEvent(e){if(!this.pendingPromise)return;const{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:s,type:o}=e;if(s)return void this.reject(s);const a={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(a))}catch(e){this.reject(e)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return mi;case"linkViaPopup":case"linkViaRedirect":return Ii;case"reauthViaPopup":case"reauthViaRedirect":return gi;default:b(this.auth,"internal-error")}}resolve(e){C(this.pendingPromise,'Pending promise was never set'),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){C(this.pendingPromise,'Pending promise was never set'),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const yi=new j(2e3,1e4);async function vi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(P(e,"operation-not-supported-in-this-environment"));const r=$e(e);k(e,t,zt);const i=pi(r,n);return new Ei(r,"signInViaPopup",t,i).executeNotNull()}async function Ti(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(P(r.auth,"operation-not-supported-in-this-environment"));k(r.auth,t,zt);const i=pi(r.auth,n);return new Ei(r.auth,"reauthViaPopup",t,i,r).executeNotNull()}async function wi(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,zt);const i=pi(r.auth,n);return new Ei(r.auth,"linkViaPopup",t,i,r).executeNotNull()}class Ei extends _i{constructor(e,t,n,r,i){super(e,t,r,i),this.provider=n,this.authWindow=null,this.pollId=null,Ei.currentPopupAction&&Ei.currentPopupAction.cancel(),Ei.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return R(e,this.auth,"internal-error"),e}async onExecution(){C(1===this.filter.length,'Popup operations only handle one event');const e=Sr();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(e=>{this.reject(e)}),this.resolver._isIframeWebStorageSupported(this.auth,e=>{e||this.reject(P(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(P(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ei.currentPopupAction=null}pollUserCancellation(){const e=()=>{this.authWindow?.window?.closed?this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(P(this.auth,"popup-closed-by-user"))},8e3):this.pollId=window.setTimeout(e,yi.get())};e()}}Ei.currentPopupAction=null;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const bi='pendingRedirect',Pi=new Map;class Ai extends _i{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Pi.get(this.auth._key());if(!e){try{const t=await Si(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}Pi.set(this.auth._key(),e)}return this.bypassAuthState||Pi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if("signInViaRedirect"===e.type)return super.onAuthEvent(e);if("unknown"!==e.type){if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}else this.resolve(null)}async onExecution(){}cleanUp(){}}async function Si(e,t){const n=Ci(t),r=Ni(e);if(!await r._isAvailable())return!1;const i='true'===await r._get(n);return await r._remove(n),i}async function ki(e,t){return Ni(e)._set(Ci(t),'true')}function Oi(){Pi.clear()}function Ri(e,t){Pi.set(e._key(),t)}function Ni(e){return Pe(e._redirectPersistence)}function Ci(e){return ke(bi,e.config.apiKey,e.name)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Di(e,t,n){return Li(e,t,n)}async function Li(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e);k(e,t,zt),await r._initializationPromise;const i=pi(r,n);return await ki(i,r),i._openRedirect(r,t,"signInViaRedirect")}function Mi(e,t,n){return Ui(e,t,n)}async function Ui(e,t,n){const r=(0,c.getModularInstance)(e);if(k(r.auth,t,zt),(0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(S(r.auth));await r.auth._initializationPromise;const i=pi(r.auth,n);await ki(i,r.auth);const s=await Hi(r);return i._openRedirect(r.auth,t,"reauthViaRedirect",s)}function ji(e,t,n){return Fi(e,t,n)}async function Fi(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,zt),await r.auth._initializationPromise;const i=pi(r.auth,n);await un(!1,r,t.providerId),await ki(i,r.auth);const s=await Hi(r);return i._openRedirect(r.auth,t,"linkViaRedirect",s)}async function Vi(e,t){return await $e(e)._initializationPromise,xi(e,t,!1)}async function xi(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=pi(r,t),s=new Ai(r,i,n),o=await s.execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,t)),o}async function Hi(e){const t=Sr(`${e.uid}:::`);return e._redirectEventId=t,await e.auth._setRedirectUser(e),await e.auth._persistUserIfCurrent(e),t}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class qi{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Gi(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!zi(e)){const n=e.error.code?.split('auth/')[1]||"internal-error";t.onError(P(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=null===t.eventId||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=6e5&&this.cachedEventUids.clear(),this.cachedEventUids.has(Wi(e))}saveEventToCache(e){this.cachedEventUids.add(Wi(e)),this.lastProcessedEventTime=Date.now()}}function Wi(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(e=>e).join('-')}function zi({type:e,error:t}){return"unknown"===e&&"auth/no-auth-event"===t?.code}function Gi(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return zi(e);default:return!1}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ki(e,t={}){return z(e,"GET","/v1/projects",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const $i=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Bi=/^https?/;async function Ji(e){if(e.config.emulator)return;const{authorizedDomains:t}=await Ki(e);for(const e of t)try{if(Yi(e))return}catch{}b(e,"unauthorized-domain")}function Yi(e){const t=D(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith('chrome-extension://')){const i=new URL(e);return''===i.hostname&&''===r?'chrome-extension:'===n&&e.replace('chrome-extension://','')===t.replace('chrome-extension://',''):'chrome-extension:'===n&&i.hostname===r}if(!Bi.test(n))return!1;if($i.test(e))return r===e;const i=e.replace(/\./g,'\\.');return new RegExp('^(.+\\.'+i+'|'+i+')$','i').test(r)}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Xi=new j(3e4,6e4);function Qi(){const e=Or().___jsl;if(e?.H)for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let t=0;t<e.CP.length;t++)e.CP[t]=null}function Zi(e){return new Promise((t,n)=>{function r(){Qi(),gapi.load('gapi.iframes',{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{Qi(),n(P(e,"network-request-failed"))},timeout:Xi.get()})}if(Or().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else{if(!Or().gapi?.load){const t=Xe('iframefcb');return Or()[t]=()=>{gapi.load?r():n(P(e,"network-request-failed"))},Ye(`${Je.gapiScript}?onload=${t}`).catch(e=>n(e))}r()}}).catch(e=>{throw es=null,e})}let es=null;function ts(e){return es=es||Zi(e),es}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ns=new j(5e3,15e3),rs={style:{position:'absolute',top:'-100px',width:'1px',height:'1px'},'aria-hidden':'true',tabindex:'-1'},is=new Map([["identitytoolkit.googleapis.com",'p'],['staging-identitytoolkit.sandbox.googleapis.com','s'],['test-identitytoolkit.sandbox.googleapis.com','t']]);function ss(e){const t=e.config;R(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?F(t,"emulator/auth/iframe"):`https://${e.config.authDomain}/__/auth/iframe`,r={apiKey:t.apiKey,appName:e.name,v:a.SDK_VERSION},i=is.get(e.config.apiHost);i&&(r.eid=i);const s=e._getFrameworks();return s.length&&(r.fw=s.join(',')),`${n}?${(0,c.querystring)(r).slice(1)}`}async function os(e){const t=await ts(e),n=Or().gapi;return R(n,e,"internal-error"),t.open({where:document.body,url:ss(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:rs,dontclear:!0},t=>new Promise(async(n,r)=>{await t.restyle({setHideOnLeave:!1});const i=P(e,"network-request-failed"),s=Or().setTimeout(()=>{r(i)},ns.get());function o(){Or().clearTimeout(s),n(t)}t.ping(o).then(o,()=>{r(i)})}))}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const as={location:'yes',resizable:'yes',statusbar:'yes',toolbar:'no'};class cs{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch(e){}}}function us(e,t,n,r=500,i=600){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a='';const u={...as,width:r.toString(),height:i.toString(),top:s,left:o},d=(0,c.getUA)().toLowerCase();n&&(a=De(d)?"_blank":n),Ne(d)&&(t=t||"http://localhost",u.scrollbars='yes');const l=Object.entries(u).reduce((e,[t,n])=>`${e}${t}=${n},`,'');if(xe(d)&&'_self'!==a)return ds(t||'',a),new cs(null);const h=window.open(t||'',a,l);R(h,e,"popup-blocked");try{h.focus()}catch(e){}return new cs(h)}function ds(e,t){const n=document.createElement('a');n.href=e,n.target=t;const r=document.createEvent('MouseEvent');r.initMouseEvent('click',!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ls='__/auth/handler',hs='emulator/auth/handler',ps=encodeURIComponent('fac');async function fs(e,t,n,r,i,s){R(e.config.authDomain,e,"auth-domain-config-required"),R(e.config.apiKey,e,"invalid-api-key");const o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:a.SDK_VERSION,eventId:i};if(t instanceof zt){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||'',(0,c.isEmpty)(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[e,t]of Object.entries(s||{}))o[e]=t}if(t instanceof Gt){const e=t.getScopes().filter(e=>''!==e);e.length>0&&(o.scopes=e.join(','))}e.tenantId&&(o.tid=e.tenantId);const u=o;for(const e of Object.keys(u))void 0===u[e]&&delete u[e];const d=await e._getAppCheckToken(),l=d?`#${ps}=${encodeURIComponent(d)}`:'';return`${ms(e)}?${(0,c.querystring)(u).slice(1)}${l}`}function ms({config:e}){return e.emulator?F(e,hs):`https://${e.authDomain}/${ls}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const gs='webStorageSupport';const Is=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=br,this._completeRedirectFn=xi,this._overrideRedirectResult=Ri}async _openPopup(e,t,n,r){C(this.eventManagers[e._key()]?.manager,'_initialize() not called before _openPopup()');return us(e,await fs(e,t,n,D(),r),Sr())}async _openRedirect(e,t,n,r){await this._originValidation(e);return Rr(await fs(e,t,n,D(),r)),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(C(n,'If manager is not set, promise should be'),n)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await os(e),n=new qi(e);return t.register('authEvent',t=>{R(t?.authEvent,e,"invalid-auth-event");return{status:n.onEvent(t.authEvent)?"ACK":"ERROR"}},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(gs,{type:gs},n=>{const r=n?.[0]?.[gs];void 0!==r&&t(!!r),b(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Ji(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return He()||Ce()||Fe()}};class _s{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return N('unexpected MultiFactorSessionType')}}}class ys extends _s{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new ys(e)}_finalizeEnroll(e,t,n){return dr(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Br(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class vs{constructor(){}static assertion(e){return ys._fromCredential(e)}}vs.FACTOR_ID='phone';class Ts{static assertionForEnrollment(e,t){return ws._fromSecret(e,t)}static assertionForSignIn(e,t){return ws._fromEnrollmentId(e,t)}static async generateSecret(e){const t=e;R(void 0!==t.user?.auth,"internal-error");const n=await(r=t.user.auth,i={idToken:t.credential,totpEnrollmentInfo:{}},z(r,"POST","/v2/accounts/mfaEnrollment:start",W(r,i)));var r,i;return Es._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}}Ts.FACTOR_ID="totp";class ws extends _s{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new ws(t,void 0,e)}static _fromEnrollmentId(e,t){return new ws(t,e)}async _finalizeEnroll(e,t,n){return R(void 0!==this.secret,e,"argument-error"),lr(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){R(void 0!==this.enrollmentId&&void 0!==this.otp,e,"argument-error");const n={verificationCode:this.otp};return Jr(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}}class Es{constructor(e,t,n,r,i,s,o){this.sessionInfo=s,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new Es(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(bs(e)||bs(t))&&(n=!0),n&&(bs(e)&&(e=this.auth.currentUser?.email||'unknownuser'),bs(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function bs(e){return void 0===e||0===e?.length}var Ps="@firebase/auth",As="1.13.11";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Ss{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(e)}}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(t=>{e(t?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){R(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ks(e){switch(e){case"Node":return'node';case"ReactNative":return'rn';case"Worker":return'webworker';case"Cordova":return'cordova';case"WebExtension":return'web-extension';default:return}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Os=(0,c.getExperimentalSetting)('authIdTokenMaxAge')||300;let Rs=null;const Ns=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&((new Date).getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>Os)return;const i=n?.token;Rs!==i&&(Rs=i,await fetch(e,{method:i?'POST':'DELETE',headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Cs(e=(0,a.getApp)()){const t=(0,a._getProvider)(e,'auth');if(t.isInitialized())return t.getImmediate();const n=dt(e,{popupRedirectResolver:Is,persistence:[Kr,_r,br]}),r=(0,c.getExperimentalSetting)('authTokenSyncURL');if(r&&'boolean'==typeof isSecureContext&&isSecureContext){const e=new URL(r,location.origin);if(location.origin===e.origin){const t=Ns(e.toString());Zn(n,t,()=>t(n.currentUser)),Qn(n,e=>t(e))}}const i=(0,c.getDefaultEmulatorHost)('auth');return i&&ht(n,`http://${i}`),n}var Ds;Je={loadJS:function(e){return new Promise((t,n)=>{const r=document.createElement('script');try{(0,a._setTrustedScriptSrc)(r,e)}catch(e){return void n(e)}r.onload=t,r.onerror=e=>{const t=P("internal-error");t.customData=e,n(t)},r.type='text/javascript',r.charset='UTF-8',(document.getElementsByTagName('head')?.[0]??document).appendChild(r)})},gapiScript:'https://apis.google.com/js/api.js',recaptchaV2Script:'https://www.google.com/recaptcha/api.js',recaptchaEnterpriseScript:'https://www.google.com/recaptcha/enterprise.js?render='},Ds="Browser",(0,a._registerComponent)(new d.Component("auth",(e,{options:t})=>{const n=e.getProvider('app').getImmediate(),r=e.getProvider('heartbeat'),i=e.getProvider('app-check-internal'),{apiKey:s,authDomain:o}=n.options;R(s&&!s.includes(':'),"invalid-api-key",{appName:n.name});const a={apiKey:s,authDomain:o,clientPlatform:Ds,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:qe(Ds)},c=new Ke(n,r,i,a);return lt(c,t),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),(0,a._registerComponent)(new d.Component("auth-internal",e=>(e=>new Ss(e))($e(e.getProvider("auth").getImmediate())),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,a.registerVersion)(Ps,As,ks(Ds)),(0,a.registerVersion)(Ps,As,'esm2020')},914,[905,907,909,906]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.useReducedMotion=function(){const[e,n]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{let e=!0;u.default.isReduceMotionEnabled().then(t=>e&&n(t)).catch(()=>{});const t=u.default.addEventListener('reduceMotionChanged',n);return()=>{e=!1,t.remove()}},[]),e};var e,t=r(d[0]),n=r(d[1]),u=(e=n)&&e.__esModule?e:{default:e}},915,[12,100]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.reportIfOversized=p,_e.handleImageLoaded=h,_e.activate=f,_e.initObserveIntegrationIfNeededImpl=v,_e.initObserveIntegrationIfNeeded=function(){if(l)return;l=!0,v(f)};var t=r(d[0]),n=e(r(d[1])),o=e(r(d[2]));const s=1.5;let l=!1;const u=new Set(['http:','https:','file:','android.resource:']);function c(e,t){let n;try{n=new URL(e)}catch{return null}if(!u.has(n.protocol))return null;const o=n.toString();n.username='',n.password='',t||(n.search='',n.hash='');const s=n.toString();return{url:s,sanitized:s!==o}}function p(e,t){if(!e.enabled||!e.appMetrics)return;const{width:n,height:o,screenWidth:s,screenHeight:l,pixelRatio:u}=t;if(!(t.url&&n>0&&o>0))return;const p=s*l*u*u;if(!(p>0)||n*o<=p*e.threshold)return;const h=c(t.url,e.includeUrlParams);if(!h)return;const f=h.url;if(!e.reported.has(f)){e.reported.add(f);try{e.appMetrics.logEvent('expo-image.oversized',{displayName:'Oversized image loaded',severity:'warn',body:`Image loaded at ${n}\xd7${o}px is far larger than this device's screen (${s}\xd7${l}pt @${u}x). Constrain it with the maxWidth/maxHeight load options.`,attributes:{url:f,urlSanitized:h.sanitized,imageWidth:n,imageHeight:o,screenWidth:s,screenHeight:l,pixelRatio:u}})}catch{console.warn('[expo-image] Failed to logEvent for oversized image.')}}}function h(e,t,s=p){const l=n.default.get('screen');s(e,{...t,screenWidth:l.width,screenHeight:l.height,pixelRatio:o.default.get()})}function f(e,t,n=h){const o=t['expo-image'],l='object'==typeof o&&null!==o?o:{};e.enabled=!!o,e.threshold=l.oversizeThreshold??s,e.includeUrlParams=l.includeUrlParams??!1,e.reported=new Set,e.enabled&&!e.subscription&&e.imageModule?e.subscription=e.imageModule.addListener('imageLoaded',t=>n(e,t)):!e.enabled&&e.subscription&&(e.subscription.remove(),e.subscription=null)}function v(e){const n=(0,t.requireOptionalNativeModule)('ExpoObserve');if(!n)return;const o={enabled:!1,threshold:s,includeUrlParams:!1,reported:new Set,subscription:null,appMetrics:(0,t.requireOptionalNativeModule)('ExpoAppMetrics'),imageModule:(0,t.requireOptionalNativeModule)('ExpoImage')};e(o,n.getIntegrations()),n.addListener('configure',({integrations:t})=>e(o,t))}},916,[554,134,181]);
__d(function(g,r,i,a,m,e,d){},917,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.resolveSvgVariables=p,Object.defineProperty(_e,"Image",{enumerable:!0,get:function(){return C}});var t=r(d[0]),n=r(d[1]),s=e(r(d[2])),c=e(r(d[3])),o=e(r(d[4])),l=e(r(d[5])),u=e(r(d[6])),f=r(d[7]),h=r(d[8]);function y(e){if(null==e)return null;return(Array.isArray(e)?e:[e]).map(e=>'string'==typeof e?{effect:e}:e)}function p(e){return null==e?null:Object.fromEntries(Object.entries(e).map(([e,t])=>[e,String(t)]))}let w=!1,A=!1;class C extends s.default.PureComponent{constructor(e){super(e),this.nativeViewRef=(0,n.createSnapshotFriendlyRef)(),this.containerViewRef=(0,n.createSnapshotFriendlyRef)()}getAnimatableRef=()=>this.containerViewRef.current;static Image=u.default.Image;static async prefetch(e,t){let n,s='memory-disk';switch(typeof t){case'string':s=t;break;case'object':s=t.cachePolicy??s,n=t.headers}return u.default.prefetch(Array.isArray(e)?e:[e],s,n)}static async clearMemoryCache(){return await u.default.clearMemoryCache()}static async clearDiskCache(){return await u.default.clearDiskCache()}static async getCachePathAsync(e){return await u.default.getCachePathAsync(e)}static async writeToCacheAsync(e,t){return await u.default.writeToCacheAsync(e,t)}static async readFromCacheAsync(e){return await u.default.readFromCacheAsync(e)}static configureCache(e){return u.default.configureCache(e)}static async generateBlurhashAsync(e,t){return u.default.generateBlurhashAsync(e,t)}static async generateThumbhashAsync(e){return u.default.generateThumbhashAsync(e)}async startAnimating(){await(this.nativeViewRef.current?.startAnimating())}async stopAnimating(){await(this.nativeViewRef.current?.stopAnimating())}async lockResourceAsync(){await(this.nativeViewRef.current?.lockResourceAsync())}async unlockResourceAsync(){await(this.nativeViewRef.current?.unlockResourceAsync())}async reloadAsync(){await(this.nativeViewRef.current?.reloadAsync())}static async loadAsync(e,t){const n=(0,h.resolveSource)(e),s=t?.tintColor?{...t,tintColor:(0,o.default)(t.tintColor)}:t;return await u.default.loadAsync(n,s)}render(){const{style:e,source:n,placeholder:s,contentFit:o,contentPosition:u,transition:C,fadeDuration:v,resizeMode:R,defaultSource:b,loadingIndicatorSource:V,sfEffect:S,...k}=this.props,{resizeMode:P,fontWeight:I,color:F,fontSize:j,...M}=c.default.flatten(e)||{},T=R??P;!b&&!V||w||(console.warn('[expo-image]: `defaultSource` and `loadingIndicatorSource` props are deprecated, use `placeholder` instead'),w=!0),k.children&&!A&&(console.warn('The <Image> component does not support children. If you want to render content on top of the image, consider using the <ImageBackground> component or absolute positioning.'),A=!0);const _=(0,h.resolveSources)(n),z=Array.isArray(_)&&_.some(e=>e?.uri?.startsWith('sf:/')),O=z&&j?{width:j,height:j,...M}:M;return(0,t.jsx)(l.default,{...k,style:O,source:_,placeholder:(0,h.resolveSources)(s??b??V),contentFit:(0,f.resolveContentFit)(o,T,z),contentPosition:(0,f.resolveContentPosition)(u),transition:(0,f.resolveTransition)(C,v),sfEffect:y(S),svgVariables:p(k.svgVariables),tintColor:z&&F&&!k.tintColor?F:k.tintColor,symbolWeight:z?'number'==typeof I?String(I):I:null,symbolSize:z&&j?j:null,nativeViewRef:this.nativeViewRef,containerViewRef:this.containerViewRef})}}},918,[6,554,12,28,35,919,939,925,924]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return b}});var t=r(d[0]);r(d[1]);var o=e(r(d[2])),n=e(r(d[3])),l=e(r(d[4])),c=e(r(d[5])),s=e(r(d[6]));function u(e){return t=>{const o=t.target;e?.({source:{url:o.currentSrc,width:o.naturalWidth,height:o.naturalHeight,mediaType:null},cacheType:'none'})}}function f(e){return({source:t})=>{e?.({error:`Failed to load image from url: ${t?.uri}`})}}function h(e,t){e?.style.setProperty('--expo-image-width',`${t.width}px`),e?.style.setProperty('--expo-image-height',`${t.height}px`)}function y(e){return'flip-from-bottom'===e?.effect||'flip-from-top'===e?.effect||'flip-from-left'===e?.effect||'flip-from-right'===e?.effect}function p(e,t){const o=e&&'uri'in e&&e.uri||'';return t?[t,o].join('-'):o}function b({source:e,placeholder:c,contentFit:b,contentPosition:P,placeholderContentFit:x,cachePolicy:j,onLoad:v,transition:F,onError:w,responsivePolicy:C,onLoadEnd:E,onDisplay:L,priority:_,loading:S,blurRadius:$,recyclingKey:M,style:R,nativeViewRef:T,accessibilityLabel:V,alt:A,tintColor:D,containerViewRef:K,draggable:N,dataSet:O,svgVariables:z,...H}){const W=x||'scale-down',k={objectFit:x||b},q=S??(null==C||'static'===C?'lazy':void 0),B=(0,s.default)(e,C,K,y(F)?h:null),G=c?.[0],I=p(G,M),J=G?.uri?[I,({onAnimationFinished:e})=>(o,n)=>(0,t.jsx)(l.default,{ref:T,source:G,style:{objectFit:W,...$?{filter:`blur(${$}px)`}:{},...n},className:o,events:{onTransitionEnd:[e]},contentPosition:{left:'50%',top:'50%'},hashPlaceholderContentPosition:P,hashPlaceholderStyle:k,accessibilityLabel:V??A,cachePolicy:j,priority:_,loading:q,tintColor:D,draggable:N})]:null,Q=[p(B??G,M),({onAnimationFinished:e,onReady:o,onMount:n,onError:c})=>(s,h)=>(0,t.jsx)(l.default,{ref:T,source:B||G,events:{onError:[f(w),E,c],onLoad:[u(v),E,o],onMount:[n],onTransitionEnd:[e],onDisplay:[L]},style:{objectFit:B?b:W,...$?{filter:`blur(${$}px)`}:{},...h},className:s,cachePolicy:j,priority:_,loading:q,contentPosition:B?P:{top:'50%',left:'50%'},hashPlaceholderContentPosition:P,hashPlaceholderStyle:k,accessibilityLabel:V,tintColor:D,draggable:N})];return(0,t.jsx)(o.default,{ref:K,dataSet:{...O,expoimage:'true'},style:[{overflow:'hidden'},R],...H,children:(0,t.jsx)(n.default,{transition:F,recyclingKey:M,initial:J,children:Q})})}(0,c.default)()},919,[6,12,109,920,921,937,938]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return f}}),_e.getAnimatorFromTransition=c;var t,n=r(d[0]),e=r(d[1]),s=(t=e)&&t.__esModule?t:{default:t};const o=['cross-dissolve','flip-from-left','flip-from-right','flip-from-top','flip-from-bottom'];function u(t,n){return s.default.useMemo(()=>{if(!t)return null;const[e,s]=t;return{animationKey:e,persistedElement:s,status:n||'mounted'}},[t?.[0]])}function l(t,n){return t?.includes('flip')?n?.includes('ease')?'ease-in-out':'linear':n||null}function c(t){if(!t?.duration)return null;const n=(e=t.effect,o.includes(e)?e:'cross-dissolve');var e;if(!n)return{startingClass:'',animateInClass:'',animateOutClass:'',containerClass:'',timingFunction:'linear',animationClass:'',duration:0};const s=l(n,t.timing),u=`image-timing-${s}`;return{startingClass:`${n}-start`,animateInClass:[n,'transitioning',`${n}-active`,u].join(' '),animateOutClass:[n,`${n}-end`,u].join(' '),containerClass:`${n}-container`,timingFunction:s,animationClass:n,duration:t?.duration||0}}function f({children:t,initial:e,transition:o,recyclingKey:l}){const f=c(o),y=u(e,'active'),[p,C]=s.default.useState(y?[y]:[]),[K,v]=s.default.useState(l??'');K!==(l??'')&&(v(l??''),C(y?[y]:[]));const F=t=>{C(n=>n.filter(n=>!!t&&n.animationKey!==t||'in'===n.status||'active'===n.status))},h=u(t);s.default.useEffect(()=>{C(t=>{if(!h)return t;return t.findIndex(t=>t.animationKey===h.animationKey)>=0?f?t.map(t=>t.animationKey===h.animationKey?{...h,status:'in'}:{...t,status:'out'}):[{...h,status:'in'}]:[...t,h]})},[h]);const j={transitionDuration:`${f?.duration||0}ms`,transitionTimingFunction:f?.timingFunction||'linear'},$={in:f?.animateInClass,out:f?.animateOutClass,mounted:f?.startingClass};return(0,n.jsx)(n.Fragment,{children:[...p].filter(t=>'errored'!==t.status).map(s=>{const o=s.status,u=$[o];return(0,n.jsx)("div",{className:f?.containerClass,children:(l=s,t[0]===l.animationKey?t[1]({onReady:()=>{C(f?t=>t.map(t=>t===h?{...t,status:'in'}:{...t,status:'out'}):[{...l,status:'in'}])},onAnimationFinished:()=>{C([{...l,status:'in'}])},onError:()=>{C(t=>t.map(t=>t===l?{...t,status:'errored'}:t))}}):e?.[0]===l.animationKey?e[1]({onAnimationFinished:()=>{'out'===l.status&&F(l.animationKey)},onError:()=>{C(t=>t.map(t=>t===l?{...t,status:'errored'}:t))}}):l.persistedElement({onAnimationFinished:()=>{F(l.animationKey)}}))(u,j)},s.animationKey);var l})})}},920,[6,12]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return b}});var t=r(d[0]),o=r(d[1]),n=e(o),s=r(d[2]),l=e(s),c=r(d[3]),u=r(d[4]),f=r(d[5]);function h(e="normal"){return e&&['low','high'].includes(e)?e:'auto'}function P(e){return e&&'srcset'in e?{srcSet:e.srcset,sizes:e.sizes}:{}}var b=n.default.forwardRef(({source:e,events:n,contentPosition:b,hashPlaceholderContentPosition:y,priority:j,loading:v,style:_,hashPlaceholderStyle:p,tintColor:C,className:E,accessibilityLabel:H,cachePolicy:I,draggable:O,...S},x)=>{(0,o.useEffect)(()=>{n?.onMount?.forEach(e=>e?.())},[]);const F=(0,o.useId)().replace(/[\xab\xbb]/g,'_'),{resolvedSource:M,isImageHash:w}=(0,u.useImageHashes)(e),z=(0,f.getObjectPositionFromContentPositionObject)(w?y:b),N=(0,u.useHeaders)(M,I,n?.onError);return N?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.default,{id:F,tintColor:C}),(0,t.jsx)("img",{ref:x,alt:H,className:E,src:N?.uri||void 0,style:{objectPosition:z,...f.absoluteFilledPosition,...(0,s.getTintColorStyle)(F,C),..._,...w?p:{}},fetchPriority:h(j||'normal'),loading:v||void 0,draggable:O,...(0,c.getImageWrapperEventHandler)(n,N),...P(e),...S},e?.uri)]}):null})},921,[6,12,922,923,929,936]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return n}}),_e.getTintColorStyle=function(e,t){if(!t)return{};return{filter:`url(#expo-image-tint-${e})`}};var e,t=r(d[0]),o=r(d[1]);function n({id:e,tintColor:o}){return o?(0,t.jsx)("svg",{style:l.svg,children:(0,t.jsx)("defs",{children:(0,t.jsxs)("filter",{id:`expo-image-tint-${e}`,children:[(0,t.jsx)("feFlood",{floodColor:o}),(0,t.jsx)("feComposite",{in2:"SourceAlpha",operator:"atop"})]})})}):null}const l=((e=o)&&e.__esModule?e:{default:e}).default.create({svg:{width:0,height:0}})},922,[6,28]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.getImageWrapperEventHandler=function(o,e){return{onLoad:n=>{o?.onLoad?.forEach(o=>o?.(n)),'undefined'!=typeof window&&window.requestAnimationFrame(()=>{o?.onDisplay?.forEach(n=>n?.())})},onTransitionEnd:()=>o?.onTransitionEnd?.forEach(n=>n?.()),onError:()=>{e?.uri&&(0,n.isBlurhashString)(e?.uri)||o?.onError?.forEach(n=>n?.({source:e||null}))}}};var n=r(d[0])},923,[924]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.isBlurhashString=h,_e.isThumbhashString=o,_e.isSFSymbolString=l,_e.resolveSFSymbolString=f,_e.resolveSource=b,_e.resolveSources=function(e){if(Array.isArray(e))return e.map(b).filter(Boolean);if((0,t.isImageRef)(e))return e;return[b(e)].filter(Boolean)},r(d[0]);var e,t=r(d[1]),u=r(d[2]),n=(e=u)&&e.__esModule?e:{default:e},s=r(d[3]);function h(e){return/^(blurhash:\/)+[\w#$%*+,\-.:;=?@[\]^_{}|~]+(\/[\d.]+)*$/.test(e)}function o(e){return e.startsWith('thumbhash:/')}function l(e){return e.startsWith('sf:')}function f(e){return{uri:`sf:/${e.slice(3)}`}}function b(e){if('string'==typeof e)return h(e)?(0,s.resolveBlurhashString)(e):o(e)?(0,s.resolveThumbhashString)(e):l(e)?f(e):{uri:e};if('number'==typeof e)return(0,n.default)(e);if('object'==typeof e&&(e?.blurhash||e?.thumbhash)){const{blurhash:t,thumbhash:u,...n}=e;return{...u?(0,s.resolveThumbhashString)(u):(0,s.resolveBlurhashString)(t),...n}}return e??null}},924,[554,925,926,928]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.resolveContentFit=function(t,s,f){if(t)return t;if(s)switch(o||(console.log('[expo-image]: Prop "resizeMode" is deprecated, use "contentFit" instead'),o=!0),s){case'contain':case'cover':case'none':return s;case'stretch':return'fill';case'center':return'scale-down';case'repeat':return n||(console.log('[expo-image]: Resize mode "repeat" is no longer supported'),n=!0),'cover';default:throw new Error(`Unhandled resizeMode case: ${s}`)}return f?'contain':'cover'},e.resolveContentPosition=function(t){if('string'==typeof t){const o={center:{top:'50%',left:'50%'},top:{top:0,left:'50%'},right:{top:'50%',right:0},bottom:{bottom:0,left:'50%'},left:{top:'50%',left:0},'top center':{top:0,left:'50%'},'top right':{top:0,right:0},'top left':{top:0,left:0},'right center':{top:'50%',right:0},'right top':{top:0,right:0},'right bottom':{bottom:0,right:0},'bottom center':{bottom:0,left:'50%'},'bottom right':{bottom:0,right:0},'bottom left':{bottom:0,left:0},'left center':{top:'50%',left:0},'left top':{top:0,left:0},'left bottom':{bottom:0,left:0}},n=o[t];return n||(console.warn(`[expo-image]: Content position "${t}" is invalid`),o.center)}return t??{top:'50%',left:'50%'}},e.resolveTransition=function(t,o){if('number'==typeof t)return{duration:t};if(!t&&'number'==typeof o)return s||(console.warn('[expo-image]: Prop "fadeDuration" is deprecated, use "transition" instead'),s=!0),{duration:o};return t??null},e.isImageRef=function(o){return o instanceof t.SharedRef&&'image'===o.nativeRefType};var t=r(d[0]);let o=!1,n=!1,s=!1},925,[554]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return c}}),_e.setCustomSourceTransformer=o,Object.defineProperty(_e,"pickScale",{enumerable:!0,get:function(){return f}});var t=e(r(d[0])),n=e(r(d[1]));let u;function o(e){u=e}function c(e){if('object'==typeof e)return e;const o=t.default.getAssetByID(e);if(!o)return;const c=new n.default('https://expo.dev',null,o);return u?u(c):c.defaultAsset()}Object.defineProperty(c,'setCustomSourceTransformer',{get:()=>o});const{pickScale:f}=n.default},926,[214,927]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return n}}),r(d[0]);var e,t=r(d[1]),s=(e=t)&&e.__esModule?e:{default:e};function c(e){const t=n.pickScale(e.scales,s.default.get()),c=1===t?'':'@'+t+'x',o=e.type?`.${e.type}`:'';return e.httpServerLocation.replace(/\.\.\//g,'_')+'/'+e.name+c+o}class n{constructor(e,t,s){this.serverUrl=e||'https://expo.dev',this.jsbundleUrl=null,this.asset=s}isLoadedFromServer(){return!0}isLoadedFromFileSystem(){return!1}defaultAsset(){return this.assetServerURL()}assetServerURL(){const e=new URL(c(this.asset),this.serverUrl);return e.searchParams.set('platform',"web"),e.searchParams.set('hash',this.asset.hash),this.fromSource(e.toString().replace(e.origin,''))}fromSource(e){return{__packager_asset:!0,width:this.asset.width??void 0,height:this.asset.height??void 0,uri:e,scale:n.pickScale(this.asset.scales,s.default.get())}}static pickScale(e,t){for(const s of e)if(s>=t)return s;return e[e.length-1]||1}}},927,[554,181]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.resolveBlurhashString=function(t){const[h,u="",s=""]=t.replace(/^blurhash:\//,'').split('/');return{uri:'blurhash:/'+h,width:parseInt(u,10)||16,height:parseInt(s,10)||16}},e.resolveThumbhashString=function(t){return{uri:'thumbhash:/'+t.replace(/^thumbhash:\//,'')}}},928,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.useThumbhash=o,_e.useImageHashes=function(t){const[u,c]=o(t),[n,h]=(0,s.useBlurhash)(t);return(0,e.useMemo)(()=>c||h?n||u?{resolvedSource:n??u,isImageHash:!0}:{resolvedSource:null,isImageHash:!0}:{resolvedSource:t,isImageHash:!1},[n,u,c,h,t])},_e.useHeaders=function(s,t,u){const[o,c]=(0,e.useState)(null);if((0,e.useEffect)(()=>{(async()=>{if(s?.headers&&s.uri)try{const e=await fetch(s.uri,{headers:s.headers,cache:'none'===t?'no-cache':'default',redirect:'follow'});if(!e.ok)throw new Error(`Failed to fetch image: ${e.status} ${e.statusText}`);const u=await e.blob();c(e=>(e&&URL.revokeObjectURL(e),URL.createObjectURL(u)))}catch{u?.forEach(e=>e?.({source:s}))}})()},[s]),!s?.headers)return s;if(!o)return null;return{...s,uri:o}};var e=r(d[0]),s=r(d[1]),t=r(d[2]),u=r(d[3]);function o(s){const o=(0,t.isThumbhashString)(s?.uri||''),c=s?.uri?.replace(/thumbhash:\//,'')??'';return[(0,e.useMemo)(()=>o?{uri:(0,u.thumbHashStringToDataURL)(c)}:null,[c,o]),o]}},929,[12,930,924,935]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.useBlurhash=function(e,u=1){u=u||1;const[l,s]=(0,t.useState)(null),w=(e?.uri&&(0,h.isBlurhashString)(e.uri))??!1;(0,t.useEffect)(()=>{let t=!1;if(!e||!e.uri||!w)return;const h=e.uri.replace(/blurhash:\//,''),l=(0,n.default)(h,e.width??o.width,e.height??o.height,u),f=document.createElement('canvas'),b=document.createElement('canvas');f.width=e.width??o.width,f.height=e.height??o.height,b.width=(e.width??o.width)*c,b.height=(e.height??o.height)*c;const v=f.getContext('2d');if(!v)return void console.warn('Failed to decode blurhash');const L=v.createImageData(f.width,f.height);L.data.set(l),v.putImageData(L,0,0);const R=b.getContext('2d');if(R)return R.scale(c,c),R.drawImage(f,0,0),b.toBlob(e=>{t||s(t=>(t&&URL.revokeObjectURL(t),e?URL.createObjectURL(e):t))}),function(){t=!0,s(e=>(e&&URL.revokeObjectURL(e),null))};console.warn('Failed to decode blurhash')},[e?.uri,e?.height,e?.width,u,w]);return[(0,t.useMemo)(()=>l?{uri:l}:null,[l]),w]};var e,t=r(d[0]),h=r(d[1]),u=r(d[2]),n=(e=u)&&e.__esModule?e:{default:e};const o={width:32,height:32},c=10},930,[12,924,931]);
__d(function(_g,_r,_i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"isBlurhashValid",{enumerable:!0,get:function(){return s}});var t=_r(d[0]),r=_r(d[1]),n=_r(d[2]);const o=n=>{const o=n[0],s=n[1];if(!o||!s||n.length<6)throw new r.ValidationError('The blurhash string must be at least 6 characters');const l=(0,t.decode83)(o),i=(0,t.decode83)(s),u=Math.floor(l/9)+1,c=l%9+1;if(n.length!==4+2*c*u)throw new r.ValidationError(`blurhash length mismatch: length is ${n.length} but it should be ${4+2*c*u}`);return{sizeFlag:l,quantisedMaximumValue:i}},s=t=>{try{o(t)}catch(t){return{result:!1,errorReason:t.message}}return{result:!0}},l=t=>{const r=t>>16,o=t>>8&255,s=255&t;return[(0,n.sRGBToLinear)(r),(0,n.sRGBToLinear)(o),(0,n.sRGBToLinear)(s)]},i=(t,r)=>{const o=Math.floor(t/361),s=Math.floor(t/19)%19,l=t%19;return[(0,n.signPow)((o-9)/9,2)*r,(0,n.signPow)((s-9)/9,2)*r,(0,n.signPow)((l-9)/9,2)*r]};var u=(r,s,u,c)=>{const{sizeFlag:h,quantisedMaximumValue:f}=o(r);c=1|(c||1);const g=Math.floor(h/9)+1,b=h%9+1,M=(f+1)/166,w=new Array(b*g);for(let n=0;n<w.length;n++)if(0===n){const o=(0,t.decode83)(r.substring(2,6));w[n]=l(o)}else{const o=(0,t.decode83)(r.substring(4+2*n,6+2*n));w[n]=i(o,M*c)}const P=4*s,B=new Uint8ClampedArray(P*u);for(let t=0;t<u;t++)for(let r=0;r<s;r++){let o=0,l=0,i=0;for(let n=0;n<g;n++)for(let c=0;c<b;c++){const h=Math.cos(Math.PI*r*c/s)*Math.cos(Math.PI*t*n/u),f=w[c+n*b];o+=f[0]*h,l+=f[1]*h,i+=f[2]*h}const c=(0,n.linearTosRGB)(o),h=(0,n.linearTosRGB)(l),f=(0,n.linearTosRGB)(i);B[4*r+0+t*P]=c,B[4*r+1+t*P]=h,B[4*r+2+t*P]=f,B[4*r+3+t*P]=255}return B}},931,[932,933,934]);
__d(function(g,r,_i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"decode83",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"encode83",{enumerable:!0,get:function(){return o}});const t=['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','#','$','%','*','+',',','-','.',':',';','=','?','@','[',']','^','_','{','|','}','~'],n=n=>{let o=0;for(const c of n){o=83*o+t.indexOf(c)}return o},o=(n,o)=>{let c='';for(let f=1;f<=o;f++){const u=Math.floor(n)/Math.pow(83,o-f)%83;c+=t[Math.floor(u)]}return c}},932,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return t}});class t extends Error{constructor(t){super(t),this.name='ValidationError',this.message=t}}},933,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"sRGBToLinear",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"linearTosRGB",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"sign",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"signPow",{enumerable:!0,get:function(){return u}});const t=t=>{const n=t/255;return n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)},n=t=>{const n=Math.max(0,Math.min(1,t));return n<=.0031308?Math.trunc(12.92*n*255+.5):Math.trunc(255*(1.055*Math.pow(n,.4166666666666667)-.055)+.5)},o=t=>t<0?-1:1,u=(t,n)=>o(t)*Math.pow(Math.abs(t),n)},934,[]);
__d(function(_g,_r,_i,_a,m,e,d){"use strict";function t(t){const{PI:r,min:n,max:f,cos:s,round:a}=Math,l=t[0]|t[1]<<8|t[2]<<16,u=t[3]|t[4]<<8,c=(63&l)/63,h=(l>>6&63)/31.5-1,i=(l>>12&63)/31.5-1,b=(l>>18&31)/31,g=l>>23,p=(u>>3&63)/63,A=(u>>9&63)/63,T=u>>15,w=f(3,T?g?5:7:7&u),x=f(3,T?7&u:g?5:7),H=g?(15&t[5])/15:1,R=(t[5]>>4)/15,U=g?6:5;let y=0;const M=(o,r,n)=>{const f=[];for(let s=0;s<r;s++)for(let a=s?0:1;a*r<o*(r-s);a++)f.push(((t[U+(y>>1)]>>((1&y++)<<2)&15)/7.5-1)*n);return f},_=M(w,x,b),C=M(3,3,1.25*p),D=M(3,3,1.25*A),L=g?M(5,5,R):null,P=o(t),v=a(P>1?32:32*P),B=a(P>1?32/P:32),G=new Uint8Array(v*B*4),I=[],S=[];for(let t=0,o=0;t<B;t++)for(let a=0;a<v;a++,o+=4){let l=c,u=h,b=i,p=H;for(let t=0,o=f(w,g?5:3);t<o;t++)I[t]=s(r/v*(a+.5)*t);for(let o=0,n=f(x,g?5:3);o<n;o++)S[o]=s(r/B*(t+.5)*o);for(let t=0,o=0;t<x;t++)for(let r=t?0:1,n=2*S[t];r*x<w*(x-t);r++,o++)l+=_[o]*I[r]*n;for(let t=0,o=0;t<3;t++)for(let r=t?0:1,n=2*S[t];r<3-t;r++,o++){const t=I[r]*n;u+=C[o]*t,b+=D[o]*t}if(g)for(let t=0,o=0;t<5;t++)for(let r=t?0:1,n=2*S[t];r<5-t;r++,o++)p+=L[o]*I[r]*n;const A=l-.6666666666666666*u,T=(3*l-A+b)/2,R=T-b;G[o]=f(0,255*n(1,T)),G[o+1]=f(0,255*n(1,R)),G[o+2]=f(0,255*n(1,A)),G[o+3]=f(0,255*n(1,p))}return{w:v,h:B,rgba:G}}function o(t){const o=t[3],r=128&t[2],n=128&t[4];return(n?r?5:7:7&o)/(n?7&o:r?5:7)}function r(t,o,r){const n=4*t+1,f=6+o*(5+n),s=[137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,t>>8,255&t,0,0,o>>8,255&o,8,6,0,0,0,0,0,0,0,f>>>24,f>>16&255,f>>8&255,255&f,73,68,65,84,120,1],a=[0,498536548,997073096,651767980,1994146192,1802195444,1303535960,1342533948,-306674912,-267414716,-690576408,-882789492,-1687895376,-2032938284,-1609899400,-1111625188];let l=1,u=0;for(let t=0,f=0,a=n-1;t<o;t++,a+=n-1)for(s.push(t+1<o?0:1,255&n,n>>8,255&~n,n>>8^255,0),u=(u+l)%65521;f<a;f++){const t=255&r[f];s.push(t),l=(l+t)%65521,u=(u+l)%65521}s.push(u>>8,255&u,l>>8,255&l,0,0,0,0,0,0,0,0,73,69,78,68,174,66,96,130);for(let[t,o]of[[12,29],[37,41+f]]){let r=-1;for(let n=t;n<o;n++)r^=s[n],r=r>>>4^a[15&r],r=r>>>4^a[15&r];r=~r,s[o++]=r>>>24,s[o++]=r>>16&255,s[o++]=r>>8&255,s[o++]=255&r}return'data:image/png;base64,'+btoa(String.fromCharCode(...s))}function n(o){const n=t(o);return r(n.w,n.h,n.rgba)}Object.defineProperty(e,'__esModule',{value:!0}),e.rgbaToThumbHash=function(t,o,r){if(t>100||o>100)throw new Error(`${t}x${o} doesn't fit in 100x100`);const{PI:n,round:f,max:s,cos:a,abs:l}=Math;let u=0,c=0,h=0,i=0;for(let n=0,f=0;n<t*o;n++,f+=4){const t=r[f+3]/255;u+=t/255*r[f],c+=t/255*r[f+1],h+=t/255*r[f+2],i+=t}i&&(u/=i,c/=i,h/=i);const b=i<t*o,g=b?5:7,p=s(1,f(g*t/s(t,o))),A=s(1,f(g*o/s(t,o))),T=[],w=[],x=[],H=[];for(let n=0,f=0;n<t*o;n++,f+=4){const t=r[f+3]/255,o=u*(1-t)+t/255*r[f],s=c*(1-t)+t/255*r[f+1],a=h*(1-t)+t/255*r[f+2];T[n]=(o+s+a)/3,w[n]=(o+s)/2-a,x[n]=o-s,H[n]=t}const R=(r,f,u)=>{let c=0;const h=[];let i=0;const b=[];for(let g=0;g<u;g++)for(let p=0;p*u<f*(u-g);p++){let f=0;for(let o=0;o<t;o++)b[o]=a(n/t*p*(o+.5));for(let s=0;s<o;s++)for(let l=0,u=a(n/o*g*(s+.5));l<t;l++)f+=r[l+s*t]*b[l]*u;f/=t*o,p||g?(h.push(f),i=s(i,l(f))):c=f}if(i)for(let t=0;t<h.length;t++)h[t]=.5+.5/i*h[t];return[c,h,i]},[U,y,M]=R(T,s(3,p),s(3,A)),[_,C,D]=R(w,3,3),[L,P,v]=R(x,3,3),[B,G,I]=b?R(H,5,5):[],S=t>o,$=f(63*U)|f(31.5+31.5*_)<<6|f(31.5+31.5*L)<<12|f(31*M)<<18|(b?1:0)<<23,j=(S?A:p)|f(63*D)<<3|f(63*v)<<9|(S?1:0)<<15,E=[255&$,$>>8&255,$>>16,255&j,j>>8],O=b?6:5;let k=0;b&&E.push(f(15*B)|f(15*I)<<4);for(const t of b?[y,C,P,G]:[y,C,P])for(const o of t)E[O+(k>>1)]|=f(15*o)<<((1&k++)<<2);return new Uint8Array(E)},e.thumbHashToRGBA=t,e.thumbHashToAverageRGBA=function(t){const{min:o,max:r}=Math,n=t[0]|t[1]<<8|t[2]<<16,f=(63&n)/63,s=(n>>6&63)/31.5-1,a=(n>>12&63)/31.5-1,l=n>>23?(15&t[5])/15:1,u=f-.6666666666666666*s,c=(3*f-u+a)/2,h=c-a;return{r:r(0,o(1,c)),g:r(0,o(1,h)),b:r(0,o(1,u)),a:l}},e.thumbHashToApproximateAspectRatio=o,e.rgbaToDataURL=r,e.thumbHashToDataURL=n,e.thumbHashStringToDataURL=function(t){return n(Uint8Array.from(atob(t),t=>t.charCodeAt(0)))}},935,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){const n=String(t).trim();return n.endsWith('%')?n:`${n}px`}Object.defineProperty(e,'__esModule',{value:!0}),e.ensureValueIsWebUnits=t,Object.defineProperty(e,"absoluteFilledPosition",{enumerable:!0,get:function(){return n}}),e.getObjectPositionFromContentPositionObject=function(n){const o={...n};if(!o)return'50% 50%';null==o.top&&null==o.bottom&&(o.top='50%');null==o.left&&null==o.right&&(o.left='50%');return['top','bottom','left','right'].map(n=>n in o?`${n} ${t(o[n])}`:'').join(' ')||'50% 50%'};const n={width:'100%',height:'100%',position:'absolute',left:0,top:0}},936,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return n}});const t="\n[data-expoimage] .cross-dissolve {\n  transition-property: opacity;\n  animation-fill-mode: forwards;\n}\n[data-expoimage] .cross-dissolve-start:not(.transitioning) {\n  opacity: 0;\n}\n[data-expoimage] .cross-dissolve-active {\n  opacity: 1;\n}\n[data-expoimage] .cross-dissolve-end {\n  opacity: 0;\n}\n[data-expoimage] .flip-from-left {\n  transition-property: transform, opacity;\n  transition-timing-function: var(--expo-image-timing,linear), steps(2, jump-none) !important;\n  transform-origin: center;\n\n}\n[data-expoimage] .flip-from-left-container {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  left: 0;\n  top: 0;\n  perspective: 1000px;\n}\n[data-expoimage] .flip-from-left-start:not(.transitioning) {\n  transform:  translateZ(calc(var(--expo-image-width,1000px) * -1.25)) rotateY(-180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-left-active {\n  transform: translateZ(0px) rotateY(0) ;\n  opacity:1;\n}\n[data-expoimage] .flip-from-left-end {\n  transform:  translateZ(calc(var(--expo-image-width,1000px) * -1.25)) rotateY(180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-right {\n  transition-property: transform, opacity;\n  transition-timing-function: var(--expo-image-timing,linear), steps(2, jump-none) !important;\n  transform-origin: center;\n}\n[data-expoimage] .flip-from-right-container {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  left: 0;\n  top: 0;\n  perspective: 1000px;\n}\n[data-expoimage] .flip-from-right-start:not(.transitioning) {\n  transform:  translateZ(calc(var(--expo-image-width,1000px) * -1.25)) rotateY(180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-right-active {\n  transform: translateZ(0px) rotateY(0) ;\n  opacity:1;\n}\n[data-expoimage] .flip-from-right-end {\n  transform:  translateZ(calc(var(--expo-image-width,1000px) * -1.25)) rotateY(-180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-top {\n  transition-property: transform, opacity;\n  transition-timing-function: var(--expo-image-timing,linear), steps(2, jump-none) !important;\n  transform-origin: center;\n}\n[data-expoimage] .flip-from-top-container {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  left: 0;\n  top: 0;\n  perspective: 1000px;\n}\n[data-expoimage] .flip-from-top-start:not(.transitioning) {\n  transform:  translateZ(calc(var(--expo-image-height,1000px) * -1.5)) rotateX(180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-top-active {\n  transform: translateZ(0px) rotateX(0) ;\n  opacity:1;\n}\n[data-expoimage] .flip-from-top-end {\n  transform:  translateZ(calc(var(--expo-image-height,1000px) * -1.5)) rotateX(-180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-bottom {\n  transition-property: transform, opacity;\n  transition-timing-function: var(--expo-image-timing,linear), steps(2, jump-none) !important;\n  transform-origin: center;\n}\n[data-expoimage] .flip-from-bottom-container {\n  width: 100%;\n  height: 100%;\n  position: absolute;\n  left: 0;\n  top: 0;\n  perspective: 1000px;\n}\n[data-expoimage] .flip-from-bottom-start:not(.transitioning) {\n  transform:  translateZ(calc(var(--expo-image-height,1000px) * -1.25)) rotateX(-180deg);\n  opacity: 0;\n}\n[data-expoimage] .flip-from-bottom-active {\n  transform: translateZ(0px) rotateX(0) ;\n  opacity:1;\n}\n[data-expoimage] .flip-from-bottom-end {\n  transform:  translateZ(calc(var(--expo-image-height,1000px) * -1.25)) rotateX(180deg);\n  opacity: 0;\n}\n[data-expoimage] .image-timing-linear {\n  --expo-image-timing: linear;\n}\n[data-expoimage] .image-timing-ease-in {\n  --expo-image-timing: ease-in;\n}\n[data-expoimage] .image-timing-ease-out {\n  --expo-image-timing: ease-out;\n}\n[data-expoimage] .image-timing-ease-in-out {\n  --expo-image-timing: ease-in-out;\n}\n";function n(){if('undefined'!=typeof window){const n=document.createElement('style');n.textContent=t,n.id='expo-image-styles',document.head.appendChild(n)}}},937,[]);
__d(function(g,r,i,_a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return h}});var e,t=r(d[0]),n=(e=t)&&e.__esModule?e:{default:e},u=r(d[1]),l=r(d[2]);function s(e,t){return 1===e?.length?e[0]??null:[...e||[]]?.map(e=>{if(!t)return{source:e,penalty:0,covers:!1};const{width:n,height:u}='object'==typeof e?e:{width:null,height:null};return null==n||null==u?{source:e,penalty:0,covers:!1}:n<t.width||u<t.height?{source:e,penalty:Math.max(t.width-n,t.height-u),covers:!1}:{source:e,penalty:(n-t.width)*(u-t.height),covers:!0}}).sort((e,t)=>e.penalty-t.penalty).sort((e,t)=>Number(t.covers)-Number(e.covers))[0]?.source??null}function o(e){return null==e.webMaxViewportWidth?null:`(max-width: ${e.webMaxViewportWidth}px) ${e.width}px`}function c(e,t,n){if(null==e||0===e.length)return null;if(1===e.length)return e[0]??null;if('static'!==n)return s(e,t);const u=e.filter(e=>e.uri&&null!=e.width&&!(0,l.isBlurhashString)(e.uri)&&!(0,l.isThumbhashString)(e.uri)).sort((e,t)=>(e.webMaxViewportWidth??e.width??0)-(t.webMaxViewportWidth??t.width??0));if(0===u.length)return console.warn("You've set the `static` responsivePolicy but none of the sources have the `width` property set. Set `width` on each source so the browser can build a `srcset` for static responsiveness. Falling back to the `initial` policy."),s(e,t);const c=u?.map(e=>`${e.uri} ${e.width}w`).join(', ');return{srcset:c,sizes:['auto',...u.map(o).filter(e=>null!=e),'100vw'].join(', '),uri:u[u.length-1]?.uri??'',type:'srcset'}}function h(e,l="static",s,o=null){const h=(Array.isArray(e)?e.length:0)>1,[a,f]=(0,t.useState)(s.current?.getBoundingClientRect()??null);return a&&s.current&&o?.(s.current,a),n.default.useEffect(()=>{if(!h&&!o||!s.current)return()=>{};if('live'===l){const e=new ResizeObserver(e=>{const t=e[0];f(t?.contentRect??null),null!=t&&o?.(t.target,t.contentRect)});return e.observe(s.current),()=>{e.disconnect()}}return()=>{}},[l,h,s.current,o]),(0,u.isImageRef)(e)?e:c(e,a,l)}},938,[12,925,924]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return u}});var e,t=r(d[0]),n=r(d[1]),o=(e=n)&&e.__esModule?e:{default:e};class s extends t.NativeModule{Image=o.default;async prefetch(e,t,n){const o=Array.isArray(e)?e:[e];return new Promise(e=>{let t=0;o.forEach(n=>{const s=new Image;s.src=n,s.onload=()=>{t++,t===o.length&&e(!0)},s.onerror=()=>e(!1)})})}async clearMemoryCache(){return!1}async clearDiskCache(){return!1}configureCache(e){}async loadAsync(e){if(!e.uri)throw new Error('The image source must have the "uri" property defined');const t=await fetch(e.uri,{headers:e.headers});if(!t.ok)throw new Error(`Image request failed with the status code: ${t.status}`);const n=await t.blob(),s=URL.createObjectURL(n),u=await c(s);return o.default.init(s,u.width,u.height,t.headers.get('Content-Type'))}getCachePathAsync(e){return Promise.resolve(null)}writeToCacheAsync(e,t){throw new Error('Writing to the cache is not supported on Web.')}readFromCacheAsync(e){return Promise.resolve(null)}generateBlurhashAsync(e,t){throw new Error('Blurhash generation is not supported on Web.')}generateThumbhashAsync(e){throw new Error('Thumbhash generation is not supported on Web.')}}async function c(e){return new Promise((t,n)=>{const o=document.createElement('img');o.onload=()=>t(o),o.onerror=()=>n(new Error(`Unable to load the image from '${e}'`)),o.src=e})}var u=(0,t.registerWebModule)(s,'ExpoImage')},939,[554,940]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return n}});var t=r(d[0]);class n extends t.SharedRef{nativeRefType='image';uri=null;width=0;height=0;mediaType=null;scale=1;isAnimated=!1;static init(t,u,s,l){return Object.assign(new n,{uri:t,width:u,height:s,mediaType:l,isAnimated:'image/gif'===l})}}},940,[554]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.ImageBackground=function({style:e,imageStyle:s,children:c,...o}){return(0,t.jsxs)(l.default,{style:e,children:[(0,t.jsx)(n.Image,{...o,style:[u.default.absoluteFill,s]}),c]})};var t=r(d[0]),l=e(r(d[1])),u=e(r(d[2])),n=r(d[3])},941,[6,109,28,918]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.useImage=function(t,u={},c=[]){const l=(0,s.resolveSource)(t),[f,h]=(0,o.useState)(null),E=(0,o.useRef)(u);return E.current=u,(0,o.useEffect)(()=>{let o=!0;return(function s(){n.Image.loadAsync(l,u).then(n=>{o?h(n):n.release()}).catch(n=>{o&&(E.current.onError?E.current.onError(n,s):(console.error(`Loading an image from '${l.uri}' failed, use 'onError' option to handle errors and suppress this message`),console.error(n)))})})(),()=>{o=!1}},[l.uri,...c]),(0,o.useEffect)(()=>{if(f)return()=>{Promise.resolve().then(()=>f.release())}},[f]),f};var o=r(d[0]),n=r(d[1]),s=r(d[2])},942,[12,918,924]);
__d(function(t,s,i,e,n,a,d){"use strict";n.exports={uri:window.__PB+"/assets/assets/vans/van-pink.8dbade652f7d13eb9b7c5a4ddfa33663.png",width:1032,height:746,toString(){return this.uri}}},943,[]);
__d(function(t,s,e,i,a,d,n){"use strict";a.exports={uri:window.__PB+"/assets/assets/vans/van-yellow.3d6aab88dd56d27243eb8eda86737996.png",width:1032,height:746,toString(){return this.uri}}},944,[]);
__d(function(t,s,e,i,n,a,r){"use strict";n.exports={uri:window.__PB+"/assets/assets/vans/van-mint.ea968e2f62f8a068780de45ba315d751.png",width:1032,height:746,toString(){return this.uri}}},945,[]);
__d(function(t,s,e,i,a,d,n){"use strict";a.exports={uri:window.__PB+"/assets/assets/vans/van-lilac.11dab2e12ae53c19b9d9dd78962ed7e7.png",width:1032,height:746,toString(){return this.uri}}},946,[]);
__d(function(s,t,e,a,i,n,r){"use strict";i.exports={uri:window.__PB+"/assets/assets/vans/van-sky.603fe10af0deb228e9a2ad41adbfb21d.png",width:1032,height:746,toString(){return this.uri}}},947,[]);
__d(function(t,s,e,i,a,n,r){"use strict";a.exports={uri:window.__PB+"/assets/assets/vans/van-pink-back.e8d62f6734803a2a99759ef6ad1f9de9.png",width:1032,height:716,toString(){return this.uri}}},948,[]);
__d(function(t,e,s,i,r,n,a){"use strict";r.exports={uri:window.__PB+"/assets/assets/vans/van-turntable-sprite.583b283d468015e77b3ecb97ecacd4b6.webp",width:4680,height:2080,toString(){return this.uri}}},949,[]);
__d(function(g,r,_i,_a,m,_e,_d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.CityMap=function({focus:e,visibleHeight:l,ring:d,route:p=!1,mine:y=!1,mineBig:b=!1,shopLabel:w,loop:M=j}){const{width:F}=(0,n.default)(),v=(B=M,[[B.x-55,B.y-45],[B.x+55,B.y-45],[B.x+55,B.y+45],[B.x-55,B.y+45],[B.x-55,B.y-45]]),P=F/x,A=Math.max(Math.min(l/2-e.y*P,250*P),l-1050*P),[R]=(0,t.useState)(()=>new o.default.Value(A)),E=(0,c.useReducedMotion)();var B;return(0,t.useEffect)(()=>{E?R.setValue(A):o.default.timing(R,{toValue:A,duration:450,easing:s.default.out(s.default.cubic),useNativeDriver:f}).start()},[A,E,R]),(0,u.jsx)(i.default,{pointerEvents:"none",importantForAccessibility:"no-hide-descendants",accessibilityElementsHidden:!0,style:{position:'absolute',left:0,right:0,top:0,bottom:0,backgroundColor:'#ECEBE7',overflow:'hidden'},children:(0,u.jsxs)(o.default.View,{style:{position:'absolute',left:0,top:0,width:F,height:0,transform:[{translateY:R}]},children:[(0,u.jsx)(k,{width:F,route:p?v:null}),d?(0,u.jsx)(i.default,{style:{position:'absolute',left:(d.x-d.r)*P,top:(d.y-d.r)*P,width:2*d.r*P,height:2*d.r*P,borderRadius:d.r*P,backgroundColor:'rgba(17,17,17,0.08)',borderWidth:2,borderColor:'rgba(17,17,17,0.35)'}}):null,w?(0,u.jsxs)(i.default,{style:{position:'absolute',left:150*P-60,top:372*P-34,width:120,alignItems:'center',gap:4},children:[(0,u.jsx)(i.default,{style:{paddingVertical:4,paddingHorizontal:9,borderRadius:999,backgroundColor:a.colors.ink},children:(0,u.jsx)(h.T,{size:11,w:"700",color:a.colors.white,numberOfLines:1,children:w})}),(0,u.jsx)(i.default,{style:{width:14,height:14,borderRadius:7,backgroundColor:a.colors.ink,borderWidth:3,borderColor:a.colors.white}})]}):null,(0,u.jsx)(C,{scale:P,mine:y,mineBig:b,myRoute:v})]})})};var t=r(_d[0]),o=e(r(_d[1])),s=e(r(_d[2]));r(_d[3]);var i=e(r(_d[4])),n=e(r(_d[5])),l=r(_d[6]),d=e(l),a=r(_d[7]),h=r(_d[8]),c=r(_d[9]),u=r(_d[10]);const x=390,f=!1,p=[{pts:[[-20,210],[410,210],[-20,210]],color:'#9FE0C4',speed:1,phase:.1},{pts:[[310,-200],[310,900],[310,-200]],color:'#FFD98A',speed:1.2,phase:.45},{pts:[[0,560],[390,300],[0,560]],color:'#C4B3F0',speed:.9,phase:.7},{pts:[[90,-200],[90,900],[90,-200]],color:'#9FCDF2',speed:1.1,phase:.25},{pts:[[-20,680],[410,680],[-20,680]],color:'#FFD98A',speed:.8,phase:.55}];const j={x:145,y:375},y='#F2A6BC',b=6e4;function w(e,t){let o=0;const s=[];for(let t=0;t<e.length-1;t++){const i=e[t],n=e[t+1],l=Math.hypot(n[0]-i[0],n[1]-i[1]);s.push([i,n,l]),o+=l}let i=(t%1+1)%1*o;for(const[e,t,o]of s){if(i<=o){const s=o?i/o:0;return[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s]}i-=o}return e[0]}const k=(0,t.memo)(function({width:e,route:t}){const o=e/x;return(0,u.jsxs)(d.default,{width:e,height:1400*o,viewBox:"0 -300 390 1400",style:{position:'absolute',left:0,top:-300*o},children:[(0,u.jsx)(l.Rect,{x:-10,y:-300,width:410,height:1400,fill:"#ECEBE7"}),(0,u.jsx)(l.Path,{d:"M-20 118 C 70 168, 150 82, 236 136 S 352 236, 420 186",fill:"none",stroke:"#DCDCD6",strokeWidth:44}),(0,u.jsxs)(l.G,{stroke:"#F8F8F6",strokeWidth:5,fill:"none",children:[[-180,-60,40,270,380,470,600,760,900].map(e=>(0,u.jsx)(l.Path,{d:`M0 ${e} H390`},`h${e}`)),[40,150,255,360].map(e=>(0,u.jsx)(l.Path,{d:`M${e} -300 V1100`},`v${e}`))]}),(0,u.jsxs)(l.G,{stroke:"#FFFFFF",strokeWidth:12,strokeLinecap:"round",fill:"none",children:[(0,u.jsx)(l.Path,{d:"M0 210 H390"}),(0,u.jsx)(l.Path,{d:"M0 330 H390"}),(0,u.jsx)(l.Path,{d:"M0 420 H390"}),(0,u.jsx)(l.Path,{d:"M0 680 H390"}),(0,u.jsx)(l.Path,{d:"M90 -300 V1100"}),(0,u.jsx)(l.Path,{d:"M200 160 V1100"}),(0,u.jsx)(l.Path,{d:"M310 -300 V1100"}),(0,u.jsx)(l.Path,{d:"M0 560 L390 300"})]}),t?(0,u.jsx)(l.Path,{d:`M${t.map(e=>e.join(' ')).join(' L')} Z`,fill:"none",stroke:a.colors.ink,strokeWidth:3.5,strokeDasharray:"7 6",strokeLinejoin:"round"}):null,(0,u.jsxs)(l.G,{fontFamily:"Inter_700Bold, Inter, sans-serif",fontSize:11,fontWeight:"700",letterSpacing:1.3,fill:"#7A7A74",children:[(0,u.jsx)(l.Text,{x:22,y:72,children:"ALIGANJ"}),(0,u.jsx)(l.Text,{x:262,y:258,children:"GOMTI NAGAR"}),(0,u.jsx)(l.Text,{x:104,y:306,children:"HAZRATGANJ"}),(0,u.jsx)(l.Text,{x:226,y:398,fontSize:10,letterSpacing:.4,children:"MG Road"})]})]})});function M({x:e,y:t,color:o,size:s}){return(0,u.jsx)(i.default,{style:{position:'absolute',left:e-s/2,top:t-s/2,width:s,height:s,borderRadius:s/2,backgroundColor:o,borderWidth:3,borderColor:a.colors.white,alignItems:'center',justifyContent:'center',shadowColor:a.colors.ink,shadowOpacity:.28,shadowRadius:6,shadowOffset:{width:0,height:2},elevation:4},children:(0,u.jsxs)(d.default,{width:.5*s,height:.5*s,viewBox:"0 0 24 24",fill:"none",children:[(0,u.jsx)(l.Path,{d:"M3 7h11v9H3z M14 10h4l3 3v3h-7z",stroke:a.colors.ink,strokeWidth:2,strokeLinejoin:"round"}),(0,u.jsx)(l.Circle,{cx:7,cy:17.5,r:1.6,fill:a.colors.ink}),(0,u.jsx)(l.Circle,{cx:17,cy:17.5,r:1.6,fill:a.colors.ink})]})})}function C({scale:e,mine:o,mineBig:s,myRoute:i}){const n=(0,c.useReducedMotion)(),[l,d]=(0,t.useState)(()=>Date.now());(0,t.useEffect)(()=>{if(n)return;const e=setInterval(()=>d(Date.now()),80);return()=>clearInterval(e)},[n]);const a=l/b;return(0,u.jsxs)(u.Fragment,{children:[p.map((t,o)=>{const[s,i]=w(t.pts,a*t.speed+t.phase);return(0,u.jsx)(M,{x:s*e,y:i*e,color:t.color,size:30},o)}),o?(()=>{const[t,o]=w(i,3*a);return(0,u.jsx)(M,{x:t*e,y:o*e,color:y,size:s?42:32})})():null]})}},950,[12,102,206,104,109,269,790,780,781,915,6]);