(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const dv="modulepreload",uv=function(n){return"/"+n},jd={},H=function(e,t,o){let i=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");i=c(t.map(d=>{if(d=uv(d),d in jd)return;jd[d]=!0;const u=d.endsWith(".css"),g=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${g}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":dv,u||(m.as="script"),m.crossOrigin="",m.href=d,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((v,E)=>{m.addEventListener("load",v),m.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return i.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};function hv(){const n=document.getElementById("site-footer");n&&(n.innerHTML=`
    <div class="container">
      <div class="footer-grid">
        <!-- About Column -->
        <div class="footer-about">
          <div class="footer-logo">
            🏝️ Kina Resort
          </div>
          <p class="footer-desc">
            Your tropical paradise awaits. Experience luxury, comfort, and unforgettable moments at Kina Resort - where every stay becomes a cherished memory.
          </p>
          <div class="social-links">
            <a href="https://facebook.com" class="social-link" aria-label="Facebook" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a href="https://instagram.com" class="social-link" aria-label="Instagram" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="https://twitter.com" class="social-link" aria-label="Twitter" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links Column -->
        <div class="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#/about">→ About Us</a></li>
            <li><a href="#/my-bookings">→ My Bookings</a></li>
            <li><a href="#/packages">→ Packages</a></li>
            <li><a href="#/weather">→ Weather</a></li>
          </ul>
        </div>

        <!-- Legal Column -->
        <div class="footer-links">
          <h4>Legal</h4>
          <ul>
            <li><a href="#/terms">→ Terms & Conditions</a></li>
            <li><a href="#/legal/privacy">→ Privacy Policy</a></li>
            <li><a href="#/legal/refund">→ Refund Policy</a></li>
          </ul>
        </div>

        <!-- Contact Us Column -->
        <div class="footer-contact">
          <h4>Contact Us</h4>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div class="contact-text">
              <strong>Address</strong>
              <span>Barangay Coastline<br>Island Province, Philippines</span>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div class="contact-text">
              <strong>Phone</strong>
              <span><a href="tel:+639001112222">+63 900 111 2222</a></span>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div class="contact-text">
              <strong>Email</strong>
              <span><a href="mailto:book@kinaresort.ph">book@kinaresort.ph</a></span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} Kina Resort. All rights reserved. | Open daily 8:00 AM - 10:00 PM</p>
      </div>
    </div>
  `)}function W(n,e="info",t=3e3){const o=document.getElementById("toast-root");if(!o)return;const i=document.createElement("div");i.className=`toast ${e}`,i.role="status",i.innerText=n,o.appendChild(i),window.setTimeout(()=>i.remove(),t)}const Co=Object.freeze(Object.defineProperty({__proto__:null,showToast:W},Symbol.toStringTag,{value:"Module"}));function zd(n){const e=document.getElementById("loader-root");e&&(n?(e.setAttribute("aria-busy","true"),e.removeAttribute("hidden"),e.innerHTML='<div class="spinner" role="status" aria-label="Loading"></div>'):(e.setAttribute("aria-busy","false"),e.setAttribute("hidden",""),e.innerHTML=""))}function gv(){return"api"}function Jh(){return!(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")}function Zh(){return window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?"3001":window.location.port||"3001"}function fv(){return Jh()?"https://kina-resort-main-production.up.railway.app/api":`http://localhost:${Zh()}/api`}function mv(){return`http://localhost:${Zh()}/mock`}let Ja={role:"guest",user:null};function $s(n){Ja={...Ja,...n}}function Ir(){return Ja}const eg=Jh(),tg=eg,pv=gv()==="mock",ng=fv(),yv=mv();console.log("🌐 API Configuration:");console.log("  Location:",window.location.href);console.log("  Hostname:",window.location.hostname);console.log("  Is Production:",eg);console.log("  Using Client Storage:",tg);console.log("  Using Mock Bookings:",pv);console.log("  API_BASE:",ng);console.log("  MOCK_API_BASE:",yv);function vv(){return localStorage.getItem("auth_token")}function wv(n="Your session has expired. Please log in again."){console.warn("[Auth] Unauthorized access detected, clearing session"),localStorage.removeItem("auth_token"),localStorage.removeItem("auth_user"),$s({isLoggedIn:!1,user:null,role:"guest"});const e=window.location.hash||"#/packages",t=e.split("?")[0];if(t==="#/auth"||t==="#/register"||t==="#/forgot-password"){console.log("[Auth] Already on auth page, not redirecting"),typeof W=="function"&&W(n,"error",4e3);return}typeof W=="function"&&W(n,"error",4e3);const o=encodeURIComponent(e);setTimeout(()=>{window.location.hash=`#/auth?return=${o}`},500)}async function Ol(n,e={}){const t=vv(),o={"Content-Type":"application/json",...e.headers};t&&(o.Authorization=`Bearer ${t}`);const i={...e,headers:o},s=`${ng}${n}`;console.log("📡 API Request:",s);try{const r=await fetch(s,i);if(r.status===401){let c="Your session has expired. Please log in again.";try{const u=await r.json();if(u.error){const g=u.error.toLowerCase();g.includes("expired")?c="Your session has expired. Please log in again.":g.includes("invalid")||g.includes("token")?c="Invalid session. Please log in again.":c=u.error}}catch(u){console.warn("[Auth] Could not parse 401 response:",u)}wv(c);const d=new Error(c);throw d.isUnauthorized=!0,d}const l=await r.json();if(!r.ok)throw new Error(l.error||"API request failed");return l}catch(r){if(r.isUnauthorized)throw r;if(console.error("API request error:",r),r.message==="Failed to fetch"||r.name==="TypeError"){const l=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?"3001":window.location.port||"3001";throw new Error(`Cannot connect to server. Please ensure the backend server is running on http://localhost:${l}`)}throw r}}async function bv(n,e={}){return Ol(n,e)}async function Ar(){try{const{fetchWeatherFromFirebase:i,transformWeatherData:s}=await H(async()=>{const{fetchWeatherFromFirebase:l,transformWeatherData:c}=await import("./weatherService-DgHxPGr1.js");return{fetchWeatherFromFirebase:l,transformWeatherData:c}},[]),r=await i("Island Province, Philippines");if(r.success){const l=s(r.data);return console.log("✅ Weather from Firebase Function",r.cached?"(cached)":"(fresh)"),l}}catch(i){console.warn("Firebase weather function unavailable, trying backend API:",i)}try{const i=new Date().getTime(),s=await Ol(`/weather/summary?t=${i}`);return console.log("✅ Weather from backend API"),s.data||s}catch(i){console.warn("Backend API unavailable, using mock data:",i)}const n=new Date;n.setHours(0,0,0,0);const e=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],o=[];for(let i=0;i<7;i++){const s=new Date(n);s.setDate(n.getDate()+i);const r=e[s.getDay()],l=t[s.getMonth()],c=s.getDate(),d=i===0?"Today":i===1?"Tomorrow":`${l} ${c}`;o.push({d:r,date:d,fullDate:s.toISOString().split("T")[0],t:28,c:"Clear",icon:"☀️"})}return console.log("📊 Using mock weather data (fallback)"),{location:"Island Province, Philippines",current:{tempC:28,condition:"Partly Cloudy",icon:"⛅",feelslike:30,humidity:75},nextDays:o,suggestion:"Perfect weather for outdoor activities!"}}async function _v(n,e,t,o=null,i=null,s=null,r=null){if(tg){console.log("[ClientStorage] Checking availability via localStorage...");const{checkMonthAvailability:c}=await H(async()=>{const{checkMonthAvailability:d}=await import("./localStorage-BPLxdzgy.js");return{checkMonthAvailability:d}},[]);return c(n,e,t,o)}console.log("[Calendar] Availability request dates:",{checkInLocal:e,checkOutLocal:t,category:o});let l=`checkIn=${e}&checkOut=${t}`;o&&(l+=`&category=${o}`),i&&(l+=`&excludeBookingId=${i}`),s&&(l+=`&checkInTime=${s}`),r&&(l+=`&checkOutTime=${r}`);{const c=`/bookings/availability/${n}?${l}`,d=await Ol(c,{method:"GET"});return console.log("[API Response] 📦 Full availability response:",d),console.log("[API Response] 📦 Response keys:",Object.keys(d||{})),d}}const Ue=Object.freeze(Object.defineProperty({__proto__:null,checkAvailability:_v,fetchWeatherSummary:Ar,request:bv},Symbol.toStringTag,{value:"Module"}));function kv(){const n=document.querySelector(".promo-hero-carousel");if(!n)return;const e=n.querySelector(".promo-hero-track"),t=Array.from(e.querySelectorAll(".promo-hero-slide")),o=document.querySelector(".promo-hero-prev"),i=document.querySelector(".promo-hero-next"),s=document.querySelector(".promo-hero-dots");if(!e||t.length===0)return;let r=0,l=null,c=0,d=0;const u=7e3;let g=null;const m=3e3,v=30;let E=!1;const k=1e3;let x=!1,P=0,O=0,B=0;const j=50;t.forEach(G=>{G.querySelectorAll(".collage-item").forEach(ne=>{const ye=ne.getAttribute("data-src");ye&&(ne.style.backgroundImage=`url('${ye}')`)});const se=G.querySelector(".promo-hero-single-image");if(se){const ne=se.getAttribute("data-src");ne&&(se.style.backgroundImage=`url('${ne}')`)}});function V(){s.innerHTML="";for(let G=0;G<t.length;G++){const J=document.createElement("button");J.className="promo-hero-dot",J.setAttribute("aria-label",`Go to slide ${G+1}`),G===0&&J.classList.add("active"),J.addEventListener("click",()=>A(G)),s.appendChild(J)}}function $(){s.querySelectorAll(".promo-hero-dot").forEach((J,se)=>{J.classList.toggle("active",se===r)})}function A(G,J=null){if(E)return;const se=r;if(r=G,se===r){t[r].style.transform="translateX(0)",t[r].style.opacity="1",t[r].style.visibility="visible",t[r].style.zIndex="1",$();return}E=!0;const ne=t[r],ye=t[se];J||(r>se||se===t.length-1&&r===0?J="next":J="prev"),J==="next"?ne.style.transform="translateX(100%)":ne.style.transform="translateX(-100%)",ne.style.opacity="1",ne.style.visibility="visible",ne.style.zIndex="2",ne.offsetHeight,requestAnimationFrame(()=>{ne.style.transform="translateX(0)",J==="next"?ye.style.transform="translateX(-100%)":ye.style.transform="translateX(100%)",setTimeout(()=>{ye.style.opacity="0",ye.style.visibility="hidden",ye.style.zIndex="0",ye.style.transform="translateX(0)",setTimeout(()=>{E=!1},k-600)},600)}),$()}function b(){const G=(r+1)%t.length;A(G,"next")}function T(){const G=(r-1+t.length)%t.length;A(G,"prev")}function I(){C(),l=setInterval(b,u)}function C(){l&&(clearInterval(l),l=null)}let S=0,_=!1;function Q(G){c=G.changedTouches[0].screenX,S=c,_=!0,C();const J=t[r];J.style.transition="none"}function ue(G){if(!_)return;G.preventDefault(),S=G.changedTouches[0].screenX;const J=S-c,se=J/n.offsetWidth*100,ne=t[r];let ye=1;(r===0&&J>0||r===t.length-1&&J<0)&&(ye=1-Math.min(Math.abs(J)/100,.7)),requestAnimationFrame(()=>{ne.style.transform=`translateX(${se*ye}%)`})}function X(G){if(!_)return;d=G.changedTouches[0].screenX,_=!1;const J=t[r],se=c-d,ne=50;J.style.transition="",Math.abs(se)>ne?requestAnimationFrame(()=>{se>0?b():T()}):(J.style.transition="transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",J.style.transform="translateX(0)",setTimeout(()=>{J.style.transition=""},500)),I()}o&&o.addEventListener("click",()=>{T(),C(),I()}),i&&i.addEventListener("click",()=>{b(),C(),I()});function ie(G){ge(),g=setInterval(()=>{G==="left"?T():G==="right"&&b()},m)}function ge(){g&&(clearInterval(g),g=null)}function Be(G){if(x){B=G.clientX-P;const Ct=t[r],fn=B/n.offsetWidth*100;let Yt=1;(r===0&&B>0||r===t.length-1&&B<0)&&(Yt=.3),Ct.style.transform=`translateX(${fn*Yt}%)`,Ct.style.transition="none";return}const J=n.getBoundingClientRect(),se=G.clientX-J.left,ne=J.width;se<v&&se>0?(C(),!g&&!E&&(T(),ie("left")),n.style.cursor="w-resize",n.classList.add("edge-hover-left"),n.classList.remove("edge-hover-right")):se>ne-v&&se<ne?(C(),!g&&!E&&(b(),ie("right")),n.style.cursor="e-resize",n.classList.add("edge-hover-right"),n.classList.remove("edge-hover-left")):(ge(),n.style.cursor="default",n.classList.remove("edge-hover-left","edge-hover-right"),l||I())}n.addEventListener("mouseenter",()=>{C()}),n.addEventListener("mouseleave",()=>{ge(),n.style.cursor="default",n.classList.remove("edge-hover-left","edge-hover-right"),I()}),n.addEventListener("mousemove",Be);function fe(G){if(G.target.closest("button")||G.target.closest("a"))return;x=!0,P=G.clientX,O=G.clientX,B=0,n.style.cursor="grabbing",C(),ge(),t[r].classList.add("dragging")}function De(G){if(!x)return;G.preventDefault(),O=G.clientX,B=O-P;const J=t[r],se=B/n.offsetWidth*100;let ne=1;(r===0&&B>0||r===t.length-1&&B<0)&&(ne=1-Math.min(Math.abs(B)/100,.7)),requestAnimationFrame(()=>{J.style.transform=`translateX(${se*ne}%)`,J.style.transition="none"})}function Te(G){if(!x)return;x=!1,n.style.cursor="default";const J=t[r];J.classList.remove("dragging");const se=P-O;Math.abs(se)>j?(J.style.transition="",requestAnimationFrame(()=>{se>0?b():T()})):(J.style.transition="transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",J.style.transform="translateX(0)",setTimeout(()=>{J.style.transition=""},500)),I()}function it(){if(x){x=!1,n.style.cursor="default";const G=t[r];G.classList.remove("dragging"),G.style.transition="transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",G.style.transform="translateX(0)",setTimeout(()=>{G.style.transition=""},500),I()}}n.addEventListener("mousedown",fe),n.addEventListener("mousemove",De),n.addEventListener("mouseup",Te),n.addEventListener("mouseleave",it),e.addEventListener("touchstart",Q,{passive:!1}),e.addEventListener("touchmove",ue,{passive:!1}),e.addEventListener("touchend",X,{passive:!0}),V(),A(0),I()}async function og(){const e=document.getElementById("tpl-home").content.cloneNode(!0);try{const l=await Ar(),c=e.querySelector("[data-weather-section]");if(c){c.querySelector("[data-w-temp]").textContent=`${l.current.tempC}°C`,c.querySelector("[data-w-cond]").textContent=`${l.current.icon} ${l.current.condition}`,c.querySelector("[data-w-loc]").textContent=l.location,c.querySelector("[data-w-sugg]").textContent=l.suggestion;const d=c.querySelector("[data-w-future]");d.innerHTML=l.nextDays.map(u=>`
        <div class="chip" aria-label="${u.d} ${u.condition||u.c}">
          <div style="font-weight:600">${u.d}</div>
          <div>${u.t}°C</div>
          <div style="color:var(--color-muted)">${u.condition||u.c||"Clear"}</div>
        </div>
      `).join("")}}catch{W("Unable to load weather right now.","error")}const t=Array.from(e.querySelectorAll(".feature")),o=new IntersectionObserver((l,c)=>{l.forEach(d=>{const u=d.target;if(d.isIntersecting){u.classList.add("is-visible");const g=u.querySelector(".feature-media"),m=u.getAttribute("data-src");g&&m&&(g.style.backgroundImage=`url('${m}')`),c.unobserve(u)}})},{rootMargin:"0px 0px -10% 0px",threshold:.15});t.forEach(l=>o.observe(l));const i=e.querySelector(".pool-hero");if(i){const l=i.getAttribute("data-src");l&&(i.style.backgroundImage=`url('${l}')`)}Array.from(e.querySelectorAll(".pool-gallery-item")).forEach(l=>{const c=l.getAttribute("data-src");c&&(l.style.backgroundImage=`url('${c}')`)});const r=document.createElement("div");return r.appendChild(e),ig(r),setTimeout(()=>{kv()},100),setTimeout(()=>{Ev()},150),r}function ig(n){const t=Ir().isLoggedIn||!1;n.querySelectorAll(".promo-hero-actions").forEach(s=>{const r=s.querySelector(".btn.primary.large"),l=s.querySelector(".btn.hollow.large");r&&l&&(t?(r.textContent="View Packages",r.setAttribute("href","#/packages"),l.textContent="View Calendar",l.setAttribute("href","#/weather")):(r.textContent="Book Now",r.setAttribute("href","#/packages"),l.textContent="View Packages",l.setAttribute("href","#/packages")))});const i=n.querySelector("#section-cta");if(i){const s=i.querySelectorAll("a.btn");if(s.length>=2){const r=s[0],l=s[1];t?(r.textContent="View Packages",r.setAttribute("href","#/packages"),l.textContent="View Calendar",l.setAttribute("href","#/weather")):(r.textContent="Book Now",r.setAttribute("href","#/packages"),l.textContent="View Packages",l.setAttribute("href","#/packages"))}}}function Cv(){const n=document.getElementById("main");if(!n)return;const e=n.querySelector("#section-promo-hero"),t=n.querySelector("#section-cta");(e||t)&&ig(n)}function Ev(){const n=document.getElementById("section-pool");if(!n)return;new IntersectionObserver(t=>{t.forEach(o=>{o.isIntersecting?o.target.classList.add("is-visible"):o.target.classList.remove("is-visible")})},{threshold:.15,rootMargin:"0px 0px -50px 0px"}).observe(n)}const Tv=Object.freeze(Object.defineProperty({__proto__:null,HomePage:og,updateHomepageButtonsOnAuthChange:Cv},Symbol.toStringTag,{value:"Module"}));window.handleBookNow=async function(n,e=null){if(!(window.getAuthState?window.getAuthState():{isLoggedIn:!1}).isLoggedIn){console.log("[handleBookNow] User not authenticated, redirecting to login");const r={packageName:n,category:e,timestamp:Date.now()};sessionStorage.setItem("bookingIntent",JSON.stringify(r)),window.showToast?window.showToast("Please login to continue booking","info"):alert("Please login to continue booking");const l=window.location.hash||"#/packages",c=l.includes("#/auth")||l.includes("#/register")?"#/packages":l;window.location.hash=`#/auth?return=${encodeURIComponent(c)}`;return}try{const{getDoc:r,doc:l}=await H(async()=>{const{getDoc:g,doc:m}=await Promise.resolve().then(()=>co);return{getDoc:g,doc:m}},void 0),{db:c,auth:d}=await H(async()=>{const{db:g,auth:m}=await Promise.resolve().then(()=>jt);return{db:g,auth:m}},void 0),u=d.currentUser;if(u){const g=await r(l(c,"users",u.uid));if(g.exists()){const m=g.data();if(m?.userType==="admin"||m?.role==="admin"){console.log("[handleBookNow] Admin user attempted to book, redirecting to admin panel"),window.showToast&&window.showToast("Admin users cannot make bookings. Please use the admin panel to manage bookings.","info"),window.location.hash="#/admin";return}}}}catch(r){console.error("Error checking admin status:",r)}let o="rooms",i="Standard Room",s=4;if(e==="cottages"||n.includes("Cottage")){o="cottages",i=n||"Cottage Booking",s=8;try{window.preselectedCottageType=i}catch{}}else e==="function-halls"||n.includes("Function Hall")?(o="function-halls",i=n||"Function Hall Booking",s=5):(e==="rooms"||n==="Standard Room"||n.includes("Standard Room"))&&(o="rooms",i="Standard Room",s=4);console.log("[handleBookNow] Opening calendar for category:",o,"package:",i),window.openCalendarModal?window.openCalendarModal(i,s,o):alert("Calendar modal not loaded")};const je={cottages:[{image:"images/cottage_1.JPG",title:"Standard Cottage",price:"₱400",capacity:8,description:"Private cottage with basic amenities.",category:"cottages",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/packages/Open_Cottage.png",title:"Open Cottage",price:"₱300",capacity:8,description:"Cozy cottage surrounded by tropical gardens, perfect for peaceful relaxation.",category:"cottages",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/packages/Family_Cottage.png",title:"Family Cottage",price:"₱500",capacity:8,description:"A spacious, open-air cottage with tables and chairs, ideal for daytime relaxation, dining, and gatherings.",category:"cottages",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"}],rooms:[{image:"images/packages/Standard_Room.png",title:"Standard Room",price:"₱1,500/night",description:"Comfortable rooms with air conditioning, family-sized bed and private bathroom. All 4 rooms are identically designed with modern amenities and stunning garden views.",category:"rooms",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/pool/pool-1.jpg",title:"Ocean View Room",price:"₱1,500/night",description:"Room with balcony overlooking the ocean, perfect for sunset views.",category:"rooms",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-1.JPG",title:"Deluxe Suite",price:"₱1,500/night",description:"Spacious suite with separate living area, mini-fridge, and premium amenities.",category:"rooms",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-2.JPG",title:"Premium King",price:"₱1,500/night",description:"Executive comfort with elegant design and premium furnishings.",category:"rooms",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"}],menu:[{image:"images/hero/room.JPG",title:"Breakfast Package",price:"₱800/person",description:"Continental breakfast with local fruits, coffee, and tropical juices.",category:"menu",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/pool/pool-1.jpg",title:"Lunch Special",price:"₱1,200/person",description:"Fresh seafood lunch with local specialties and tropical drinks.",category:"menu",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-1.JPG",title:"Dinner Experience",price:"₱1,800/person",description:"3-course dinner featuring local cuisine and fresh catch of the day.",category:"menu",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-2.JPG",title:"All-Day Dining",price:"₱2,500/person",description:"Breakfast, lunch, and dinner with unlimited non-alcoholic beverages.",category:"menu",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"}],activities:[{image:"images/pool/pool-2.jpg",title:"Water Sports Package",price:"₱1,500/person",description:"Snorkeling gear, kayak rental, and paddleboard access for the day.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/pool/pool-1.jpg",title:"Island Tour",price:"₱2,000/person",description:"Half-day boat tour to nearby islands with lunch and snorkeling.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-1.JPG",title:"Spa Treatment",price:"₱1,800/person",description:"60-minute massage with tropical oils and relaxation treatment.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/cottage-2.JPG",title:"Cultural Tour",price:"₱1,200/person",description:"Guided tour of local villages, markets, and cultural sites.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/hero/room.JPG",title:"Fishing Trip",price:"₱2,500/person",description:"4-hour fishing excursion with equipment and guide included.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"},{image:"images/pool/pool-3.jpg",title:"Sunset Cruise",price:"₱1,500/person",description:"Evening boat ride with drinks and snacks to watch the sunset.",category:"activities",groupDiscount:!0,discountText:"10% off for groups of 4+ guests"}],functionHalls:[{image:"images/packages/Function_Hall.png",title:"Grand Function Hall",price:"₱10,000+",description:"Spacious hall perfect for weddings, conferences, and large events. Includes tables, chairs, sound system, and air conditioning.",category:"function-halls",capacity:100,groupDiscount:!0,discountText:"Special rates for multi-day bookings"},{image:"images/packages/Function_Hall.png",title:"Intimate Function Hall",price:"₱10,000+",description:"Cozy hall ideal for birthday parties, meetings, and gatherings. Perfect for smaller celebrations with modern amenities.",category:"function-halls",capacity:100,groupDiscount:!0,discountText:"Special rates for multi-day bookings"}]};[...je.cottages,...je.rooms,...je.functionHalls];function sg(n){const{title:e,price:t,capacity:o,description:i,availableCount:s,category:r,image:l}=n,c=document.createElement("div");return c.className="category-card",c.setAttribute("data-category",r),c.innerHTML=`
    <!-- Image Top -->
    <div class="category-image">
        <img src="${l||"images/hero/room.JPG"}" alt="${e}" loading="lazy">
    </div>

    <!-- Content Below -->
    <div class="category-content">
      <div class="category-info-collapsed">
        <div class="category-header">
          <h3 class="category-title">${e}</h3>
          <span class="category-price">${t}</span>
        </div>
        <div class="category-meta">
          <div class="category-capacity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            Up to ${o} guests
          </div>
          <div class="category-count">${s}</div>
          <div class="category-discount">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            Discounts Available
          </div>
        </div>
      </div>

      <!-- Expanded State (Visible on Hover) -->
      <div class="category-info-expanded">
        <p class="category-description">${i}</p>
        ${r==="function-halls"?`
        <div class="discount-details">
          <h4>Services Prices:</h4>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Sound System - <strong>₱2,400</strong></span>
          </div>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>Projection/Screen - <strong>₱2,000</strong></span>
          </div>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>Catering - <strong>₱450/head</strong></span>
          </div>
          <h4 style="margin-top: 16px;">Addons:</h4>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Extra Chairs/Tables - <strong>₱70</strong></span>
          </div>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            <span>LED Lightings - <strong>₱2,500</strong></span>
          </div>
        </div>
        `:`
        <div class="discount-details">
          <h4>Available Discounts</h4>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            <span>Children: <strong>10% off</strong></span>
          </div>
          <div class="discount-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span>Groups of 4+: <strong>10% off</strong></span>
          </div>
        </div>
        `}
        <button class="category-book-btn" onclick="handleBookNow('${e}', '${r}')">
          Book Now
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `,c}let ht=null,w={packageCategory:"rooms",packageTitle:"",selectedCheckin:null,selectedCheckout:null,selectionStep:1,modifyingDate:null,undoStack:[],editBookingId:null,constraintStartDate:null,constraintEndDate:null,selectedCottageDays:[]},Ro=new Map,Vi=new Set,Is=null;window.clearCalendarCache=function(){console.log("[Calendar] Clearing availability cache..."),Ro.clear(),Vi.clear()};function Gd(n){if(!n)return null;if(typeof n=="string"){const e=n.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(e))return e;if(e.includes("T"))return e.split("T")[0];const t=new Date(e);if(!isNaN(t.getTime())){const o=t.getFullYear(),i=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${o}-${i}-${s}`}return e}if(n instanceof Date){const e=n.getFullYear(),t=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${o}`}return null}async function rg(n,e,t,o){const i=new Date(n,e,1),s=new Date,r=s.getFullYear(),l=s.getMonth(),c=r+1,d=l,u=new Date(n,e+1,0).getDate(),g=i.getDay();let m=`
    <div class="calendar-header">
      <button class="calendar-nav-btn" onclick="navigateMonth(-1)" ${n<=r&&e<=l?"disabled":""}>
        <span>‹</span>
      </button>
      <div class="calendar-month-year">
        <select class="calendar-month-select" onchange="changeMonth(this.value)">
          ${Pv(e)}
        </select>
        <select class="calendar-year-select" onchange="changeYear(this.value)">
          ${Dv(n,r,c)}
        </select>
      </div>
      <button class="calendar-nav-btn" onclick="navigateMonth(1)" ${n>=c&&e>=d?"disabled":""}>
        <span>›</span>
      </button>
    </div>
    <div class="calendar-selection-instruction">
      ${Iv()}
    </div>
    <div class="calendar-grid">
      <div class="calendar-day-header">Sun</div>
      <div class="calendar-day-header">Mon</div>
      <div class="calendar-day-header">Tue</div>
      <div class="calendar-day-header">Wed</div>
      <div class="calendar-day-header">Thu</div>
      <div class="calendar-day-header">Fri</div>
      <div class="calendar-day-header">Sat</div>
  `;for(let I=0;I<g;I++)m+='<div class="calendar-date empty"></div>';const v=new Date(n,e,1),E=new Date(n,e+1,0),k=As(v),x=As(E),P=performance.now(),O={fetchTime:0,cacheHits:0,cacheMisses:0,totalDates:u},B=`${o}-${w.packageCategory}-${n}-${e}${w.editBookingId?`-b${w.editBookingId}`:""}`;let j={};if(Vi.has(B)){localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar Perf] Month ${n}-${e} already loaded (cache hit)`);for(let I=1;I<=u;I++){const C=new Date(n,e,I),S=As(C),_=`${o}-${w.packageCategory}-${S}`,Q=Ro.get(_);Q&&(j[S]=Q)}}else{localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar] Fetching availability for entire month: ${k} to ${x}`);const I=performance.now();try{const{checkAvailability:C}=await H(async()=>{const{checkAvailability:Q}=await Promise.resolve().then(()=>Ue);return{checkAvailability:Q}},void 0),S=w.editBookingId||null;S&&console.log(`[Calendar] 🔄 Re-edit mode: Month fetch excluding booking ${S} from availability`);const _=await C(o,k,x,w.packageCategory,S);O.fetchTime=performance.now()-I,_&&_.dateAvailability&&(j=_.dateAvailability,localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar] Retrieved availability for ${Object.keys(j).length} dates`),console.log("[Calendar] monthAvailability keys:",Object.keys(j||{}).slice(0,10)),Object.keys(j).forEach(Q=>{const ue=j[Q],X=`${o}-${w.packageCategory}-${Q}${w.editBookingId?`-b${w.editBookingId}`:""}`;Ro.set(X,ue)}),Vi.add(B))}catch(C){if(console.error("[Calendar] Error fetching month availability:",C),localStorage.getItem("DEBUG_CALENDAR")==="true")console.error("[Calendar] Error details:",C.message,C.stack);else{const S=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?"3001":window.location.port||"3001";console.warn(`[Calendar] Backend server may be unavailable. Check if server is running on http://localhost:${S}`)}O.fetchTime=performance.now()-I}}const V={};Object.keys(j||{}).forEach(I=>{const C=j[I];C&&Array.isArray(C.bookedRooms)&&C.bookedRooms.length>0&&(V[I]=C.bookedRooms.slice())}),console.log(`[Calendar] Derived bookingsMap from availability for ${Object.keys(V).length} dates`);const $=[],A=[];for(let I=1;I<=u;I++){const C=new Date(n,e,I),S=As(C);A.push({day:I,dateString:S,currentDate:C});const _=`${o}-${w.packageCategory}-${S}`,Q=Ro.get(_);if(Q)$.push(Q);else{const ue=new Date;ue.setHours(0,0,0,0);let X;C<ue?X={status:"past",availableCount:0}:C.toDateString()===ue.toDateString()?X=w.packageCategory==="rooms"?{status:"today",availableCount:4}:{status:"today",isBooked:!1,availableCount:w.packageCategory==="cottages"?3:2}:w.packageCategory==="rooms"?X={status:"available-all",availableCount:4,bookedCount:0}:w.packageCategory==="cottages"?X={status:"cottage-available",isBooked:!1,availableCount:3,bookedCount:0}:X={status:"function-hall-available",isBooked:!1,availableCount:2,bookedCount:0},$.push(X)}}console.log("[Calendar] ===== RENDERING CALENDAR ====="),console.log("[Calendar] Month being rendered:",n,e+1,`(month index ${e})`),console.log("[Calendar] Calendar state:",{checkin:w.selectedCheckin,checkout:w.selectedCheckout,checkinType:typeof w.selectedCheckin,checkoutType:typeof w.selectedCheckout,packageCategory:w.packageCategory});const b=[];(w.selectedCheckin||w.selectedCheckout)&&(console.log("[Calendar] Will highlight dates between:",w.selectedCheckin,"and",w.selectedCheckout),console.log("[Calendar] Raw state values (JSON):",JSON.stringify({checkin:w.selectedCheckin,checkout:w.selectedCheckout})));for(let I=0;I<u;I++){const{day:C,dateString:S,currentDate:_}=A[I],Q=$[I];(I<7||C>=1&&C<=7)&&console.log(`[Calendar] Day ${C}: dateString="${S}" (type: ${typeof S}, length: ${S.length}), currentDate=${_.toISOString()}`);const ue=typeof Q=="object"?Q.status:Q,X=typeof Q=="object"&&Q.availableCount||0;(I<7||C<=5||ue&&ue.includes("cottage-booked"))&&console.log(`[Calendar] cell ${S}: status=${ue}, category=${w.packageCategory}, availableCount=${X}, bookedCount=${typeof Q=="object"?Q.bookedCount:"N/A"}, isBooked=${typeof Q=="object"?Q.isBooked:"N/A"}`);let ie="";const ge=new Date;ge.setHours(0,0,0,0),new Date(_).setHours(0,0,0,0);const fe=_<ge,De=_.toDateString()===ge.toDateString();let Te=!1;(w.constraintStartDate||w.constraintEndDate)&&(w.constraintStartDate&&S<w.constraintStartDate&&(Te=!0),w.constraintEndDate&&S>=w.constraintEndDate&&(Te=!0));let it=ue;if(fe?it="past":Te?(it="constrained",ie+=" constrained"):De&&(it="today"),w.selectedCheckin){const Z=String(w.selectedCheckin),ce=String(S);if(ce===Z)ie+=" selected-checkin",b.push({day:C,dateString:S,type:"checkin",additionalClasses:ie.trim()}),console.log(`[Calendar] ✓ CHECKIN MATCH: Day ${C}, dateString="${ce}" === checkin="${Z}" | Classes: "${ie.trim()}"`);else if(C<=10){const Me=[];for(let ve=0;ve<Math.max(ce.length,Z.length);ve++)ce[ve]!==Z[ve]&&Me.push(`pos ${ve}: "${ce[ve]||""}" !== "${Z[ve]||""}"`);console.log(`[Calendar]   Checkin mismatch Day ${C}: dateString="${ce}" (len:${ce.length}) !== checkin="${Z}" (len:${Z.length})`,Me.length>0?`| Differences: ${Me.join(", ")}`:"")}}if(w.selectedCheckout){const Z=String(w.selectedCheckout),ce=String(S);if(ce===Z)ie+=" selected-checkout",b.push({day:C,dateString:S,type:"checkout",additionalClasses:ie.trim()}),console.log(`[Calendar] ✓ CHECKOUT MATCH: Day ${C}, dateString="${ce}" === checkout="${Z}" | Classes: "${ie.trim()}"`);else if(C<=10){const Me=[];for(let ve=0;ve<Math.max(ce.length,Z.length);ve++)ce[ve]!==Z[ve]&&Me.push(`pos ${ve}: "${ce[ve]||""}" !== "${Z[ve]||""}"`);console.log(`[Calendar]   Checkout mismatch Day ${C}: dateString="${ce}" (len:${ce.length}) !== checkout="${Z}" (len:${Z.length})`,Me.length>0?`| Differences: ${Me.join(", ")}`:"")}}window.bookingModalCottageMode&&w.packageCategory==="cottages"?w.selectedCottageDays.includes(S)&&(ie+=" selected-cottage-day"):(w.packageCategory==="cottages"||w.packageCategory==="function-halls")&&w.selectedCheckin&&!w.selectedCheckout&&S===w.selectedCheckin&&(ie+=" selected-checkin"),w.selectedCheckin&&w.selectedCheckout&&S>w.selectedCheckin&&S<w.selectedCheckout&&!(window.bookingModalCottageMode&&w.packageCategory==="cottages")&&(ie+=" in-range",b.push({day:C,dateString:S,type:"in-range",additionalClasses:ie.trim()})),I===0&&w.selectedCheckin&&w.selectedCheckout&&console.log("[Calendar] Highlight range inclusive:",w.selectedCheckin,"→",w.selectedCheckout);const G=V[S]||[],J=G.length>0,se=new Set(G);J&&(ie+=" booked");let ne="";if(J)ne=`title="Booked rooms: ${Array.from(se).map(ce=>ce.startsWith("Room ")?ce.replace("Room ",""):ce).join(", ")}"`;else if(w.packageCategory==="rooms"&&X!==void 0&&!fe)ne=`title="${X} of 4 rooms available"`;else if(ue&&(ue.includes("cottage-booked")||ue.includes("function-hall-booked"))){const Z=ue.includes("function-hall"),ce=Z?"Function hall":"Cottage",be=typeof $[I]=="object"?$[I]:null;if(Z&&be&&be.bookedHalls&&Array.isArray(be.bookedHalls)&&be.bookedHalls.length>0){const Me=be.bookedHalls.join(", "),ve=be.availableCount||0;ne=`title="Booked: ${Me} | ${ve} of 2 halls available"`}else if(!Z&&be&&be.bookedCottages&&Array.isArray(be.bookedCottages)&&be.bookedCottages.length>0){const Me=be.bookedCottages.join(", "),ve=be.availableCount||0;ne=`title="Booked: ${Me} | ${ve} of 3 cottages available"`}else ne=`title="${ce} booked on this date"`}else if(ue&&(ue.includes("cottage")||ue.includes("function-hall"))){const Z=ue.includes("function-hall"),ce=Z?"Function hall":"Cottage",be=typeof $[I]=="object"?$[I]:null;if(be&&be.availableCount!==void 0){const Me=Z?2:3,ve=Z?"halls":"cottages";ne=`title="${be.availableCount} of ${Me} ${ve} available"`}else if(be){const Me=Z?be.availableHalls||[]:be.availableCottages||be.availableItems||[];Array.isArray(Me)&&Me.length>0?ne=`title="${Me.length} of ${Z?2:3} ${Z?"halls":"cottages"} available"`:ne=`title="${ce} available on this date"`}else ne=`title="${ce} available on this date"`}let ye="";if(w.packageCategory==="rooms"&&X!==void 0&&!fe&&X<4)ye=`<div class="available-rooms-badge">${X}</div>`;else if((w.packageCategory==="cottages"||w.packageCategory==="function-halls")&&Q&&typeof Q=="object"&&!fe){const Z=Q.availableCount!==void 0?Q.availableCount:Q.availableItems?.length,ce=w.packageCategory==="cottages"?3:2;Z!==void 0&&(Z>0&&Z<ce?ye=`<div class="available-rooms-badge">${Z}</div>`:Z===0&&(ye='<div class="available-rooms-badge fully-booked">0</div>'))}const fn=(w.packageCategory==="cottages"||w.packageCategory==="function-halls")&&ue&&ue.includes("booked")?" booked":"",Yt=`calendar-date ${it}${fn}${ie}`.trim().replace(/\s+/g," ");m+=`
      <div class="${Yt}" 
           data-date="${S}" 
           data-datestring="${S}"
           data-status="${it}"
           data-available-count="${X}"
           ${ne}>
        <span class="date-number">${C}</span>
        ${ye}
      </div>
    `}b.length>0?console.log("[Calendar] Dates highlighted:",b.map(I=>`Day ${I.day} (${I.dateString}) - ${I.type}`).join(", ")):(w.selectedCheckin||w.selectedCheckout)&&console.warn("[Calendar] ⚠️ WARNING: No dates matched! Checkin:",w.selectedCheckin,"Checkout:",w.selectedCheckout),console.log("[Calendar] ===== END RENDERING ====="),m+="</div>";const T=performance.now()-P;return localStorage.getItem("DEBUG_CALENDAR")==="true"&&(console.log(`[Calendar Perf] Month ${n}-${e}: ${T.toFixed(0)}ms total`),O.fetchTime>0&&(console.log(`  - API fetch: ${O.fetchTime.toFixed(0)}ms`),console.log(`  - Generation: ${(T-O.fetchTime).toFixed(0)}ms`)),console.log(`  - Cache hits: ${O.cacheHits}/${O.totalDates}`)),m}function Iv(){if(w.modifyingDate){if(w.modifyingDate==="checkin")return"Click a date to select your check-in date";if(w.modifyingDate==="checkout")return"Click a date after check-in to select your check-out date"}if(w.packageCategory==="rooms"){if(w.selectionStep===1)return"Click a date to select check-in date";{const n=w.selectedCheckin?new Date(w.selectedCheckin+"T00:00:00"):null;return"Click a date after "+(n?n.toLocaleDateString():w.selectedCheckin)+" to select check-out date"}}else return"Click a date to select your preferred date"}function ag(){const n=document.querySelector(".calendar-grid");if(n){const e=n._dateClickListener;e&&n.removeEventListener("click",e);const t=o=>{const i=o.target.closest(".calendar-date");if(i&&!i.classList.contains("past")&&!i.classList.contains("maintenance")){const s=i.dataset.datestring,r=i.dataset.status;s&&lg(s,r)}};n._dateClickListener=t,n.addEventListener("click",t)}}function Av(n){const e=w.selectedCottageDays.indexOf(n);e>-1?(w.selectedCottageDays.splice(e,1),console.log("[Calendar] Removed cottage day:",n)):(w.selectedCottageDays.push(n),console.log("[Calendar] Added cottage day:",n)),console.log("[Calendar] Selected cottage days:",w.selectedCottageDays),wi(),Sr()}function lg(n,e){if(e==="past"||e==="maintenance"||e==="constrained")return;const t=document.querySelector(`.calendar-date[data-datestring="${n}"]`);if(t&&t.classList.contains("booked")){const o=t.querySelector(".booked-rooms-label"),i=o?o.textContent:"some rooms";console.warn(`[Calendar] ⚠️ Date ${n} has existing bookings (${i}). Availability check will validate.`)}if(window.bookingModalCottageMode&&w.packageCategory==="cottages"){Av(n);return}if(Sv(),console.log("[Calendar] Date clicked:",n),console.log("[Calendar] Current modifying mode:",w.modifyingDate),w.modifyingDate){if(console.log("[Calendar] In modify mode, modifyingDate =",w.modifyingDate),w.modifyingDate==="checkin")w.selectedCheckin=n,console.log("[Calendar] Setting checkin:",n),w.selectedCheckout&&n>w.selectedCheckout&&(w.selectedCheckout=null,console.log("[Calendar] Cleared checkout (before checkin)"));else if(w.modifyingDate==="checkout"){if(w.selectedCheckin&&n<w.selectedCheckin){alert("Check-out date cannot be before check-in date");return}w.selectedCheckout=n,console.log("[Calendar] Setting checkout:",n)}else w.modifyingDate==="cottage"?(w.selectedCheckin=n,console.log("[Calendar] Setting cottage date:",n)):w.modifyingDate==="function-hall"?(w.selectedCheckin=n,console.log("[Calendar] Setting function hall date:",n)):console.warn("[Calendar] Unknown modifying mode:",w.modifyingDate);console.log("[Calendar] State after modify:",{checkin:w.selectedCheckin,checkout:w.selectedCheckout}),wi();return}w.packageCategory==="rooms"?w.selectionStep===1?(w.selectedCheckin=n,w.selectionStep=2,console.log("[Calendar] Setting checkin (step 1):",n),wi()):n>=w.selectedCheckin?(w.selectedCheckout=n,console.log("[Calendar] Setting checkout (step 2):",n),console.log("[Calendar] Final state:",{checkin:w.selectedCheckin,checkout:w.selectedCheckout}),wi()):alert("Check-out date cannot be before check-in date"):(w.selectedCheckin=n,console.log("[Calendar] Setting checkin (cottage/hall):",n),wi(),setTimeout(()=>{const o=w.packageCategory==="cottages"?"cottage":"function hall",i=new Date(w.selectedCheckin+"T00:00:00");confirm(`Confirm your ${o} booking for ${i.toLocaleDateString()}?`)?Ai():cg()},100))}function Sv(){const n={selectedCheckin:w.selectedCheckin,selectedCheckout:w.selectedCheckout,selectionStep:w.selectionStep,modifyingDate:w.modifyingDate},e=w.undoStack[w.undoStack.length-1];(!e||e.selectedCheckin!==n.selectedCheckin||e.selectedCheckout!==n.selectedCheckout||e.selectionStep!==n.selectionStep||e.modifyingDate!==n.modifyingDate)&&(w.undoStack.push(n),w.undoStack.length>10&&w.undoStack.shift())}function xv(){if(w.undoStack.length===0)return;const n=w.undoStack.pop();w.selectedCheckin=n.selectedCheckin,w.selectedCheckout=n.selectedCheckout,w.selectionStep=n.selectionStep,w.modifyingDate=n.modifyingDate,Qi()}async function Rv(){if(console.log("[confirmDateSelection] 🔍 Debug:",{bookingModalCottageMode:window.bookingModalCottageMode,packageCategory:w.packageCategory,selectedCottageDays:w.selectedCottageDays,selectedCottageDaysLength:w.selectedCottageDays?.length,selectedCheckin:w.selectedCheckin,selectedCheckout:w.selectedCheckout}),window.bookingModalCottageMode&&w.packageCategory==="cottages"){if(console.log("[confirmDateSelection] ✅ Entered cottage multi-day mode"),w.selectedCottageDays.length===0){alert("Please select at least one date for cottage rental");return}console.log("[confirmDateSelection] Confirming cottage multi-day selection:",w.selectedCottageDays),Ai();return}if(console.log("[confirmDateSelection] ⚠️ Not in cottage multi-day mode, checking standard flow"),w.packageCategory==="cottages"||w.packageCategory==="function-halls"){if(!w.selectedCheckin){console.warn("[confirmDateSelection] No check-in date selected for single-day booking");return}}else if(!w.selectedCheckin||!w.selectedCheckout){console.warn("[confirmDateSelection] Missing dates for multi-day booking");return}if(console.log("[confirmDateSelection] Confirming selection:",{category:w.packageCategory,checkin:w.selectedCheckin,checkout:w.selectedCheckout,modifyingDate:w.modifyingDate}),w.modifyingDate&&window.bookingFormState){if(w.packageCategory==="cottages"){const e=window.bookingFormState.selectedCottagesFromFlow||[];if(e.length>0){console.log("[confirmDateSelection] Validating cottage availability for:",e);const{checkAvailability:t}=await H(async()=>{const{checkAvailability:i}=await Promise.resolve().then(()=>Ue);return{checkAvailability:i}},void 0),o=w.selectedCheckin;try{let i=window.bookingFormState?.packageId;!i&&w.editBookingId&&(i=window.allBookings?.find(u=>String(u.id)===String(w.editBookingId))?.package_id,i&&console.log("[confirmDateSelection] Retrieved packageId from booking data:",i)),i=i||1,console.log("[confirmDateSelection] Checking cottage availability:",{newDate:o,editingCottages:e,packageId:i,editBookingId:w.editBookingId,editBookingIdType:typeof w.editBookingId,packageIdSource:window.bookingFormState?.packageId?"bookingFormState":w.editBookingId?"bookingData":"default"});const r=(await t(i,o,o,"cottages",w.editBookingId))?.dateAvailability?.[o],l=r?.availableCottages||[];console.log("[confirmDateSelection] Availability result:",{newDate:o,availableCottages:l,editingCottages:e,editBookingId:w.editBookingId,hasDayData:!!r});const c=e.filter(d=>!l.includes(d));if(c.length>0){console.error("[confirmDateSelection] Cottage conflict detected:",{unavailableCottages:c,availableCottages:l,editingCottages:e,editBookingId:w.editBookingId,date:o}),alert(`Cannot change to ${o}:

The following cottages are already booked:
${c.join(", ")}

Please select a different date or remove these cottages from your booking.`);return}console.log("[confirmDateSelection] All cottages available on new date")}catch(i){console.error("[confirmDateSelection] Error checking cottage availability:",i)}}}if(w.packageCategory==="rooms"){const e=window.bookingFormState.selectedRoomsFromFlow||[];if(e.length>0&&w.selectedCheckin&&w.selectedCheckout){console.log("[confirmDateSelection] Validating room availability for:",e);const{checkAvailability:t}=await H(async()=>{const{checkAvailability:s}=await Promise.resolve().then(()=>Ue);return{checkAvailability:s}},void 0),o=w.selectedCheckin,i=w.selectedCheckout;try{const s=await t(1,o,i,"rooms",w.editBookingId);console.log("[confirmDateSelection] Availability check result:",{checkin:o,checkout:i,editBookingId:w.editBookingId,hasResult:!!s,dateAvailabilityKeys:s?.dateAvailability?Object.keys(s.dateAvailability):[]});const r=[],l=[],c=g=>{const m=new Date(g+"T00:00:00");m.setHours(0,0,0,0),m.setDate(m.getDate()+1);const v=m.getFullYear(),E=String(m.getMonth()+1).padStart(2,"0"),k=String(m.getDate()).padStart(2,"0");return`${v}-${E}-${k}`};let d=o;const u=new Date(i+"T00:00:00");for(u.setHours(0,0,0,0);;){const g=new Date(d+"T00:00:00");if(g.setHours(0,0,0,0),g>=u)break;l.push(d),d=c(d)}console.log("[confirmDateSelection] Generated date range:",l);for(const g of e)for(const m of l){const v=s?.dateAvailability?.[m],E=v?.availableRooms||[];console.log(`[confirmDateSelection] Checking ${g} on ${m}:`,{hasDayData:!!v,availableRooms:E,roomInAvailable:E.includes(g),editBookingId:w.editBookingId}),E.includes(g)||r.some(k=>k.room===g&&k.date===m)||(console.warn(`[confirmDateSelection] ⚠️ Room ${g} not available on ${m}`,{availableRooms:E,editingRoom:g,editBookingId:w.editBookingId,dayDataKeys:v?Object.keys(v):[]}),r.push({room:g,date:m}))}if(r.length>0){console.error("[confirmDateSelection] ❌ Room conflicts detected:",r);const g=r.map(m=>`${m.room} on ${m.date}`).join(`
`);alert(`Cannot change dates:

The following rooms are already booked:
${g}

Please select different dates or remove these rooms from your booking.`);return}console.log("[confirmDateSelection] All rooms available for new date range")}catch(s){console.error("[confirmDateSelection] Error checking room availability:",s)}}}}if(w.modifyingDate)Ai();else if(w.packageCategory==="rooms"&&w.packageTitle==="Standard Room"){const e=w.selectedCheckin,t=w.selectedCheckout;$o(),window.showAvailableRooms&&window.showAvailableRooms(e,t)}else Ai()}function cg(){w.selectedCheckin=null,w.selectedCheckout=null,w.selectionStep=1,w.modifyingDate=null,w.undoStack=[],Qi()}function dg(){if(!w.selectedCheckin&&!w.selectedCheckout)return;console.log("[Calendar] 🔍 DOM Verification Starting..."),console.log("[Calendar] Expected checkin:",w.selectedCheckin),console.log("[Calendar] Expected checkout:",w.selectedCheckout);const n=document.querySelectorAll(".calendar-date.selected-checkin"),e=document.querySelectorAll(".calendar-date.selected-checkout"),t=document.querySelectorAll(".calendar-date.in-range");console.log("[Calendar] DOM Elements found:"),console.log(`  - ${n.length} elements with "selected-checkin" class`),console.log(`  - ${e.length} elements with "selected-checkout" class`),console.log(`  - ${t.length} elements with "in-range" class`),n.forEach((o,i)=>{const s=o.getAttribute("data-date"),r=o.getAttribute("data-datestring"),l=Array.from(o.classList).join(" "),c=o.querySelector(".date-number")?.textContent;console.log(`[Calendar] Checkin Element ${i+1}:`,{dayNumber:c,dataDate:s,dataDateString:r,classList:l,matches:s===w.selectedCheckin||r===w.selectedCheckin}),s!==w.selectedCheckin&&r!==w.selectedCheckin&&console.warn(`[Calendar] ⚠️ MISMATCH: Checkin element has data-date="${s}" but expected "${w.selectedCheckin}"`)}),e.forEach((o,i)=>{const s=o.getAttribute("data-date"),r=o.getAttribute("data-datestring"),l=Array.from(o.classList).join(" "),c=o.querySelector(".date-number")?.textContent;console.log(`[Calendar] Checkout Element ${i+1}:`,{dayNumber:c,dataDate:s,dataDateString:r,classList:l,matches:s===w.selectedCheckout||r===w.selectedCheckout}),s!==w.selectedCheckout&&r!==w.selectedCheckout&&console.warn(`[Calendar] ⚠️ MISMATCH: Checkout element has data-date="${s}" but expected "${w.selectedCheckout}"`)}),w.selectedCheckin&&w.selectedCheckout&&(t.forEach((o,i)=>{const s=o.getAttribute("data-date"),r=o.querySelector(".date-number")?.textContent;s>w.selectedCheckin&&s<=w.selectedCheckout||console.warn(`[Calendar] ⚠️ Unexpected in-range: Day ${r} (${s}) is not between ${w.selectedCheckin} and ${w.selectedCheckout}`)}),console.log(`[Calendar] Verified ${t.length} in-range elements`)),console.log("[Calendar] 🔍 DOM Verification Complete")}async function Qi(n=null,e=null){const t=document.querySelector(".calendar-container");if(t){const o=new Date;if(n===null||e===null){const i=document.querySelector(".calendar-month-select"),s=document.querySelector(".calendar-year-select");i&&s?(n=parseInt(s.value),e=parseInt(i.value)):(n=o.getFullYear(),e=o.getMonth())}t.innerHTML='<div style="text-align: center; padding: 40px;">Loading calendar...</div>';try{const i=await rg(n,e,w.packageTitle,1);t.innerHTML=i,dg(),Sr(),ag()}catch(i){console.error("Error generating calendar:",i);const s=i.message.includes("backend server")?i.message:"Error loading calendar. Please try again.";t.innerHTML=`
        <div style="text-align: center; padding: 40px; color: #d32f2f; background: #ffebee; border-radius: 8px; margin: 20px;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 16px;">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <h3 style="margin: 0 0 8px 0;">Unable to Load Calendar</h3>
          <p style="margin: 0;">${s}</p>
        </div>
      `}}}async function Ai(){if(!(window.getAuthState?window.getAuthState():{isLoggedIn:!1}).isLoggedIn){console.log("[openBookingWithDates] User not authenticated, redirecting to login"),window.showToast&&window.showToast("Please login to continue booking","info"),window.location.hash="#/auth?return="+encodeURIComponent(window.location.hash||"#/packages");return}try{const{getDoc:i,doc:s}=await H(async()=>{const{getDoc:d,doc:u}=await Promise.resolve().then(()=>co);return{getDoc:d,doc:u}},void 0),{db:r,auth:l}=await H(async()=>{const{db:d,auth:u}=await Promise.resolve().then(()=>jt);return{db:d,auth:u}},void 0),c=l.currentUser;if(c){const d=await i(s(r,"users",c.uid));if(d.exists()){const u=d.data();if(u?.userType==="admin"||u?.role==="admin"){console.log("[openBookingWithDates] Admin user attempted to book, redirecting to admin panel"),window.showToast&&window.showToast("Admin users cannot make bookings. Please use the admin panel to manage bookings.","info"),window.location.hash="#/admin";return}}}}catch(i){console.error("Error checking admin status:",i)}let e="room",t={};w.packageCategory==="rooms"?(e="room",t={checkin:w.selectedCheckin,checkout:w.selectedCheckout}):w.packageCategory==="cottages"?(e="cottage",t={date:w.selectedCheckin}):w.packageCategory==="function-halls"&&(e="function-hall",t={date:w.selectedCheckin});const o=window.bookingModalCalendarMode;if(console.log("[openBookingWithDates] Before close - bookingModalCalendarMode:",o),console.log("[openBookingWithDates] Dates to apply:",t),$o(),o)console.log("[openBookingWithDates] Updating booking modal dates"),w.packageCategory==="rooms"&&window.updateBookingDates&&t.checkin&&t.checkout&&(console.log("[openBookingWithDates] Calling updateBookingDates with:",t.checkin,t.checkout),window.updateBookingDates(t.checkin,t.checkout)),w.packageCategory==="cottages"&&window.updateCottageDate&&t.date&&(console.log("[openBookingWithDates] Calling updateCottageDate with:",t.date),window.updateCottageDate(t.date)),w.packageCategory==="function-halls"&&window.updateFunctionHallDate&&t.date&&(console.log("[openBookingWithDates] Calling updateFunctionHallDate with:",t.date),window.updateFunctionHallDate(t.date));else{if(console.log("[Calendar] Opening booking modal with reservationType:",e,"category:",w.packageCategory),window.bookingModalCottageMode&&w.packageCategory==="cottages"){if(console.log("[Calendar] Cottage multi-day selection for room booking - dates selected:",w.selectedCottageDays),window.updateCottageDatesForRoomBooking&&w.selectedCottageDays.length>0)window.updateCottageDatesForRoomBooking(w.selectedCottageDays);else{alert("Please select at least one date for cottage rental");return}window.bookingModalCottageMode=!1,w.selectedCottageDays=[];return}if(w.packageCategory==="rooms"&&e==="room"&&window.showAvailableRooms){window.showAvailableRooms(t.checkin,t.checkout);return}if(w.packageCategory==="cottages"&&e==="cottage"){const i=w.selectedCheckin||t.date;if(window.showAvailableCottages){window.showAvailableCottages(i);return}}if(w.packageCategory==="function-halls"){const i=w.selectedCheckin||t.checkin;if(window.showAvailableFunctionHalls){window.showAvailableFunctionHalls(i,i);return}if(i)try{await(async function(r,l){let d=document.getElementById("function-halls-container");d||(d=document.createElement("div"),d.id="function-halls-container",d.style.position="fixed",d.style.inset="0",d.style.background="rgba(255,255,255,0.98)",d.style.zIndex="9999",d.style.overflow="auto",document.body.appendChild(d)),d.innerHTML='<div style="text-align:center; padding: 20px; color: var(--color-muted);">Checking availability...</div>';const u=r||null;window.functionHallVisitDate=u;let g=[];try{const{checkAvailability:E}=await H(async()=>{const{checkAvailability:x}=await Promise.resolve().then(()=>Ue);return{checkAvailability:x}},void 0),k=u?await E(1,u,u,"function-halls"):null;g=k?.dateAvailability?.[u]?.availableHalls||k?.availableHalls||[]}catch{g=[]}let m=[];try{m=(await H(()=>Promise.resolve().then(()=>Ov),void 0)).bookingState?.allFunctionHalls||["Grand Function Hall","Intimate Function Hall"]}catch{m=["Grand Function Hall","Intimate Function Hall"]}if(d.innerHTML=`
            <div class="fh-wrap" style="width:100%; max-width:1100px; margin:40px auto; padding: 0 16px;">
              <div class="room-selection-header" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                <div style="min-width:240px; flex:1 1 auto;">
                  <h4 style="margin:0; text-align:left;">Select Your Function Hall</h4>
                  <p style="margin:4px 0 0 0; text-align:left;">${u?`Date: ${u}`:"Pick a date to view availability"}</p>
                </div>
                <div style="display:flex; gap:10px; flex:0 0 auto;">
                  <button class="back-to-calendar-btn" onclick="openCalendarModal('Function Hall Booking', 5, 'function-halls')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Change Dates
                  </button>
                  <button id="fh-exit-btn" class="exit-selection-btn" onclick="(function(){ const layer=document.getElementById('function-halls-container'); if(layer && layer.parentNode){layer.parentNode.removeChild(layer);} window.selectedHallId=null; })()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    Exit
                  </button>
                </div>
              </div>
              <div class="room-selection-grid" style="display:grid; grid-template-columns: repeat(2, 1fr); gap:16px;">
                ${m.filter(E=>Array.isArray(g)&&g.includes(E)).map(E=>`
                  <div class="room-selection-card" data-hall-id="${E}">
                    <div class="room-card-image">
                      <img src="images/Function Hall.JPG" alt="${E}">
                      <div class="room-selection-indicator">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"></path></svg>
                      </div>
                    </div>
                    <div class="room-card-content">
                      <h4>${E}</h4>
                      <div class="room-price">${E.includes("Grand")?"₱15,000/day":"₱10,000/day"}</div>
                      <button class="room-select-btn">Select</button>
                    </div>
                  </div>`).join("")}
              </div>
            </div>`,d.querySelectorAll(".room-selection-card[data-hall-id]").forEach(E=>{const k=E.getAttribute("data-hall-id");E.setAttribute("onclick",`toggleHallSelection('${k}')`)}),typeof window.renderFunctionHallsContinueCTA=="function")window.renderFunctionHallsContinueCTA();else{let E=document.getElementById("floating-continue-btn");E||(E=document.createElement("button"),E.id="floating-continue-btn",E.className="floating-continue-btn",E.textContent="Continue Booking",E.onclick=function(){if(!(!window.selectedHallId||!window.functionHallVisitDate)&&window.openBookingModal){const k={date:window.functionHallVisitDate,hallId:window.selectedHallId,hallName:window.selectedHallId};window.openBookingModal("function-hall","Function Hall Booking",k,!1,null,"function-halls")}},document.body.appendChild(E)),E.style.display="flex",E.disabled=!window.selectedHallId||!window.functionHallVisitDate}})(i,i);return}catch(s){console.warn("[Calendar] Local hall selection fallback failed:",s)}}window.openBookingModal&&window.openBookingModal(e,w.packageTitle,t)}}window.confirmDateSelection=function(){Ai()};function ug(n,e,t="rooms",o=null,i=null){if(!o&&!(window.getAuthState?window.getAuthState():{isLoggedIn:!1}).isLoggedIn){console.log("[openCalendarModal] User not authenticated, redirecting to login");const x={packageTitle:n,reservationCount:e,packageCategory:t,timestamp:Date.now()};sessionStorage.setItem("calendarIntent",JSON.stringify(x)),window.showToast?window.showToast("Please login to continue booking","info"):alert("Please login to continue booking");const P=window.location.hash||"#/packages",O=P.includes("#/auth")||P.includes("#/register")?"#/packages":P;window.location.hash=`#/auth?return=${encodeURIComponent(O)}`;return}const s=window.bookingModalCalendarMode,r=window.bookingModalCurrentDates;$o(),window.bookingModalCalendarMode=s,window.bookingModalCurrentDates=r,window.bookingModalCalendarMode||(window.bookingModalCurrentDates=null),w.selectedCheckin=null,w.selectedCheckout=null,w.selectionStep=1,w.undoStack=[],w.selectedCottageDays=[],window.bookingModalCottageMode&&t==="cottages"&&window.bookingFormState?.cottageDates?(w.selectedCottageDays=[...window.bookingFormState.cottageDates],console.log("[Calendar] 🏠 Pre-loading cottage dates for re-edit:",w.selectedCottageDays),console.log("[Calendar] ✅ Pre-selection loaded successfully - these dates will be highlighted as selected"),w.selectedCottageDays.forEach((k,x)=>{/^\d{4}-\d{2}-\d{2}$/.test(k)||console.error(`[Calendar] ❌ Invalid date format at index ${x}:`,k)})):window.bookingModalCottageMode&&t==="cottages"&&(console.log("[Calendar] ℹ️ Cottage mode active but no existing dates to pre-load"),console.log("[Calendar] 🔍 Debug:",{bookingFormState:window.bookingFormState,cottageDates:window.bookingFormState?.cottageDates})),console.log("[Calendar] 🔍 Calendar state after opening:",{selectedCheckin:w.selectedCheckin,selectedCheckout:w.selectedCheckout,selectedCottageDays:w.selectedCottageDays,constraintStartDate:w.constraintStartDate,constraintEndDate:w.constraintEndDate,bookingModalCottageMode:window.bookingModalCottageMode,packageCategory:w.packageCategory,editBookingId:w.editBookingId}),console.log("[Calendar] Opening for category:",t,"package:",n),console.log("[Calendar] Booking modal mode:",window.bookingModalCalendarMode),console.log("[Calendar] Booking modal dates:",window.bookingModalCurrentDates);const l=w.packageCategory;if(l&&l!==t&&(console.log(`[Calendar] Category changed from '${l}' to '${t}', clearing cache`),Ro.clear(),Vi.clear()),o&&(console.log("[Calendar] Re-edit detected (excludeBookingId set) - clearing availability cache"),Ro.clear(),Vi.clear()),w.packageCategory=t,w.editBookingId=o,w.packageTitle=n,i?(w.constraintStartDate=i.startDate||null,w.constraintEndDate=i.endDate||null,console.log("[Calendar] Date constraints set:",w.constraintStartDate,"to",w.constraintEndDate)):(w.constraintStartDate=null,w.constraintEndDate=null),window.bookingModalCalendarMode&&window.bookingModalCurrentDates){w.modifyingDate=window.bookingModalCalendarMode;const k=window.bookingModalCurrentDates.checkin!==null&&window.bookingModalCurrentDates.checkin!=="",x=window.bookingModalCurrentDates.checkout!==null&&window.bookingModalCurrentDates.checkout!=="";k&&(w.selectedCheckin=Gd(window.bookingModalCurrentDates.checkin),console.log("[Calendar] Setting selectedCheckin from booking modal:",window.bookingModalCurrentDates.checkin,"→",w.selectedCheckin),console.log("[Calendar] Current state checkin type:",typeof w.selectedCheckin,w.selectedCheckin)),x&&(w.selectedCheckout=Gd(window.bookingModalCurrentDates.checkout),console.log("[Calendar] Setting selectedCheckout from booking modal:",window.bookingModalCurrentDates.checkout,"→",w.selectedCheckout),console.log("[Calendar] Current state checkout type:",typeof w.selectedCheckout,w.selectedCheckout)),(k||x)&&console.log("[Calendar] State after booking modal init:",{checkin:w.selectedCheckin,checkout:w.selectedCheckout,checkinType:typeof w.selectedCheckin,checkoutType:typeof w.selectedCheckout}),k&&x||k?w.selectionStep=2:w.selectionStep=1}else w.selectedCheckin=null,w.selectedCheckout=null,w.selectionStep=1,w.modifyingDate=null;const c=new Date;let d=c.getFullYear(),u=c.getMonth();if(window.bookingModalCurrentDates){const k=window.bookingModalCurrentDates.checkin;if(k){const x=k.split("-");if(x.length===3){const P=parseInt(x[0],10),O=parseInt(x[1],10)-1;!isNaN(P)&&!isNaN(O)&&(d=P,u=O,console.log("[Calendar] Opening to month from checkin date:",k,"→ Year:",d,"Month:",u+1))}}}const g=`
    <div class="calendar-modal-overlay" id="calendar-modal-overlay">
      <div class="calendar-modal">
        <button class="calendar-modal-close" onclick="closeCalendarModal()" aria-label="Close calendar">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div class="calendar-modal-header">
          <h3>Select Your Dates</h3>
          <p class="calendar-package-title">${n}</p>
          <p class="calendar-reservation-count">${e} total reservations</p>
        </div>
        
        <div class="calendar-container" id="calendar-content">
          Loading calendar...
        </div>
        
        <!-- Action buttons will be dynamically added here -->
        <div class="calendar-actions-dynamic" id="calendar-actions-dynamic" style="display: none; margin: 20px 0; text-align: center; gap: 12px; flex-wrap: wrap; justify-content: center;">
        </div>
        
        <div class="calendar-legend">
          <div class="legend-item">
            <div class="legend-color past"></div>
            <span>Past Dates</span>
          </div>
          <div class="legend-item">
            <div class="legend-color today"></div>
            <span>Today</span>
          </div>
          ${t==="rooms"?`
          <div class="legend-item">
            <div class="legend-color room-available-4"></div>
            <span>All Available</span>
          </div>
          <div class="legend-item">
            <div class="legend-color room-available-2"></div>
            <span>Partial</span>
          </div>
          <div class="legend-item">
            <div class="legend-color room-available-1"></div>
            <span>Limited</span>
          </div>
          <div class="legend-item">
            <div class="legend-color booked-all"></div>
            <span>Fully Booked</span>
          </div>
          <div class="legend-item">
            <div class="legend-color" style="background: #ffcdd2; color: #b71c1c; font-size: 10px; padding: 4px; line-height: 1;">A1, A2</div>
            <span>Booked Rooms</span>
          </div>
          `:t==="cottages"?`
          <div class="legend-item">
            <div class="legend-color cottage-available"></div>
            <span>Available</span>
          </div>
          <div class="legend-item">
            <div class="legend-color cottage-partial"></div>
            <span>Partially Booked</span>
          </div>
          <div class="legend-item">
            <div class="legend-color cottage-booked"></div>
            <span>Fully Booked</span>
          </div>
          `:t==="function-halls"?`
          <div class="legend-item">
            <div class="legend-color function-hall-available"></div>
            <span>Available</span>
          </div>
          <div class="legend-item">
            <div class="legend-color function-hall-partial"></div>
            <span>Partially Booked</span>
          </div>
          <div class="legend-item">
            <div class="legend-color function-hall-booked-all"></div>
            <span>Fully Booked</span>
          </div>
          `:""}
        </div>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",g),ht=document.getElementById("calendar-modal-overlay"),document.body.style.overflow="hidden",document.body.classList.add("modal-open");const m=window.lenisInstance||document.querySelector(".lenis")?.lenis;m&&m.stop(),ht.addEventListener("click",k=>{k.target===ht&&$o()}),ht.addEventListener("wheel",k=>{k.stopPropagation()},{passive:!1}),ht.addEventListener("mousedown",k=>{k.button===1&&k.preventDefault()});const v=ht.querySelector(".calendar-modal");v&&(v.addEventListener("wheel",k=>{k.stopPropagation()},{passive:!1}),v.addEventListener("mousedown",k=>{k.button===1&&k.preventDefault()}));const E=document.getElementById("calendar-content");E&&(E.innerHTML=`
      <div class="calendar-loading-skeleton">
        <div class="skeleton-header"></div>
        <div class="skeleton-grid">
          ${Array(35).fill('<div class="skeleton-day"></div>').join("")}
        </div>
      </div>
    `,requestAnimationFrame(()=>{rg(d,u,n,1).then(k=>{E&&(E.innerHTML=k,dg(),Sr(),ag())}).catch(k=>{if(console.error("Error loading calendar:",k),E){const x=k.message.includes("backend server")?k.message:"Error loading calendar. Please try again.";E.innerHTML=`
            <div style="text-align: center; padding: 40px; color: #d32f2f; background: #ffebee; border-radius: 8px; margin: 20px;">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 16px;">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <h3 style="margin: 0 0 8px 0;">Unable to Load Calendar</h3>
              <p style="margin: 0;">${x}</p>
            </div>
          `}})})),document.addEventListener("keydown",hg),setTimeout(()=>{ht.classList.add("show")},10)}function $o(){if(ht){ht.classList.remove("show"),document.body.style.overflow="",document.body.classList.remove("modal-open");const n=window.lenisInstance||document.querySelector(".lenis")?.lenis;n&&n.start(),setTimeout(()=>{ht&&ht.parentNode&&ht.parentNode.removeChild(ht),ht=null},300),document.removeEventListener("keydown",hg),console.log("[Calendar] Closing modal, clearing booking modal state"),window.bookingModalCalendarMode=null,window.bookingModalCurrentDates=null}}function hg(n){n.key==="Escape"&&$o()}function As(n){if(!n)return null;const e=new Date(n);e.setHours(0,0,0,0);const t=e.getFullYear(),o=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${o}-${i}`}function Pv(n){return["January","February","March","April","May","June","July","August","September","October","November","December"].map((t,o)=>`<option value="${o}" ${o===n?"selected":""}>${t}</option>`).join("")}function Dv(n,e,t){let o="";for(let i=e;i<=t;i++)o+=`<option value="${i}" ${i===n?"selected":""}>${i}</option>`;return o}function wi(){document.querySelectorAll(".calendar-date").forEach(n=>{const e=n.dataset.date;e&&(n.classList.remove("selected-checkin","selected-checkout","in-range","selected-cottage-day"),window.bookingModalCottageMode&&w.packageCategory==="cottages"?w.selectedCottageDays.includes(e)&&n.classList.add("selected-cottage-day"):(w.selectedCheckin&&e===w.selectedCheckin&&n.classList.add("selected-checkin"),w.selectedCheckout&&e===w.selectedCheckout&&n.classList.add("selected-checkout"),w.selectedCheckin&&w.selectedCheckout&&(window.bookingModalCottageMode&&w.packageCategory==="cottages"||e>w.selectedCheckin&&e<w.selectedCheckout&&n.classList.add("in-range"))))}),Sr()}function Sr(){const n=document.getElementById("calendar-actions-dynamic");if(!n)return;const e=w.undoStack.length>0,t=w.selectedCheckin&&w.selectedCheckout,o=w.modifyingDate&&(w.selectedCheckin||w.selectedCheckout),s=(w.packageCategory==="cottages"||w.packageCategory==="function-halls")&&w.selectedCheckin,r=window.bookingModalCottageMode&&w.selectedCottageDays.length>0;if(e||t||o||s||r){let c="";if(e&&(c+=`
        <button class="calendar-undo-btn" onclick="undoLastSelection()" title="Undo last selection">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 7v6h6"/>
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
          </svg>
          Undo
        </button>
      `),t||o||s||r){let d="Confirm Selection";if(r){const u=w.selectedCottageDays.length;d=`Confirm ${u} Day${u>1?"s":""}`}c+=`
        <button class="calendar-confirm-btn" onclick="confirmDateSelection()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20,6 9,17 4,12"/>
          </svg>
          ${d}
        </button>
      `}n.innerHTML=c,n.style.display="flex",localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log("[Calendar] Updated buttons:",{hasUndoActions:e,hasBothDates:t,isModifyingSingleDate:o,hasSingleDate:s})}else n.innerHTML="",n.style.display="none"}function Mv(n){const e=new Date,t=e.getFullYear(),o=e.getMonth(),i=document.querySelector(".calendar-container");if(!i)return;const s=document.querySelector(".calendar-month-select"),r=document.querySelector(".calendar-year-select");if(!s||!r)return;let l=parseInt(s.value)+n,c=parseInt(r.value);l<0?(l=11,c--):l>11&&(l=0,c++);const d=t+1,u=o;c<t||c===t&&l<o||c>d||c===d&&l>u||(i.classList.add("calendar-transitioning"),Is&&clearTimeout(Is),Is=setTimeout(()=>{Qi(c,l).then(()=>{i.classList.remove("calendar-transitioning")}),Is=null},150))}function Nv(n){const e=document.querySelector(".calendar-year-select");if(!e)return;const t=parseInt(e.value),o=parseInt(n);Qi(t,o)}function Lv(n){const e=document.querySelector(".calendar-month-select");if(!e)return;const t=parseInt(n),o=parseInt(e.value);Qi(t,o)}window.closeCalendarModal=$o;window.openCalendarModal=ug;window.handleDateClick=lg;window.resetDateSelection=cg;window.undoLastSelection=xv;window.confirmDateSelection=Rv;window.navigateMonth=Mv;window.changeMonth=Nv;window.changeYear=Lv;function Ys(n){if(!n)return null;if(n instanceof Date){const e=new Date(n.getTime());return e.setHours(0,0,0,0),e.toISOString().split("T")[0]}if(typeof n=="string"){const e=n.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(e))return e;const t=new Date(e.includes("T")?e:e+"T00:00:00");t.setHours(0,0,0,0);const o=t.getFullYear(),i=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0");return`${o}-${i}-${s}`}return null}const M={dates:{checkin:null,checkout:null},selectedRooms:[],guestCounts:{},selectedCottages:[],availableRooms:[],availableCottages:[],mockReservationData:{"Room 01":8,"Room 02":12,"Room 03":6,"Room 04":15,"Standard Cottage":8,"Open Cottage":8,"Family Cottage":8},allRooms:["Room 01","Room 02","Room 03","Room 04"],allFunctionHalls:["Grand Function Hall","Intimate Function Hall"],allCottages:["Standard Cottage","Open Cottage","Family Cottage"],async setDates(n,e){this.dates.checkin=n,this.dates.checkout=e,await this.updateAvailability()},toggleRoom(n){const e=this.selectedRooms.indexOf(n);e>-1?(this.selectedRooms.splice(e,1),delete this.guestCounts[n]):(this.selectedRooms.push(n),this.guestCounts[n]||(this.guestCounts[n]={adults:1,children:0}))},setGuestCount(n,e,t){this.guestCounts[n]&&(this.guestCounts[n].adults=e,this.guestCounts[n].children=t)},toggleCottage(n){const e=this.selectedCottages.indexOf(n);e>-1?this.selectedCottages.splice(e,1):this.selectedCottages.push(n)},addCottage(n){this.selectedCottages.includes(n)||this.selectedCottages.push(n)},removeCottage(n){const e=this.selectedCottages.indexOf(n);e>-1&&this.selectedCottages.splice(e,1)},reset(){this.dates={checkin:null,checkout:null},this.selectedRooms=[],this.guestCounts={},this.selectedCottages=[],this.availableRooms=[],this.availableCottages=[]},isRoomAvailableOnDate(n,e){const t=new Date;if(t.setHours(0,0,0,0),e<t)return!1;const o=new Date(e);o.setHours(0,0,0,0);const s=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`.split("-").join("")+n.length,r=parseInt(s)%100/100,c=.3+(this.mockReservationData[n]||10)/100;return r<.1?!1:!(r<c)},isRoomAvailable(n,e,t){if(!e||!t)return!1;const o=new Date(e),i=new Date(t);let s=new Date(o);for(;s<i;){if(!this.isRoomAvailableOnDate(n,s))return!1;s.setDate(s.getDate()+1)}return!0},async getAvailableRooms(n,e){if(!n||!e)return[];console.log(`[BookingState] Getting available rooms for ${n} to ${e}`);try{const{checkAvailability:t}=await H(async()=>{const{checkAvailability:i}=await Promise.resolve().then(()=>Ue);return{checkAvailability:i}},void 0),o=await t(1,n,e,"rooms");if(console.log("[BookingState] Availability result:",o),Array.isArray(o?.rangeAvailableRooms))return console.log("[BookingState] Using rangeAvailableRooms from server:",o.rangeAvailableRooms),o.rangeAvailableRooms;if(o&&o.dateAvailability){const i=Object.keys(o.dateAvailability).sort();let s=null;if(i.forEach(r=>{const l=o.dateAvailability[r],c=Array.isArray(l?.availableRooms)?l.availableRooms:[];s=s===null?c.slice():s.filter(d=>c.includes(d))}),Array.isArray(s))return console.log("[BookingState] Computed intersection availableRooms:",s),s}return console.log("[BookingState] No booking data found, returning all rooms"),this.allRooms}catch(t){return console.error("[BookingState] Error fetching available rooms:",t),(t.message.includes("backend server")||t.message==="Failed to fetch")&&console.warn("[BookingState] Backend unavailable - showing all rooms as available"),this.allRooms}},async getAvailableCottages(n,e){if(!n||!e)return[];const t=Ys(n),o=Ys(e);if(!t||!o)return console.error("[BookingState] Failed to normalize dates:",{checkin:n,checkout:e}),[];console.log(`[BookingState] Getting available cottages for ${n} to ${e} (normalized: ${t} to ${o})`);try{const{checkAvailability:i}=await H(async()=>{const{checkAvailability:l}=await Promise.resolve().then(()=>Ue);return{checkAvailability:l}},void 0),s=window.bookingFormState?.editBookingId||null;s&&console.log(`[BookingState] Excluding booking ${s} from cottage availability check (re-edit mode)`);const r=await i(1,t,o,"cottages",s);if(console.log("[BookingState] Cottage availability result:",r),Array.isArray(r?.rangeAvailableCottages))return console.log("[BookingState] Using rangeAvailableCottages from server:",r.rangeAvailableCottages),r.rangeAvailableCottages;if(r&&r.dateAvailability){const l=Object.keys(r.dateAvailability).sort();let c=null;if(l.forEach(d=>{const u=r.dateAvailability[d],g=Array.isArray(u?.availableCottages)?u.availableCottages:[];c=c===null?g.slice():c.filter(m=>g.includes(m))}),Array.isArray(c))return console.log("[BookingState] Computed intersection availableCottages:",c),c}return console.log("[BookingState] No booking data found, returning all cottages"),this.allCottages}catch(i){return console.error("[BookingState] Error fetching available cottages:",i),(i.message.includes("backend server")||i.message==="Failed to fetch")&&console.warn("[BookingState] Backend unavailable - showing all cottages as available"),this.allCottages}},async getAvailableFunctionHalls(n){if(!n)return console.warn("[BookingState] getAvailableFunctionHalls called without visitDate"),[];console.log(`[BookingState] 🏛️ Getting available function halls for ${n}`);try{const{checkAvailability:e}=await H(async()=>{const{checkAvailability:o}=await Promise.resolve().then(()=>Ue);return{checkAvailability:o}},void 0),t=await e(1,n,n,"function-halls");if(console.log("[BookingState] 🏛️ Full API result:",t),console.log("[BookingState] 🏛️ dateAvailability keys:",t?.dateAvailability?Object.keys(t.dateAvailability):"N/A"),t&&t.dateAvailability&&t.dateAvailability[n]){const o=t.dateAvailability[n];if(console.log(`[BookingState] 🏛️ Day data for ${n}:`,o),Array.isArray(o?.availableHalls)){const i=[...new Set(o.availableHalls)];return console.log(`[BookingState] ✅ Found availableHalls in dateAvailability[${n}]:`,i),i.length!==o.availableHalls.length&&console.warn(`[BookingState] ⚠️ Deduplicated availableHalls: ${o.availableHalls.length} -> ${i.length}`),i}if(Array.isArray(o?.availableItems)){const i=[...new Set(o.availableItems)];return console.log(`[BookingState] ✅ Found availableItems in dateAvailability[${n}]:`,i),i.length!==o.availableItems.length&&console.warn(`[BookingState] ⚠️ Deduplicated availableItems: ${o.availableItems.length} -> ${i.length}`),i}}else console.warn(`[BookingState] ⚠️ No dateAvailability entry for ${n}. Available keys:`,t?.dateAvailability?Object.keys(t.dateAvailability):"none");if(Array.isArray(t?.availableHalls)){const o=[...new Set(t.availableHalls)];return console.log("[BookingState] ✅ Found availableHalls at root:",o),o.length!==t.availableHalls.length&&console.warn(`[BookingState] ⚠️ Deduplicated root availableHalls: ${t.availableHalls.length} -> ${o.length}`),o}if(Array.isArray(t?.availableItems)){const o=[...new Set(t.availableItems)];return console.log("[BookingState] ✅ Found availableItems at root:",o),o.length!==t.availableItems.length&&console.warn(`[BookingState] ⚠️ Deduplicated root availableItems: ${t.availableItems.length} -> ${o.length}`),o}return console.warn("[BookingState] ⚠️ No availability data found, falling back to all halls:",this.allFunctionHalls),this.allFunctionHalls}catch(e){return console.error("[BookingState] ❌ Error fetching function hall availability:",e),console.warn("[BookingState] ⚠️ Falling back to all halls due to error"),this.allFunctionHalls}},isCottageAvailableOnDate(n,e){const t=new Date;if(t.setHours(0,0,0,0),e<t)return!1;const o=new Date(e);o.setHours(0,0,0,0);const s=`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`.split("-").join("")+n.length,r=parseInt(s)%100/100,c=.3+(this.mockReservationData[n]||10)/100;return r<.15?!1:!(r<c)},isCottageAvailable(n,e,t){if(!e||!t)return!1;const o=new Date(e),i=new Date(t);let s=new Date(o);for(;s<=i;){if(!this.isCottageAvailableOnDate(n,s))return!1;s.setDate(s.getDate()+1)}return!0},async getAvailableCottages(n){if(!n)return[];console.log(`[BookingState] Getting available cottages for ${n}`);try{const{checkAvailability:e}=await H(async()=>{const{checkAvailability:i}=await Promise.resolve().then(()=>Ue);return{checkAvailability:i}},void 0),t=typeof window<"u"&&window.bookingFormState?.editMode&&window.bookingFormState?.bookingId||null;t&&console.log("[BookingState] Excluding current booking from cottage availability:",t);const o=await e(1,n,n,"cottages",t);return console.log("[BookingState] Cottage availability result:",o),Array.isArray(o?.dateAvailability?.[n]?.availableCottages)?(console.log("[BookingState] Using availableCottages from server:",o.dateAvailability[n].availableCottages),o.dateAvailability[n].availableCottages):(console.log("[BookingState] No booking data found, returning all cottages"),this.allCottages)}catch(e){return console.error("[BookingState] Error fetching available cottages:",e),(e.message.includes("backend server")||e.message==="Failed to fetch")&&console.warn("[BookingState] Backend unavailable - showing all cottages as available"),this.allCottages}},areDatesAvailableForRooms(n,e,t){return!n||!e||!t||t.length===0?!0:t.every(o=>this.isRoomAvailable(o,n,e))},async updateAvailability(){this.dates.checkin&&this.dates.checkout?(this.availableRooms=await this.getAvailableRooms(this.dates.checkin,this.dates.checkout),this.availableCottages=await this.getAvailableCottages(this.dates.checkin),this.selectedRooms=this.selectedRooms.filter(n=>Array.isArray(this.availableRooms)&&this.availableRooms.includes(n)),this.selectedCottages=this.selectedCottages.filter(n=>Array.isArray(this.availableCottages)&&this.availableCottages.includes(n)),console.log("[BookingState] updateAvailability complete",{rooms:this.availableRooms?.length,cottages:this.availableCottages?.length})):(this.availableRooms=[],this.availableCottages=[],console.log("[BookingState] updateAvailability complete",{rooms:0,cottages:0}))},getTotalGuests(){let n=0,e=0;return Object.values(this.guestCounts).forEach(t=>{n+=t.adults||0,e+=t.children||0}),{adults:n,children:e}}},Ov=Object.freeze(Object.defineProperty({__proto__:null,bookingState:M,default:M},Symbol.toStringTag,{value:"Module"})),Bv=()=>{};var Wd={};const gg=function(n){const e=[];let t=0;for(let o=0;o<n.length;o++){let i=n.charCodeAt(o);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&o+1<n.length&&(n.charCodeAt(o+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++o)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},$v=function(n){const e=[];let t=0,o=0;for(;t<n.length;){const i=n[t++];if(i<128)e[o++]=String.fromCharCode(i);else if(i>191&&i<224){const s=n[t++];e[o++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=n[t++],r=n[t++],l=n[t++],c=((i&7)<<18|(s&63)<<12|(r&63)<<6|l&63)-65536;e[o++]=String.fromCharCode(55296+(c>>10)),e[o++]=String.fromCharCode(56320+(c&1023))}else{const s=n[t++],r=n[t++];e[o++]=String.fromCharCode((i&15)<<12|(s&63)<<6|r&63)}}return e.join("")},fg={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,o=[];for(let i=0;i<n.length;i+=3){const s=n[i],r=i+1<n.length,l=r?n[i+1]:0,c=i+2<n.length,d=c?n[i+2]:0,u=s>>2,g=(s&3)<<4|l>>4;let m=(l&15)<<2|d>>6,v=d&63;c||(v=64,r||(m=64)),o.push(t[u],t[g],t[m],t[v])}return o.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(gg(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):$v(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,o=[];for(let i=0;i<n.length;){const s=t[n.charAt(i++)],l=i<n.length?t[n.charAt(i)]:0;++i;const d=i<n.length?t[n.charAt(i)]:64;++i;const g=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||l==null||d==null||g==null)throw new Fv;const m=s<<2|l>>4;if(o.push(m),d!==64){const v=l<<4&240|d>>2;if(o.push(v),g!==64){const E=d<<6&192|g;o.push(E)}}}return o},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Fv extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Vv=function(n){const e=gg(n);return fg.encodeByteArray(e,!0)},Qs=function(n){return Vv(n).replace(/\./g,"")},mg=function(n){try{return fg.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Uv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}const qv=()=>Uv().__FIREBASE_DEFAULTS__,Hv=()=>{if(typeof process>"u"||typeof Wd>"u")return;const n=Wd.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},jv=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&mg(n[1]);return e&&JSON.parse(e)},xr=()=>{try{return Bv()||qv()||Hv()||jv()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},pg=n=>xr()?.emulatorHosts?.[n],Bl=n=>{const e=pg(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const o=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),o]:[e.substring(0,t),o]},yg=()=>xr()?.config,vg=n=>xr()?.[`_${n}`];class zv{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,o)=>{t?this.reject(t):this.resolve(o),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,o))}}}function zt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Rr(n){return(await fetch(n,{credentials:"include"})).ok}function wg(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},o=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const r={iss:`https://securetoken.google.com/${o}`,aud:o,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Qs(JSON.stringify(t)),Qs(JSON.stringify(r)),""].join(".")}const Si={};function Gv(){const n={prod:[],emulator:[]};for(const e of Object.keys(Si))Si[e]?n.emulator.push(e):n.prod.push(e);return n}function Wv(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Kd=!1;function Pr(n,e){if(typeof window>"u"||typeof document>"u"||!zt(window.location.host)||Si[n]===e||Si[n]||Kd)return;Si[n]=e;function t(m){return`__firebase__banner__${m}`}const o="__firebase__banner",s=Gv().prod.length>0;function r(){const m=document.getElementById(o);m&&m.remove()}function l(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,v){m.setAttribute("width","24"),m.setAttribute("id",v),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Kd=!0,r()},m}function u(m,v){m.setAttribute("id",v),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function g(){const m=Wv(o),v=t("text"),E=document.getElementById(v)||document.createElement("span"),k=t("learnmore"),x=document.getElementById(k)||document.createElement("a"),P=t("preprendIcon"),O=document.getElementById(P)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const B=m.element;l(B),u(x,k);const j=d();c(O,P),B.append(O,E,x,j),document.body.appendChild(B)}s?(E.innerText="Preview backend disconnected.",O.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(O.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",v)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function ot(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Kv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ot())}function Yv(){const n=xr()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Qv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function bg(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Xv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Jv(){const n=ot();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Zv(){return!Yv()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function _g(){try{return typeof indexedDB=="object"}catch{return!1}}function kg(){return new Promise((n,e)=>{try{let t=!0;const o="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(o);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(o),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}function ew(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}const tw="FirebaseError";class kt extends Error{constructor(e,t,o){super(t),this.code=e,this.customData=o,this.name=tw,Object.setPrototypeOf(this,kt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,go.prototype.create)}}class go{constructor(e,t,o){this.service=e,this.serviceName=t,this.errors=o}create(e,...t){const o=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],r=s?nw(s,o):"Error",l=`${this.serviceName}: ${r} (${i}).`;return new kt(i,l,o)}}function nw(n,e){return n.replace(ow,(t,o)=>{const i=e[o];return i!=null?String(i):`<${o}?>`})}const ow=/\{\$([^}]+)}/g;function iw(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Dn(n,e){if(n===e)return!0;const t=Object.keys(n),o=Object.keys(e);for(const i of t){if(!o.includes(i))return!1;const s=n[i],r=e[i];if(Yd(s)&&Yd(r)){if(!Dn(s,r))return!1}else if(s!==r)return!1}for(const i of o)if(!t.includes(i))return!1;return!0}function Yd(n){return n!==null&&typeof n=="object"}function Xi(n){const e=[];for(const[t,o]of Object.entries(n))Array.isArray(o)?o.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(o));return e.length?"&"+e.join("&"):""}function bi(n){const e={};return n.replace(/^\?/,"").split("&").forEach(o=>{if(o){const[i,s]=o.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function _i(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function sw(n,e){const t=new rw(n,e);return t.subscribe.bind(t)}class rw{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(o=>{this.error(o)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,o){let i;if(e===void 0&&t===void 0&&o===void 0)throw new Error("Missing Observer.");aw(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:o},i.next===void 0&&(i.next=Ra),i.error===void 0&&(i.error=Ra),i.complete===void 0&&(i.complete=Ra);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(o){typeof console<"u"&&console.error&&console.error(o)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function aw(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ra(){}const lw=1e3,cw=2,dw=14400*1e3,uw=.5;function Qd(n,e=lw,t=cw){const o=e*Math.pow(t,n),i=Math.round(uw*o*(Math.random()-.5)*2);return Math.min(dw,o+i)}function pe(n){return n&&n._delegate?n._delegate:n}class _t{constructor(e,t,o){this.name=e,this.instanceFactory=t,this.type=o,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}const Xn="[DEFAULT]";class hw{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const o=new zv;if(this.instancesDeferred.set(t,o),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&o.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),o=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(o)return null;throw i}else{if(o)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(fw(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(const[t,o]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const s=this.getOrInitializeService({instanceIdentifier:i});o.resolve(s)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,o=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(o))throw Error(`${this.name}(${o}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:o,options:t});for(const[s,r]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);o===l&&r.resolve(i)}return i}onInit(e,t){const o=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(o)??new Set;i.add(e),this.onInitCallbacks.set(o,i);const s=this.instances.get(o);return s&&e(s,o),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const o=this.onInitCallbacks.get(t);if(o)for(const i of o)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let o=this.instances.get(e);if(!o&&this.component&&(o=this.component.instanceFactory(this.container,{instanceIdentifier:gw(e),options:t}),this.instances.set(e,o),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(o,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,o)}catch{}return o||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function gw(n){return n===Xn?void 0:n}function fw(n){return n.instantiationMode==="EAGER"}class mw{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new hw(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}var re;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(re||(re={}));const pw={debug:re.DEBUG,verbose:re.VERBOSE,info:re.INFO,warn:re.WARN,error:re.ERROR,silent:re.SILENT},yw=re.INFO,vw={[re.DEBUG]:"log",[re.VERBOSE]:"log",[re.INFO]:"info",[re.WARN]:"warn",[re.ERROR]:"error"},ww=(n,e,...t)=>{if(e<n.logLevel)return;const o=new Date().toISOString(),i=vw[e];if(i)console[i](`[${o}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Dr{constructor(e){this.name=e,this._logLevel=yw,this._logHandler=ww,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in re))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?pw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,re.DEBUG,...e),this._logHandler(this,re.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,re.VERBOSE,...e),this._logHandler(this,re.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,re.INFO,...e),this._logHandler(this,re.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,re.WARN,...e),this._logHandler(this,re.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,re.ERROR,...e),this._logHandler(this,re.ERROR,...e)}}const bw=(n,e)=>e.some(t=>n instanceof t);let Xd,Jd;function _w(){return Xd||(Xd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function kw(){return Jd||(Jd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Cg=new WeakMap,Za=new WeakMap,Eg=new WeakMap,Pa=new WeakMap,$l=new WeakMap;function Cw(n){const e=new Promise((t,o)=>{const i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",r)},s=()=>{t(In(n.result)),i()},r=()=>{o(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",r)});return e.then(t=>{t instanceof IDBCursor&&Cg.set(t,n)}).catch(()=>{}),$l.set(e,n),e}function Ew(n){if(Za.has(n))return;const e=new Promise((t,o)=>{const i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",r),n.removeEventListener("abort",r)},s=()=>{t(),i()},r=()=>{o(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",r),n.addEventListener("abort",r)});Za.set(n,e)}let el={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Za.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Eg.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return In(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Tw(n){el=n(el)}function Iw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const o=n.call(Da(this),e,...t);return Eg.set(o,e.sort?e.sort():[e]),In(o)}:kw().includes(n)?function(...e){return n.apply(Da(this),e),In(Cg.get(this))}:function(...e){return In(n.apply(Da(this),e))}}function Aw(n){return typeof n=="function"?Iw(n):(n instanceof IDBTransaction&&Ew(n),bw(n,_w())?new Proxy(n,el):n)}function In(n){if(n instanceof IDBRequest)return Cw(n);if(Pa.has(n))return Pa.get(n);const e=Aw(n);return e!==n&&(Pa.set(n,e),$l.set(e,n)),e}const Da=n=>$l.get(n);function Tg(n,e,{blocked:t,upgrade:o,blocking:i,terminated:s}={}){const r=indexedDB.open(n,e),l=In(r);return o&&r.addEventListener("upgradeneeded",c=>{o(In(r.result),c.oldVersion,c.newVersion,In(r.transaction),c)}),t&&r.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),l.then(c=>{s&&c.addEventListener("close",()=>s()),i&&c.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const Sw=["get","getKey","getAll","getAllKeys","count"],xw=["put","add","delete","clear"],Ma=new Map;function Zd(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ma.get(e))return Ma.get(e);const t=e.replace(/FromIndex$/,""),o=e!==t,i=xw.includes(t);if(!(t in(o?IDBIndex:IDBObjectStore).prototype)||!(i||Sw.includes(t)))return;const s=async function(r,...l){const c=this.transaction(r,i?"readwrite":"readonly");let d=c.store;return o&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),i&&c.done]))[0]};return Ma.set(e,s),s}Tw(n=>({...n,get:(e,t,o)=>Zd(e,t)||n.get(e,t,o),has:(e,t)=>!!Zd(e,t)||n.has(e,t)}));class Rw{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Pw(t)){const o=t.getImmediate();return`${o.library}/${o.version}`}else return null}).filter(t=>t).join(" ")}}function Pw(n){return n.getComponent()?.type==="VERSION"}const tl="@firebase/app",eu="0.14.5";const an=new Dr("@firebase/app"),Dw="@firebase/app-compat",Mw="@firebase/analytics-compat",Nw="@firebase/analytics",Lw="@firebase/app-check-compat",Ow="@firebase/app-check",Bw="@firebase/auth",$w="@firebase/auth-compat",Fw="@firebase/database",Vw="@firebase/data-connect",Uw="@firebase/database-compat",qw="@firebase/functions",Hw="@firebase/functions-compat",jw="@firebase/installations",zw="@firebase/installations-compat",Gw="@firebase/messaging",Ww="@firebase/messaging-compat",Kw="@firebase/performance",Yw="@firebase/performance-compat",Qw="@firebase/remote-config",Xw="@firebase/remote-config-compat",Jw="@firebase/storage",Zw="@firebase/storage-compat",eb="@firebase/firestore",tb="@firebase/ai",nb="@firebase/firestore-compat",ob="firebase",ib="12.5.0";const nl="[DEFAULT]",sb={[tl]:"fire-core",[Dw]:"fire-core-compat",[Nw]:"fire-analytics",[Mw]:"fire-analytics-compat",[Ow]:"fire-app-check",[Lw]:"fire-app-check-compat",[Bw]:"fire-auth",[$w]:"fire-auth-compat",[Fw]:"fire-rtdb",[Vw]:"fire-data-connect",[Uw]:"fire-rtdb-compat",[qw]:"fire-fn",[Hw]:"fire-fn-compat",[jw]:"fire-iid",[zw]:"fire-iid-compat",[Gw]:"fire-fcm",[Ww]:"fire-fcm-compat",[Kw]:"fire-perf",[Yw]:"fire-perf-compat",[Qw]:"fire-rc",[Xw]:"fire-rc-compat",[Jw]:"fire-gcs",[Zw]:"fire-gcs-compat",[eb]:"fire-fst",[nb]:"fire-fst-compat",[tb]:"fire-vertex","fire-js":"fire-js",[ob]:"fire-js-all"};const Xs=new Map,rb=new Map,ol=new Map;function tu(n,e){try{n.container.addComponent(e)}catch(t){an.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function It(n){const e=n.name;if(ol.has(e))return an.debug(`There were multiple attempts to register component ${e}.`),!1;ol.set(e,n);for(const t of Xs.values())tu(t,n);for(const t of rb.values())tu(t,n);return!0}function un(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function lt(n){return n==null?!1:n.settings!==void 0}const ab={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},An=new go("app","Firebase",ab);class lb{constructor(e,t,o){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=o,this.container.addComponent(new _t("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw An.create("app-deleted",{appName:this._name})}}const fo=ib;function Ig(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const o={name:nl,automaticDataCollectionEnabled:!0,...e},i=o.name;if(typeof i!="string"||!i)throw An.create("bad-app-name",{appName:String(i)});if(t||(t=yg()),!t)throw An.create("no-options");const s=Xs.get(i);if(s){if(Dn(t,s.options)&&Dn(o,s.config))return s;throw An.create("duplicate-app",{appName:i})}const r=new mw(i);for(const c of ol.values())r.addComponent(c);const l=new lb(t,o,r);return Xs.set(i,l),l}function Ji(n=nl){const e=Xs.get(n);if(!e&&n===nl&&yg())return Ig();if(!e)throw An.create("no-app",{appName:n});return e}function nt(n,e,t){let o=sb[n]??n;t&&(o+=`-${t}`);const i=o.match(/\s|\//),s=e.match(/\s|\//);if(i||s){const r=[`Unable to register library "${o}" with version "${e}":`];i&&r.push(`library name "${o}" contains illegal characters (whitespace or "/")`),i&&s&&r.push("and"),s&&r.push(`version name "${e}" contains illegal characters (whitespace or "/")`),an.warn(r.join(" "));return}It(new _t(`${o}-version`,()=>({library:o,version:e}),"VERSION"))}const cb="firebase-heartbeat-database",db=1,Ui="firebase-heartbeat-store";let Na=null;function Ag(){return Na||(Na=Tg(cb,db,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ui)}catch(t){console.warn(t)}}}}).catch(n=>{throw An.create("idb-open",{originalErrorMessage:n.message})})),Na}async function ub(n){try{const t=(await Ag()).transaction(Ui),o=await t.objectStore(Ui).get(Sg(n));return await t.done,o}catch(e){if(e instanceof kt)an.warn(e.message);else{const t=An.create("idb-get",{originalErrorMessage:e?.message});an.warn(t.message)}}}async function nu(n,e){try{const o=(await Ag()).transaction(Ui,"readwrite");await o.objectStore(Ui).put(e,Sg(n)),await o.done}catch(t){if(t instanceof kt)an.warn(t.message);else{const o=An.create("idb-set",{originalErrorMessage:t?.message});an.warn(o.message)}}}function Sg(n){return`${n.name}!${n.options.appId}`}const hb=1024,gb=30;class fb{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new pb(t),this._heartbeatsCachePromise=this._storage.read().then(o=>(this._heartbeatsCache=o,o))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=ou();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(i=>i.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:t}),this._heartbeatsCache.heartbeats.length>gb){const i=yb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){an.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=ou(),{heartbeatsToSend:t,unsentEntries:o}=mb(this._heartbeatsCache.heartbeats),i=Qs(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return an.warn(e),""}}}function ou(){return new Date().toISOString().substring(0,10)}function mb(n,e=hb){const t=[];let o=n.slice();for(const i of n){const s=t.find(r=>r.agent===i.agent);if(s){if(s.dates.push(i.date),iu(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),iu(t)>e){t.pop();break}o=o.slice(1)}return{heartbeatsToSend:t,unsentEntries:o}}class pb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return _g()?kg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await ub(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const o=await this.read();return nu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??o.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const o=await this.read();return nu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??o.lastSentHeartbeatDate,heartbeats:[...o.heartbeats,...e.heartbeats]})}else return}}function iu(n){return Qs(JSON.stringify({version:2,heartbeats:n})).length}function yb(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let o=1;o<n.length;o++)n[o].date<t&&(t=n[o].date,e=o);return e}function vb(n){It(new _t("platform-logger",e=>new Rw(e),"PRIVATE")),It(new _t("heartbeat",e=>new fb(e),"PRIVATE")),nt(tl,eu,n),nt(tl,eu,"esm2020"),nt("fire-js","")}vb("");var wb="firebase",bb="12.5.0";nt(wb,bb,"app");const xg="@firebase/installations",Fl="0.6.19";const Rg=1e4,Pg=`w:${Fl}`,Dg="FIS_v2",_b="https://firebaseinstallations.googleapis.com/v1",kb=3600*1e3,Cb="installations",Eb="Installations";const Tb={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},io=new go(Cb,Eb,Tb);function Mg(n){return n instanceof kt&&n.code.includes("request-failed")}function Ng({projectId:n}){return`${_b}/projects/${n}/installations`}function Lg(n){return{token:n.token,requestStatus:2,expiresIn:Ab(n.expiresIn),creationTime:Date.now()}}async function Og(n,e){const o=(await e.json()).error;return io.create("request-failed",{requestName:n,serverCode:o.code,serverMessage:o.message,serverStatus:o.status})}function Bg({apiKey:n}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":n})}function Ib(n,{refreshToken:e}){const t=Bg(n);return t.append("Authorization",Sb(e)),t}async function $g(n){const e=await n();return e.status>=500&&e.status<600?n():e}function Ab(n){return Number(n.replace("s","000"))}function Sb(n){return`${Dg} ${n}`}async function xb({appConfig:n,heartbeatServiceProvider:e},{fid:t}){const o=Ng(n),i=Bg(n),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const r={fid:t,authVersion:Dg,appId:n.appId,sdkVersion:Pg},l={method:"POST",headers:i,body:JSON.stringify(r)},c=await $g(()=>fetch(o,l));if(c.ok){const d=await c.json();return{fid:d.fid||t,registrationStatus:2,refreshToken:d.refreshToken,authToken:Lg(d.authToken)}}else throw await Og("Create Installation",c)}function Fg(n){return new Promise(e=>{setTimeout(e,n)})}function Rb(n){return btoa(String.fromCharCode(...n)).replace(/\+/g,"-").replace(/\//g,"_")}const Pb=/^[cdef][\w-]{21}$/,il="";function Db(){try{const n=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(n),n[0]=112+n[0]%16;const t=Mb(n);return Pb.test(t)?t:il}catch{return il}}function Mb(n){return Rb(n).substr(0,22)}function Mr(n){return`${n.appName}!${n.appId}`}const Vg=new Map;function Ug(n,e){const t=Mr(n);qg(t,e),Nb(t,e)}function qg(n,e){const t=Vg.get(n);if(t)for(const o of t)o(e)}function Nb(n,e){const t=Lb();t&&t.postMessage({key:n,fid:e}),Ob()}let Jn=null;function Lb(){return!Jn&&"BroadcastChannel"in self&&(Jn=new BroadcastChannel("[Firebase] FID Change"),Jn.onmessage=n=>{qg(n.data.key,n.data.fid)}),Jn}function Ob(){Vg.size===0&&Jn&&(Jn.close(),Jn=null)}const Bb="firebase-installations-database",$b=1,so="firebase-installations-store";let La=null;function Vl(){return La||(La=Tg(Bb,$b,{upgrade:(n,e)=>{switch(e){case 0:n.createObjectStore(so)}}})),La}async function Js(n,e){const t=Mr(n),i=(await Vl()).transaction(so,"readwrite"),s=i.objectStore(so),r=await s.get(t);return await s.put(e,t),await i.done,(!r||r.fid!==e.fid)&&Ug(n,e.fid),e}async function Hg(n){const e=Mr(n),o=(await Vl()).transaction(so,"readwrite");await o.objectStore(so).delete(e),await o.done}async function Nr(n,e){const t=Mr(n),i=(await Vl()).transaction(so,"readwrite"),s=i.objectStore(so),r=await s.get(t),l=e(r);return l===void 0?await s.delete(t):await s.put(l,t),await i.done,l&&(!r||r.fid!==l.fid)&&Ug(n,l.fid),l}async function Ul(n){let e;const t=await Nr(n.appConfig,o=>{const i=Fb(o),s=Vb(n,i);return e=s.registrationPromise,s.installationEntry});return t.fid===il?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function Fb(n){const e=n||{fid:Db(),registrationStatus:0};return jg(e)}function Vb(n,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(io.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},o=Ub(n,t);return{installationEntry:t,registrationPromise:o}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:qb(n)}:{installationEntry:e}}async function Ub(n,e){try{const t=await xb(n,e);return Js(n.appConfig,t)}catch(t){throw Mg(t)&&t.customData.serverCode===409?await Hg(n.appConfig):await Js(n.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function qb(n){let e=await su(n.appConfig);for(;e.registrationStatus===1;)await Fg(100),e=await su(n.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:o}=await Ul(n);return o||t}return e}function su(n){return Nr(n,e=>{if(!e)throw io.create("installation-not-found");return jg(e)})}function jg(n){return Hb(n)?{fid:n.fid,registrationStatus:0}:n}function Hb(n){return n.registrationStatus===1&&n.registrationTime+Rg<Date.now()}async function jb({appConfig:n,heartbeatServiceProvider:e},t){const o=zb(n,t),i=Ib(n,t),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const r={installation:{sdkVersion:Pg,appId:n.appId}},l={method:"POST",headers:i,body:JSON.stringify(r)},c=await $g(()=>fetch(o,l));if(c.ok){const d=await c.json();return Lg(d)}else throw await Og("Generate Auth Token",c)}function zb(n,{fid:e}){return`${Ng(n)}/${e}/authTokens:generate`}async function ql(n,e=!1){let t;const o=await Nr(n.appConfig,s=>{if(!zg(s))throw io.create("not-registered");const r=s.authToken;if(!e&&Kb(r))return s;if(r.requestStatus===1)return t=Gb(n,e),s;{if(!navigator.onLine)throw io.create("app-offline");const l=Qb(s);return t=Wb(n,l),l}});return t?await t:o.authToken}async function Gb(n,e){let t=await ru(n.appConfig);for(;t.authToken.requestStatus===1;)await Fg(100),t=await ru(n.appConfig);const o=t.authToken;return o.requestStatus===0?ql(n,e):o}function ru(n){return Nr(n,e=>{if(!zg(e))throw io.create("not-registered");const t=e.authToken;return Xb(t)?{...e,authToken:{requestStatus:0}}:e})}async function Wb(n,e){try{const t=await jb(n,e),o={...e,authToken:t};return await Js(n.appConfig,o),t}catch(t){if(Mg(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await Hg(n.appConfig);else{const o={...e,authToken:{requestStatus:0}};await Js(n.appConfig,o)}throw t}}function zg(n){return n!==void 0&&n.registrationStatus===2}function Kb(n){return n.requestStatus===2&&!Yb(n)}function Yb(n){const e=Date.now();return e<n.creationTime||n.creationTime+n.expiresIn<e+kb}function Qb(n){const e={requestStatus:1,requestTime:Date.now()};return{...n,authToken:e}}function Xb(n){return n.requestStatus===1&&n.requestTime+Rg<Date.now()}async function Jb(n){const e=n,{installationEntry:t,registrationPromise:o}=await Ul(e);return o?o.catch(console.error):ql(e).catch(console.error),t.fid}async function Zb(n,e=!1){const t=n;return await e0(t),(await ql(t,e)).token}async function e0(n){const{registrationPromise:e}=await Ul(n);e&&await e}function t0(n){if(!n||!n.options)throw Oa("App Configuration");if(!n.name)throw Oa("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!n.options[t])throw Oa(t);return{appName:n.name,projectId:n.options.projectId,apiKey:n.options.apiKey,appId:n.options.appId}}function Oa(n){return io.create("missing-app-config-values",{valueName:n})}const Gg="installations",n0="installations-internal",o0=n=>{const e=n.getProvider("app").getImmediate(),t=t0(e),o=un(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:o,_delete:()=>Promise.resolve()}},i0=n=>{const e=n.getProvider("app").getImmediate(),t=un(e,Gg).getImmediate();return{getId:()=>Jb(t),getToken:i=>Zb(t,i)}};function s0(){It(new _t(Gg,o0,"PUBLIC")),It(new _t(n0,i0,"PRIVATE"))}s0();nt(xg,Fl);nt(xg,Fl,"esm2020");const Zs="analytics",r0="firebase_id",a0="origin",l0=60*1e3,c0="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Hl="https://www.googletagmanager.com/gtag/js";const dt=new Dr("@firebase/analytics");const d0={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},bt=new go("analytics","Analytics",d0);function u0(n){if(!n.startsWith(Hl)){const e=bt.create("invalid-gtag-resource",{gtagURL:n});return dt.warn(e.message),""}return n}function Wg(n){return Promise.all(n.map(e=>e.catch(t=>t)))}function h0(n,e){let t;return window.trustedTypes&&(t=window.trustedTypes.createPolicy(n,e)),t}function g0(n,e){const t=h0("firebase-js-sdk-policy",{createScriptURL:u0}),o=document.createElement("script"),i=`${Hl}?l=${n}&id=${e}`;o.src=t?t?.createScriptURL(i):i,o.async=!0,document.head.appendChild(o)}function f0(n){let e=[];return Array.isArray(window[n])?e=window[n]:window[n]=e,e}async function m0(n,e,t,o,i,s){const r=o[i];try{if(r)await e[r];else{const c=(await Wg(t)).find(d=>d.measurementId===i);c&&await e[c.appId]}}catch(l){dt.error(l)}n("config",i,s)}async function p0(n,e,t,o,i){try{let s=[];if(i&&i.send_to){let r=i.send_to;Array.isArray(r)||(r=[r]);const l=await Wg(t);for(const c of r){const d=l.find(g=>g.measurementId===c),u=d&&e[d.appId];if(u)s.push(u);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),n("event",o,i||{})}catch(s){dt.error(s)}}function y0(n,e,t,o){async function i(s,...r){try{if(s==="event"){const[l,c]=r;await p0(n,e,t,l,c)}else if(s==="config"){const[l,c]=r;await m0(n,e,t,o,l,c)}else if(s==="consent"){const[l,c]=r;n("consent",l,c)}else if(s==="get"){const[l,c,d]=r;n("get",l,c,d)}else if(s==="set"){const[l]=r;n("set",l)}else n(s,...r)}catch(l){dt.error(l)}}return i}function v0(n,e,t,o,i){let s=function(...r){window[o].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=y0(s,n,e,t),{gtagCore:s,wrappedGtag:window[i]}}function w0(n){const e=window.document.getElementsByTagName("script");for(const t of Object.values(e))if(t.src&&t.src.includes(Hl)&&t.src.includes(n))return t;return null}const b0=30,_0=1e3;class k0{constructor(e={},t=_0){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const Kg=new k0;function C0(n){return new Headers({Accept:"application/json","x-goog-api-key":n})}async function E0(n){const{appId:e,apiKey:t}=n,o={method:"GET",headers:C0(t)},i=c0.replace("{app-id}",e),s=await fetch(i,o);if(s.status!==200&&s.status!==304){let r="";try{const l=await s.json();l.error?.message&&(r=l.error.message)}catch{}throw bt.create("config-fetch-failed",{httpStatus:s.status,responseMessage:r})}return s.json()}async function T0(n,e=Kg,t){const{appId:o,apiKey:i,measurementId:s}=n.options;if(!o)throw bt.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:o};throw bt.create("no-api-key")}const r=e.getThrottleMetadata(o)||{backoffCount:0,throttleEndTimeMillis:Date.now()},l=new S0;return setTimeout(async()=>{l.abort()},l0),Yg({appId:o,apiKey:i,measurementId:s},r,l,e)}async function Yg(n,{throttleEndTimeMillis:e,backoffCount:t},o,i=Kg){const{appId:s,measurementId:r}=n;try{await I0(o,e)}catch(l){if(r)return dt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${r} provided in the "measurementId" field in the local Firebase config. [${l?.message}]`),{appId:s,measurementId:r};throw l}try{const l=await E0(n);return i.deleteThrottleMetadata(s),l}catch(l){const c=l;if(!A0(c)){if(i.deleteThrottleMetadata(s),r)return dt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${r} provided in the "measurementId" field in the local Firebase config. [${c?.message}]`),{appId:s,measurementId:r};throw l}const d=Number(c?.customData?.httpStatus)===503?Qd(t,i.intervalMillis,b0):Qd(t,i.intervalMillis),u={throttleEndTimeMillis:Date.now()+d,backoffCount:t+1};return i.setThrottleMetadata(s,u),dt.debug(`Calling attemptFetch again in ${d} millis`),Yg(n,u,o,i)}}function I0(n,e){return new Promise((t,o)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(t,i);n.addEventListener(()=>{clearTimeout(s),o(bt.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function A0(n){if(!(n instanceof kt)||!n.customData)return!1;const e=Number(n.customData.httpStatus);return e===429||e===500||e===503||e===504}class S0{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function x0(n,e,t,o,i){if(i&&i.global){n("event",t,o);return}else{const s=await e,r={...o,send_to:s};n("event",t,r)}}async function R0(n,e,t,o){if(o&&o.global){const i={};for(const s of Object.keys(t))i[`user_properties.${s}`]=t[s];return n("set",i),Promise.resolve()}else{const i=await e;n("config",i,{update:!0,user_properties:t})}}async function P0(){if(_g())try{await kg()}catch(n){return dt.warn(bt.create("indexeddb-unavailable",{errorInfo:n?.toString()}).message),!1}else return dt.warn(bt.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function D0(n,e,t,o,i,s,r){const l=T0(n);l.then(m=>{t[m.measurementId]=m.appId,n.options.measurementId&&m.measurementId!==n.options.measurementId&&dt.warn(`The measurement ID in the local Firebase config (${n.options.measurementId}) does not match the measurement ID fetched from the server (${m.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(m=>dt.error(m)),e.push(l);const c=P0().then(m=>{if(m)return o.getId()}),[d,u]=await Promise.all([l,c]);w0(s)||g0(s,d.measurementId),i("js",new Date);const g=r?.config??{};return g[a0]="firebase",g.update=!0,u!=null&&(g[r0]=u),i("config",d.measurementId,g),d.measurementId}class M0{constructor(e){this.app=e}_delete(){return delete Po[this.app.options.appId],Promise.resolve()}}let Po={},au=[];const lu={};let Ba="dataLayer",N0="gtag",cu,jl,du=!1;function L0(){const n=[];if(bg()&&n.push("This is a browser extension environment."),ew()||n.push("Cookies are not available."),n.length>0){const e=n.map((o,i)=>`(${i+1}) ${o}`).join(" "),t=bt.create("invalid-analytics-context",{errorInfo:e});dt.warn(t.message)}}function O0(n,e,t){L0();const o=n.options.appId;if(!o)throw bt.create("no-app-id");if(!n.options.apiKey)if(n.options.measurementId)dt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${n.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw bt.create("no-api-key");if(Po[o]!=null)throw bt.create("already-exists",{id:o});if(!du){f0(Ba);const{wrappedGtag:s,gtagCore:r}=v0(Po,au,lu,Ba,N0);jl=s,cu=r,du=!0}return Po[o]=D0(n,au,lu,e,cu,Ba,t),new M0(n)}function B0(n=Ji()){n=pe(n);const e=un(n,Zs);return e.isInitialized()?e.getImmediate():$0(n)}function $0(n,e={}){const t=un(n,Zs);if(t.isInitialized()){const i=t.getImmediate();if(Dn(e,t.getOptions()))return i;throw bt.create("already-initialized")}return t.initialize({options:e})}function F0(n,e,t){n=pe(n),R0(jl,Po[n.app.options.appId],e,t).catch(o=>dt.error(o))}function V0(n,e,t,o){n=pe(n),x0(jl,Po[n.app.options.appId],e,t,o).catch(i=>dt.error(i))}const uu="@firebase/analytics",hu="0.10.19";function U0(){It(new _t(Zs,(e,{options:t})=>{const o=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return O0(o,i,t)},"PUBLIC")),It(new _t("analytics-internal",n,"PRIVATE")),nt(uu,hu),nt(uu,hu,"esm2020");function n(e){try{const t=e.getProvider(Zs).getImmediate();return{logEvent:(o,i,s)=>V0(t,o,i,s),setUserProperties:(o,i)=>F0(t,o,i)}}catch(t){throw bt.create("interop-component-reg-failed",{reason:t})}}}U0();var gu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};var Sn,Qg;(function(){var n;function e(A,b){function T(){}T.prototype=b.prototype,A.F=b.prototype,A.prototype=new T,A.prototype.constructor=A,A.D=function(I,C,S){for(var _=Array(arguments.length-2),Q=2;Q<arguments.length;Q++)_[Q-2]=arguments[Q];return b.prototype[C].apply(I,_)}}function t(){this.blockSize=-1}function o(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(o,t),o.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(A,b,T){T||(T=0);const I=Array(16);if(typeof b=="string")for(var C=0;C<16;++C)I[C]=b.charCodeAt(T++)|b.charCodeAt(T++)<<8|b.charCodeAt(T++)<<16|b.charCodeAt(T++)<<24;else for(C=0;C<16;++C)I[C]=b[T++]|b[T++]<<8|b[T++]<<16|b[T++]<<24;b=A.g[0],T=A.g[1],C=A.g[2];let S=A.g[3],_;_=b+(S^T&(C^S))+I[0]+3614090360&4294967295,b=T+(_<<7&4294967295|_>>>25),_=S+(C^b&(T^C))+I[1]+3905402710&4294967295,S=b+(_<<12&4294967295|_>>>20),_=C+(T^S&(b^T))+I[2]+606105819&4294967295,C=S+(_<<17&4294967295|_>>>15),_=T+(b^C&(S^b))+I[3]+3250441966&4294967295,T=C+(_<<22&4294967295|_>>>10),_=b+(S^T&(C^S))+I[4]+4118548399&4294967295,b=T+(_<<7&4294967295|_>>>25),_=S+(C^b&(T^C))+I[5]+1200080426&4294967295,S=b+(_<<12&4294967295|_>>>20),_=C+(T^S&(b^T))+I[6]+2821735955&4294967295,C=S+(_<<17&4294967295|_>>>15),_=T+(b^C&(S^b))+I[7]+4249261313&4294967295,T=C+(_<<22&4294967295|_>>>10),_=b+(S^T&(C^S))+I[8]+1770035416&4294967295,b=T+(_<<7&4294967295|_>>>25),_=S+(C^b&(T^C))+I[9]+2336552879&4294967295,S=b+(_<<12&4294967295|_>>>20),_=C+(T^S&(b^T))+I[10]+4294925233&4294967295,C=S+(_<<17&4294967295|_>>>15),_=T+(b^C&(S^b))+I[11]+2304563134&4294967295,T=C+(_<<22&4294967295|_>>>10),_=b+(S^T&(C^S))+I[12]+1804603682&4294967295,b=T+(_<<7&4294967295|_>>>25),_=S+(C^b&(T^C))+I[13]+4254626195&4294967295,S=b+(_<<12&4294967295|_>>>20),_=C+(T^S&(b^T))+I[14]+2792965006&4294967295,C=S+(_<<17&4294967295|_>>>15),_=T+(b^C&(S^b))+I[15]+1236535329&4294967295,T=C+(_<<22&4294967295|_>>>10),_=b+(C^S&(T^C))+I[1]+4129170786&4294967295,b=T+(_<<5&4294967295|_>>>27),_=S+(T^C&(b^T))+I[6]+3225465664&4294967295,S=b+(_<<9&4294967295|_>>>23),_=C+(b^T&(S^b))+I[11]+643717713&4294967295,C=S+(_<<14&4294967295|_>>>18),_=T+(S^b&(C^S))+I[0]+3921069994&4294967295,T=C+(_<<20&4294967295|_>>>12),_=b+(C^S&(T^C))+I[5]+3593408605&4294967295,b=T+(_<<5&4294967295|_>>>27),_=S+(T^C&(b^T))+I[10]+38016083&4294967295,S=b+(_<<9&4294967295|_>>>23),_=C+(b^T&(S^b))+I[15]+3634488961&4294967295,C=S+(_<<14&4294967295|_>>>18),_=T+(S^b&(C^S))+I[4]+3889429448&4294967295,T=C+(_<<20&4294967295|_>>>12),_=b+(C^S&(T^C))+I[9]+568446438&4294967295,b=T+(_<<5&4294967295|_>>>27),_=S+(T^C&(b^T))+I[14]+3275163606&4294967295,S=b+(_<<9&4294967295|_>>>23),_=C+(b^T&(S^b))+I[3]+4107603335&4294967295,C=S+(_<<14&4294967295|_>>>18),_=T+(S^b&(C^S))+I[8]+1163531501&4294967295,T=C+(_<<20&4294967295|_>>>12),_=b+(C^S&(T^C))+I[13]+2850285829&4294967295,b=T+(_<<5&4294967295|_>>>27),_=S+(T^C&(b^T))+I[2]+4243563512&4294967295,S=b+(_<<9&4294967295|_>>>23),_=C+(b^T&(S^b))+I[7]+1735328473&4294967295,C=S+(_<<14&4294967295|_>>>18),_=T+(S^b&(C^S))+I[12]+2368359562&4294967295,T=C+(_<<20&4294967295|_>>>12),_=b+(T^C^S)+I[5]+4294588738&4294967295,b=T+(_<<4&4294967295|_>>>28),_=S+(b^T^C)+I[8]+2272392833&4294967295,S=b+(_<<11&4294967295|_>>>21),_=C+(S^b^T)+I[11]+1839030562&4294967295,C=S+(_<<16&4294967295|_>>>16),_=T+(C^S^b)+I[14]+4259657740&4294967295,T=C+(_<<23&4294967295|_>>>9),_=b+(T^C^S)+I[1]+2763975236&4294967295,b=T+(_<<4&4294967295|_>>>28),_=S+(b^T^C)+I[4]+1272893353&4294967295,S=b+(_<<11&4294967295|_>>>21),_=C+(S^b^T)+I[7]+4139469664&4294967295,C=S+(_<<16&4294967295|_>>>16),_=T+(C^S^b)+I[10]+3200236656&4294967295,T=C+(_<<23&4294967295|_>>>9),_=b+(T^C^S)+I[13]+681279174&4294967295,b=T+(_<<4&4294967295|_>>>28),_=S+(b^T^C)+I[0]+3936430074&4294967295,S=b+(_<<11&4294967295|_>>>21),_=C+(S^b^T)+I[3]+3572445317&4294967295,C=S+(_<<16&4294967295|_>>>16),_=T+(C^S^b)+I[6]+76029189&4294967295,T=C+(_<<23&4294967295|_>>>9),_=b+(T^C^S)+I[9]+3654602809&4294967295,b=T+(_<<4&4294967295|_>>>28),_=S+(b^T^C)+I[12]+3873151461&4294967295,S=b+(_<<11&4294967295|_>>>21),_=C+(S^b^T)+I[15]+530742520&4294967295,C=S+(_<<16&4294967295|_>>>16),_=T+(C^S^b)+I[2]+3299628645&4294967295,T=C+(_<<23&4294967295|_>>>9),_=b+(C^(T|~S))+I[0]+4096336452&4294967295,b=T+(_<<6&4294967295|_>>>26),_=S+(T^(b|~C))+I[7]+1126891415&4294967295,S=b+(_<<10&4294967295|_>>>22),_=C+(b^(S|~T))+I[14]+2878612391&4294967295,C=S+(_<<15&4294967295|_>>>17),_=T+(S^(C|~b))+I[5]+4237533241&4294967295,T=C+(_<<21&4294967295|_>>>11),_=b+(C^(T|~S))+I[12]+1700485571&4294967295,b=T+(_<<6&4294967295|_>>>26),_=S+(T^(b|~C))+I[3]+2399980690&4294967295,S=b+(_<<10&4294967295|_>>>22),_=C+(b^(S|~T))+I[10]+4293915773&4294967295,C=S+(_<<15&4294967295|_>>>17),_=T+(S^(C|~b))+I[1]+2240044497&4294967295,T=C+(_<<21&4294967295|_>>>11),_=b+(C^(T|~S))+I[8]+1873313359&4294967295,b=T+(_<<6&4294967295|_>>>26),_=S+(T^(b|~C))+I[15]+4264355552&4294967295,S=b+(_<<10&4294967295|_>>>22),_=C+(b^(S|~T))+I[6]+2734768916&4294967295,C=S+(_<<15&4294967295|_>>>17),_=T+(S^(C|~b))+I[13]+1309151649&4294967295,T=C+(_<<21&4294967295|_>>>11),_=b+(C^(T|~S))+I[4]+4149444226&4294967295,b=T+(_<<6&4294967295|_>>>26),_=S+(T^(b|~C))+I[11]+3174756917&4294967295,S=b+(_<<10&4294967295|_>>>22),_=C+(b^(S|~T))+I[2]+718787259&4294967295,C=S+(_<<15&4294967295|_>>>17),_=T+(S^(C|~b))+I[9]+3951481745&4294967295,A.g[0]=A.g[0]+b&4294967295,A.g[1]=A.g[1]+(C+(_<<21&4294967295|_>>>11))&4294967295,A.g[2]=A.g[2]+C&4294967295,A.g[3]=A.g[3]+S&4294967295}o.prototype.v=function(A,b){b===void 0&&(b=A.length);const T=b-this.blockSize,I=this.C;let C=this.h,S=0;for(;S<b;){if(C==0)for(;S<=T;)i(this,A,S),S+=this.blockSize;if(typeof A=="string"){for(;S<b;)if(I[C++]=A.charCodeAt(S++),C==this.blockSize){i(this,I),C=0;break}}else for(;S<b;)if(I[C++]=A[S++],C==this.blockSize){i(this,I),C=0;break}}this.h=C,this.o+=b},o.prototype.A=function(){var A=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);A[0]=128;for(var b=1;b<A.length-8;++b)A[b]=0;b=this.o*8;for(var T=A.length-8;T<A.length;++T)A[T]=b&255,b/=256;for(this.v(A),A=Array(16),b=0,T=0;T<4;++T)for(let I=0;I<32;I+=8)A[b++]=this.g[T]>>>I&255;return A};function s(A,b){var T=l;return Object.prototype.hasOwnProperty.call(T,A)?T[A]:T[A]=b(A)}function r(A,b){this.h=b;const T=[];let I=!0;for(let C=A.length-1;C>=0;C--){const S=A[C]|0;I&&S==b||(T[C]=S,I=!1)}this.g=T}var l={};function c(A){return-128<=A&&A<128?s(A,function(b){return new r([b|0],b<0?-1:0)}):new r([A|0],A<0?-1:0)}function d(A){if(isNaN(A)||!isFinite(A))return g;if(A<0)return x(d(-A));const b=[];let T=1;for(let I=0;A>=T;I++)b[I]=A/T|0,T*=4294967296;return new r(b,0)}function u(A,b){if(A.length==0)throw Error("number format error: empty string");if(b=b||10,b<2||36<b)throw Error("radix out of range: "+b);if(A.charAt(0)=="-")return x(u(A.substring(1),b));if(A.indexOf("-")>=0)throw Error('number format error: interior "-" character');const T=d(Math.pow(b,8));let I=g;for(let S=0;S<A.length;S+=8){var C=Math.min(8,A.length-S);const _=parseInt(A.substring(S,S+C),b);C<8?(C=d(Math.pow(b,C)),I=I.j(C).add(d(_))):(I=I.j(T),I=I.add(d(_)))}return I}var g=c(0),m=c(1),v=c(16777216);n=r.prototype,n.m=function(){if(k(this))return-x(this).m();let A=0,b=1;for(let T=0;T<this.g.length;T++){const I=this.i(T);A+=(I>=0?I:4294967296+I)*b,b*=4294967296}return A},n.toString=function(A){if(A=A||10,A<2||36<A)throw Error("radix out of range: "+A);if(E(this))return"0";if(k(this))return"-"+x(this).toString(A);const b=d(Math.pow(A,6));var T=this;let I="";for(;;){const C=j(T,b).g;T=P(T,C.j(b));let S=((T.g.length>0?T.g[0]:T.h)>>>0).toString(A);if(T=C,E(T))return S+I;for(;S.length<6;)S="0"+S;I=S+I}},n.i=function(A){return A<0?0:A<this.g.length?this.g[A]:this.h};function E(A){if(A.h!=0)return!1;for(let b=0;b<A.g.length;b++)if(A.g[b]!=0)return!1;return!0}function k(A){return A.h==-1}n.l=function(A){return A=P(this,A),k(A)?-1:E(A)?0:1};function x(A){const b=A.g.length,T=[];for(let I=0;I<b;I++)T[I]=~A.g[I];return new r(T,~A.h).add(m)}n.abs=function(){return k(this)?x(this):this},n.add=function(A){const b=Math.max(this.g.length,A.g.length),T=[];let I=0;for(let C=0;C<=b;C++){let S=I+(this.i(C)&65535)+(A.i(C)&65535),_=(S>>>16)+(this.i(C)>>>16)+(A.i(C)>>>16);I=_>>>16,S&=65535,_&=65535,T[C]=_<<16|S}return new r(T,T[T.length-1]&-2147483648?-1:0)};function P(A,b){return A.add(x(b))}n.j=function(A){if(E(this)||E(A))return g;if(k(this))return k(A)?x(this).j(x(A)):x(x(this).j(A));if(k(A))return x(this.j(x(A)));if(this.l(v)<0&&A.l(v)<0)return d(this.m()*A.m());const b=this.g.length+A.g.length,T=[];for(var I=0;I<2*b;I++)T[I]=0;for(I=0;I<this.g.length;I++)for(let C=0;C<A.g.length;C++){const S=this.i(I)>>>16,_=this.i(I)&65535,Q=A.i(C)>>>16,ue=A.i(C)&65535;T[2*I+2*C]+=_*ue,O(T,2*I+2*C),T[2*I+2*C+1]+=S*ue,O(T,2*I+2*C+1),T[2*I+2*C+1]+=_*Q,O(T,2*I+2*C+1),T[2*I+2*C+2]+=S*Q,O(T,2*I+2*C+2)}for(A=0;A<b;A++)T[A]=T[2*A+1]<<16|T[2*A];for(A=b;A<2*b;A++)T[A]=0;return new r(T,0)};function O(A,b){for(;(A[b]&65535)!=A[b];)A[b+1]+=A[b]>>>16,A[b]&=65535,b++}function B(A,b){this.g=A,this.h=b}function j(A,b){if(E(b))throw Error("division by zero");if(E(A))return new B(g,g);if(k(A))return b=j(x(A),b),new B(x(b.g),x(b.h));if(k(b))return b=j(A,x(b)),new B(x(b.g),b.h);if(A.g.length>30){if(k(A)||k(b))throw Error("slowDivide_ only works with positive integers.");for(var T=m,I=b;I.l(A)<=0;)T=V(T),I=V(I);var C=$(T,1),S=$(I,1);for(I=$(I,2),T=$(T,2);!E(I);){var _=S.add(I);_.l(A)<=0&&(C=C.add(T),S=_),I=$(I,1),T=$(T,1)}return b=P(A,C.j(b)),new B(C,b)}for(C=g;A.l(b)>=0;){for(T=Math.max(1,Math.floor(A.m()/b.m())),I=Math.ceil(Math.log(T)/Math.LN2),I=I<=48?1:Math.pow(2,I-48),S=d(T),_=S.j(b);k(_)||_.l(A)>0;)T-=I,S=d(T),_=S.j(b);E(S)&&(S=m),C=C.add(S),A=P(A,_)}return new B(C,A)}n.B=function(A){return j(this,A).h},n.and=function(A){const b=Math.max(this.g.length,A.g.length),T=[];for(let I=0;I<b;I++)T[I]=this.i(I)&A.i(I);return new r(T,this.h&A.h)},n.or=function(A){const b=Math.max(this.g.length,A.g.length),T=[];for(let I=0;I<b;I++)T[I]=this.i(I)|A.i(I);return new r(T,this.h|A.h)},n.xor=function(A){const b=Math.max(this.g.length,A.g.length),T=[];for(let I=0;I<b;I++)T[I]=this.i(I)^A.i(I);return new r(T,this.h^A.h)};function V(A){const b=A.g.length+1,T=[];for(let I=0;I<b;I++)T[I]=A.i(I)<<1|A.i(I-1)>>>31;return new r(T,A.h)}function $(A,b){const T=b>>5;b%=32;const I=A.g.length-T,C=[];for(let S=0;S<I;S++)C[S]=b>0?A.i(S+T)>>>b|A.i(S+T+1)<<32-b:A.i(S+T);return new r(C,A.h)}o.prototype.digest=o.prototype.A,o.prototype.reset=o.prototype.u,o.prototype.update=o.prototype.v,Qg=o,r.prototype.add=r.prototype.add,r.prototype.multiply=r.prototype.j,r.prototype.modulo=r.prototype.B,r.prototype.compare=r.prototype.l,r.prototype.toNumber=r.prototype.m,r.prototype.toString=r.prototype.toString,r.prototype.getBits=r.prototype.i,r.fromNumber=d,r.fromString=u,Sn=r}).apply(typeof gu<"u"?gu:typeof self<"u"?self:typeof window<"u"?window:{});var Ss=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};var Xg,ki,Jg,Fs,sl,Zg,ef,tf;(function(){var n,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ss=="object"&&Ss];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var o=t(this);function i(a,h){if(h)e:{var f=o;a=a.split(".");for(var y=0;y<a.length-1;y++){var R=a[y];if(!(R in f))break e;f=f[R]}a=a[a.length-1],y=f[a],h=h(y),h!=y&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}i("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(a){return a||function(h){var f=[],y;for(y in h)Object.prototype.hasOwnProperty.call(h,y)&&f.push([y,h[y]]);return f}});var s=s||{},r=this||self;function l(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function c(a,h,f){return a.call.apply(a.bind,arguments)}function d(a,h,f){return d=c,d.apply(null,arguments)}function u(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var y=f.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function g(a,h){function f(){}f.prototype=h.prototype,a.Z=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(y,R,D){for(var F=Array(arguments.length-2),oe=2;oe<arguments.length;oe++)F[oe-2]=arguments[oe];return h.prototype[R].apply(y,F)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function v(a){const h=a.length;if(h>0){const f=Array(h);for(let y=0;y<h;y++)f[y]=a[y];return f}return[]}function E(a,h){for(let y=1;y<arguments.length;y++){const R=arguments[y];var f=typeof R;if(f=f!="object"?f:R?Array.isArray(R)?"array":f:"null",f=="array"||f=="object"&&typeof R.length=="number"){f=a.length||0;const D=R.length||0;a.length=f+D;for(let F=0;F<D;F++)a[f+F]=R[F]}else a.push(R)}}class k{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function x(a){r.setTimeout(()=>{throw a},0)}function P(){var a=A;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class O{constructor(){this.h=this.g=null}add(h,f){const y=B.get();y.set(h,f),this.h?this.h.next=y:this.g=y,this.h=y}}var B=new k(()=>new j,a=>a.reset());class j{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let V,$=!1,A=new O,b=()=>{const a=Promise.resolve(void 0);V=()=>{a.then(T)}};function T(){for(var a;a=P();){try{a.h.call(a.g)}catch(f){x(f)}var h=B;h.j(a),h.h<100&&(h.h++,a.next=h.g,h.g=a)}$=!1}function I(){this.u=this.u,this.C=this.C}I.prototype.u=!1,I.prototype.dispose=function(){this.u||(this.u=!0,this.N())},I.prototype[Symbol.dispose]=function(){this.dispose()},I.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function C(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}C.prototype.h=function(){this.defaultPrevented=!0};var S=(function(){if(!r.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const f=()=>{};r.addEventListener("test",f,h),r.removeEventListener("test",f,h)}catch{}return a})();function _(a){return/^[\s\xa0]*$/.test(a)}function Q(a,h){C.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,h)}g(Q,C),Q.prototype.init=function(a,h){const f=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget,h||(f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement)),this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&Q.Z.h.call(this)},Q.prototype.h=function(){Q.Z.h.call(this);const a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var ue="closure_listenable_"+(Math.random()*1e6|0),X=0;function ie(a,h,f,y,R){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!y,this.ha=R,this.key=++X,this.da=this.fa=!1}function ge(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Be(a,h,f){for(const y in a)h.call(f,a[y],y,a)}function fe(a,h){for(const f in a)h.call(void 0,a[f],f,a)}function De(a){const h={};for(const f in a)h[f]=a[f];return h}const Te="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function it(a,h){let f,y;for(let R=1;R<arguments.length;R++){y=arguments[R];for(f in y)a[f]=y[f];for(let D=0;D<Te.length;D++)f=Te[D],Object.prototype.hasOwnProperty.call(y,f)&&(a[f]=y[f])}}function G(a){this.src=a,this.g={},this.h=0}G.prototype.add=function(a,h,f,y,R){const D=a.toString();a=this.g[D],a||(a=this.g[D]=[],this.h++);const F=se(a,h,y,R);return F>-1?(h=a[F],f||(h.fa=!1)):(h=new ie(h,this.src,D,!!y,R),h.fa=f,a.push(h)),h};function J(a,h){const f=h.type;if(f in a.g){var y=a.g[f],R=Array.prototype.indexOf.call(y,h,void 0),D;(D=R>=0)&&Array.prototype.splice.call(y,R,1),D&&(ge(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function se(a,h,f,y){for(let R=0;R<a.length;++R){const D=a[R];if(!D.da&&D.listener==h&&D.capture==!!f&&D.ha==y)return R}return-1}var ne="closure_lm_"+(Math.random()*1e6|0),ye={};function Ct(a,h,f,y,R){if(Array.isArray(h)){for(let D=0;D<h.length;D++)Ct(a,h[D],f,y,R);return null}return f=Xe(f),a&&a[ue]?a.J(h,f,l(y)?!!y.capture:!1,R):fn(a,h,f,!1,y,R)}function fn(a,h,f,y,R,D){if(!h)throw Error("Invalid event type");const F=l(R)?!!R.capture:!!R;let oe=ve(a);if(oe||(a[ne]=oe=new G(a)),f=oe.add(h,f,y,F,D),f.proxy)return f;if(y=Yt(),f.proxy=y,y.src=a,y.listener=f,a.addEventListener)S||(R=F),R===void 0&&(R=!1),a.addEventListener(h.toString(),y,R);else if(a.attachEvent)a.attachEvent(be(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Yt(){function a(f){return h.call(a.src,a.listener,f)}const h=Me;return a}function Z(a,h,f,y,R){if(Array.isArray(h))for(var D=0;D<h.length;D++)Z(a,h[D],f,y,R);else y=l(y)?!!y.capture:!!y,f=Xe(f),a&&a[ue]?(a=a.i,D=String(h).toString(),D in a.g&&(h=a.g[D],f=se(h,f,y,R),f>-1&&(ge(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete a.g[D],a.h--)))):a&&(a=ve(a))&&(h=a.g[h.toString()],a=-1,h&&(a=se(h,f,y,R)),(f=a>-1?h[a]:null)&&ce(f))}function ce(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[ue])J(h.i,a);else{var f=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(f,y,a.capture):h.detachEvent?h.detachEvent(be(f),y):h.addListener&&h.removeListener&&h.removeListener(y),(f=ve(h))?(J(f,a),f.h==0&&(f.src=null,h[ne]=null)):ge(a)}}}function be(a){return a in ye?ye[a]:ye[a]="on"+a}function Me(a,h){if(a.da)a=!0;else{h=new Q(h,this);const f=a.listener,y=a.ha||a.src;a.fa&&ce(a),a=f.call(y,h)}return a}function ve(a){return a=a[ne],a instanceof G?a:null}var mn="__closure_events_fn_"+(Math.random()*1e9>>>0);function Xe(a){return typeof a=="function"?a:(a[mn]||(a[mn]=function(h){return a.handleEvent(h)}),a[mn])}function he(){I.call(this),this.i=new G(this),this.M=this,this.G=null}g(he,I),he.prototype[ue]=!0,he.prototype.removeEventListener=function(a,h,f,y){Z(this,a,h,f,y)};function $e(a,h){var f,y=a.G;if(y)for(f=[];y;y=y.G)f.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new C(h,a);else if(h instanceof C)h.target=h.target||a;else{var R=h;h=new C(y,a),it(h,R)}R=!0;let D,F;if(f)for(F=f.length-1;F>=0;F--)D=h.g=f[F],R=pn(D,y,!0,h)&&R;if(D=h.g=a,R=pn(D,y,!0,h)&&R,R=pn(D,y,!1,h)&&R,f)for(F=0;F<f.length;F++)D=h.g=f[F],R=pn(D,y,!1,h)&&R}he.prototype.N=function(){if(he.Z.N.call(this),this.i){var a=this.i;for(const h in a.g){const f=a.g[h];for(let y=0;y<f.length;y++)ge(f[y]);delete a.g[h],a.h--}}this.G=null},he.prototype.J=function(a,h,f,y){return this.i.add(String(a),h,!1,f,y)},he.prototype.K=function(a,h,f,y){return this.i.add(String(a),h,!0,f,y)};function pn(a,h,f,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();let R=!0;for(let D=0;D<h.length;++D){const F=h[D];if(F&&!F.da&&F.capture==f){const oe=F.listener,Fe=F.ha||F.src;F.fa&&J(a.i,F),R=oe.call(Fe,y)!==!1&&R}}return R&&!y.defaultPrevented}function ha(a,h){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=d(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:r.setTimeout(a,h||0)}function Qc(a){a.g=ha(()=>{a.g=null,a.i&&(a.i=!1,Qc(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class Fy extends I{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Qc(this)}N(){super.N(),this.g&&(r.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ni(a){I.call(this),this.h=a,this.g={}}g(ni,I);var Xc=[];function Jc(a){Be(a.g,function(h,f){this.g.hasOwnProperty(f)&&ce(h)},a),a.g={}}ni.prototype.N=function(){ni.Z.N.call(this),Jc(this)},ni.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ga=r.JSON.stringify,Vy=r.JSON.parse,Uy=class{stringify(a){return r.JSON.stringify(a,void 0)}parse(a){return r.JSON.parse(a,void 0)}};function Zc(){}function ed(){}var oi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function fa(){C.call(this,"d")}g(fa,C);function ma(){C.call(this,"c")}g(ma,C);var jn={},td=null;function ms(){return td=td||new he}jn.Ia="serverreachability";function nd(a){C.call(this,jn.Ia,a)}g(nd,C);function ii(a){const h=ms();$e(h,new nd(h))}jn.STAT_EVENT="statevent";function od(a,h){C.call(this,jn.STAT_EVENT,a),this.stat=h}g(od,C);function st(a){const h=ms();$e(h,new od(h,a))}jn.Ja="timingevent";function id(a,h){C.call(this,jn.Ja,a),this.size=h}g(id,C);function si(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return r.setTimeout(function(){a()},h)}function ri(){this.g=!0}ri.prototype.ua=function(){this.g=!1};function qy(a,h,f,y,R,D){a.info(function(){if(a.g)if(D){var F="",oe=D.split("&");for(let _e=0;_e<oe.length;_e++){var Fe=oe[_e].split("=");if(Fe.length>1){const He=Fe[0];Fe=Fe[1];const Bt=He.split("_");F=Bt.length>=2&&Bt[1]=="type"?F+(He+"="+Fe+"&"):F+(He+"=redacted&")}}}else F=null;else F=D;return"XMLHTTP REQ ("+y+") [attempt "+R+"]: "+h+`
`+f+`
`+F})}function Hy(a,h,f,y,R,D,F){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+R+"]: "+h+`
`+f+`
`+D+" "+F})}function bo(a,h,f,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+zy(a,f)+(y?" "+y:"")})}function jy(a,h){a.info(function(){return"TIMEOUT: "+h})}ri.prototype.info=function(){};function zy(a,h){if(!a.g)return h;if(!h)return null;try{const D=JSON.parse(h);if(D){for(a=0;a<D.length;a++)if(Array.isArray(D[a])){var f=D[a];if(!(f.length<2)){var y=f[1];if(Array.isArray(y)&&!(y.length<1)){var R=y[0];if(R!="noop"&&R!="stop"&&R!="close")for(let F=1;F<y.length;F++)y[F]=""}}}}return ga(D)}catch{return h}}var ps={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},sd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},rd;function pa(){}g(pa,Zc),pa.prototype.g=function(){return new XMLHttpRequest},rd=new pa;function ai(a){return encodeURIComponent(String(a))}function Gy(a){var h=1;a=a.split(":");const f=[];for(;h>0&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function yn(a,h,f,y){this.j=a,this.i=h,this.l=f,this.S=y||1,this.V=new ni(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new ad}function ad(){this.i=null,this.g="",this.h=!1}var ld={},ya={};function va(a,h,f){a.M=1,a.A=vs(Ot(h)),a.u=f,a.R=!0,cd(a,null)}function cd(a,h){a.F=Date.now(),ys(a),a.B=Ot(a.A);var f=a.B,y=a.S;Array.isArray(y)||(y=[String(y)]),kd(f.i,"t",y),a.C=0,f=a.j.L,a.h=new ad,a.g=Vd(a.j,f?h:null,!a.u),a.P>0&&(a.O=new Fy(d(a.Y,a,a.g),a.P)),h=a.V,f=a.g,y=a.ba;var R="readystatechange";Array.isArray(R)||(R&&(Xc[0]=R.toString()),R=Xc);for(let D=0;D<R.length;D++){const F=Ct(f,R[D],y||h.handleEvent,!1,h.h||h);if(!F)break;h.g[F.key]=F}h=a.J?De(a.J):{},a.u?(a.v||(a.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,h)):(a.v="GET",a.g.ea(a.B,a.v,null,h)),ii(),qy(a.i,a.v,a.B,a.l,a.S,a.u)}yn.prototype.ba=function(a){a=a.target;const h=this.O;h&&bn(a)==3?h.j():this.Y(a)},yn.prototype.Y=function(a){try{if(a==this.g)e:{const oe=bn(this.g),Fe=this.g.ya(),_e=this.g.ca();if(!(oe<3)&&(oe!=3||this.g&&(this.h.h||this.g.la()||xd(this.g)))){this.K||oe!=4||Fe==7||(Fe==8||_e<=0?ii(3):ii(2)),wa(this);var h=this.g.ca();this.X=h;var f=Wy(this);if(this.o=h==200,Hy(this.i,this.v,this.B,this.l,this.S,oe,h),this.o){if(this.U&&!this.L){t:{if(this.g){var y,R=this.g;if((y=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!_(y)){var D=y;break t}}D=null}if(a=D)bo(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,ba(this,a);else{this.o=!1,this.m=3,st(12),zn(this),li(this);break e}}if(this.R){a=!0;let He;for(;!this.K&&this.C<f.length;)if(He=Ky(this,f),He==ya){oe==4&&(this.m=4,st(14),a=!1),bo(this.i,this.l,null,"[Incomplete Response]");break}else if(He==ld){this.m=4,st(15),bo(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else bo(this.i,this.l,He,null),ba(this,He);if(dd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),oe!=4||f.length!=0||this.h.h||(this.m=1,st(16),a=!1),this.o=this.o&&a,!a)bo(this.i,this.l,f,"[Invalid Chunked Response]"),zn(this),li(this);else if(f.length>0&&!this.W){this.W=!0;var F=this.j;F.g==this&&F.aa&&!F.P&&(F.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Sa(F),F.P=!0,st(11))}}else bo(this.i,this.l,f,null),ba(this,f);oe==4&&zn(this),this.o&&!this.K&&(oe==4?Od(this.j,this):(this.o=!1,ys(this)))}else lv(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,st(12)):(this.m=0,st(13)),zn(this),li(this)}}}catch{}finally{}};function Wy(a){if(!dd(a))return a.g.la();const h=xd(a.g);if(h==="")return"";let f="";const y=h.length,R=bn(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return zn(a),li(a),"";a.h.i=new r.TextDecoder}for(let D=0;D<y;D++)a.h.h=!0,f+=a.h.i.decode(h[D],{stream:!(R&&D==y-1)});return h.length=0,a.h.g+=f,a.C=0,a.h.g}function dd(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function Ky(a,h){var f=a.C,y=h.indexOf(`
`,f);return y==-1?ya:(f=Number(h.substring(f,y)),isNaN(f)?ld:(y+=1,y+f>h.length?ya:(h=h.slice(y,y+f),a.C=y+f,h)))}yn.prototype.cancel=function(){this.K=!0,zn(this)};function ys(a){a.T=Date.now()+a.H,ud(a,a.H)}function ud(a,h){if(a.D!=null)throw Error("WatchDog timer not null");a.D=si(d(a.aa,a),h)}function wa(a){a.D&&(r.clearTimeout(a.D),a.D=null)}yn.prototype.aa=function(){this.D=null;const a=Date.now();a-this.T>=0?(jy(this.i,this.B),this.M!=2&&(ii(),st(17)),zn(this),this.m=2,li(this)):ud(this,this.T-a)};function li(a){a.j.I==0||a.K||Od(a.j,a)}function zn(a){wa(a);var h=a.O;h&&typeof h.dispose=="function"&&h.dispose(),a.O=null,Jc(a.V),a.g&&(h=a.g,a.g=null,h.abort(),h.dispose())}function ba(a,h){try{var f=a.j;if(f.I!=0&&(f.g==a||_a(f.h,a))){if(!a.L&&_a(f.h,a)&&f.I==3){try{var y=f.Ba.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var R=y;if(R[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)Cs(f),_s(f);else break e;Aa(f),st(18)}}else f.xa=R[1],0<f.xa-f.K&&R[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=si(d(f.Va,f),6e3));fd(f.h)<=1&&f.ta&&(f.ta=void 0)}else Wn(f,11)}else if((a.L||f.g==a)&&Cs(f),!_(h))for(R=f.Ba.g.parse(h),h=0;h<R.length;h++){let _e=R[h];const He=_e[0];if(!(He<=f.K))if(f.K=He,_e=_e[1],f.I==2)if(_e[0]=="c"){f.M=_e[1],f.ba=_e[2];const Bt=_e[3];Bt!=null&&(f.ka=Bt,f.j.info("VER="+f.ka));const Kn=_e[4];Kn!=null&&(f.za=Kn,f.j.info("SVER="+f.za));const _n=_e[5];_n!=null&&typeof _n=="number"&&_n>0&&(y=1.5*_n,f.O=y,f.j.info("backChannelRequestTimeoutMs_="+y)),y=f;const kn=a.g;if(kn){const Ts=kn.g?kn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ts){var D=y.h;D.g||Ts.indexOf("spdy")==-1&&Ts.indexOf("quic")==-1&&Ts.indexOf("h2")==-1||(D.j=D.l,D.g=new Set,D.h&&(ka(D,D.h),D.h=null))}if(y.G){const xa=kn.g?kn.g.getResponseHeader("X-HTTP-Session-Id"):null;xa&&(y.wa=xa,Ee(y.J,y.G,xa))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),y=f;var F=a;if(y.na=Fd(y,y.L?y.ba:null,y.W),F.L){md(y.h,F);var oe=F,Fe=y.O;Fe&&(oe.H=Fe),oe.D&&(wa(oe),ys(oe)),y.g=F}else Nd(y);f.i.length>0&&ks(f)}else _e[0]!="stop"&&_e[0]!="close"||Wn(f,7);else f.I==3&&(_e[0]=="stop"||_e[0]=="close"?_e[0]=="stop"?Wn(f,7):Ia(f):_e[0]!="noop"&&f.l&&f.l.qa(_e),f.A=0)}}ii(4)}catch{}}var Yy=class{constructor(a,h){this.g=a,this.map=h}};function hd(a){this.l=a||10,r.PerformanceNavigationTiming?(a=r.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(r.chrome&&r.chrome.loadTimes&&r.chrome.loadTimes()&&r.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function gd(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function fd(a){return a.h?1:a.g?a.g.size:0}function _a(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function ka(a,h){a.g?a.g.add(h):a.h=h}function md(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}hd.prototype.cancel=function(){if(this.i=pd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function pd(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const f of a.g.values())h=h.concat(f.G);return h}return v(a.i)}var yd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Qy(a,h){if(a){a=a.split("&");for(let f=0;f<a.length;f++){const y=a[f].indexOf("=");let R,D=null;y>=0?(R=a[f].substring(0,y),D=a[f].substring(y+1)):R=a[f],h(R,D?decodeURIComponent(D.replace(/\+/g," ")):"")}}}function vn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;a instanceof vn?(this.l=a.l,ci(this,a.j),this.o=a.o,this.g=a.g,di(this,a.u),this.h=a.h,Ca(this,Cd(a.i)),this.m=a.m):a&&(h=String(a).match(yd))?(this.l=!1,ci(this,h[1]||"",!0),this.o=ui(h[2]||""),this.g=ui(h[3]||"",!0),di(this,h[4]),this.h=ui(h[5]||"",!0),Ca(this,h[6]||"",!0),this.m=ui(h[7]||"")):(this.l=!1,this.i=new gi(null,this.l))}vn.prototype.toString=function(){const a=[];var h=this.j;h&&a.push(hi(h,vd,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(hi(h,vd,!0),"@"),a.push(ai(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(hi(f,f.charAt(0)=="/"?Zy:Jy,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",hi(f,tv)),a.join("")},vn.prototype.resolve=function(a){const h=Ot(this);let f=!!a.j;f?ci(h,a.j):f=!!a.o,f?h.o=a.o:f=!!a.g,f?h.g=a.g:f=a.u!=null;var y=a.h;if(f)di(h,a.u);else if(f=!!a.h){if(y.charAt(0)!="/")if(this.g&&!this.h)y="/"+y;else{var R=h.h.lastIndexOf("/");R!=-1&&(y=h.h.slice(0,R+1)+y)}if(R=y,R==".."||R==".")y="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){y=R.lastIndexOf("/",0)==0,R=R.split("/");const D=[];for(let F=0;F<R.length;){const oe=R[F++];oe=="."?y&&F==R.length&&D.push(""):oe==".."?((D.length>1||D.length==1&&D[0]!="")&&D.pop(),y&&F==R.length&&D.push("")):(D.push(oe),y=!0)}y=D.join("/")}else y=R}return f?h.h=y:f=a.i.toString()!=="",f?Ca(h,Cd(a.i)):f=!!a.m,f&&(h.m=a.m),h};function Ot(a){return new vn(a)}function ci(a,h,f){a.j=f?ui(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function di(a,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);a.u=h}else a.u=null}function Ca(a,h,f){h instanceof gi?(a.i=h,nv(a.i,a.l)):(f||(h=hi(h,ev)),a.i=new gi(h,a.l))}function Ee(a,h,f){a.i.set(h,f)}function vs(a){return Ee(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function ui(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function hi(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,Xy),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Xy(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var vd=/[#\/\?@]/g,Jy=/[#\?:]/g,Zy=/[#\?]/g,ev=/[#\?@]/g,tv=/#/g;function gi(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function Gn(a){a.g||(a.g=new Map,a.h=0,a.i&&Qy(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}n=gi.prototype,n.add=function(a,h){Gn(this),this.i=null,a=_o(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function wd(a,h){Gn(a),h=_o(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function bd(a,h){return Gn(a),h=_o(a,h),a.g.has(h)}n.forEach=function(a,h){Gn(this),this.g.forEach(function(f,y){f.forEach(function(R){a.call(h,R,y,this)},this)},this)};function _d(a,h){Gn(a);let f=[];if(typeof h=="string")bd(a,h)&&(f=f.concat(a.g.get(_o(a,h))));else for(a=Array.from(a.g.values()),h=0;h<a.length;h++)f=f.concat(a[h]);return f}n.set=function(a,h){return Gn(this),this.i=null,a=_o(this,a),bd(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=_d(this,a),a.length>0?String(a[0]):h):h};function kd(a,h,f){wd(a,h),f.length>0&&(a.i=null,a.g.set(_o(a,h),v(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(let y=0;y<h.length;y++){var f=h[y];const R=ai(f);f=_d(this,f);for(let D=0;D<f.length;D++){let F=R;f[D]!==""&&(F+="="+ai(f[D])),a.push(F)}}return this.i=a.join("&")};function Cd(a){const h=new gi;return h.i=a.i,a.g&&(h.g=new Map(a.g),h.h=a.h),h}function _o(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function nv(a,h){h&&!a.j&&(Gn(a),a.i=null,a.g.forEach(function(f,y){const R=y.toLowerCase();y!=R&&(wd(this,y),kd(this,R,f))},a)),a.j=h}function ov(a,h){const f=new ri;if(r.Image){const y=new Image;y.onload=u(wn,f,"TestLoadImage: loaded",!0,h,y),y.onerror=u(wn,f,"TestLoadImage: error",!1,h,y),y.onabort=u(wn,f,"TestLoadImage: abort",!1,h,y),y.ontimeout=u(wn,f,"TestLoadImage: timeout",!1,h,y),r.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function iv(a,h){const f=new ri,y=new AbortController,R=setTimeout(()=>{y.abort(),wn(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(D=>{clearTimeout(R),D.ok?wn(f,"TestPingServer: ok",!0,h):wn(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(R),wn(f,"TestPingServer: error",!1,h)})}function wn(a,h,f,y,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),y(f)}catch{}}function sv(){this.g=new Uy}function Ea(a){this.i=a.Sb||null,this.h=a.ab||!1}g(Ea,Zc),Ea.prototype.g=function(){return new ws(this.i,this.h)};function ws(a,h){he.call(this),this.H=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}g(ws,he),n=ws.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=h,this.readyState=1,mi(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(h.body=a),(this.H||r).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,fi(this)),this.readyState=0},n.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,mi(this)),this.g&&(this.readyState=3,mi(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof r.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Ed(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function Ed(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}n.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?fi(this):mi(this),this.readyState==3&&Ed(this)}},n.Oa=function(a){this.g&&(this.response=this.responseText=a,fi(this))},n.Na=function(a){this.g&&(this.response=a,fi(this))},n.ga=function(){this.g&&fi(this)};function fi(a){a.readyState=4,a.l=null,a.j=null,a.B=null,mi(a)}n.setRequestHeader=function(a,h){this.A.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function mi(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ws.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Td(a){let h="";return Be(a,function(f,y){h+=y,h+=":",h+=f,h+=`\r
`}),h}function Ta(a,h,f){e:{for(y in f){var y=!1;break e}y=!0}y||(f=Td(f),typeof a=="string"?f!=null&&ai(f):Ee(a,h,f))}function xe(a){he.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}g(xe,he);var rv=/^https?$/i,av=["POST","PUT"];n=xe.prototype,n.Fa=function(a){this.H=a},n.ea=function(a,h,f,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():rd.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(D){Id(this,D);return}if(a=f||"",f=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var R in y)f.set(R,y[R]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const D of y.keys())f.set(D,y.get(D));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(f.keys()).find(D=>D.toLowerCase()=="content-type"),R=r.FormData&&a instanceof r.FormData,!(Array.prototype.indexOf.call(av,h,void 0)>=0)||y||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[D,F]of f)this.g.setRequestHeader(D,F);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(D){Id(this,D)}};function Id(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.o=5,Ad(a),bs(a)}function Ad(a){a.A||(a.A=!0,$e(a,"complete"),$e(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,$e(this,"complete"),$e(this,"abort"),bs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bs(this,!0)),xe.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Sd(this):this.Xa())},n.Xa=function(){Sd(this)};function Sd(a){if(a.h&&typeof s<"u"){if(a.v&&bn(a)==4)setTimeout(a.Ca.bind(a),0);else if($e(a,"readystatechange"),bn(a)==4){a.h=!1;try{const D=a.ca();e:switch(D){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var y;if(y=D===0){let F=String(a.D).match(yd)[1]||null;!F&&r.self&&r.self.location&&(F=r.self.location.protocol.slice(0,-1)),y=!rv.test(F?F.toLowerCase():"")}f=y}if(f)$e(a,"complete"),$e(a,"success");else{a.o=6;try{var R=bn(a)>2?a.g.statusText:""}catch{R=""}a.l=R+" ["+a.ca()+"]",Ad(a)}}finally{bs(a)}}}}function bs(a,h){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);const f=a.g;a.g=null,h||$e(a,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function bn(a){return a.g?a.g.readyState:0}n.ca=function(){try{return bn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),Vy(h)}};function xd(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function lv(a){const h={};a=(a.g&&bn(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(_(a[y]))continue;var f=Gy(a[y]);const R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const D=h[R]||[];h[R]=D,D.push(f)}fe(h,function(y){return y.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function pi(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function Rd(a){this.za=0,this.i=[],this.j=new ri,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=pi("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=pi("baseRetryDelayMs",5e3,a),this.Za=pi("retryDelaySeedMs",1e4,a),this.Ta=pi("forwardChannelMaxRetries",2,a),this.va=pi("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new hd(a&&a.concurrentRequestLimit),this.Ba=new sv,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=Rd.prototype,n.ka=8,n.I=1,n.connect=function(a,h,f,y){st(0),this.W=a,this.H=h||{},f&&y!==void 0&&(this.H.OSID=f,this.H.OAID=y),this.F=this.X,this.J=Fd(this,null,this.W),ks(this)};function Ia(a){if(Pd(a),a.I==3){var h=a.V++,f=Ot(a.J);if(Ee(f,"SID",a.M),Ee(f,"RID",h),Ee(f,"TYPE","terminate"),yi(a,f),h=new yn(a,a.j,h),h.M=2,h.A=vs(Ot(f)),f=!1,r.navigator&&r.navigator.sendBeacon)try{f=r.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&r.Image&&(new Image().src=h.A,f=!0),f||(h.g=Vd(h.j,null),h.g.ea(h.A)),h.F=Date.now(),ys(h)}$d(a)}function _s(a){a.g&&(Sa(a),a.g.cancel(),a.g=null)}function Pd(a){_s(a),a.v&&(r.clearTimeout(a.v),a.v=null),Cs(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&r.clearTimeout(a.m),a.m=null)}function ks(a){if(!gd(a.h)&&!a.m){a.m=!0;var h=a.Ea;V||b(),$||(V(),$=!0),A.add(h,a),a.D=0}}function cv(a,h){return fd(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=h.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=si(d(a.Ea,a,h),Bd(a,a.D)),a.D++,!0)}n.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;const R=new yn(this,this.j,a);let D=this.o;if(this.U&&(D?(D=De(D),it(D,this.U)):D=this.U),this.u!==null||this.R||(R.J=D,D=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var y=this.i[f];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=Md(this,R,h),f=Ot(this.J),Ee(f,"RID",a),Ee(f,"CVER",22),this.G&&Ee(f,"X-HTTP-Session-Id",this.G),yi(this,f),D&&(this.R?h="headers="+ai(Td(D))+"&"+h:this.u&&Ta(f,this.u,D)),ka(this.h,R),this.Ra&&Ee(f,"TYPE","init"),this.S?(Ee(f,"$req",h),Ee(f,"SID","null"),R.U=!0,va(R,f,null)):va(R,f,h),this.I=2}}else this.I==3&&(a?Dd(this,a):this.i.length==0||gd(this.h)||Dd(this))};function Dd(a,h){var f;h?f=h.l:f=a.V++;const y=Ot(a.J);Ee(y,"SID",a.M),Ee(y,"RID",f),Ee(y,"AID",a.K),yi(a,y),a.u&&a.o&&Ta(y,a.u,a.o),f=new yn(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),h&&(a.i=h.G.concat(a.i)),h=Md(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),ka(a.h,f),va(f,y,h)}function yi(a,h){a.H&&Be(a.H,function(f,y){Ee(h,y,f)}),a.l&&Be({},function(f,y){Ee(h,y,f)})}function Md(a,h,f){f=Math.min(a.i.length,f);const y=a.l?d(a.l.Ka,a.l,a):null;e:{var R=a.i;let oe=-1;for(;;){const Fe=["count="+f];oe==-1?f>0?(oe=R[0].g,Fe.push("ofs="+oe)):oe=0:Fe.push("ofs="+oe);let _e=!0;for(let He=0;He<f;He++){var D=R[He].g;const Bt=R[He].map;if(D-=oe,D<0)oe=Math.max(0,R[He].g-100),_e=!1;else try{D="req"+D+"_"||"";try{var F=Bt instanceof Map?Bt:Object.entries(Bt);for(const[Kn,_n]of F){let kn=_n;l(_n)&&(kn=ga(_n)),Fe.push(D+Kn+"="+encodeURIComponent(kn))}}catch(Kn){throw Fe.push(D+"type="+encodeURIComponent("_badmap")),Kn}}catch{y&&y(Bt)}}if(_e){F=Fe.join("&");break e}}F=void 0}return a=a.i.splice(0,f),h.G=a,F}function Nd(a){if(!a.g&&!a.v){a.Y=1;var h=a.Da;V||b(),$||(V(),$=!0),A.add(h,a),a.A=0}}function Aa(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=si(d(a.Da,a),Bd(a,a.A)),a.A++,!0)}n.Da=function(){if(this.v=null,Ld(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=si(d(this.Wa,this),a)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,st(10),_s(this),Ld(this))};function Sa(a){a.B!=null&&(r.clearTimeout(a.B),a.B=null)}function Ld(a){a.g=new yn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var h=Ot(a.na);Ee(h,"RID","rpc"),Ee(h,"SID",a.M),Ee(h,"AID",a.K),Ee(h,"CI",a.F?"0":"1"),!a.F&&a.ia&&Ee(h,"TO",a.ia),Ee(h,"TYPE","xmlhttp"),yi(a,h),a.u&&a.o&&Ta(h,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=vs(Ot(h)),f.u=null,f.R=!0,cd(f,a)}n.Va=function(){this.C!=null&&(this.C=null,_s(this),Aa(this),st(19))};function Cs(a){a.C!=null&&(r.clearTimeout(a.C),a.C=null)}function Od(a,h){var f=null;if(a.g==h){Cs(a),Sa(a),a.g=null;var y=2}else if(_a(a.h,h))f=h.G,md(a.h,h),y=1;else return;if(a.I!=0){if(h.o)if(y==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var R=a.D;y=ms(),$e(y,new id(y,f)),ks(a)}else Nd(a);else if(R=h.m,R==3||R==0&&h.X>0||!(y==1&&cv(a,h)||y==2&&Aa(a)))switch(f&&f.length>0&&(h=a.h,h.i=h.i.concat(f)),R){case 1:Wn(a,5);break;case 4:Wn(a,10);break;case 3:Wn(a,6);break;default:Wn(a,2)}}}function Bd(a,h){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*h}function Wn(a,h){if(a.j.info("Error code "+h),h==2){var f=d(a.bb,a),y=a.Ua;const R=!y;y=new vn(y||"//www.google.com/images/cleardot.gif"),r.location&&r.location.protocol=="http"||ci(y,"https"),vs(y),R?ov(y.toString(),f):iv(y.toString(),f)}else st(2);a.I=0,a.l&&a.l.pa(h),$d(a),Pd(a)}n.bb=function(a){a?(this.j.info("Successfully pinged google.com"),st(2)):(this.j.info("Failed to ping google.com"),st(1))};function $d(a){if(a.I=0,a.ja=[],a.l){const h=pd(a.h);(h.length!=0||a.i.length!=0)&&(E(a.ja,h),E(a.ja,a.i),a.h.i.length=0,v(a.i),a.i.length=0),a.l.oa()}}function Fd(a,h,f){var y=f instanceof vn?Ot(f):new vn(f);if(y.g!="")h&&(y.g=h+"."+y.g),di(y,y.u);else{var R=r.location;y=R.protocol,h=h?h+"."+R.hostname:R.hostname,R=+R.port;const D=new vn(null);y&&ci(D,y),h&&(D.g=h),R&&di(D,R),f&&(D.h=f),y=D}return f=a.G,h=a.wa,f&&h&&Ee(y,f,h),Ee(y,"VER",a.ka),yi(a,y),y}function Vd(a,h,f){if(h&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Aa&&!a.ma?new xe(new Ea({ab:f})):new xe(a.ma),h.Fa(a.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ud(){}n=Ud.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Es(){}Es.prototype.g=function(a,h){return new mt(a,h)};function mt(a,h){he.call(this),this.g=new Rd(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(a?a["X-WebChannel-Client-Profile"]=h.sa:a={"X-WebChannel-Client-Profile":h.sa}),this.g.U=a,(a=h&&h.Qb)&&!_(a)&&(this.g.u=a),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!_(h)&&(this.g.G=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new ko(this)}g(mt,he),mt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},mt.prototype.close=function(){Ia(this.g)},mt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=ga(a),a=f);h.i.push(new Yy(h.Ya++,a)),h.I==3&&ks(h)},mt.prototype.N=function(){this.g.l=null,delete this.j,Ia(this.g),delete this.g,mt.Z.N.call(this)};function qd(a){fa.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}g(qd,fa);function Hd(){ma.call(this),this.status=1}g(Hd,ma);function ko(a){this.g=a}g(ko,Ud),ko.prototype.ra=function(){$e(this.g,"a")},ko.prototype.qa=function(a){$e(this.g,new qd(a))},ko.prototype.pa=function(a){$e(this.g,new Hd)},ko.prototype.oa=function(){$e(this.g,"b")},Es.prototype.createWebChannel=Es.prototype.g,mt.prototype.send=mt.prototype.o,mt.prototype.open=mt.prototype.m,mt.prototype.close=mt.prototype.close,tf=function(){return new Es},ef=function(){return ms()},Zg=jn,sl={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ps.NO_ERROR=0,ps.TIMEOUT=8,ps.HTTP_ERROR=6,Fs=ps,sd.COMPLETE="complete",Jg=sd,ed.EventType=oi,oi.OPEN="a",oi.CLOSE="b",oi.ERROR="c",oi.MESSAGE="d",he.prototype.listen=he.prototype.J,ki=ed,xe.prototype.listenOnce=xe.prototype.K,xe.prototype.getLastError=xe.prototype.Ha,xe.prototype.getLastErrorCode=xe.prototype.ya,xe.prototype.getStatus=xe.prototype.ca,xe.prototype.getResponseJson=xe.prototype.La,xe.prototype.getResponseText=xe.prototype.la,xe.prototype.send=xe.prototype.ea,xe.prototype.setWithCredentials=xe.prototype.Fa,Xg=xe}).apply(typeof Ss<"u"?Ss:typeof self<"u"?self:typeof window<"u"?window:{});const fu="@firebase/firestore",mu="4.9.2";class Ze{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ze.UNAUTHENTICATED=new Ze(null),Ze.GOOGLE_CREDENTIALS=new Ze("google-credentials-uid"),Ze.FIRST_PARTY=new Ze("first-party-uid"),Ze.MOCK_USER=new Ze("mock-user");let Xo="12.3.0";const ro=new Dr("@firebase/firestore");function Eo(){return ro.logLevel}function q(n,...e){if(ro.logLevel<=re.DEBUG){const t=e.map(zl);ro.debug(`Firestore (${Xo}): ${n}`,...t)}}function ln(n,...e){if(ro.logLevel<=re.ERROR){const t=e.map(zl);ro.error(`Firestore (${Xo}): ${n}`,...t)}}function ao(n,...e){if(ro.logLevel<=re.WARN){const t=e.map(zl);ro.warn(`Firestore (${Xo}): ${n}`,...t)}}function zl(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function Y(n,e,t){let o="Unexpected state";typeof e=="string"?o=e:t=e,nf(n,o,t)}function nf(n,e,t){let o=`FIRESTORE (${Xo}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{o+=" CONTEXT: "+JSON.stringify(t)}catch{o+=" CONTEXT: "+t}throw ln(o),new Error(o)}function me(n,e,t,o){let i="Unexpected state";typeof t=="string"?i=t:o=t,n||nf(e,i,o)}function te(n,e){return n}const N={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class U extends kt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}class nn{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}class of{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class sf{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}}class q0{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class H0{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){me(this.o===void 0,42304);let o=this.i;const i=c=>this.i!==o?(o=this.i,t(c)):Promise.resolve();let s=new nn;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new nn,e.enqueueRetryable((()=>i(this.currentUser)))};const r=()=>{const c=s;e.enqueueRetryable((async()=>{await c.promise,await i(this.currentUser)}))},l=c=>{q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),r())};this.t.onInit((c=>l(c))),setTimeout((()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?l(c):(q("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new nn)}}),0),r()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((o=>this.i!==e?(q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):o?(me(typeof o.accessToken=="string",31837,{l:o}),new of(o.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return me(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}}class j0{constructor(e,t,o){this.P=e,this.T=t,this.I=o,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class z0{constructor(e,t,o){this.P=e,this.T=t,this.I=o}getToken(){return Promise.resolve(new j0(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class pu{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class G0{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,lt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){me(this.o===void 0,3512);const o=s=>{s.error!=null&&q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const r=s.token!==this.m;return this.m=s.token,q("FirebaseAppCheckTokenProvider",`Received ${r?"new":"existing"} token.`),r?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>o(s)))};const i=s=>{q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){const s=this.V.getImmediate({optional:!0});s?i(s):q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new pu(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(me(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new pu(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}function W0(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let o=0;o<n;o++)t[o]=Math.floor(256*Math.random());return t}class Lr{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let o="";for(;o.length<20;){const i=W0(40);for(let s=0;s<i.length;++s)o.length<20&&i[s]<t&&(o+=e.charAt(i[s]%62))}return o}}function ae(n,e){return n<e?-1:n>e?1:0}function rl(n,e){const t=Math.min(n.length,e.length);for(let o=0;o<t;o++){const i=n.charAt(o),s=e.charAt(o);if(i!==s)return $a(i)===$a(s)?ae(i,s):$a(i)?1:-1}return ae(n.length,e.length)}const K0=55296,Y0=57343;function $a(n){const e=n.charCodeAt(0);return e>=K0&&e<=Y0}function Fo(n,e,t){return n.length===e.length&&n.every(((o,i)=>t(o,e[i])))}const yu="__name__";class $t{constructor(e,t,o){t===void 0?t=0:t>e.length&&Y(637,{offset:t,range:e.length}),o===void 0?o=e.length-t:o>e.length-t&&Y(1746,{length:o,range:e.length-t}),this.segments=e,this.offset=t,this.len=o}get length(){return this.len}isEqual(e){return $t.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof $t?e.forEach((o=>{t.push(o)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,o=this.limit();t<o;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const o=Math.min(e.length,t.length);for(let i=0;i<o;i++){const s=$t.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ae(e.length,t.length)}static compareSegments(e,t){const o=$t.isNumericId(e),i=$t.isNumericId(t);return o&&!i?-1:!o&&i?1:o&&i?$t.extractNumericId(e).compare($t.extractNumericId(t)):rl(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Sn.fromString(e.substring(4,e.length-2))}}class Ce extends $t{construct(e,t,o){return new Ce(e,t,o)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const o of e){if(o.indexOf("//")>=0)throw new U(N.INVALID_ARGUMENT,`Invalid segment (${o}). Paths must not contain // in them.`);t.push(...o.split("/").filter((i=>i.length>0)))}return new Ce(t)}static emptyPath(){return new Ce([])}}const Q0=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ge extends $t{construct(e,t,o){return new Ge(e,t,o)}static isValidIdentifier(e){return Q0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ge.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yu}static keyField(){return new Ge([yu])}static fromServerFormat(e){const t=[];let o="",i=0;const s=()=>{if(o.length===0)throw new U(N.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(o),o=""};let r=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new U(N.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[i+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new U(N.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);o+=c,i+=2}else l==="`"?(r=!r,i++):l!=="."||r?(o+=l,i++):(s(),i++)}if(s(),r)throw new U(N.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ge(t)}static emptyPath(){return new Ge([])}}class z{constructor(e){this.path=e}static fromPath(e){return new z(Ce.fromString(e))}static fromName(e){return new z(Ce.fromString(e).popFirst(5))}static empty(){return new z(Ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new z(new Ce(e.slice()))}}function rf(n,e,t){if(!t)throw new U(N.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function af(n,e,t,o){if(e===!0&&o===!0)throw new U(N.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function vu(n){if(!z.isDocumentKey(n))throw new U(N.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function wu(n){if(z.isDocumentKey(n))throw new U(N.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function lf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Or(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(o){return o.constructor?o.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Y(12329,{type:typeof n})}function At(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(N.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Or(n);throw new U(N.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function Oe(n,e){const t={typeString:n};return e&&(t.value=e),t}function Zi(n,e){if(!lf(n))throw new U(N.INVALID_ARGUMENT,"JSON must be an object");let t;for(const o in e)if(e[o]){const i=e[o].typeString,s="value"in e[o]?{value:e[o].value}:void 0;if(!(o in n)){t=`JSON missing required field: '${o}'`;break}const r=n[o];if(i&&typeof r!==i){t=`JSON field '${o}' must be a ${i}.`;break}if(s!==void 0&&r!==s.value){t=`Expected '${o}' field to equal '${s.value}'`;break}}if(t)throw new U(N.INVALID_ARGUMENT,t);return!0}const bu=-62135596800,_u=1e6;class we{static now(){return we.fromMillis(Date.now())}static fromDate(e){return we.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),o=Math.floor((e-1e3*t)*_u);return new we(t,o)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<bu)throw new U(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/_u}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:we._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Zi(e,we._jsonSchema))return new we(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-bu;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}we._jsonSchemaVersion="firestore/timestamp/1.0",we._jsonSchema={type:Oe("string",we._jsonSchemaVersion),seconds:Oe("number"),nanoseconds:Oe("number")};class ee{static fromTimestamp(e){return new ee(e)}static min(){return new ee(new we(0,0))}static max(){return new ee(new we(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}const qi=-1;function X0(n,e){const t=n.toTimestamp().seconds,o=n.toTimestamp().nanoseconds+1,i=ee.fromTimestamp(o===1e9?new we(t+1,0):new we(t,o));return new Mn(i,z.empty(),e)}function J0(n){return new Mn(n.readTime,n.key,qi)}class Mn{constructor(e,t,o){this.readTime=e,this.documentKey=t,this.largestBatchId=o}static min(){return new Mn(ee.min(),z.empty(),qi)}static max(){return new Mn(ee.max(),z.empty(),qi)}}function Z0(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=z.comparator(n.documentKey,e.documentKey),t!==0?t:ae(n.largestBatchId,e.largestBatchId))}const e_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class t_{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}async function Jo(n){if(n.code!==N.FAILED_PRECONDITION||n.message!==e_)throw n;q("LocalStore","Unexpectedly lost primary lease")}class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Y(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L(((o,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(o,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(o,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):L.reject(t)}static resolve(e){return new L(((t,o)=>{t(e)}))}static reject(e){return new L(((t,o)=>{o(e)}))}static waitFor(e){return new L(((t,o)=>{let i=0,s=0,r=!1;e.forEach((l=>{++i,l.next((()=>{++s,r&&s===i&&t()}),(c=>o(c)))})),r=!0,s===i&&t()}))}static or(e){let t=L.resolve(!1);for(const o of e)t=t.next((i=>i?L.resolve(i):o()));return t}static forEach(e,t){const o=[];return e.forEach(((i,s)=>{o.push(t.call(this,i,s))})),this.waitFor(o)}static mapArray(e,t){return new L(((o,i)=>{const s=e.length,r=new Array(s);let l=0;for(let c=0;c<s;c++){const d=c;t(e[d]).next((u=>{r[d]=u,++l,l===s&&o(r)}),(u=>i(u)))}}))}static doWhile(e,t){return new L(((o,i)=>{const s=()=>{e()===!0?t().next((()=>{s()}),i):o()};s()}))}}function n_(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Zo(n){return n.name==="IndexedDbTransactionError"}class Br{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=o=>this.ae(o),this.ue=o=>t.writeSequenceNumber(o))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Br.ce=-1;const Gl=-1;function $r(n){return n==null}function er(n){return n===0&&1/n==-1/0}function o_(n){return typeof n=="number"&&Number.isInteger(n)&&!er(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}const cf="";function i_(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=ku(e)),e=s_(n.get(t),e);return ku(e)}function s_(n,e){let t=e;const o=n.length;for(let i=0;i<o;i++){const s=n.charAt(i);switch(s){case"\0":t+="";break;case cf:t+="";break;default:t+=s}}return t}function ku(n){return n+cf+""}function Cu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Vn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function df(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}class Ie{constructor(e,t){this.comparator=e,this.root=t||Ye.EMPTY}insert(e,t){return new Ie(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ye.BLACK,null,null))}remove(e){return new Ie(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ye.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const o=this.comparator(e,t.key);if(o===0)return t.value;o<0?t=t.left:o>0&&(t=t.right)}return null}indexOf(e){let t=0,o=this.root;for(;!o.isEmpty();){const i=this.comparator(e,o.key);if(i===0)return t+o.left.size;i<0?o=o.left:(t+=o.left.size+1,o=o.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,o)=>(e(t,o),!1)))}toString(){const e=[];return this.inorderTraversal(((t,o)=>(e.push(`${t}:${o}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xs(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xs(this.root,e,this.comparator,!1)}getReverseIterator(){return new xs(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xs(this.root,e,this.comparator,!0)}}class xs{constructor(e,t,o,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?o(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ye{constructor(e,t,o,i,s){this.key=e,this.value=t,this.color=o??Ye.RED,this.left=i??Ye.EMPTY,this.right=s??Ye.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,o,i,s){return new Ye(e??this.key,t??this.value,o??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,o){let i=this;const s=o(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,o),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,o)),i.fixUp()}removeMin(){if(this.left.isEmpty())return Ye.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let o,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return Ye.EMPTY;o=i.right.min(),i=i.copy(o.key,o.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ye.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ye.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Y(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Y(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Y(27949);return e+(this.isRed()?0:1)}}Ye.EMPTY=null,Ye.RED=!0,Ye.BLACK=!1;Ye.EMPTY=new class{constructor(){this.size=0}get key(){throw Y(57766)}get value(){throw Y(16141)}get color(){throw Y(16727)}get left(){throw Y(29726)}get right(){throw Y(36894)}copy(e,t,o,i,s){return this}insert(e,t,o){return new Ye(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};class qe{constructor(e){this.comparator=e,this.data=new Ie(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,o)=>(e(t),!1)))}forEachInRange(e,t){const o=this.data.getIteratorFrom(e[0]);for(;o.hasNext();){const i=o.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let o;for(o=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();o.hasNext();)if(!e(o.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Eu(this.data.getIterator())}getIteratorFrom(e){return new Eu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((o=>{t=t.add(o)})),t}isEqual(e){if(!(e instanceof qe)||this.size!==e.size)return!1;const t=this.data.getIterator(),o=e.data.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=o.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new qe(this.comparator);return t.data=e,t}}class Eu{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}class wt{constructor(e){this.fields=e,e.sort(Ge.comparator)}static empty(){return new wt([])}unionWith(e){let t=new qe(Ge.comparator);for(const o of this.fields)t=t.add(o);for(const o of e)t=t.add(o);return new wt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Fo(this.fields,e.fields,((t,o)=>t.isEqual(o)))}}class uf extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}class Ke{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new uf("Invalid base64 string: "+s):s}})(e);return new Ke(t)}static fromUint8Array(e){const t=(function(i){let s="";for(let r=0;r<i.length;++r)s+=String.fromCharCode(i[r]);return s})(e);return new Ke(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);return o})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ke.EMPTY_BYTE_STRING=new Ke("");const r_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Nn(n){if(me(!!n,39018),typeof n=="string"){let e=0;const t=r_.exec(n);if(me(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}const o=new Date(n);return{seconds:Math.floor(o.getTime()/1e3),nanos:e}}return{seconds:Pe(n.seconds),nanos:Pe(n.nanos)}}function Pe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ln(n){return typeof n=="string"?Ke.fromBase64String(n):Ke.fromUint8Array(n)}const hf="server_timestamp",gf="__type__",ff="__previous_value__",mf="__local_write_time__";function Wl(n){return(n?.mapValue?.fields||{})[gf]?.stringValue===hf}function Fr(n){const e=n.mapValue.fields[ff];return Wl(e)?Fr(e):e}function Hi(n){const e=Nn(n.mapValue.fields[mf].timestampValue);return new we(e.seconds,e.nanos)}class a_{constructor(e,t,o,i,s,r,l,c,d,u){this.databaseId=e,this.appId=t,this.persistenceKey=o,this.host=i,this.ssl=s,this.forceLongPolling=r,this.autoDetectLongPolling=l,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=u}}const tr="(default)";class Vo{constructor(e,t){this.projectId=e,this.database=t||tr}static empty(){return new Vo("","")}get isDefaultDatabase(){return this.database===tr}isEqual(e){return e instanceof Vo&&e.projectId===this.projectId&&e.database===this.database}}const pf="__type__",l_="__max__",Rs={mapValue:{}},yf="__vector__",nr="value";function On(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Wl(n)?4:d_(n)?9007199254740991:c_(n)?10:11:Y(28295,{value:n})}function Ht(n,e){if(n===e)return!0;const t=On(n);if(t!==On(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Hi(n).isEqual(Hi(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const r=Nn(i.timestampValue),l=Nn(s.timestampValue);return r.seconds===l.seconds&&r.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Ln(i.bytesValue).isEqual(Ln(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Pe(i.geoPointValue.latitude)===Pe(s.geoPointValue.latitude)&&Pe(i.geoPointValue.longitude)===Pe(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Pe(i.integerValue)===Pe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const r=Pe(i.doubleValue),l=Pe(s.doubleValue);return r===l?er(r)===er(l):isNaN(r)&&isNaN(l)}return!1})(n,e);case 9:return Fo(n.arrayValue.values||[],e.arrayValue.values||[],Ht);case 10:case 11:return(function(i,s){const r=i.mapValue.fields||{},l=s.mapValue.fields||{};if(Cu(r)!==Cu(l))return!1;for(const c in r)if(r.hasOwnProperty(c)&&(l[c]===void 0||!Ht(r[c],l[c])))return!1;return!0})(n,e);default:return Y(52216,{left:n})}}function ji(n,e){return(n.values||[]).find((t=>Ht(t,e)))!==void 0}function Uo(n,e){if(n===e)return 0;const t=On(n),o=On(e);if(t!==o)return ae(t,o);switch(t){case 0:case 9007199254740991:return 0;case 1:return ae(n.booleanValue,e.booleanValue);case 2:return(function(s,r){const l=Pe(s.integerValue||s.doubleValue),c=Pe(r.integerValue||r.doubleValue);return l<c?-1:l>c?1:l===c?0:isNaN(l)?isNaN(c)?0:-1:1})(n,e);case 3:return Tu(n.timestampValue,e.timestampValue);case 4:return Tu(Hi(n),Hi(e));case 5:return rl(n.stringValue,e.stringValue);case 6:return(function(s,r){const l=Ln(s),c=Ln(r);return l.compareTo(c)})(n.bytesValue,e.bytesValue);case 7:return(function(s,r){const l=s.split("/"),c=r.split("/");for(let d=0;d<l.length&&d<c.length;d++){const u=ae(l[d],c[d]);if(u!==0)return u}return ae(l.length,c.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,r){const l=ae(Pe(s.latitude),Pe(r.latitude));return l!==0?l:ae(Pe(s.longitude),Pe(r.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Iu(n.arrayValue,e.arrayValue);case 10:return(function(s,r){const l=s.fields||{},c=r.fields||{},d=l[nr]?.arrayValue,u=c[nr]?.arrayValue,g=ae(d?.values?.length||0,u?.values?.length||0);return g!==0?g:Iu(d,u)})(n.mapValue,e.mapValue);case 11:return(function(s,r){if(s===Rs.mapValue&&r===Rs.mapValue)return 0;if(s===Rs.mapValue)return 1;if(r===Rs.mapValue)return-1;const l=s.fields||{},c=Object.keys(l),d=r.fields||{},u=Object.keys(d);c.sort(),u.sort();for(let g=0;g<c.length&&g<u.length;++g){const m=rl(c[g],u[g]);if(m!==0)return m;const v=Uo(l[c[g]],d[u[g]]);if(v!==0)return v}return ae(c.length,u.length)})(n.mapValue,e.mapValue);default:throw Y(23264,{he:t})}}function Tu(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ae(n,e);const t=Nn(n),o=Nn(e),i=ae(t.seconds,o.seconds);return i!==0?i:ae(t.nanos,o.nanos)}function Iu(n,e){const t=n.values||[],o=e.values||[];for(let i=0;i<t.length&&i<o.length;++i){const s=Uo(t[i],o[i]);if(s)return s}return ae(t.length,o.length)}function qo(n){return al(n)}function al(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const o=Nn(t);return`time(${o.seconds},${o.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ln(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return z.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let o="[",i=!0;for(const s of t.values||[])i?i=!1:o+=",",o+=al(s);return o+"]"})(n.arrayValue):"mapValue"in n?(function(t){const o=Object.keys(t.fields||{}).sort();let i="{",s=!0;for(const r of o)s?s=!1:i+=",",i+=`${r}:${al(t.fields[r])}`;return i+"}"})(n.mapValue):Y(61005,{value:n})}function Vs(n){switch(On(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Fr(n);return e?16+Vs(e):16;case 5:return 2*n.stringValue.length;case 6:return Ln(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(o){return(o.values||[]).reduce(((i,s)=>i+Vs(s)),0)})(n.arrayValue);case 10:case 11:return(function(o){let i=0;return Vn(o.fields,((s,r)=>{i+=s.length+Vs(r)})),i})(n.mapValue);default:throw Y(13486,{value:n})}}function Au(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function ll(n){return!!n&&"integerValue"in n}function Kl(n){return!!n&&"arrayValue"in n}function Su(n){return!!n&&"nullValue"in n}function xu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Us(n){return!!n&&"mapValue"in n}function c_(n){return(n?.mapValue?.fields||{})[pf]?.stringValue===yf}function xi(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const e={mapValue:{fields:{}}};return Vn(n.mapValue.fields,((t,o)=>e.mapValue.fields[t]=xi(o))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=xi(n.arrayValue.values[t]);return e}return{...n}}function d_(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===l_}class gt{constructor(e){this.value=e}static empty(){return new gt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let o=0;o<e.length-1;++o)if(t=(t.mapValue.fields||{})[e.get(o)],!Us(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=xi(t)}setAll(e){let t=Ge.emptyPath(),o={},i=[];e.forEach(((r,l)=>{if(!t.isImmediateParentOf(l)){const c=this.getFieldsMap(t);this.applyChanges(c,o,i),o={},i=[],t=l.popLast()}r?o[l.lastSegment()]=xi(r):i.push(l.lastSegment())}));const s=this.getFieldsMap(t);this.applyChanges(s,o,i)}delete(e){const t=this.field(e.popLast());Us(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ht(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let o=0;o<e.length;++o){let i=t.mapValue.fields[e.get(o)];Us(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(o)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,o){Vn(t,((i,s)=>e[i]=s));for(const i of o)delete e[i]}clone(){return new gt(xi(this.value))}}function vf(n){const e=[];return Vn(n.fields,((t,o)=>{const i=new Ge([t]);if(Us(o)){const s=vf(o.mapValue).fields;if(s.length===0)e.push(i);else for(const r of s)e.push(i.child(r))}else e.push(i)})),new wt(e)}class et{constructor(e,t,o,i,s,r,l){this.key=e,this.documentType=t,this.version=o,this.readTime=i,this.createTime=s,this.data=r,this.documentState=l}static newInvalidDocument(e){return new et(e,0,ee.min(),ee.min(),ee.min(),gt.empty(),0)}static newFoundDocument(e,t,o,i){return new et(e,1,t,ee.min(),o,i,0)}static newNoDocument(e,t){return new et(e,2,t,ee.min(),ee.min(),gt.empty(),0)}static newUnknownDocument(e,t){return new et(e,3,t,ee.min(),ee.min(),gt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ee.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=gt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=gt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ee.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof et&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new et(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}class or{constructor(e,t){this.position=e,this.inclusive=t}}function Ru(n,e,t){let o=0;for(let i=0;i<n.position.length;i++){const s=e[i],r=n.position[i];if(s.field.isKeyField()?o=z.comparator(z.fromName(r.referenceValue),t.key):o=Uo(r,t.data.field(s.field)),s.dir==="desc"&&(o*=-1),o!==0)break}return o}function Pu(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Ht(n.position[t],e.position[t]))return!1;return!0}class zi{constructor(e,t="asc"){this.field=e,this.dir=t}}function u_(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}class wf{}class Le extends wf{constructor(e,t,o){super(),this.field=e,this.op=t,this.value=o}static create(e,t,o){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,o):new g_(e,t,o):t==="array-contains"?new p_(e,o):t==="in"?new y_(e,o):t==="not-in"?new v_(e,o):t==="array-contains-any"?new w_(e,o):new Le(e,t,o)}static createKeyFieldInFilter(e,t,o){return t==="in"?new f_(e,o):new m_(e,o)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Uo(t,this.value)):t!==null&&On(this.value)===On(t)&&this.matchesComparison(Uo(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Y(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Lt extends wf{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new Lt(e,t)}matches(e){return bf(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function bf(n){return n.op==="and"}function _f(n){return h_(n)&&bf(n)}function h_(n){for(const e of n.filters)if(e instanceof Lt)return!1;return!0}function cl(n){if(n instanceof Le)return n.field.canonicalString()+n.op.toString()+qo(n.value);if(_f(n))return n.filters.map((e=>cl(e))).join(",");{const e=n.filters.map((t=>cl(t))).join(",");return`${n.op}(${e})`}}function kf(n,e){return n instanceof Le?(function(o,i){return i instanceof Le&&o.op===i.op&&o.field.isEqual(i.field)&&Ht(o.value,i.value)})(n,e):n instanceof Lt?(function(o,i){return i instanceof Lt&&o.op===i.op&&o.filters.length===i.filters.length?o.filters.reduce(((s,r,l)=>s&&kf(r,i.filters[l])),!0):!1})(n,e):void Y(19439)}function Cf(n){return n instanceof Le?(function(t){return`${t.field.canonicalString()} ${t.op} ${qo(t.value)}`})(n):n instanceof Lt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Cf).join(" ,")+"}"})(n):"Filter"}class g_ extends Le{constructor(e,t,o){super(e,t,o),this.key=z.fromName(o.referenceValue)}matches(e){const t=z.comparator(e.key,this.key);return this.matchesComparison(t)}}class f_ extends Le{constructor(e,t){super(e,"in",t),this.keys=Ef("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class m_ extends Le{constructor(e,t){super(e,"not-in",t),this.keys=Ef("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Ef(n,e){return(e.arrayValue?.values||[]).map((t=>z.fromName(t.referenceValue)))}class p_ extends Le{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Kl(t)&&ji(t.arrayValue,this.value)}}class y_ extends Le{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&ji(this.value.arrayValue,t)}}class v_ extends Le{constructor(e,t){super(e,"not-in",t)}matches(e){if(ji(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ji(this.value.arrayValue,t)}}class w_ extends Le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Kl(t)||!t.arrayValue.values)&&t.arrayValue.values.some((o=>ji(this.value.arrayValue,o)))}}class b_{constructor(e,t=null,o=[],i=[],s=null,r=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=o,this.filters=i,this.limit=s,this.startAt=r,this.endAt=l,this.Te=null}}function Du(n,e=null,t=[],o=[],i=null,s=null,r=null){return new b_(n,e,t,o,i,s,r)}function Yl(n){const e=te(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((o=>cl(o))).join(","),t+="|ob:",t+=e.orderBy.map((o=>(function(s){return s.field.canonicalString()+s.dir})(o))).join(","),$r(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((o=>qo(o))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((o=>qo(o))).join(",")),e.Te=t}return e.Te}function Ql(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!u_(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!kf(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Pu(n.startAt,e.startAt)&&Pu(n.endAt,e.endAt)}function dl(n){return z.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}class ei{constructor(e,t=null,o=[],i=[],s=null,r="F",l=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=o,this.filters=i,this.limit=s,this.limitType=r,this.startAt=l,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function __(n,e,t,o,i,s,r,l){return new ei(n,e,t,o,i,s,r,l)}function Xl(n){return new ei(n)}function Mu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Tf(n){return n.collectionGroup!==null}function Ri(n){const e=te(n);if(e.Ie===null){e.Ie=[];const t=new Set;for(const s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());const o=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(r){let l=new qe(Ge.comparator);return r.filters.forEach((c=>{c.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new zi(s,o))})),t.has(Ge.keyField().canonicalString())||e.Ie.push(new zi(Ge.keyField(),o))}return e.Ie}function Vt(n){const e=te(n);return e.Ee||(e.Ee=k_(e,Ri(n))),e.Ee}function k_(n,e){if(n.limitType==="F")return Du(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{const s=i.dir==="desc"?"asc":"desc";return new zi(i.field,s)}));const t=n.endAt?new or(n.endAt.position,n.endAt.inclusive):null,o=n.startAt?new or(n.startAt.position,n.startAt.inclusive):null;return Du(n.path,n.collectionGroup,e,n.filters,n.limit,t,o)}}function ul(n,e){const t=n.filters.concat([e]);return new ei(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function hl(n,e,t){return new ei(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Vr(n,e){return Ql(Vt(n),Vt(e))&&n.limitType===e.limitType}function If(n){return`${Yl(Vt(n))}|lt:${n.limitType}`}function To(n){return`Query(target=${(function(t){let o=t.path.canonicalString();return t.collectionGroup!==null&&(o+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(o+=`, filters: [${t.filters.map((i=>Cf(i))).join(", ")}]`),$r(t.limit)||(o+=", limit: "+t.limit),t.orderBy.length>0&&(o+=`, orderBy: [${t.orderBy.map((i=>(function(r){return`${r.field.canonicalString()} (${r.dir})`})(i))).join(", ")}]`),t.startAt&&(o+=", startAt: ",o+=t.startAt.inclusive?"b:":"a:",o+=t.startAt.position.map((i=>qo(i))).join(",")),t.endAt&&(o+=", endAt: ",o+=t.endAt.inclusive?"a:":"b:",o+=t.endAt.position.map((i=>qo(i))).join(",")),`Target(${o})`})(Vt(n))}; limitType=${n.limitType})`}function Ur(n,e){return e.isFoundDocument()&&(function(o,i){const s=i.key.path;return o.collectionGroup!==null?i.key.hasCollectionId(o.collectionGroup)&&o.path.isPrefixOf(s):z.isDocumentKey(o.path)?o.path.isEqual(s):o.path.isImmediateParentOf(s)})(n,e)&&(function(o,i){for(const s of Ri(o))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(o,i){for(const s of o.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(o,i){return!(o.startAt&&!(function(r,l,c){const d=Ru(r,l,c);return r.inclusive?d<=0:d<0})(o.startAt,Ri(o),i)||o.endAt&&!(function(r,l,c){const d=Ru(r,l,c);return r.inclusive?d>=0:d>0})(o.endAt,Ri(o),i))})(n,e)}function C_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Af(n){return(e,t)=>{let o=!1;for(const i of Ri(n)){const s=E_(i,e,t);if(s!==0)return s;o=o||i.field.isKeyField()}return 0}}function E_(n,e,t){const o=n.field.isKeyField()?z.comparator(e.key,t.key):(function(s,r,l){const c=r.data.field(s),d=l.data.field(s);return c!==null&&d!==null?Uo(c,d):Y(42886)})(n.field,e,t);switch(n.dir){case"asc":return o;case"desc":return-1*o;default:return Y(19790,{direction:n.dir})}}class mo{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),o=this.inner[t];if(o!==void 0){for(const[i,s]of o)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){const o=this.mapKeyFn(e),i=this.inner[o];if(i===void 0)return this.inner[o]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),o=this.inner[t];if(o===void 0)return!1;for(let i=0;i<o.length;i++)if(this.equalsFn(o[i][0],e))return o.length===1?delete this.inner[t]:o.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Vn(this.inner,((t,o)=>{for(const[i,s]of o)e(i,s)}))}isEmpty(){return df(this.inner)}size(){return this.innerSize}}const T_=new Ie(z.comparator);function cn(){return T_}const Sf=new Ie(z.comparator);function Ci(...n){let e=Sf;for(const t of n)e=e.insert(t.key,t);return e}function xf(n){let e=Sf;return n.forEach(((t,o)=>e=e.insert(t,o.overlayedDocument))),e}function Zn(){return Pi()}function Rf(){return Pi()}function Pi(){return new mo((n=>n.toString()),((n,e)=>n.isEqual(e)))}const I_=new Ie(z.comparator),A_=new qe(z.comparator);function le(...n){let e=A_;for(const t of n)e=e.add(t);return e}const S_=new qe(ae);function x_(){return S_}function Jl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:er(e)?"-0":e}}function Pf(n){return{integerValue:""+n}}function R_(n,e){return o_(e)?Pf(e):Jl(n,e)}class qr{constructor(){this._=void 0}}function P_(n,e,t){return n instanceof Gi?(function(i,s){const r={fields:{[gf]:{stringValue:hf},[mf]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Wl(s)&&(s=Fr(s)),s&&(r.fields[ff]=s),{mapValue:r}})(t,e):n instanceof Wi?Mf(n,e):n instanceof Ki?Nf(n,e):(function(i,s){const r=Df(i,s),l=Nu(r)+Nu(i.Ae);return ll(r)&&ll(i.Ae)?Pf(l):Jl(i.serializer,l)})(n,e)}function D_(n,e,t){return n instanceof Wi?Mf(n,e):n instanceof Ki?Nf(n,e):t}function Df(n,e){return n instanceof ir?(function(o){return ll(o)||(function(s){return!!s&&"doubleValue"in s})(o)})(e)?e:{integerValue:0}:null}class Gi extends qr{}class Wi extends qr{constructor(e){super(),this.elements=e}}function Mf(n,e){const t=Lf(e);for(const o of n.elements)t.some((i=>Ht(i,o)))||t.push(o);return{arrayValue:{values:t}}}class Ki extends qr{constructor(e){super(),this.elements=e}}function Nf(n,e){let t=Lf(e);for(const o of n.elements)t=t.filter((i=>!Ht(i,o)));return{arrayValue:{values:t}}}class ir extends qr{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function Nu(n){return Pe(n.integerValue||n.doubleValue)}function Lf(n){return Kl(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}class M_{constructor(e,t){this.field=e,this.transform=t}}function N_(n,e){return n.field.isEqual(e.field)&&(function(o,i){return o instanceof Wi&&i instanceof Wi||o instanceof Ki&&i instanceof Ki?Fo(o.elements,i.elements,Ht):o instanceof ir&&i instanceof ir?Ht(o.Ae,i.Ae):o instanceof Gi&&i instanceof Gi})(n.transform,e.transform)}class L_{constructor(e,t){this.version=e,this.transformResults=t}}class Et{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new Et}static exists(e){return new Et(void 0,e)}static updateTime(e){return new Et(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function qs(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Hr{}function Of(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Zl(n.key,Et.none()):new es(n.key,n.data,Et.none());{const t=n.data,o=gt.empty();let i=new qe(Ge.comparator);for(let s of e.fields)if(!i.has(s)){let r=t.field(s);r===null&&s.length>1&&(s=s.popLast(),r=t.field(s)),r===null?o.delete(s):o.set(s,r),i=i.add(s)}return new Un(n.key,o,new wt(i.toArray()),Et.none())}}function O_(n,e,t){n instanceof es?(function(i,s,r){const l=i.value.clone(),c=Ou(i.fieldTransforms,s,r.transformResults);l.setAll(c),s.convertToFoundDocument(r.version,l).setHasCommittedMutations()})(n,e,t):n instanceof Un?(function(i,s,r){if(!qs(i.precondition,s))return void s.convertToUnknownDocument(r.version);const l=Ou(i.fieldTransforms,s,r.transformResults),c=s.data;c.setAll(Bf(i)),c.setAll(l),s.convertToFoundDocument(r.version,c).setHasCommittedMutations()})(n,e,t):(function(i,s,r){s.convertToNoDocument(r.version).setHasCommittedMutations()})(0,e,t)}function Di(n,e,t,o){return n instanceof es?(function(s,r,l,c){if(!qs(s.precondition,r))return l;const d=s.value.clone(),u=Bu(s.fieldTransforms,c,r);return d.setAll(u),r.convertToFoundDocument(r.version,d).setHasLocalMutations(),null})(n,e,t,o):n instanceof Un?(function(s,r,l,c){if(!qs(s.precondition,r))return l;const d=Bu(s.fieldTransforms,c,r),u=r.data;return u.setAll(Bf(s)),u.setAll(d),r.convertToFoundDocument(r.version,u).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((g=>g.field)))})(n,e,t,o):(function(s,r,l){return qs(s.precondition,r)?(r.convertToNoDocument(r.version).setHasLocalMutations(),null):l})(n,e,t)}function B_(n,e){let t=null;for(const o of n.fieldTransforms){const i=e.data.field(o.field),s=Df(o.transform,i||null);s!=null&&(t===null&&(t=gt.empty()),t.set(o.field,s))}return t||null}function Lu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(o,i){return o===void 0&&i===void 0||!(!o||!i)&&Fo(o,i,((s,r)=>N_(s,r)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class es extends Hr{constructor(e,t,o,i=[]){super(),this.key=e,this.value=t,this.precondition=o,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Un extends Hr{constructor(e,t,o,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=o,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function Bf(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const o=n.data.field(t);e.set(t,o)}})),e}function Ou(n,e,t){const o=new Map;me(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){const s=n[i],r=s.transform,l=e.data.field(s.field);o.set(s.field,D_(r,l,t[i]))}return o}function Bu(n,e,t){const o=new Map;for(const i of n){const s=i.transform,r=t.data.field(i.field);o.set(i.field,P_(s,r,e))}return o}class Zl extends Hr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class $_ extends Hr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}class F_{constructor(e,t,o,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=o,this.mutations=i}applyToRemoteDocument(e,t){const o=t.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&O_(s,e,o[i])}}applyToLocalView(e,t){for(const o of this.baseMutations)o.key.isEqual(e.key)&&(t=Di(o,e,t,this.localWriteTime));for(const o of this.mutations)o.key.isEqual(e.key)&&(t=Di(o,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const o=Rf();return this.mutations.forEach((i=>{const s=e.get(i.key),r=s.overlayedDocument;let l=this.applyToLocalView(r,s.mutatedFields);l=t.has(i.key)?null:l;const c=Of(r,l);c!==null&&o.set(i.key,c),r.isValidDocument()||r.convertToNoDocument(ee.min())})),o}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),le())}isEqual(e){return this.batchId===e.batchId&&Fo(this.mutations,e.mutations,((t,o)=>Lu(t,o)))&&Fo(this.baseMutations,e.baseMutations,((t,o)=>Lu(t,o)))}}class ec{constructor(e,t,o,i){this.batch=e,this.commitVersion=t,this.mutationResults=o,this.docVersions=i}static from(e,t,o){me(e.mutations.length===o.length,58842,{me:e.mutations.length,fe:o.length});let i=(function(){return I_})();const s=e.mutations;for(let r=0;r<s.length;r++)i=i.insert(s[r].key,o[r].version);return new ec(e,t,o,i)}}class V_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}class U_{constructor(e,t){this.count=e,this.unchangedNames=t}}var Ne,de;function q_(n){switch(n){case N.OK:return Y(64938);case N.CANCELLED:case N.UNKNOWN:case N.DEADLINE_EXCEEDED:case N.RESOURCE_EXHAUSTED:case N.INTERNAL:case N.UNAVAILABLE:case N.UNAUTHENTICATED:return!1;case N.INVALID_ARGUMENT:case N.NOT_FOUND:case N.ALREADY_EXISTS:case N.PERMISSION_DENIED:case N.FAILED_PRECONDITION:case N.ABORTED:case N.OUT_OF_RANGE:case N.UNIMPLEMENTED:case N.DATA_LOSS:return!0;default:return Y(15467,{code:n})}}function $f(n){if(n===void 0)return ln("GRPC error has no .code"),N.UNKNOWN;switch(n){case Ne.OK:return N.OK;case Ne.CANCELLED:return N.CANCELLED;case Ne.UNKNOWN:return N.UNKNOWN;case Ne.DEADLINE_EXCEEDED:return N.DEADLINE_EXCEEDED;case Ne.RESOURCE_EXHAUSTED:return N.RESOURCE_EXHAUSTED;case Ne.INTERNAL:return N.INTERNAL;case Ne.UNAVAILABLE:return N.UNAVAILABLE;case Ne.UNAUTHENTICATED:return N.UNAUTHENTICATED;case Ne.INVALID_ARGUMENT:return N.INVALID_ARGUMENT;case Ne.NOT_FOUND:return N.NOT_FOUND;case Ne.ALREADY_EXISTS:return N.ALREADY_EXISTS;case Ne.PERMISSION_DENIED:return N.PERMISSION_DENIED;case Ne.FAILED_PRECONDITION:return N.FAILED_PRECONDITION;case Ne.ABORTED:return N.ABORTED;case Ne.OUT_OF_RANGE:return N.OUT_OF_RANGE;case Ne.UNIMPLEMENTED:return N.UNIMPLEMENTED;case Ne.DATA_LOSS:return N.DATA_LOSS;default:return Y(39323,{code:n})}}(de=Ne||(Ne={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";function H_(){return new TextEncoder}const j_=new Sn([4294967295,4294967295],0);function $u(n){const e=H_().encode(n),t=new Qg;return t.update(e),new Uint8Array(t.digest())}function Fu(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),o=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Sn([t,o],0),new Sn([i,s],0)]}class tc{constructor(e,t,o){if(this.bitmap=e,this.padding=t,this.hashCount=o,t<0||t>=8)throw new Ei(`Invalid padding: ${t}`);if(o<0)throw new Ei(`Invalid hash count: ${o}`);if(e.length>0&&this.hashCount===0)throw new Ei(`Invalid hash count: ${o}`);if(e.length===0&&t!==0)throw new Ei(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Sn.fromNumber(this.ge)}ye(e,t,o){let i=e.add(t.multiply(Sn.fromNumber(o)));return i.compare(j_)===1&&(i=new Sn([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=$u(e),[o,i]=Fu(t);for(let s=0;s<this.hashCount;s++){const r=this.ye(o,i,s);if(!this.we(r))return!1}return!0}static create(e,t,o){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),r=new tc(s,i,t);return o.forEach((l=>r.insert(l))),r}insert(e){if(this.ge===0)return;const t=$u(e),[o,i]=Fu(t);for(let s=0;s<this.hashCount;s++){const r=this.ye(o,i,s);this.Se(r)}}Se(e){const t=Math.floor(e/8),o=e%8;this.bitmap[t]|=1<<o}}class Ei extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}class jr{constructor(e,t,o,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=o,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,o){const i=new Map;return i.set(e,ts.createSynthesizedTargetChangeForCurrentChange(e,t,o)),new jr(ee.min(),i,new Ie(ae),cn(),le())}}class ts{constructor(e,t,o,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=o,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,o){return new ts(o,t,le(),le(),le())}}class Hs{constructor(e,t,o,i){this.be=e,this.removedTargetIds=t,this.key=o,this.De=i}}class Ff{constructor(e,t){this.targetId=e,this.Ce=t}}class Vf{constructor(e,t,o=Ke.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=o,this.cause=i}}class Vu{constructor(){this.ve=0,this.Fe=Uu(),this.Me=Ke.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=le(),t=le(),o=le();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:o=o.add(i);break;default:Y(38017,{changeType:s})}})),new ts(this.Me,this.xe,e,t,o)}qe(){this.Oe=!1,this.Fe=Uu()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,me(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class z_{constructor(e){this.Ge=e,this.ze=new Map,this.je=cn(),this.Je=Ps(),this.He=Ps(),this.Ye=new Ie(ae)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{const o=this.nt(t);switch(e.state){case 0:this.rt(t)&&o.Le(e.resumeToken);break;case 1:o.Ke(),o.Ne||o.qe(),o.Le(e.resumeToken);break;case 2:o.Ke(),o.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(o.We(),o.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),o.Le(e.resumeToken));break;default:Y(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((o,i)=>{this.rt(i)&&t(i)}))}st(e){const t=e.targetId,o=e.Ce.count,i=this.ot(t);if(i){const s=i.target;if(dl(s))if(o===0){const r=new z(s.path);this.et(t,r,et.newNoDocument(r,ee.min()))}else me(o===1,20013,{expectedCount:o});else{const r=this._t(t);if(r!==o){const l=this.ut(e),c=l?this.ct(l,e,r):1;if(c!==0){this.it(t);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,d)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:o="",padding:i=0},hashCount:s=0}=t;let r,l;try{r=Ln(o).toUint8Array()}catch(c){if(c instanceof uf)return ao("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{l=new tc(r,i,s)}catch(c){return ao(c instanceof Ei?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return l.ge===0?null:l}ct(e,t,o){return t.Ce.count===o-this.Pt(e,t.targetId)?0:2}Pt(e,t){const o=this.Ge.getRemoteKeysForTarget(t);let i=0;return o.forEach((s=>{const r=this.Ge.ht(),l=`projects/${r.projectId}/databases/${r.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.et(t,s,null),i++)})),i}Tt(e){const t=new Map;this.ze.forEach(((s,r)=>{const l=this.ot(r);if(l){if(s.current&&dl(l.target)){const c=new z(l.target.path);this.It(c).has(r)||this.Et(r,c)||this.et(r,c,et.newNoDocument(c,e))}s.Be&&(t.set(r,s.ke()),s.qe())}}));let o=le();this.He.forEach(((s,r)=>{let l=!0;r.forEachWhile((c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(o=o.add(s))})),this.je.forEach(((s,r)=>r.setReadTime(e)));const i=new jr(e,t,this.Ye,this.je,o);return this.je=cn(),this.Je=Ps(),this.He=Ps(),this.Ye=new Ie(ae),i}Xe(e,t){if(!this.rt(e))return;const o=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,o),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,o){if(!this.rt(e))return;const i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),o&&(this.je=this.je.insert(t,o))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Vu,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new qe(ae),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new qe(ae),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||q("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Vu),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Ps(){return new Ie(z.comparator)}function Uu(){return new Ie(z.comparator)}const G_={asc:"ASCENDING",desc:"DESCENDING"},W_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},K_={and:"AND",or:"OR"};class Y_{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function gl(n,e){return n.useProto3Json||$r(e)?e:{value:e}}function sr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Uf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Q_(n,e){return sr(n,e.toTimestamp())}function Ut(n){return me(!!n,49232),ee.fromTimestamp((function(t){const o=Nn(t);return new we(o.seconds,o.nanos)})(n))}function nc(n,e){return fl(n,e).canonicalString()}function fl(n,e){const t=(function(i){return new Ce(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function qf(n){const e=Ce.fromString(n);return me(Wf(e),10190,{key:e.toString()}),e}function ml(n,e){return nc(n.databaseId,e.path)}function Fa(n,e){const t=qf(e);if(t.get(1)!==n.databaseId.projectId)throw new U(N.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(N.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new z(jf(t))}function Hf(n,e){return nc(n.databaseId,e)}function X_(n){const e=qf(n);return e.length===4?Ce.emptyPath():jf(e)}function pl(n){return new Ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function jf(n){return me(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function qu(n,e,t){return{name:ml(n,e),fields:t.value.mapValue.fields}}function J_(n,e){let t;if("targetChange"in e){e.targetChange;const o=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:Y(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(d,u){return d.useProto3Json?(me(u===void 0||typeof u=="string",58123),Ke.fromBase64String(u||"")):(me(u===void 0||u instanceof Buffer||u instanceof Uint8Array,16193),Ke.fromUint8Array(u||new Uint8Array))})(n,e.targetChange.resumeToken),r=e.targetChange.cause,l=r&&(function(d){const u=d.code===void 0?N.UNKNOWN:$f(d.code);return new U(u,d.message||"")})(r);t=new Vf(o,i,s,l||null)}else if("documentChange"in e){e.documentChange;const o=e.documentChange;o.document,o.document.name,o.document.updateTime;const i=Fa(n,o.document.name),s=Ut(o.document.updateTime),r=o.document.createTime?Ut(o.document.createTime):ee.min(),l=new gt({mapValue:{fields:o.document.fields}}),c=et.newFoundDocument(i,s,r,l),d=o.targetIds||[],u=o.removedTargetIds||[];t=new Hs(d,u,c.key,c)}else if("documentDelete"in e){e.documentDelete;const o=e.documentDelete;o.document;const i=Fa(n,o.document),s=o.readTime?Ut(o.readTime):ee.min(),r=et.newNoDocument(i,s),l=o.removedTargetIds||[];t=new Hs([],l,r.key,r)}else if("documentRemove"in e){e.documentRemove;const o=e.documentRemove;o.document;const i=Fa(n,o.document),s=o.removedTargetIds||[];t=new Hs([],s,i,null)}else{if(!("filter"in e))return Y(11601,{Rt:e});{e.filter;const o=e.filter;o.targetId;const{count:i=0,unchangedNames:s}=o,r=new U_(i,s),l=o.targetId;t=new Ff(l,r)}}return t}function Z_(n,e){let t;if(e instanceof es)t={update:qu(n,e.key,e.value)};else if(e instanceof Zl)t={delete:ml(n,e.key)};else if(e instanceof Un)t={update:qu(n,e.key,e.data),updateMask:lk(e.fieldMask)};else{if(!(e instanceof $_))return Y(16599,{Vt:e.type});t={verify:ml(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((o=>(function(s,r){const l=r.transform;if(l instanceof Gi)return{fieldPath:r.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Wi)return{fieldPath:r.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Ki)return{fieldPath:r.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof ir)return{fieldPath:r.field.canonicalString(),increment:l.Ae};throw Y(20930,{transform:r.transform})})(0,o)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:Q_(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Y(27497)})(n,e.precondition)),t}function ek(n,e){return n&&n.length>0?(me(e!==void 0,14353),n.map((t=>(function(i,s){let r=i.updateTime?Ut(i.updateTime):Ut(s);return r.isEqual(ee.min())&&(r=Ut(s)),new L_(r,i.transformResults||[])})(t,e)))):[]}function tk(n,e){return{documents:[Hf(n,e.path)]}}function nk(n,e){const t={structuredQuery:{}},o=e.path;let i;e.collectionGroup!==null?(i=o,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=o.popLast(),t.structuredQuery.from=[{collectionId:o.lastSegment()}]),t.parent=Hf(n,i);const s=(function(d){if(d.length!==0)return Gf(Lt.create(d,"and"))})(e.filters);s&&(t.structuredQuery.where=s);const r=(function(d){if(d.length!==0)return d.map((u=>(function(m){return{field:Io(m.field),direction:sk(m.dir)}})(u)))})(e.orderBy);r&&(t.structuredQuery.orderBy=r);const l=gl(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{ft:t,parent:i}}function ok(n){let e=X_(n.parent);const t=n.structuredQuery,o=t.from?t.from.length:0;let i=null;if(o>0){me(o===1,65062);const u=t.from[0];u.allDescendants?i=u.collectionId:e=e.child(u.collectionId)}let s=[];t.where&&(s=(function(g){const m=zf(g);return m instanceof Lt&&_f(m)?m.getFilters():[m]})(t.where));let r=[];t.orderBy&&(r=(function(g){return g.map((m=>(function(E){return new zi(Ao(E.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(m)))})(t.orderBy));let l=null;t.limit&&(l=(function(g){let m;return m=typeof g=="object"?g.value:g,$r(m)?null:m})(t.limit));let c=null;t.startAt&&(c=(function(g){const m=!!g.before,v=g.values||[];return new or(v,m)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){const m=!g.before,v=g.values||[];return new or(v,m)})(t.endAt)),__(e,i,r,s,l,"F",c,d)}function ik(n,e){const t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Y(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function zf(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const o=Ao(t.unaryFilter.field);return Le.create(o,"==",{doubleValue:NaN});case"IS_NULL":const i=Ao(t.unaryFilter.field);return Le.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=Ao(t.unaryFilter.field);return Le.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const r=Ao(t.unaryFilter.field);return Le.create(r,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Y(61313);default:return Y(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Le.create(Ao(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Y(58110);default:return Y(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Lt.create(t.compositeFilter.filters.map((o=>zf(o))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return Y(1026)}})(t.compositeFilter.op))})(n):Y(30097,{filter:n})}function sk(n){return G_[n]}function rk(n){return W_[n]}function ak(n){return K_[n]}function Io(n){return{fieldPath:n.canonicalString()}}function Ao(n){return Ge.fromServerFormat(n.fieldPath)}function Gf(n){return n instanceof Le?(function(t){if(t.op==="=="){if(xu(t.value))return{unaryFilter:{field:Io(t.field),op:"IS_NAN"}};if(Su(t.value))return{unaryFilter:{field:Io(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(xu(t.value))return{unaryFilter:{field:Io(t.field),op:"IS_NOT_NAN"}};if(Su(t.value))return{unaryFilter:{field:Io(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Io(t.field),op:rk(t.op),value:t.value}}})(n):n instanceof Lt?(function(t){const o=t.getFilters().map((i=>Gf(i)));return o.length===1?o[0]:{compositeFilter:{op:ak(t.op),filters:o}}})(n):Y(54877,{filter:n})}function lk(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Wf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}class Tn{constructor(e,t,o,i,s=ee.min(),r=ee.min(),l=Ke.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=o,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=r,this.resumeToken=l,this.expectedCount=c}withSequenceNumber(e){return new Tn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Tn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}class ck{constructor(e){this.yt=e}}function dk(n){const e=ok({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?hl(e,e.limit,"L"):e}class uk{constructor(){this.Cn=new hk}addToCollectionParentIndex(e,t){return this.Cn.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(Mn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(Mn.min())}updateCollectionGroup(e,t,o){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class hk{constructor(){this.index={}}add(e){const t=e.lastSegment(),o=e.popLast(),i=this.index[t]||new qe(Ce.comparator),s=!i.has(o);return this.index[t]=i.add(o),s}has(e){const t=e.lastSegment(),o=e.popLast(),i=this.index[t];return i&&i.has(o)}getEntries(e){return(this.index[e]||new qe(Ce.comparator)).toArray()}}const Hu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Kf=41943040;class ut{static withCacheSize(e){return new ut(e,ut.DEFAULT_COLLECTION_PERCENTILE,ut.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,o){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=o}}ut.DEFAULT_COLLECTION_PERCENTILE=10,ut.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ut.DEFAULT=new ut(Kf,ut.DEFAULT_COLLECTION_PERCENTILE,ut.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ut.DISABLED=new ut(-1,0,0);class Ho{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Ho(0)}static cr(){return new Ho(-1)}}const ju="LruGarbageCollector",gk=1048576;function zu([n,e],[t,o]){const i=ae(n,t);return i===0?ae(e,o):i}class fk{constructor(e){this.Ir=e,this.buffer=new qe(zu),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const o=this.buffer.last();zu(t,o)<0&&(this.buffer=this.buffer.delete(o).add(t))}}get maxValue(){return this.buffer.last()[0]}}class mk{constructor(e,t,o){this.garbageCollector=e,this.asyncQueue=t,this.localStore=o,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){q(ju,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Zo(t)?q(ju,"Ignoring IndexedDB error during garbage collection: ",t):await Jo(t)}await this.Vr(3e5)}))}}class pk{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((o=>Math.floor(t/100*o)))}nthSequenceNumber(e,t){if(t===0)return L.resolve(Br.ce);const o=new fk(t);return this.mr.forEachTarget(e,(i=>o.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>o.Ar(i))))).next((()=>o.maxValue))}removeTargets(e,t,o){return this.mr.removeTargets(e,t,o)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(q("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(Hu)):this.getCacheSize(e).next((o=>o<this.params.cacheSizeCollectionThreshold?(q("LruGarbageCollector",`Garbage collection skipped; Cache size ${o} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Hu):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let o,i,s,r,l,c,d;const u=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,r=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(o=g,l=Date.now(),this.removeTargets(e,o,t)))).next((g=>(s=g,c=Date.now(),this.removeOrphanedDocuments(e,o)))).next((g=>(d=Date.now(),Eo()<=re.DEBUG&&q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${r-u}ms
	Determined least recently used ${i} in `+(l-r)+`ms
	Removed ${s} targets in `+(c-l)+`ms
	Removed ${g} documents in `+(d-c)+`ms
Total Duration: ${d-u}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:g}))))}}function yk(n,e){return new pk(n,e)}class vk{constructor(){this.changes=new mo((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,et.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const o=this.changes.get(t);return o!==void 0?L.resolve(o):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}class wk{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}class bk{constructor(e,t,o,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=o,this.indexManager=i}getDocument(e,t){let o=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(o=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(o!==null&&Di(o.mutation,i,wt.empty(),we.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((o=>this.getLocalViewOfDocuments(e,o,le()).next((()=>o))))}getLocalViewOfDocuments(e,t,o=le()){const i=Zn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,o).next((s=>{let r=Ci();return s.forEach(((l,c)=>{r=r.insert(l,c.overlayedDocument)})),r}))))}getOverlayedDocuments(e,t){const o=Zn();return this.populateOverlays(e,o,t).next((()=>this.computeViews(e,t,o,le())))}populateOverlays(e,t,o){const i=[];return o.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((r,l)=>{t.set(r,l)}))}))}computeViews(e,t,o,i){let s=cn();const r=Pi(),l=(function(){return Pi()})();return t.forEach(((c,d)=>{const u=o.get(d.key);i.has(d.key)&&(u===void 0||u.mutation instanceof Un)?s=s.insert(d.key,d):u!==void 0?(r.set(d.key,u.mutation.getFieldMask()),Di(u.mutation,d,u.mutation.getFieldMask(),we.now())):r.set(d.key,wt.empty())})),this.recalculateAndSaveOverlays(e,s).next((c=>(c.forEach(((d,u)=>r.set(d,u))),t.forEach(((d,u)=>l.set(d,new wk(u,r.get(d)??null)))),l)))}recalculateAndSaveOverlays(e,t){const o=Pi();let i=new Ie(((r,l)=>r-l)),s=le();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((r=>{for(const l of r)l.keys().forEach((c=>{const d=t.get(c);if(d===null)return;let u=o.get(c)||wt.empty();u=l.applyToLocalView(d,u),o.set(c,u);const g=(i.get(l.batchId)||le()).add(c);i=i.insert(l.batchId,g)}))})).next((()=>{const r=[],l=i.getReverseIterator();for(;l.hasNext();){const c=l.getNext(),d=c.key,u=c.value,g=Rf();u.forEach((m=>{if(!s.has(m)){const v=Of(t.get(m),o.get(m));v!==null&&g.set(m,v),s=s.add(m)}})),r.push(this.documentOverlayCache.saveOverlays(e,d,g))}return L.waitFor(r)})).next((()=>o))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((o=>this.recalculateAndSaveOverlays(e,o)))}getDocumentsMatchingQuery(e,t,o,i){return(function(r){return z.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Tf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,o,i):this.getDocumentsMatchingCollectionQuery(e,t,o,i)}getNextDocuments(e,t,o,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,o,i).next((s=>{const r=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,o.largestBatchId,i-s.size):L.resolve(Zn());let l=qi,c=s;return r.next((d=>L.forEach(d,((u,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),s.get(u)?L.resolve():this.remoteDocumentCache.getEntry(e,u).next((m=>{c=c.insert(u,m)}))))).next((()=>this.populateOverlays(e,d,s))).next((()=>this.computeViews(e,c,d,le()))).next((u=>({batchId:l,changes:xf(u)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new z(t)).next((o=>{let i=Ci();return o.isFoundDocument()&&(i=i.insert(o.key,o)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,o,i){const s=t.collectionGroup;let r=Ci();return this.indexManager.getCollectionParents(e,s).next((l=>L.forEach(l,(c=>{const d=(function(g,m){return new ei(m,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,c.child(s));return this.getDocumentsMatchingCollectionQuery(e,d,o,i).next((u=>{u.forEach(((g,m)=>{r=r.insert(g,m)}))}))})).next((()=>r))))}getDocumentsMatchingCollectionQuery(e,t,o,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,o.largestBatchId).next((r=>(s=r,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,o,s,i)))).next((r=>{s.forEach(((c,d)=>{const u=d.getKey();r.get(u)===null&&(r=r.insert(u,et.newInvalidDocument(u)))}));let l=Ci();return r.forEach(((c,d)=>{const u=s.get(c);u!==void 0&&Di(u.mutation,d,wt.empty(),we.now()),Ur(t,d)&&(l=l.insert(c,d))})),l}))}}class _k{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return L.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Ut(i.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:dk(i.bundledQuery),readTime:Ut(i.readTime)}})(t)),L.resolve()}}class kk{constructor(){this.overlays=new Ie(z.comparator),this.qr=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const o=Zn();return L.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&o.set(i,s)})))).next((()=>o))}saveOverlays(e,t,o){return o.forEach(((i,s)=>{this.St(e,t,s)})),L.resolve()}removeOverlaysForBatchId(e,t,o){const i=this.qr.get(o);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(o)),L.resolve()}getOverlaysForCollection(e,t,o){const i=Zn(),s=t.length+1,r=new z(t.child("")),l=this.overlays.getIteratorFrom(r);for(;l.hasNext();){const c=l.getNext().value,d=c.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===s&&c.largestBatchId>o&&i.set(c.getKey(),c)}return L.resolve(i)}getOverlaysForCollectionGroup(e,t,o,i){let s=new Ie(((d,u)=>d-u));const r=this.overlays.getIterator();for(;r.hasNext();){const d=r.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>o){let u=s.get(d.largestBatchId);u===null&&(u=Zn(),s=s.insert(d.largestBatchId,u)),u.set(d.getKey(),d)}}const l=Zn(),c=s.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((d,u)=>l.set(d,u))),!(l.size()>=i)););return L.resolve(l)}St(e,t,o){const i=this.overlays.get(o.key);if(i!==null){const r=this.qr.get(i.largestBatchId).delete(o.key);this.qr.set(i.largestBatchId,r)}this.overlays=this.overlays.insert(o.key,new V_(t,o));let s=this.qr.get(t);s===void 0&&(s=le(),this.qr.set(t,s)),this.qr.set(t,s.add(o.key))}}class Ck{constructor(){this.sessionToken=Ke.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}class oc{constructor(){this.Qr=new qe(ze.$r),this.Ur=new qe(ze.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const o=new ze(e,t);this.Qr=this.Qr.add(o),this.Ur=this.Ur.add(o)}Wr(e,t){e.forEach((o=>this.addReference(o,t)))}removeReference(e,t){this.Gr(new ze(e,t))}zr(e,t){e.forEach((o=>this.removeReference(o,t)))}jr(e){const t=new z(new Ce([])),o=new ze(t,e),i=new ze(t,e+1),s=[];return this.Ur.forEachInRange([o,i],(r=>{this.Gr(r),s.push(r.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new z(new Ce([])),o=new ze(t,e),i=new ze(t,e+1);let s=le();return this.Ur.forEachInRange([o,i],(r=>{s=s.add(r.key)})),s}containsKey(e){const t=new ze(e,0),o=this.Qr.firstAfterOrEqual(t);return o!==null&&e.isEqual(o.key)}}class ze{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return z.comparator(e.key,t.key)||ae(e.Yr,t.Yr)}static Kr(e,t){return ae(e.Yr,t.Yr)||z.comparator(e.key,t.key)}}class Ek{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new qe(ze.$r)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,o,i){const s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const r=new F_(s,t,o,i);this.mutationQueue.push(r);for(const l of i)this.Zr=this.Zr.add(new ze(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return L.resolve(r)}lookupMutationBatch(e,t){return L.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const o=t+1,i=this.ei(o),s=i<0?0:i;return L.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?Gl:this.tr-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const o=new ze(t,0),i=new ze(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([o,i],(r=>{const l=this.Xr(r.Yr);s.push(l)})),L.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let o=new qe(ae);return t.forEach((i=>{const s=new ze(i,0),r=new ze(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,r],(l=>{o=o.add(l.Yr)}))})),L.resolve(this.ti(o))}getAllMutationBatchesAffectingQuery(e,t){const o=t.path,i=o.length+1;let s=o;z.isDocumentKey(s)||(s=s.child(""));const r=new ze(new z(s),0);let l=new qe(ae);return this.Zr.forEachWhile((c=>{const d=c.key.path;return!!o.isPrefixOf(d)&&(d.length===i&&(l=l.add(c.Yr)),!0)}),r),L.resolve(this.ti(l))}ti(e){const t=[];return e.forEach((o=>{const i=this.Xr(o);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){me(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let o=this.Zr;return L.forEach(t.mutations,(i=>{const s=new ze(i.key,t.batchId);return o=o.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=o}))}ir(e){}containsKey(e,t){const o=new ze(t,0),i=this.Zr.firstAfterOrEqual(o);return L.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}class Tk{constructor(e){this.ri=e,this.docs=(function(){return new Ie(z.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const o=t.key,i=this.docs.get(o),s=i?i.size:0,r=this.ri(t);return this.docs=this.docs.insert(o,{document:t.mutableCopy(),size:r}),this.size+=r-s,this.indexManager.addToCollectionParentIndex(e,o.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const o=this.docs.get(t);return L.resolve(o?o.document.mutableCopy():et.newInvalidDocument(t))}getEntries(e,t){let o=cn();return t.forEach((i=>{const s=this.docs.get(i);o=o.insert(i,s?s.document.mutableCopy():et.newInvalidDocument(i))})),L.resolve(o)}getDocumentsMatchingQuery(e,t,o,i){let s=cn();const r=t.path,l=new z(r.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(l);for(;c.hasNext();){const{key:d,value:{document:u}}=c.getNext();if(!r.isPrefixOf(d.path))break;d.path.length>r.length+1||Z0(J0(u),o)<=0||(i.has(u.key)||Ur(t,u))&&(s=s.insert(u.key,u.mutableCopy()))}return L.resolve(s)}getAllFromCollectionGroup(e,t,o,i){Y(9500)}ii(e,t){return L.forEach(this.docs,(o=>t(o)))}newChangeBuffer(e){return new Ik(this)}getSize(e){return L.resolve(this.size)}}class Ik extends vk{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach(((o,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(o)})),L.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}class Ak{constructor(e){this.persistence=e,this.si=new mo((t=>Yl(t)),Ql),this.lastRemoteSnapshotVersion=ee.min(),this.highestTargetId=0,this.oi=0,this._i=new oc,this.targetCount=0,this.ai=Ho.ur()}forEachTarget(e,t){return this.si.forEach(((o,i)=>t(i))),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,o){return o&&(this.lastRemoteSnapshotVersion=o),t>this.oi&&(this.oi=t),L.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new Ho(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.Pr(t),L.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,o){let i=0;const s=[];return this.si.forEach(((r,l)=>{l.sequenceNumber<=t&&o.get(l.targetId)===null&&(this.si.delete(r),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)})),L.waitFor(s).next((()=>i))}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const o=this.si.get(t)||null;return L.resolve(o)}addMatchingKeys(e,t,o){return this._i.Wr(t,o),L.resolve()}removeMatchingKeys(e,t,o){this._i.zr(t,o);const i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((r=>{s.push(i.markPotentiallyOrphaned(e,r))})),L.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const o=this._i.Hr(t);return L.resolve(o)}containsKey(e,t){return L.resolve(this._i.containsKey(t))}}class Yf{constructor(e,t){this.ui={},this.overlays={},this.ci=new Br(0),this.li=!1,this.li=!0,this.hi=new Ck,this.referenceDelegate=e(this),this.Pi=new Ak(this),this.indexManager=new uk,this.remoteDocumentCache=(function(i){return new Tk(i)})((o=>this.referenceDelegate.Ti(o))),this.serializer=new ck(t),this.Ii=new _k(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new kk,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let o=this.ui[e.toKey()];return o||(o=new Ek(t,this.referenceDelegate),this.ui[e.toKey()]=o),o}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,o){q("MemoryPersistence","Starting transaction:",e);const i=new Sk(this.ci.next());return this.referenceDelegate.Ei(),o(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return L.or(Object.values(this.ui).map((o=>()=>o.containsKey(e,t))))}}class Sk extends t_{constructor(e){super(),this.currentSequenceNumber=e}}class ic{constructor(e){this.persistence=e,this.Ri=new oc,this.Vi=null}static mi(e){return new ic(e)}get fi(){if(this.Vi)return this.Vi;throw Y(60996)}addReference(e,t,o){return this.Ri.addReference(o,t),this.fi.delete(o.toString()),L.resolve()}removeReference(e,t,o){return this.Ri.removeReference(o,t),this.fi.add(o.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),L.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));const o=this.persistence.getTargetCache();return o.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>o.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.fi,(o=>{const i=z.fromPath(o);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ee.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((o=>{o?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return L.or([()=>L.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class rr{constructor(e,t){this.persistence=e,this.pi=new mo((o=>i_(o.path)),((o,i)=>o.isEqual(i))),this.garbageCollector=yk(this,t)}static mi(e,t){return new rr(e,t)}Ei(){}di(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((o=>t.next((i=>o+i))))}wr(e){let t=0;return this.pr(e,(o=>{t++})).next((()=>t))}pr(e,t){return L.forEach(this.pi,((o,i)=>this.br(e,o,i).next((s=>s?L.resolve():t(i)))))}removeTargets(e,t,o){return this.persistence.getTargetCache().removeTargets(e,t,o)}removeOrphanedDocuments(e,t){let o=0;const i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(r=>this.br(e,r,t).next((l=>{l||(o++,s.removeEntry(r,ee.min()))})))).next((()=>s.apply(e))).next((()=>o))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){const o=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,o)}addReference(e,t,o){return this.pi.set(o,e.currentSequenceNumber),L.resolve()}removeReference(e,t,o){return this.pi.set(o,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),L.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Vs(e.data.value)),t}br(e,t,o){return L.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const i=this.pi.get(t);return L.resolve(i!==void 0&&i>o)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}class sc{constructor(e,t,o,i){this.targetId=e,this.fromCache=t,this.Es=o,this.ds=i}static As(e,t){let o=le(),i=le();for(const s of t.docChanges)switch(s.type){case 0:o=o.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new sc(e,t.fromCache,o,i)}}class xk{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}class Rk{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Zv()?8:n_(ot())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,o,i){const s={result:null};return this.ys(e,t).next((r=>{s.result=r})).next((()=>{if(!s.result)return this.ws(e,t,i,o).next((r=>{s.result=r}))})).next((()=>{if(s.result)return;const r=new xk;return this.Ss(e,t,r).next((l=>{if(s.result=l,this.Vs)return this.bs(e,t,r,l.size)}))})).next((()=>s.result))}bs(e,t,o,i){return o.documentReadCount<this.fs?(Eo()<=re.DEBUG&&q("QueryEngine","SDK will not create cache indexes for query:",To(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),L.resolve()):(Eo()<=re.DEBUG&&q("QueryEngine","Query:",To(t),"scans",o.documentReadCount,"local documents and returns",i,"documents as results."),o.documentReadCount>this.gs*i?(Eo()<=re.DEBUG&&q("QueryEngine","The SDK decides to create cache indexes for query:",To(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Vt(t))):L.resolve())}ys(e,t){if(Mu(t))return L.resolve(null);let o=Vt(t);return this.indexManager.getIndexType(e,o).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=hl(t,null,"F"),o=Vt(t)),this.indexManager.getDocumentsMatchingTarget(e,o).next((s=>{const r=le(...s);return this.ps.getDocuments(e,r).next((l=>this.indexManager.getMinOffset(e,o).next((c=>{const d=this.Ds(t,l);return this.Cs(t,d,r,c.readTime)?this.ys(e,hl(t,null,"F")):this.vs(e,d,t,c)}))))})))))}ws(e,t,o,i){return Mu(t)||i.isEqual(ee.min())?L.resolve(null):this.ps.getDocuments(e,o).next((s=>{const r=this.Ds(t,s);return this.Cs(t,r,o,i)?L.resolve(null):(Eo()<=re.DEBUG&&q("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),To(t)),this.vs(e,r,t,X0(i,qi)).next((l=>l)))}))}Ds(e,t){let o=new qe(Af(e));return t.forEach(((i,s)=>{Ur(e,s)&&(o=o.add(s))})),o}Cs(e,t,o,i){if(e.limit===null)return!1;if(o.size!==t.size)return!0;const s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,o){return Eo()<=re.DEBUG&&q("QueryEngine","Using full collection scan to execute query:",To(t)),this.ps.getDocumentsMatchingQuery(e,t,Mn.min(),o)}vs(e,t,o,i){return this.ps.getDocumentsMatchingQuery(e,o,i).next((s=>(t.forEach((r=>{s=s.insert(r.key,r)})),s)))}}const rc="LocalStore",Pk=3e8;class Dk{constructor(e,t,o,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Ie(ae),this.xs=new mo((s=>Yl(s)),Ql),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(o)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new bk(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}}function Mk(n,e,t,o){return new Dk(n,e,t,o)}async function Qf(n,e){const t=te(n);return await t.persistence.runTransaction("Handle user change","readonly",(o=>{let i;return t.mutationQueue.getAllMutationBatches(o).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(o)))).next((s=>{const r=[],l=[];let c=le();for(const d of i){r.push(d.batchId);for(const u of d.mutations)c=c.add(u.key)}for(const d of s){l.push(d.batchId);for(const u of d.mutations)c=c.add(u.key)}return t.localDocuments.getDocuments(o,c).next((d=>({Ls:d,removedBatchIds:r,addedBatchIds:l})))}))}))}function Nk(n,e){const t=te(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(o=>{const i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(l,c,d,u){const g=d.batch,m=g.keys();let v=L.resolve();return m.forEach((E=>{v=v.next((()=>u.getEntry(c,E))).next((k=>{const x=d.docVersions.get(E);me(x!==null,48541),k.version.compareTo(x)<0&&(g.applyToRemoteDocument(k,d),k.isValidDocument()&&(k.setReadTime(d.commitVersion),u.addEntry(k)))}))})),v.next((()=>l.mutationQueue.removeMutationBatch(c,g)))})(t,o,e,s).next((()=>s.apply(o))).next((()=>t.mutationQueue.performConsistencyCheck(o))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(o,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(o,(function(l){let c=le();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(c=c.add(l.batch.mutations[d].key));return c})(e)))).next((()=>t.localDocuments.getDocuments(o,i)))}))}function Xf(n){const e=te(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function Lk(n,e){const t=te(n),o=e.snapshotVersion;let i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{const r=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;const l=[];e.targetChanges.forEach(((u,g)=>{const m=i.get(g);if(!m)return;l.push(t.Pi.removeMatchingKeys(s,u.removedDocuments,g).next((()=>t.Pi.addMatchingKeys(s,u.addedDocuments,g))));let v=m.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(g)!==null?v=v.withResumeToken(Ke.EMPTY_BYTE_STRING,ee.min()).withLastLimboFreeSnapshotVersion(ee.min()):u.resumeToken.approximateByteSize()>0&&(v=v.withResumeToken(u.resumeToken,o)),i=i.insert(g,v),(function(k,x,P){return k.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=Pk?!0:P.addedDocuments.size+P.modifiedDocuments.size+P.removedDocuments.size>0})(m,v,u)&&l.push(t.Pi.updateTargetData(s,v))}));let c=cn(),d=le();if(e.documentUpdates.forEach((u=>{e.resolvedLimboDocuments.has(u)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(s,u))})),l.push(Ok(s,r,e.documentUpdates).next((u=>{c=u.ks,d=u.qs}))),!o.isEqual(ee.min())){const u=t.Pi.getLastRemoteSnapshotVersion(s).next((g=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,o)));l.push(u)}return L.waitFor(l).next((()=>r.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,c,d))).next((()=>c))})).then((s=>(t.Ms=i,s)))}function Ok(n,e,t){let o=le(),i=le();return t.forEach((s=>o=o.add(s))),e.getEntries(n,o).next((s=>{let r=cn();return t.forEach(((l,c)=>{const d=s.get(l);c.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(l)),c.isNoDocument()&&c.version.isEqual(ee.min())?(e.removeEntry(l,c.readTime),r=r.insert(l,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),r=r.insert(l,c)):q(rc,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",c.version)})),{ks:r,qs:i}}))}function Bk(n,e){const t=te(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(o=>(e===void 0&&(e=Gl),t.mutationQueue.getNextMutationBatchAfterBatchId(o,e))))}function $k(n,e){const t=te(n);return t.persistence.runTransaction("Allocate target","readwrite",(o=>{let i;return t.Pi.getTargetData(o,e).next((s=>s?(i=s,L.resolve(i)):t.Pi.allocateTargetId(o).next((r=>(i=new Tn(e,r,"TargetPurposeListen",o.currentSequenceNumber),t.Pi.addTargetData(o,i).next((()=>i)))))))})).then((o=>{const i=t.Ms.get(o.targetId);return(i===null||o.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(o.targetId,o),t.xs.set(e,o.targetId)),o}))}async function yl(n,e,t){const o=te(n),i=o.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await o.persistence.runTransaction("Release target",s,(r=>o.persistence.referenceDelegate.removeTarget(r,i)))}catch(r){if(!Zo(r))throw r;q(rc,`Failed to update sequence numbers for target ${e}: ${r}`)}o.Ms=o.Ms.remove(e),o.xs.delete(i.target)}function Gu(n,e,t){const o=te(n);let i=ee.min(),s=le();return o.persistence.runTransaction("Execute query","readwrite",(r=>(function(c,d,u){const g=te(c),m=g.xs.get(u);return m!==void 0?L.resolve(g.Ms.get(m)):g.Pi.getTargetData(d,u)})(o,r,Vt(e)).next((l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,o.Pi.getMatchingKeysForTargetId(r,l.targetId).next((c=>{s=c}))})).next((()=>o.Fs.getDocumentsMatchingQuery(r,e,t?i:ee.min(),t?s:le()))).next((l=>(Fk(o,C_(e),l),{documents:l,Qs:s})))))}function Fk(n,e,t){let o=n.Os.get(e)||ee.min();t.forEach(((i,s)=>{s.readTime.compareTo(o)>0&&(o=s.readTime)})),n.Os.set(e,o)}class Wu{constructor(){this.activeTargetIds=x_()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Vk{constructor(){this.Mo=new Wu,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,o){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,o){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Wu,Promise.resolve()}handleUserChange(e,t,o){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}class Uk{Oo(e){}shutdown(){}}const Ku="ConnectivityMonitor";class Yu{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){q(Ku,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){q(Ku,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}let Ds=null;function vl(){return Ds===null?Ds=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ds++,"0x"+Ds.toString(16)}const Va="RestConnection",qk={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Hk{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",o=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${o}/databases/${i}`,this.Wo=this.databaseId.database===tr?`project_id=${o}`:`project_id=${o}&database_id=${i}`}Go(e,t,o,i,s){const r=vl(),l=this.zo(e,t.toUriEncodedString());q(Va,`Sending RPC '${e}' ${r}:`,l,o);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,i,s);const{host:d}=new URL(l),u=zt(d);return this.Jo(e,l,c,o,u).then((g=>(q(Va,`Received RPC '${e}' ${r}: `,g),g)),(g=>{throw ao(Va,`RPC '${e}' ${r} failed with error: `,g,"url: ",l,"request:",o),g}))}Ho(e,t,o,i,s,r){return this.Go(e,t,o,i,s)}jo(e,t,o){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Xo})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),o&&o.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){const o=qk[e];return`${this.Uo}/v1/${t}:${o}`}terminate(){}}class jk{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}const Je="WebChannelConnection";class zk extends Hk{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,o,i,s){const r=vl();return new Promise(((l,c)=>{const d=new Xg;d.setWithCredentials(!0),d.listenOnce(Jg.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Fs.NO_ERROR:const g=d.getResponseJson();q(Je,`XHR for RPC '${e}' ${r} received:`,JSON.stringify(g)),l(g);break;case Fs.TIMEOUT:q(Je,`RPC '${e}' ${r} timed out`),c(new U(N.DEADLINE_EXCEEDED,"Request time out"));break;case Fs.HTTP_ERROR:const m=d.getStatus();if(q(Je,`RPC '${e}' ${r} failed with status:`,m,"response text:",d.getResponseText()),m>0){let v=d.getResponseJson();Array.isArray(v)&&(v=v[0]);const E=v?.error;if(E&&E.status&&E.message){const k=(function(P){const O=P.toLowerCase().replace(/_/g,"-");return Object.values(N).indexOf(O)>=0?O:N.UNKNOWN})(E.status);c(new U(k,E.message))}else c(new U(N.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new U(N.UNAVAILABLE,"Connection failed."));break;default:Y(9055,{l_:e,streamId:r,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{q(Je,`RPC '${e}' ${r} completed.`)}}));const u=JSON.stringify(i);q(Je,`RPC '${e}' ${r} sending request:`,i),d.send(t,"POST",u,o,15)}))}T_(e,t,o){const i=vl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],r=tf(),l=ef(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,t,o),c.encodeInitMessageHeaders=!0;const u=s.join("");q(Je,`Creating RPC '${e}' stream ${i}: ${u}`,c);const g=r.createWebChannel(u,c);this.I_(g);let m=!1,v=!1;const E=new jk({Yo:x=>{v?q(Je,`Not sending because RPC '${e}' stream ${i} is closed:`,x):(m||(q(Je,`Opening RPC '${e}' stream ${i} transport.`),g.open(),m=!0),q(Je,`RPC '${e}' stream ${i} sending:`,x),g.send(x))},Zo:()=>g.close()}),k=(x,P,O)=>{x.listen(P,(B=>{try{O(B)}catch(j){setTimeout((()=>{throw j}),0)}}))};return k(g,ki.EventType.OPEN,(()=>{v||(q(Je,`RPC '${e}' stream ${i} transport opened.`),E.o_())})),k(g,ki.EventType.CLOSE,(()=>{v||(v=!0,q(Je,`RPC '${e}' stream ${i} transport closed`),E.a_(),this.E_(g))})),k(g,ki.EventType.ERROR,(x=>{v||(v=!0,ao(Je,`RPC '${e}' stream ${i} transport errored. Name:`,x.name,"Message:",x.message),E.a_(new U(N.UNAVAILABLE,"The operation could not be completed")))})),k(g,ki.EventType.MESSAGE,(x=>{if(!v){const P=x.data[0];me(!!P,16349);const O=P,B=O?.error||O[0]?.error;if(B){q(Je,`RPC '${e}' stream ${i} received error:`,B);const j=B.status;let V=(function(b){const T=Ne[b];if(T!==void 0)return $f(T)})(j),$=B.message;V===void 0&&(V=N.INTERNAL,$="Unknown error status: "+j+" with message "+B.message),v=!0,E.a_(new U(V,$)),g.close()}else q(Je,`RPC '${e}' stream ${i} received:`,P),E.u_(P)}})),k(l,Zg.STAT_EVENT,(x=>{x.stat===sl.PROXY?q(Je,`RPC '${e}' stream ${i} detected buffering proxy`):x.stat===sl.NOPROXY&&q(Je,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{E.__()}),0),E}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}}function Ua(){return typeof document<"u"?document:null}function zr(n){return new Y_(n,!0)}class Jf{constructor(e,t,o=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=o,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const t=Math.floor(this.V_+this.y_()),o=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-o);i>0&&q("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${o} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}const Qu="PersistentStream";class Zf{constructor(e,t,o,i,s,r,l,c){this.Mi=e,this.S_=o,this.b_=i,this.connection=s,this.authCredentialsProvider=r,this.appCheckCredentialsProvider=l,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Jf(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===N.RESOURCE_EXHAUSTED?(ln(t.toString()),ln("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===N.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([o,i])=>{this.D_===t&&this.G_(o,i)}),(o=>{e((()=>{const i=new U(N.UNKNOWN,"Fetching auth token failed: "+o.message);return this.z_(i)}))}))}G_(e,t){const o=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{o((()=>this.listener.Xo()))})),this.stream.t_((()=>{o((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{o((()=>this.z_(i)))})),this.stream.onMessage((i=>{o((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return q(Qu,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(q(Qu,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Gk extends Zf{constructor(e,t,o,i,s,r){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,o,i,r),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=J_(this.serializer,e),o=(function(s){if(!("targetChange"in s))return ee.min();const r=s.targetChange;return r.targetIds&&r.targetIds.length?ee.min():r.readTime?Ut(r.readTime):ee.min()})(e);return this.listener.H_(t,o)}Y_(e){const t={};t.database=pl(this.serializer),t.addTarget=(function(s,r){let l;const c=r.target;if(l=dl(c)?{documents:tk(s,c)}:{query:nk(s,c).ft},l.targetId=r.targetId,r.resumeToken.approximateByteSize()>0){l.resumeToken=Uf(s,r.resumeToken);const d=gl(s,r.expectedCount);d!==null&&(l.expectedCount=d)}else if(r.snapshotVersion.compareTo(ee.min())>0){l.readTime=sr(s,r.snapshotVersion.toTimestamp());const d=gl(s,r.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const o=ik(this.serializer,e);o&&(t.labels=o),this.q_(t)}Z_(e){const t={};t.database=pl(this.serializer),t.removeTarget=e,this.q_(t)}}class Wk extends Zf{constructor(e,t,o,i,s,r){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,o,i,r),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return me(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,me(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){me(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=ek(e.writeResults,e.commitTime),o=Ut(e.commitTime);return this.listener.na(o,t)}ra(){const e={};e.database=pl(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map((o=>Z_(this.serializer,o)))};this.q_(t)}}class Kk{}class Yk extends Kk{constructor(e,t,o,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=o,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new U(N.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,o,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,r])=>this.connection.Go(e,fl(t,o),i,s,r))).catch((s=>{throw s.name==="FirebaseError"?(s.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new U(N.UNKNOWN,s.toString())}))}Ho(e,t,o,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,l])=>this.connection.Ho(e,fl(t,o),i,r,l,s))).catch((r=>{throw r.name==="FirebaseError"?(r.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new U(N.UNKNOWN,r.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}}class Qk{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(ln(t),this.aa=!1):q("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}const lo="RemoteStore";class Xk{constructor(e,t,o,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=o,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((r=>{o.enqueueAndForget((async()=>{po(this)&&(q(lo,"Restarting streams for network reachability change."),await(async function(c){const d=te(c);d.Ea.add(4),await ns(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Gr(d)})(this))}))})),this.Ra=new Qk(o,i)}}async function Gr(n){if(po(n))for(const e of n.da)await e(!0)}async function ns(n){for(const e of n.da)await e(!1)}function em(n,e){const t=te(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),dc(t)?cc(t):ti(t).O_()&&lc(t,e))}function ac(n,e){const t=te(n),o=ti(t);t.Ia.delete(e),o.O_()&&tm(t,e),t.Ia.size===0&&(o.O_()?o.L_():po(t)&&t.Ra.set("Unknown"))}function lc(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ee.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ti(n).Y_(e)}function tm(n,e){n.Va.Ue(e),ti(n).Z_(e)}function cc(n){n.Va=new z_({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),ti(n).start(),n.Ra.ua()}function dc(n){return po(n)&&!ti(n).x_()&&n.Ia.size>0}function po(n){return te(n).Ea.size===0}function nm(n){n.Va=void 0}async function Jk(n){n.Ra.set("Online")}async function Zk(n){n.Ia.forEach(((e,t)=>{lc(n,e)}))}async function eC(n,e){nm(n),dc(n)?(n.Ra.ha(e),cc(n)):n.Ra.set("Unknown")}async function tC(n,e,t){if(n.Ra.set("Online"),e instanceof Vf&&e.state===2&&e.cause)try{await(async function(i,s){const r=s.cause;for(const l of s.targetIds)i.Ia.has(l)&&(await i.remoteSyncer.rejectListen(l,r),i.Ia.delete(l),i.Va.removeTarget(l))})(n,e)}catch(o){q(lo,"Failed to remove targets %s: %s ",e.targetIds.join(","),o),await ar(n,o)}else if(e instanceof Hs?n.Va.Ze(e):e instanceof Ff?n.Va.st(e):n.Va.tt(e),!t.isEqual(ee.min()))try{const o=await Xf(n.localStore);t.compareTo(o)>=0&&await(function(s,r){const l=s.Va.Tt(r);return l.targetChanges.forEach(((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const u=s.Ia.get(d);u&&s.Ia.set(d,u.withResumeToken(c.resumeToken,r))}})),l.targetMismatches.forEach(((c,d)=>{const u=s.Ia.get(c);if(!u)return;s.Ia.set(c,u.withResumeToken(Ke.EMPTY_BYTE_STRING,u.snapshotVersion)),tm(s,c);const g=new Tn(u.target,c,d,u.sequenceNumber);lc(s,g)})),s.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(o){q(lo,"Failed to raise snapshot:",o),await ar(n,o)}}async function ar(n,e,t){if(!Zo(e))throw e;n.Ea.add(1),await ns(n),n.Ra.set("Offline"),t||(t=()=>Xf(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{q(lo,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Gr(n)}))}function om(n,e){return e().catch((t=>ar(n,t,e)))}async function Wr(n){const e=te(n),t=Bn(e);let o=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Gl;for(;nC(e);)try{const i=await Bk(e.localStore,o);if(i===null){e.Ta.length===0&&t.L_();break}o=i.batchId,oC(e,i)}catch(i){await ar(e,i)}im(e)&&sm(e)}function nC(n){return po(n)&&n.Ta.length<10}function oC(n,e){n.Ta.push(e);const t=Bn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function im(n){return po(n)&&!Bn(n).x_()&&n.Ta.length>0}function sm(n){Bn(n).start()}async function iC(n){Bn(n).ra()}async function sC(n){const e=Bn(n);for(const t of n.Ta)e.ea(t.mutations)}async function rC(n,e,t){const o=n.Ta.shift(),i=ec.from(o,e,t);await om(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Wr(n)}async function aC(n,e){e&&Bn(n).X_&&await(async function(o,i){if((function(r){return q_(r)&&r!==N.ABORTED})(i.code)){const s=o.Ta.shift();Bn(o).B_(),await om(o,(()=>o.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Wr(o)}})(n,e),im(n)&&sm(n)}async function Xu(n,e){const t=te(n);t.asyncQueue.verifyOperationInProgress(),q(lo,"RemoteStore received new credentials");const o=po(t);t.Ea.add(3),await ns(t),o&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Gr(t)}async function lC(n,e){const t=te(n);e?(t.Ea.delete(2),await Gr(t)):e||(t.Ea.add(2),await ns(t),t.Ra.set("Unknown"))}function ti(n){return n.ma||(n.ma=(function(t,o,i){const s=te(t);return s.sa(),new Gk(o,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:Jk.bind(null,n),t_:Zk.bind(null,n),r_:eC.bind(null,n),H_:tC.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),dc(n)?cc(n):n.Ra.set("Unknown")):(await n.ma.stop(),nm(n))}))),n.ma}function Bn(n){return n.fa||(n.fa=(function(t,o,i){const s=te(t);return s.sa(),new Wk(o,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:iC.bind(null,n),r_:aC.bind(null,n),ta:sC.bind(null,n),na:rC.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Wr(n)):(await n.fa.stop(),n.Ta.length>0&&(q(lo,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}class uc{constructor(e,t,o,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=o,this.op=i,this.removalCallback=s,this.deferred=new nn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((r=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,o,i,s){const r=Date.now()+o,l=new uc(e,t,r,i,s);return l.start(o),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(N.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function hc(n,e){if(ln("AsyncQueue",`${e}: ${n}`),Zo(n))return new U(N.UNAVAILABLE,`${e}: ${n}`);throw n}class Do{static emptySet(e){return new Do(e.comparator)}constructor(e){this.comparator=e?(t,o)=>e(t,o)||z.comparator(t.key,o.key):(t,o)=>z.comparator(t.key,o.key),this.keyedMap=Ci(),this.sortedSet=new Ie(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,o)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Do)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),o=e.sortedSet.getIterator();for(;t.hasNext();){const i=t.getNext().key,s=o.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const o=new Do;return o.comparator=this.comparator,o.keyedMap=e,o.sortedSet=t,o}}class Ju{constructor(){this.ga=new Ie(z.comparator)}track(e){const t=e.doc.key,o=this.ga.get(t);o?e.type!==0&&o.type===3?this.ga=this.ga.insert(t,e):e.type===3&&o.type!==1?this.ga=this.ga.insert(t,{type:o.type,doc:e.doc}):e.type===2&&o.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&o.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&o.type===0?this.ga=this.ga.remove(t):e.type===1&&o.type===2?this.ga=this.ga.insert(t,{type:1,doc:o.doc}):e.type===0&&o.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):Y(63341,{Rt:e,pa:o}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal(((t,o)=>{e.push(o)})),e}}class jo{constructor(e,t,o,i,s,r,l,c,d){this.query=e,this.docs=t,this.oldDocs=o,this.docChanges=i,this.mutatedKeys=s,this.fromCache=r,this.syncStateChanged=l,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,t,o,i,s){const r=[];return t.forEach((l=>{r.push({type:0,doc:l})})),new jo(e,t,Do.emptySet(t),r,o,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Vr(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,o=e.docChanges;if(t.length!==o.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==o[i].type||!t[i].doc.isEqual(o[i].doc))return!1;return!0}}class cC{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}}class dC{constructor(){this.queries=Zu(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,o){const i=te(t),s=i.queries;i.queries=Zu(),s.forEach(((r,l)=>{for(const c of l.Sa)c.onError(o)}))})(this,new U(N.ABORTED,"Firestore shutting down"))}}function Zu(){return new mo((n=>If(n)),Vr)}async function rm(n,e){const t=te(n);let o=3;const i=e.query;let s=t.queries.get(i);s?!s.ba()&&e.Da()&&(o=2):(s=new cC,o=e.Da()?0:1);try{switch(o){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(r){const l=hc(r,`Initialization of query '${To(e.query)}' failed`);return void e.onError(l)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&gc(t)}async function am(n,e){const t=te(n),o=e.query;let i=3;const s=t.queries.get(o);if(s){const r=s.Sa.indexOf(e);r>=0&&(s.Sa.splice(r,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(o),t.onUnlisten(o,!0);case 1:return t.queries.delete(o),t.onUnlisten(o,!1);case 2:return t.onLastRemoteStoreUnlisten(o);default:return}}function uC(n,e){const t=te(n);let o=!1;for(const i of e){const s=i.query,r=t.queries.get(s);if(r){for(const l of r.Sa)l.Fa(i)&&(o=!0);r.wa=i}}o&&gc(t)}function hC(n,e,t){const o=te(n),i=o.queries.get(e);if(i)for(const s of i.Sa)s.onError(t);o.queries.delete(e)}function gc(n){n.Ca.forEach((e=>{e.next()}))}var wl,eh;(eh=wl||(wl={})).Ma="default",eh.Cache="cache";class lm{constructor(e,t,o){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=o||{}}Fa(e){if(!this.options.includeMetadataChanges){const o=[];for(const i of e.docChanges)i.type!==3&&o.push(i);e=new jo(e.query,e.docs,e.oldDocs,o,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const o=t!=="Offline";return(!this.options.qa||!o)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=jo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==wl.Cache}}class cm{constructor(e){this.key=e}}class dm{constructor(e){this.key=e}}class gC{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=le(),this.mutatedKeys=le(),this.eu=Af(e),this.tu=new Do(this.eu)}get nu(){return this.Ya}ru(e,t){const o=t?t.iu:new Ju,i=t?t.tu:this.tu;let s=t?t.mutatedKeys:this.mutatedKeys,r=i,l=!1;const c=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((u,g)=>{const m=i.get(u),v=Ur(this.query,g)?g:null,E=!!m&&this.mutatedKeys.has(m.key),k=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations);let x=!1;m&&v?m.data.isEqual(v.data)?E!==k&&(o.track({type:3,doc:v}),x=!0):this.su(m,v)||(o.track({type:2,doc:v}),x=!0,(c&&this.eu(v,c)>0||d&&this.eu(v,d)<0)&&(l=!0)):!m&&v?(o.track({type:0,doc:v}),x=!0):m&&!v&&(o.track({type:1,doc:m}),x=!0,(c||d)&&(l=!0)),x&&(v?(r=r.add(v),s=k?s.add(u):s.delete(u)):(r=r.delete(u),s=s.delete(u)))})),this.query.limit!==null)for(;r.size>this.query.limit;){const u=this.query.limitType==="F"?r.last():r.first();r=r.delete(u.key),s=s.delete(u.key),o.track({type:1,doc:u})}return{tu:r,iu:o,Cs:l,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,o,i){const s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const r=e.iu.ya();r.sort(((u,g)=>(function(v,E){const k=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Y(20277,{Rt:x})}};return k(v)-k(E)})(u.type,g.type)||this.eu(u.doc,g.doc))),this.ou(o),i=i??!1;const l=t&&!i?this._u():[],c=this.Xa.size===0&&this.current&&!i?1:0,d=c!==this.Za;return this.Za=c,r.length!==0||d?{snapshot:new jo(this.query,e.tu,s,r,e.mutatedKeys,c===0,d,!1,!!o&&o.resumeToken.approximateByteSize()>0),au:l}:{au:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Ju,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=le(),this.tu.forEach((o=>{this.uu(o.key)&&(this.Xa=this.Xa.add(o.key))}));const t=[];return e.forEach((o=>{this.Xa.has(o)||t.push(new dm(o))})),this.Xa.forEach((o=>{e.has(o)||t.push(new cm(o))})),t}cu(e){this.Ya=e.Qs,this.Xa=le();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return jo.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const fc="SyncEngine";class fC{constructor(e,t,o){this.query=e,this.targetId=t,this.view=o}}class mC{constructor(e){this.key=e,this.hu=!1}}class pC{constructor(e,t,o,i,s,r){this.localStore=e,this.remoteStore=t,this.eventManager=o,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=r,this.Pu={},this.Tu=new mo((l=>If(l)),Vr),this.Iu=new Map,this.Eu=new Set,this.du=new Ie(z.comparator),this.Au=new Map,this.Ru=new oc,this.Vu={},this.mu=new Map,this.fu=Ho.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function yC(n,e,t=!0){const o=pm(n);let i;const s=o.Tu.get(e);return s?(o.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await um(o,e,t,!0),i}async function vC(n,e){const t=pm(n);await um(t,e,!0,!1)}async function um(n,e,t,o){const i=await $k(n.localStore,Vt(e)),s=i.targetId,r=n.sharedClientState.addLocalQueryTarget(s,t);let l;return o&&(l=await wC(n,e,s,r==="current",i.resumeToken)),n.isPrimaryClient&&t&&em(n.remoteStore,i),l}async function wC(n,e,t,o,i){n.pu=(g,m,v)=>(async function(k,x,P,O){let B=x.view.ru(P);B.Cs&&(B=await Gu(k.localStore,x.query,!1).then((({documents:A})=>x.view.ru(A,B))));const j=O&&O.targetChanges.get(x.targetId),V=O&&O.targetMismatches.get(x.targetId)!=null,$=x.view.applyChanges(B,k.isPrimaryClient,j,V);return nh(k,x.targetId,$.au),$.snapshot})(n,g,m,v);const s=await Gu(n.localStore,e,!0),r=new gC(e,s.Qs),l=r.ru(s.documents),c=ts.createSynthesizedTargetChangeForCurrentChange(t,o&&n.onlineState!=="Offline",i),d=r.applyChanges(l,n.isPrimaryClient,c);nh(n,t,d.au);const u=new fC(e,t,r);return n.Tu.set(e,u),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),d.snapshot}async function bC(n,e,t){const o=te(n),i=o.Tu.get(e),s=o.Iu.get(i.targetId);if(s.length>1)return o.Iu.set(i.targetId,s.filter((r=>!Vr(r,e)))),void o.Tu.delete(e);o.isPrimaryClient?(o.sharedClientState.removeLocalQueryTarget(i.targetId),o.sharedClientState.isActiveQueryTarget(i.targetId)||await yl(o.localStore,i.targetId,!1).then((()=>{o.sharedClientState.clearQueryState(i.targetId),t&&ac(o.remoteStore,i.targetId),bl(o,i.targetId)})).catch(Jo)):(bl(o,i.targetId),await yl(o.localStore,i.targetId,!0))}async function _C(n,e){const t=te(n),o=t.Tu.get(e),i=t.Iu.get(o.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(o.targetId),ac(t.remoteStore,o.targetId))}async function kC(n,e,t){const o=xC(n);try{const i=await(function(r,l){const c=te(r),d=we.now(),u=l.reduce(((v,E)=>v.add(E.key)),le());let g,m;return c.persistence.runTransaction("Locally write mutations","readwrite",(v=>{let E=cn(),k=le();return c.Ns.getEntries(v,u).next((x=>{E=x,E.forEach(((P,O)=>{O.isValidDocument()||(k=k.add(P))}))})).next((()=>c.localDocuments.getOverlayedDocuments(v,E))).next((x=>{g=x;const P=[];for(const O of l){const B=B_(O,g.get(O.key).overlayedDocument);B!=null&&P.push(new Un(O.key,B,vf(B.value.mapValue),Et.exists(!0)))}return c.mutationQueue.addMutationBatch(v,d,P,l)})).next((x=>{m=x;const P=x.applyToLocalDocumentSet(g,k);return c.documentOverlayCache.saveOverlays(v,x.batchId,P)}))})).then((()=>({batchId:m.batchId,changes:xf(g)})))})(o.localStore,e);o.sharedClientState.addPendingMutation(i.batchId),(function(r,l,c){let d=r.Vu[r.currentUser.toKey()];d||(d=new Ie(ae)),d=d.insert(l,c),r.Vu[r.currentUser.toKey()]=d})(o,i.batchId,t),await os(o,i.changes),await Wr(o.remoteStore)}catch(i){const s=hc(i,"Failed to persist write");t.reject(s)}}async function hm(n,e){const t=te(n);try{const o=await Lk(t.localStore,e);e.targetChanges.forEach(((i,s)=>{const r=t.Au.get(s);r&&(me(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?r.hu=!0:i.modifiedDocuments.size>0?me(r.hu,14607):i.removedDocuments.size>0&&(me(r.hu,42227),r.hu=!1))})),await os(t,o,e)}catch(o){await Jo(o)}}function th(n,e,t){const o=te(n);if(o.isPrimaryClient&&t===0||!o.isPrimaryClient&&t===1){const i=[];o.Tu.forEach(((s,r)=>{const l=r.view.va(e);l.snapshot&&i.push(l.snapshot)})),(function(r,l){const c=te(r);c.onlineState=l;let d=!1;c.queries.forEach(((u,g)=>{for(const m of g.Sa)m.va(l)&&(d=!0)})),d&&gc(c)})(o.eventManager,e),i.length&&o.Pu.H_(i),o.onlineState=e,o.isPrimaryClient&&o.sharedClientState.setOnlineState(e)}}async function CC(n,e,t){const o=te(n);o.sharedClientState.updateQueryState(e,"rejected",t);const i=o.Au.get(e),s=i&&i.key;if(s){let r=new Ie(z.comparator);r=r.insert(s,et.newNoDocument(s,ee.min()));const l=le().add(s),c=new jr(ee.min(),new Map,new Ie(ae),r,l);await hm(o,c),o.du=o.du.remove(s),o.Au.delete(e),mc(o)}else await yl(o.localStore,e,!1).then((()=>bl(o,e,t))).catch(Jo)}async function EC(n,e){const t=te(n),o=e.batch.batchId;try{const i=await Nk(t.localStore,e);fm(t,o,null),gm(t,o),t.sharedClientState.updateMutationState(o,"acknowledged"),await os(t,i)}catch(i){await Jo(i)}}async function TC(n,e,t){const o=te(n);try{const i=await(function(r,l){const c=te(r);return c.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let u;return c.mutationQueue.lookupMutationBatch(d,l).next((g=>(me(g!==null,37113),u=g.keys(),c.mutationQueue.removeMutationBatch(d,g)))).next((()=>c.mutationQueue.performConsistencyCheck(d))).next((()=>c.documentOverlayCache.removeOverlaysForBatchId(d,u,l))).next((()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,u))).next((()=>c.localDocuments.getDocuments(d,u)))}))})(o.localStore,e);fm(o,e,t),gm(o,e),o.sharedClientState.updateMutationState(e,"rejected",t),await os(o,i)}catch(i){await Jo(i)}}function gm(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function fm(n,e,t){const o=te(n);let i=o.Vu[o.currentUser.toKey()];if(i){const s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),o.Vu[o.currentUser.toKey()]=i}}function bl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const o of n.Iu.get(e))n.Tu.delete(o),t&&n.Pu.yu(o,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((o=>{n.Ru.containsKey(o)||mm(n,o)}))}function mm(n,e){n.Eu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(ac(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),mc(n))}function nh(n,e,t){for(const o of t)o instanceof cm?(n.Ru.addReference(o.key,e),IC(n,o)):o instanceof dm?(q(fc,"Document no longer in limbo: "+o.key),n.Ru.removeReference(o.key,e),n.Ru.containsKey(o.key)||mm(n,o.key)):Y(19791,{wu:o})}function IC(n,e){const t=e.key,o=t.path.canonicalString();n.du.get(t)||n.Eu.has(o)||(q(fc,"New document in limbo: "+t),n.Eu.add(o),mc(n))}function mc(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Eu.values().next().value;n.Eu.delete(e);const t=new z(Ce.fromString(e)),o=n.fu.next();n.Au.set(o,new mC(t)),n.du=n.du.insert(t,o),em(n.remoteStore,new Tn(Vt(Xl(t.path)),o,"TargetPurposeLimboResolution",Br.ce))}}async function os(n,e,t){const o=te(n),i=[],s=[],r=[];o.Tu.isEmpty()||(o.Tu.forEach(((l,c)=>{r.push(o.pu(c,e,t).then((d=>{if((d||t)&&o.isPrimaryClient){const u=d?!d.fromCache:t?.targetChanges.get(c.targetId)?.current;o.sharedClientState.updateQueryState(c.targetId,u?"current":"not-current")}if(d){i.push(d);const u=sc.As(c.targetId,d);s.push(u)}})))})),await Promise.all(r),o.Pu.H_(i),await(async function(c,d){const u=te(c);try{await u.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>L.forEach(d,(m=>L.forEach(m.Es,(v=>u.persistence.referenceDelegate.addReference(g,m.targetId,v))).next((()=>L.forEach(m.ds,(v=>u.persistence.referenceDelegate.removeReference(g,m.targetId,v)))))))))}catch(g){if(!Zo(g))throw g;q(rc,"Failed to update sequence numbers: "+g)}for(const g of d){const m=g.targetId;if(!g.fromCache){const v=u.Ms.get(m),E=v.snapshotVersion,k=v.withLastLimboFreeSnapshotVersion(E);u.Ms=u.Ms.insert(m,k)}}})(o.localStore,s))}async function AC(n,e){const t=te(n);if(!t.currentUser.isEqual(e)){q(fc,"User change. New user:",e.toKey());const o=await Qf(t.localStore,e);t.currentUser=e,(function(s,r){s.mu.forEach((l=>{l.forEach((c=>{c.reject(new U(N.CANCELLED,r))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,o.removedBatchIds,o.addedBatchIds),await os(t,o.Ls)}}function SC(n,e){const t=te(n),o=t.Au.get(e);if(o&&o.hu)return le().add(o.key);{let i=le();const s=t.Iu.get(e);if(!s)return i;for(const r of s){const l=t.Tu.get(r);i=i.unionWith(l.view.nu)}return i}}function pm(n){const e=te(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=hm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=SC.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=CC.bind(null,e),e.Pu.H_=uC.bind(null,e.eventManager),e.Pu.yu=hC.bind(null,e.eventManager),e}function xC(n){const e=te(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=EC.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=TC.bind(null,e),e}class lr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=zr(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return Mk(this.persistence,new Rk,e.initialUser,this.serializer)}Cu(e){return new Yf(ic.mi,this.serializer)}Du(e){return new Vk}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}lr.provider={build:()=>new lr};class RC extends lr{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){me(this.persistence.referenceDelegate instanceof rr,46915);const o=this.persistence.referenceDelegate.garbageCollector;return new mk(o,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?ut.withCacheSize(this.cacheSizeBytes):ut.DEFAULT;return new Yf((o=>rr.mi(o,t)),this.serializer)}}class _l{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=o=>th(this.syncEngine,o,1),this.remoteStore.remoteSyncer.handleCredentialChange=AC.bind(null,this.syncEngine),await lC(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new dC})()}createDatastore(e){const t=zr(e.databaseInfo.databaseId),o=(function(s){return new zk(s)})(e.databaseInfo);return(function(s,r,l,c){return new Yk(s,r,l,c)})(e.authCredentials,e.appCheckCredentials,o,t)}createRemoteStore(e){return(function(o,i,s,r,l){return new Xk(o,i,s,r,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>th(this.syncEngine,t,0)),(function(){return Yu.v()?new Yu:new Uk})())}createSyncEngine(e,t){return(function(i,s,r,l,c,d,u){const g=new pC(i,s,r,l,c,d);return u&&(g.gu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){const o=te(t);q(lo,"RemoteStore shutting down."),o.Ea.add(5),await ns(o),o.Aa.shutdown(),o.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}_l.provider={build:()=>new _l};class ym{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):ln("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}const $n="FirestoreClient";class PC{constructor(e,t,o,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=o,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=Lr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(o,(async r=>{q($n,"Received user=",r.uid),await this.authCredentialListener(r),this.user=r})),this.appCheckCredentials.start(o,(r=>(q($n,"Received new app check token=",r),this.appCheckCredentialListener(r,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new nn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const o=hc(t,"Failed to shutdown persistence");e.reject(o)}})),e.promise}}async function qa(n,e){n.asyncQueue.verifyOperationInProgress(),q($n,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let o=t.initialUser;n.setCredentialChangeListener((async i=>{o.isEqual(i)||(await Qf(e.localStore,i),o=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function oh(n,e){n.asyncQueue.verifyOperationInProgress();const t=await DC(n);q($n,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((o=>Xu(e.remoteStore,o))),n.setAppCheckTokenChangeListener(((o,i)=>Xu(e.remoteStore,i))),n._onlineComponents=e}async function DC(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){q($n,"Using user provided OfflineComponentProvider");try{await qa(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===N.FAILED_PRECONDITION||i.code===N.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;ao("Error using user provided cache. Falling back to memory cache: "+t),await qa(n,new lr)}}else q($n,"Using default OfflineComponentProvider"),await qa(n,new RC(void 0));return n._offlineComponents}async function vm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(q($n,"Using user provided OnlineComponentProvider"),await oh(n,n._uninitializedComponentsProvider._online)):(q($n,"Using default OnlineComponentProvider"),await oh(n,new _l))),n._onlineComponents}function MC(n){return vm(n).then((e=>e.syncEngine))}async function wm(n){const e=await vm(n),t=e.eventManager;return t.onListen=yC.bind(null,e.syncEngine),t.onUnlisten=bC.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=vC.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=_C.bind(null,e.syncEngine),t}function NC(n,e,t={}){const o=new nn;return n.asyncQueue.enqueueAndForget((async()=>(function(s,r,l,c,d){const u=new ym({next:m=>{u.Nu(),r.enqueueAndForget((()=>am(s,g)));const v=m.docs.has(l);!v&&m.fromCache?d.reject(new U(N.UNAVAILABLE,"Failed to get document because the client is offline.")):v&&m.fromCache&&c&&c.source==="server"?d.reject(new U(N.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new lm(Xl(l.path),u,{includeMetadataChanges:!0,qa:!0});return rm(s,g)})(await wm(n),n.asyncQueue,e,t,o))),o.promise}function LC(n,e,t={}){const o=new nn;return n.asyncQueue.enqueueAndForget((async()=>(function(s,r,l,c,d){const u=new ym({next:m=>{u.Nu(),r.enqueueAndForget((()=>am(s,g))),m.fromCache&&c.source==="server"?d.reject(new U(N.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new lm(l,u,{includeMetadataChanges:!0,qa:!0});return rm(s,g)})(await wm(n),n.asyncQueue,e,t,o))),o.promise}function bm(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}const ih=new Map;const _m="firestore.googleapis.com",sh=!0;class rh{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new U(N.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=_m,this.ssl=sh}else this.host=e.host,this.ssl=e.ssl??sh;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Kf;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<gk)throw new U(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}af("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=bm(e.experimentalLongPollingOptions??{}),(function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new U(N.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (must not be NaN)`);if(o.timeoutSeconds<5)throw new U(N.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (minimum allowed value is 5)`);if(o.timeoutSeconds>30)throw new U(N.INVALID_ARGUMENT,`invalid long polling timeout: ${o.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(o,i){return o.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Kr{constructor(e,t,o,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=o,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new rh({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(N.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(N.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new rh(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(o){if(!o)return new sf;switch(o.type){case"firstParty":return new z0(o.sessionIndex||"0",o.iamToken||null,o.authTokenFactory||null);case"provider":return o.client;default:throw new U(N.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const o=ih.get(t);o&&(q("ComponentProvider","Removing Datastore"),ih.delete(t),o.terminate())})(this),Promise.resolve()}}function cr(n,e,t,o={}){n=At(n,Kr);const i=zt(e),s=n._getSettings(),r={...s,emulatorOptions:n._getEmulatorOptions()},l=`${e}:${t}`;i&&(Rr(`https://${l}`),Pr("Firestore",!0)),s.host!==_m&&s.host!==l&&ao("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c={...s,host:l,ssl:i,emulatorOptions:o};if(!Dn(c,r)&&(n._setSettings(c),o.mockUserToken)){let d,u;if(typeof o.mockUserToken=="string")d=o.mockUserToken,u=Ze.MOCK_USER;else{d=wg(o.mockUserToken,n._app?.options.projectId);const g=o.mockUserToken.sub||o.mockUserToken.user_id;if(!g)throw new U(N.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new Ze(g)}n._authCredentials=new q0(new of(d,u))}}class qn{constructor(e,t,o){this.converter=t,this._query=o,this.type="query",this.firestore=e}withConverter(e){return new qn(this.firestore,e,this._query)}}class Re{constructor(e,t,o){this.converter=t,this._key=o,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new on(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Re(this.firestore,e,this._key)}toJSON(){return{type:Re._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,o){if(Zi(t,Re._jsonSchema))return new Re(e,o||null,new z(Ce.fromString(t.referencePath)))}}Re._jsonSchemaVersion="firestore/documentReference/1.0",Re._jsonSchema={type:Oe("string",Re._jsonSchemaVersion),referencePath:Oe("string")};class on extends qn{constructor(e,t,o){super(e,t,Xl(o)),this._path=o,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Re(this.firestore,null,new z(e))}withConverter(e){return new on(this.firestore,e,this._path)}}function Yr(n,e,...t){if(n=pe(n),rf("collection","path",e),n instanceof Kr){const o=Ce.fromString(e,...t);return wu(o),new on(n,null,o)}{if(!(n instanceof Re||n instanceof on))throw new U(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const o=n._path.child(Ce.fromString(e,...t));return wu(o),new on(n.firestore,null,o)}}function yo(n,e,...t){if(n=pe(n),arguments.length===1&&(e=Lr.newId()),rf("doc","path",e),n instanceof Kr){const o=Ce.fromString(e,...t);return vu(o),new Re(n,null,new z(o))}{if(!(n instanceof Re||n instanceof on))throw new U(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const o=n._path.child(Ce.fromString(e,...t));return vu(o),new Re(n.firestore,n instanceof on?n.converter:null,new z(o))}}const ah="AsyncQueue";class lh{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Jf(this,"async_queue_retry"),this._c=()=>{const o=Ua();o&&q(ah,"Visibility state changed to "+o.visibilityState),this.M_.w_()},this.ac=e;const t=Ua();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=Ua();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));const t=new nn;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Zo(e))throw e;q(ah,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){const t=this.ac.then((()=>(this.rc=!0,e().catch((o=>{throw this.nc=o,this.rc=!1,ln("INTERNAL UNHANDLED ERROR: ",ch(o)),o})).then((o=>(this.rc=!1,o))))));return this.ac=t,t}enqueueAfterDelay(e,t,o){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const i=uc.createAndSchedule(this,e,t,o,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&Y(47125,{Pc:ch(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,o)=>t.targetTimeMs-o.targetTimeMs));for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function ch(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Hn extends Kr{constructor(e,t,o,i){super(e,t,o,i),this.type="firestore",this._queue=new lh,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new lh(e),this._firestoreClient=void 0,await e}}}function km(n,e){const t=typeof n=="object"?n:Ji(),o=typeof n=="string"?n:e||tr,i=un(t,"firestore").getImmediate({identifier:o});if(!i._initialized){const s=Bl("firestore");s&&cr(i,...s)}return i}function Qr(n){if(n._terminated)throw new U(N.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||OC(n),n._firestoreClient}function OC(n){const e=n._freezeSettings(),t=(function(i,s,r,l){return new a_(i,s,r,l.host,l.ssl,l.experimentalForceLongPolling,l.experimentalAutoDetectLongPolling,bm(l.experimentalLongPollingOptions),l.useFetchStreams,l.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new PC(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){const s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}class vt{constructor(e){this._byteString=e}static fromBase64String(e){try{return new vt(Ke.fromBase64String(e))}catch(t){throw new U(N.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new vt(Ke.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:vt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Zi(e,vt._jsonSchema))return vt.fromBase64String(e.bytes)}}vt._jsonSchemaVersion="firestore/bytes/1.0",vt._jsonSchema={type:Oe("string",vt._jsonSchemaVersion),bytes:Oe("string")};class is{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(N.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ge(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}class ss{constructor(e){this._methodName=e}}class Dt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(N.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(N.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Dt._jsonSchemaVersion}}static fromJSON(e){if(Zi(e,Dt._jsonSchema))return new Dt(e.latitude,e.longitude)}}Dt._jsonSchemaVersion="firestore/geoPoint/1.0",Dt._jsonSchema={type:Oe("string",Dt._jsonSchemaVersion),latitude:Oe("number"),longitude:Oe("number")};class Mt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(o,i){if(o.length!==i.length)return!1;for(let s=0;s<o.length;++s)if(o[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:Mt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Zi(e,Mt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new Mt(e.vectorValues);throw new U(N.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Mt._jsonSchemaVersion="firestore/vectorValue/1.0",Mt._jsonSchema={type:Oe("string",Mt._jsonSchemaVersion),vectorValues:Oe("object")};const BC=/^__.*__$/;class $C{constructor(e,t,o){this.data=e,this.fieldMask=t,this.fieldTransforms=o}toMutation(e,t){return this.fieldMask!==null?new Un(e,this.data,this.fieldMask,t,this.fieldTransforms):new es(e,this.data,t,this.fieldTransforms)}}class Cm{constructor(e,t,o){this.data=e,this.fieldMask=t,this.fieldTransforms=o}toMutation(e,t){return new Un(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Em(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Y(40011,{Ac:n})}}class pc{constructor(e,t,o,i,s,r){this.settings=e,this.databaseId=t,this.serializer=o,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=r||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new pc({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){const t=this.path?.child(e),o=this.Vc({path:t,fc:!1});return o.gc(e),o}yc(e){const t=this.path?.child(e),o=this.Vc({path:t,fc:!1});return o.Rc(),o}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return dr(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Em(this.Ac)&&BC.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class FC{constructor(e,t,o){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=o||zr(e)}Cc(e,t,o,i=!1){return new pc({Ac:e,methodName:t,Dc:o,path:Ge.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Xr(n){const e=n._freezeSettings(),t=zr(n._databaseId);return new FC(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Tm(n,e,t,o,i,s={}){const r=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);vc("Data must be an object, but it was:",r,o);const l=Im(o,r);let c,d;if(s.merge)c=new wt(r.fieldMask),d=r.fieldTransforms;else if(s.mergeFields){const u=[];for(const g of s.mergeFields){const m=kl(e,g,t);if(!r.contains(m))throw new U(N.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Sm(u,m)||u.push(m)}c=new wt(u),d=r.fieldTransforms.filter((g=>c.covers(g.field)))}else c=null,d=r.fieldTransforms;return new $C(new gt(l),c,d)}class Jr extends ss{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Jr}}class yc extends ss{_toFieldTransform(e){return new M_(e.path,new Gi)}isEqual(e){return e instanceof yc}}function VC(n,e,t,o){const i=n.Cc(1,e,t);vc("Data must be an object, but it was:",i,o);const s=[],r=gt.empty();Vn(o,((c,d)=>{const u=wc(e,c,t);d=pe(d);const g=i.yc(u);if(d instanceof Jr)s.push(u);else{const m=rs(d,g);m!=null&&(s.push(u),r.set(u,m))}}));const l=new wt(s);return new Cm(r,l,i.fieldTransforms)}function UC(n,e,t,o,i,s){const r=n.Cc(1,e,t),l=[kl(e,o,t)],c=[i];if(s.length%2!=0)throw new U(N.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<s.length;m+=2)l.push(kl(e,s[m])),c.push(s[m+1]);const d=[],u=gt.empty();for(let m=l.length-1;m>=0;--m)if(!Sm(d,l[m])){const v=l[m];let E=c[m];E=pe(E);const k=r.yc(v);if(E instanceof Jr)d.push(v);else{const x=rs(E,k);x!=null&&(d.push(v),u.set(v,x))}}const g=new wt(d);return new Cm(u,g,r.fieldTransforms)}function qC(n,e,t,o=!1){return rs(t,n.Cc(o?4:3,e))}function rs(n,e){if(Am(n=pe(n)))return vc("Unsupported field value:",e,n),Im(n,e);if(n instanceof ss)return(function(o,i){if(!Em(i.Ac))throw i.Sc(`${o._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${o._methodName}() is not currently supported inside arrays`);const s=o._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(o,i){const s=[];let r=0;for(const l of o){let c=rs(l,i.wc(r));c==null&&(c={nullValue:"NULL_VALUE"}),s.push(c),r++}return{arrayValue:{values:s}}})(n,e)}return(function(o,i){if((o=pe(o))===null)return{nullValue:"NULL_VALUE"};if(typeof o=="number")return R_(i.serializer,o);if(typeof o=="boolean")return{booleanValue:o};if(typeof o=="string")return{stringValue:o};if(o instanceof Date){const s=we.fromDate(o);return{timestampValue:sr(i.serializer,s)}}if(o instanceof we){const s=new we(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:sr(i.serializer,s)}}if(o instanceof Dt)return{geoPointValue:{latitude:o.latitude,longitude:o.longitude}};if(o instanceof vt)return{bytesValue:Uf(i.serializer,o._byteString)};if(o instanceof Re){const s=i.databaseId,r=o.firestore._databaseId;if(!r.isEqual(s))throw i.Sc(`Document reference is for database ${r.projectId}/${r.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:nc(o.firestore._databaseId||i.databaseId,o._key.path)}}if(o instanceof Mt)return(function(r,l){return{mapValue:{fields:{[pf]:{stringValue:yf},[nr]:{arrayValue:{values:r.toArray().map((d=>{if(typeof d!="number")throw l.Sc("VectorValues must only contain numeric values.");return Jl(l.serializer,d)}))}}}}}})(o,i);throw i.Sc(`Unsupported field value: ${Or(o)}`)})(n,e)}function Im(n,e){const t={};return df(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Vn(n,((o,i)=>{const s=rs(i,e.mc(o));s!=null&&(t[o]=s)})),{mapValue:{fields:t}}}function Am(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof we||n instanceof Dt||n instanceof vt||n instanceof Re||n instanceof ss||n instanceof Mt)}function vc(n,e,t){if(!Am(t)||!lf(t)){const o=Or(t);throw o==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+o)}}function kl(n,e,t){if((e=pe(e))instanceof is)return e._internalPath;if(typeof e=="string")return wc(n,e);throw dr("Field path arguments must be of type string or ",n,!1,void 0,t)}const HC=new RegExp("[~\\*/\\[\\]]");function wc(n,e,t){if(e.search(HC)>=0)throw dr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new is(...e.split("."))._internalPath}catch{throw dr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function dr(n,e,t,o,i){const s=o&&!o.isEmpty(),r=i!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let c="";return(s||r)&&(c+=" (found",s&&(c+=` in field ${o}`),r&&(c+=` in document ${i}`),c+=")"),new U(N.INVALID_ARGUMENT,l+n+c)}function Sm(n,e){return n.some((t=>t.isEqual(e)))}class xm{constructor(e,t,o,i,s){this._firestore=e,this._userDataWriter=t,this._key=o,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Re(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new jC(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Zr("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class jC extends xm{data(){return super.data()}}function Zr(n,e){return typeof e=="string"?wc(n,e):e instanceof is?e._internalPath:e._delegate._internalPath}function zC(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(N.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class bc{}class _c extends bc{}function kc(n,e,...t){let o=[];e instanceof bc&&o.push(e),o=o.concat(t),(function(s){const r=s.filter((c=>c instanceof ea)).length,l=s.filter((c=>c instanceof as)).length;if(r>1||r>0&&l>0)throw new U(N.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(o);for(const i of o)n=i._apply(n);return n}class as extends _c{constructor(e,t,o){super(),this._field=e,this._op=t,this._value=o,this.type="where"}static _create(e,t,o){return new as(e,t,o)}_apply(e){const t=this._parse(e);return Pm(e._query,t),new qn(e.firestore,e.converter,ul(e._query,t))}_parse(e){const t=Xr(e.firestore);return(function(s,r,l,c,d,u,g){let m;if(d.isKeyField()){if(u==="array-contains"||u==="array-contains-any")throw new U(N.INVALID_ARGUMENT,`Invalid Query. You can't perform '${u}' queries on documentId().`);if(u==="in"||u==="not-in"){uh(g,u);const E=[];for(const k of g)E.push(dh(c,s,k));m={arrayValue:{values:E}}}else m=dh(c,s,g)}else u!=="in"&&u!=="not-in"&&u!=="array-contains-any"||uh(g,u),m=qC(l,r,g,u==="in"||u==="not-in");return Le.create(d,u,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Cc(n,e,t){const o=e,i=Zr("where",n);return as._create(i,o,t)}class ea extends bc{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new ea(e,t)}_parse(e){const t=this._queryConstraints.map((o=>o._parse(e))).filter((o=>o.getFilters().length>0));return t.length===1?t[0]:Lt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let r=i;const l=s.getFlattenedFilters();for(const c of l)Pm(r,c),r=ul(r,c)})(e._query,t),new qn(e.firestore,e.converter,ul(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class ta extends _c{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new ta(e,t)}_apply(e){const t=(function(i,s,r){if(i.startAt!==null)throw new U(N.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new U(N.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new zi(s,r)})(e._query,this._field,this._direction);return new qn(e.firestore,e.converter,(function(i,s){const r=i.explicitOrderBy.concat([s]);return new ei(i.path,i.collectionGroup,r,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)})(e._query,t))}}function Rm(n,e="asc"){const t=e,o=Zr("orderBy",n);return ta._create(o,t)}function dh(n,e,t){if(typeof(t=pe(t))=="string"){if(t==="")throw new U(N.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Tf(e)&&t.indexOf("/")!==-1)throw new U(N.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const o=e.path.child(Ce.fromString(t));if(!z.isDocumentKey(o))throw new U(N.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${o}' is not because it has an odd number of segments (${o.length}).`);return Au(n,new z(o))}if(t instanceof Re)return Au(n,t._key);throw new U(N.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Or(t)}.`)}function uh(n,e){if(!Array.isArray(n)||n.length===0)throw new U(N.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Pm(n,e){const t=(function(i,s){for(const r of i)for(const l of r.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U(N.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(N.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Dm{convertValue(e,t="none"){switch(On(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Pe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ln(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Y(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const o={};return Vn(e,((i,s)=>{o[i]=this.convertValue(s,t)})),o}convertVectorValue(e){const t=e.fields?.[nr].arrayValue?.values?.map((o=>Pe(o.doubleValue)));return new Mt(t)}convertGeoPoint(e){return new Dt(Pe(e.latitude),Pe(e.longitude))}convertArray(e,t){return(e.values||[]).map((o=>this.convertValue(o,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const o=Fr(e);return o==null?null:this.convertValue(o,t);case"estimate":return this.convertTimestamp(Hi(e));default:return null}}convertTimestamp(e){const t=Nn(e);return new we(t.seconds,t.nanos)}convertDocumentKey(e,t){const o=Ce.fromString(e);me(Wf(o),9688,{name:e});const i=new Vo(o.get(1),o.get(3)),s=new z(o.popFirst(5));return i.isEqual(t)||ln(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}}function Mm(n,e,t){let o;return o=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,o}class So{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class xn extends xm{constructor(e,t,o,i,s,r){super(e,t,o,i,r),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Mi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const o=this._document.data.field(Zr("DocumentSnapshot.get",e));if(o!==null)return this._userDataWriter.convertValue(o,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(N.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=xn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}xn._jsonSchemaVersion="firestore/documentSnapshot/1.0",xn._jsonSchema={type:Oe("string",xn._jsonSchemaVersion),bundleSource:Oe("string","DocumentSnapshot"),bundleName:Oe("string"),bundle:Oe("string")};class Mi extends xn{data(e={}){return super.data(e)}}class to{constructor(e,t,o,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new So(i.hasPendingWrites,i.fromCache),this.query=o}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((o=>{e.call(t,new Mi(this._firestore,this._userDataWriter,o.key,o,new So(this._snapshot.mutatedKeys.has(o.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(N.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let r=0;return i._snapshot.docChanges.map((l=>{const c=new Mi(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:c,oldIndex:-1,newIndex:r++}}))}{let r=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((l=>s||l.type!==3)).map((l=>{const c=new Mi(i._firestore,i._userDataWriter,l.doc.key,l.doc,new So(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let d=-1,u=-1;return l.type!==0&&(d=r.indexOf(l.doc.key),r=r.delete(l.doc.key)),l.type!==1&&(r=r.add(l.doc),u=r.indexOf(l.doc.key)),{type:GC(l.type),doc:c,oldIndex:d,newIndex:u}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(N.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=to._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Lr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],o=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),o.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function GC(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Y(61501,{type:n})}}function ls(n){n=At(n,Re);const e=At(n.firestore,Hn);return NC(Qr(e),n._key).then((t=>KC(e,n,t)))}to._jsonSchemaVersion="firestore/querySnapshot/1.0",to._jsonSchema={type:Oe("string",to._jsonSchemaVersion),bundleSource:Oe("string","QuerySnapshot"),bundleName:Oe("string"),bundle:Oe("string")};class Nm extends Dm{constructor(e){super(),this.firestore=e}convertBytes(e){return new vt(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Re(this.firestore,null,t)}}function Ec(n){n=At(n,qn);const e=At(n.firestore,Hn),t=Qr(e),o=new Nm(e);return zC(n._query),LC(t,n._query).then((i=>new to(e,o,n,i)))}function Lm(n,e,t){n=At(n,Re);const o=At(n.firestore,Hn),i=Mm(n.converter,e,t);return cs(o,[Tm(Xr(o),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Et.none())])}function Tc(n,e,t,...o){n=At(n,Re);const i=At(n.firestore,Hn),s=Xr(i);let r;return r=typeof(e=pe(e))=="string"||e instanceof is?UC(s,"updateDoc",n._key,e,t,o):VC(s,"updateDoc",n._key,e),cs(i,[r.toMutation(n._key,Et.exists(!0))])}function WC(n){return cs(At(n.firestore,Hn),[new Zl(n._key,Et.none())])}function Om(n,e){const t=At(n.firestore,Hn),o=yo(n),i=Mm(n.converter,e);return cs(t,[Tm(Xr(n.firestore),"addDoc",o._key,i,n.converter!==null,{}).toMutation(o._key,Et.exists(!1))]).then((()=>o))}function cs(n,e){return(function(o,i){const s=new nn;return o.asyncQueue.enqueueAndForget((async()=>kC(await MC(o),i,s))),s.promise})(Qr(n),e)}function KC(n,e,t){const o=t.docs.get(e._key),i=new Nm(n);return new xn(n,i,e._key,o,new So(t.hasPendingWrites,t.fromCache),e.converter)}function Rn(){return new yc("serverTimestamp")}(function(e,t=!0){(function(i){Xo=i})(fo),It(new _t("firestore",((o,{instanceIdentifier:i,options:s})=>{const r=o.getProvider("app").getImmediate(),l=new Hn(new H0(o.getProvider("auth-internal")),new G0(r,o.getProvider("app-check-internal")),(function(d,u){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new U(N.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Vo(d.options.projectId,u)})(r,i),r);return s={useFetchStreams:t,...s},l._setSettings(s),l}),"PUBLIC").setMultipleInstances(!0)),nt(fu,mu,e),nt(fu,mu,"esm2020")})();const co=Object.freeze(Object.defineProperty({__proto__:null,AbstractUserDataWriter:Dm,Bytes:vt,CollectionReference:on,DocumentReference:Re,DocumentSnapshot:xn,FieldPath:is,FieldValue:ss,Firestore:Hn,FirestoreError:U,GeoPoint:Dt,Query:qn,QueryCompositeFilterConstraint:ea,QueryConstraint:_c,QueryDocumentSnapshot:Mi,QueryFieldFilterConstraint:as,QueryOrderByConstraint:ta,QuerySnapshot:to,SnapshotMetadata:So,Timestamp:we,VectorValue:Mt,_AutoId:Lr,_ByteString:Ke,_DatabaseId:Vo,_DocumentKey:z,_EmptyAuthCredentialsProvider:sf,_FieldPath:Ge,_cast:At,_logWarn:ao,_validateIsNotUsedTogether:af,addDoc:Om,collection:Yr,connectFirestoreEmulator:cr,deleteDoc:WC,doc:yo,ensureFirestoreConfigured:Qr,executeWrite:cs,getDoc:ls,getDocs:Ec,getFirestore:km,orderBy:Rm,query:kc,serverTimestamp:Rn,setDoc:Lm,updateDoc:Tc,where:Cc},Symbol.toStringTag,{value:"Module"}));function Bm(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const $m=Bm,Fm=new go("auth","Firebase",Bm());const ur=new Dr("@firebase/auth");function YC(n,...e){ur.logLevel<=re.WARN&&ur.warn(`Auth (${fo}): ${n}`,...e)}function js(n,...e){ur.logLevel<=re.ERROR&&ur.error(`Auth (${fo}): ${n}`,...e)}function St(n,...e){throw Ac(n,...e)}function Nt(n,...e){return Ac(n,...e)}function Ic(n,e,t){const o={...$m(),[e]:t};return new go("auth","Firebase",o).create(e,{appName:n.name})}function sn(n){return Ic(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function QC(n,e,t){const o=t;if(!(e instanceof o))throw o.name!==e.constructor.name&&St(n,"argument-error"),Ic(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ac(n,...e){if(typeof n!="string"){const t=e[0],o=[...e.slice(1)];return o[0]&&(o[0].appName=n.name),n._errorFactory.create(t,...o)}return Fm.create(n,...e)}function K(n,e,...t){if(!n)throw Ac(e,...t)}function en(n){const e="INTERNAL ASSERTION FAILED: "+n;throw js(e),new Error(e)}function dn(n,e){n||en(e)}function Cl(){return typeof self<"u"&&self.location?.href||""}function XC(){return hh()==="http:"||hh()==="https:"}function hh(){return typeof self<"u"&&self.location?.protocol||null}function JC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(XC()||bg()||"connection"in navigator)?navigator.onLine:!0}function ZC(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}class ds{constructor(e,t){this.shortDelay=e,this.longDelay=t,dn(t>e,"Short delay should be less than long delay!"),this.isMobile=Kv()||Xv()}get(){return JC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}function Sc(n,e){dn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}class Vm{static initialize(e,t,o){this.fetchImpl=e,t&&(this.headersImpl=t),o&&(this.responseImpl=o)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;en("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;en("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;en("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}const e1={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};const t1=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],n1=new ds(3e4,6e4);function hn(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function Gt(n,e,t,o,i={}){return Um(n,i,async()=>{let s={},r={};o&&(e==="GET"?r=o:s={body:JSON.stringify(o)});const l=Xi({key:n.config.apiKey,...r}).slice(1),c=await n._getAdditionalHeaders();c["Content-Type"]="application/json",n.languageCode&&(c["X-Firebase-Locale"]=n.languageCode);const d={method:e,headers:c,...s};return Qv()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&zt(n.emulatorConfig.host)&&(d.credentials="include"),Vm.fetch()(await qm(n,n.config.apiHost,t,l),d)})}async function Um(n,e,t){n._canInitEmulator=!1;const o={...e1,...e};try{const i=new i1(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();const r=await s.json();if("needConfirmation"in r)throw Ms(n,"account-exists-with-different-credential",r);if(s.ok&&!("errorMessage"in r))return r;{const l=s.ok?r.errorMessage:r.error.message,[c,d]=l.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ms(n,"credential-already-in-use",r);if(c==="EMAIL_EXISTS")throw Ms(n,"email-already-in-use",r);if(c==="USER_DISABLED")throw Ms(n,"user-disabled",r);const u=o[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Ic(n,u,d);St(n,u)}}catch(i){if(i instanceof kt)throw i;St(n,"network-request-failed",{message:String(i)})}}async function us(n,e,t,o,i={}){const s=await Gt(n,e,t,o,i);return"mfaPendingCredential"in s&&St(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function qm(n,e,t,o){const i=`${e}${t}?${o}`,s=n,r=s.config.emulator?Sc(n.config,i):`${n.config.apiScheme}://${i}`;return t1.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(r).toString():r}function o1(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class i1{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,o)=>{this.timer=setTimeout(()=>o(Nt(this.auth,"network-request-failed")),n1.get())})}}function Ms(n,e,t){const o={appName:n.name};t.email&&(o.email=t.email),t.phoneNumber&&(o.phoneNumber=t.phoneNumber);const i=Nt(n,e,o);return i.customData._tokenResponse=t,i}function gh(n){return n!==void 0&&n.enterprise!==void 0}class s1{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return o1(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function r1(n,e){return Gt(n,"GET","/v2/recaptchaConfig",hn(n,e))}async function a1(n,e){return Gt(n,"POST","/v1/accounts:delete",e)}async function hr(n,e){return Gt(n,"POST","/v1/accounts:lookup",e)}function Ni(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Hm(n,e=!1){const t=pe(n),o=await t.getIdToken(e),i=xc(o);K(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,r=s?.sign_in_provider;return{claims:i,token:o,authTime:Ni(Ha(i.auth_time)),issuedAtTime:Ni(Ha(i.iat)),expirationTime:Ni(Ha(i.exp)),signInProvider:r||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Ha(n){return Number(n)*1e3}function xc(n){const[e,t,o]=n.split(".");if(e===void 0||t===void 0||o===void 0)return js("JWT malformed, contained fewer than 3 sections"),null;try{const i=mg(t);return i?JSON.parse(i):(js("Failed to decode base64 JWT payload"),null)}catch(i){return js("Caught error parsing JWT payload as JSON",i?.toString()),null}}function fh(n){const e=xc(n);return K(e,"internal-error"),K(typeof e.exp<"u","internal-error"),K(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function zo(n,e,t=!1){if(t)return e;try{return await e}catch(o){throw o instanceof kt&&l1(o)&&n.auth.currentUser===n&&await n.auth.signOut(),o}}function l1({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}class c1{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const o=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,o)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}class El{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ni(this.lastLoginAt),this.creationTime=Ni(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}async function gr(n){const e=n.auth,t=await n.getIdToken(),o=await zo(n,hr(e,{idToken:t}));K(o?.users.length,e,"internal-error");const i=o.users[0];n._notifyReloadListener(i);const s=i.providerUserInfo?.length?zm(i.providerUserInfo):[],r=d1(n.providerData,s),l=n.isAnonymous,c=!(n.email&&i.passwordHash)&&!r?.length,d=l?c:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new El(i.createdAt,i.lastLoginAt),isAnonymous:d};Object.assign(n,u)}async function jm(n){const e=pe(n);await gr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function d1(n,e){return[...n.filter(o=>!e.some(i=>i.providerId===o.providerId)),...e]}function zm(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function u1(n,e){const t=await Um(n,{},async()=>{const o=Xi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,r=await qm(n,i,"/v1/token",`key=${s}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:l,body:o};return n.emulatorConfig&&zt(n.emulatorConfig.host)&&(c.credentials="include"),Vm.fetch()(r,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function h1(n,e){return Gt(n,"POST","/v2/accounts:revokeToken",hn(n,e))}class Mo{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){K(e.idToken,"internal-error"),K(typeof e.idToken<"u","internal-error"),K(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):fh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){K(e.length!==0,"internal-error");const t=fh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(K(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:o,refreshToken:i,expiresIn:s}=await u1(e,t);this.updateTokensAndExpiration(o,i,Number(s))}updateTokensAndExpiration(e,t,o){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+o*1e3}static fromJSON(e,t){const{refreshToken:o,accessToken:i,expirationTime:s}=t,r=new Mo;return o&&(K(typeof o=="string","internal-error",{appName:e}),r.refreshToken=o),i&&(K(typeof i=="string","internal-error",{appName:e}),r.accessToken=i),s&&(K(typeof s=="number","internal-error",{appName:e}),r.expirationTime=s),r}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Mo,this.toJSON())}_performRefresh(){return en("not implemented")}}function Cn(n,e){K(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Rt{constructor({uid:e,auth:t,stsTokenManager:o,...i}){this.providerId="firebase",this.proactiveRefresh=new c1(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=o,this.accessToken=o.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new El(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await zo(this,this.stsTokenManager.getToken(this.auth,e));return K(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Hm(this,e)}reload(){return jm(this)}_assign(e){this!==e&&(K(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Rt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){K(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let o=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),o=!0),t&&await gr(this),await this.auth._persistUserIfCurrent(this),o&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(lt(this.auth.app))return Promise.reject(sn(this.auth));const e=await this.getIdToken();return await zo(this,a1(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const o=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,r=t.photoURL??void 0,l=t.tenantId??void 0,c=t._redirectEventId??void 0,d=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:g,emailVerified:m,isAnonymous:v,providerData:E,stsTokenManager:k}=t;K(g&&k,e,"internal-error");const x=Mo.fromJSON(this.name,k);K(typeof g=="string",e,"internal-error"),Cn(o,e.name),Cn(i,e.name),K(typeof m=="boolean",e,"internal-error"),K(typeof v=="boolean",e,"internal-error"),Cn(s,e.name),Cn(r,e.name),Cn(l,e.name),Cn(c,e.name),Cn(d,e.name),Cn(u,e.name);const P=new Rt({uid:g,auth:e,email:i,emailVerified:m,displayName:o,isAnonymous:v,photoURL:r,phoneNumber:s,tenantId:l,stsTokenManager:x,createdAt:d,lastLoginAt:u});return E&&Array.isArray(E)&&(P.providerData=E.map(O=>({...O}))),c&&(P._redirectEventId=c),P}static async _fromIdTokenResponse(e,t,o=!1){const i=new Mo;i.updateFromServerResponse(t);const s=new Rt({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:o});return await gr(s),s}static async _fromGetAccountInfoResponse(e,t,o){const i=t.users[0];K(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?zm(i.providerUserInfo):[],r=!(i.email&&i.passwordHash)&&!s?.length,l=new Mo;l.updateFromIdToken(o);const c=new Rt({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:r}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new El(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(c,d),c}}const mh=new Map;function tn(n){dn(n instanceof Function,"Expected a class definition");let e=mh.get(n);return e?(dn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,mh.set(n,e),e)}class Gm{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Gm.type="NONE";const Tl=Gm;function zs(n,e,t){return`firebase:${n}:${e}:${t}`}class No{constructor(e,t,o){this.persistence=e,this.auth=t,this.userKey=o;const{config:i,name:s}=this.auth;this.fullUserKey=zs(this.userKey,i.apiKey,s),this.fullPersistenceKey=zs("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await hr(this.auth,{idToken:e}).catch(()=>{});return t?Rt._fromGetAccountInfoResponse(this.auth,t,e):null}return Rt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,o="authUser"){if(!t.length)return new No(tn(Tl),e,o);const i=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let s=i[0]||tn(Tl);const r=zs(o,e.config.apiKey,e.name);let l=null;for(const d of t)try{const u=await d._get(r);if(u){let g;if(typeof u=="string"){const m=await hr(e,{idToken:u}).catch(()=>{});if(!m)break;g=await Rt._fromGetAccountInfoResponse(e,m,u)}else g=Rt._fromJSON(e,u);d!==s&&(l=g),s=d;break}}catch{}const c=i.filter(d=>d._shouldAllowMigration);return!s._shouldAllowMigration||!c.length?new No(s,e,o):(s=c[0],l&&await s._set(r,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==s)try{await d._remove(r)}catch{}})),new No(s,e,o))}}function ph(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Qm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Wm(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Jm(e))return"Blackberry";if(Zm(e))return"Webos";if(Km(e))return"Safari";if((e.includes("chrome/")||Ym(e))&&!e.includes("edge/"))return"Chrome";if(Xm(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,o=n.match(t);if(o?.length===2)return o[1]}return"Other"}function Wm(n=ot()){return/firefox\//i.test(n)}function Km(n=ot()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Ym(n=ot()){return/crios\//i.test(n)}function Qm(n=ot()){return/iemobile/i.test(n)}function Xm(n=ot()){return/android/i.test(n)}function Jm(n=ot()){return/blackberry/i.test(n)}function Zm(n=ot()){return/webos/i.test(n)}function Rc(n=ot()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function g1(n=ot()){return Rc(n)&&!!window.navigator?.standalone}function f1(){return Jv()&&document.documentMode===10}function ep(n=ot()){return Rc(n)||Xm(n)||Zm(n)||Jm(n)||/windows phone/i.test(n)||Qm(n)}function tp(n,e=[]){let t;switch(n){case"Browser":t=ph(ot());break;case"Worker":t=`${ph(ot())}-${n}`;break;default:t=n}const o=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${fo}/${o}`}class m1{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const o=s=>new Promise((r,l)=>{try{const c=e(s);r(c)}catch(c){l(c)}});o.onAbort=t,this.queue.push(o);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const o of this.queue)await o(e),o.onAbort&&t.push(o.onAbort)}catch(o){t.reverse();for(const i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:o?.message})}}}async function p1(n,e={}){return Gt(n,"GET","/v2/passwordPolicy",hn(n,e))}const y1=6;class v1{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??y1,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const o=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;o&&(t.meetsMinPasswordLength=e.length>=o),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let o;for(let i=0;i<e.length;i++)o=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,o>="a"&&o<="z",o>="A"&&o<="Z",o>="0"&&o<="9",this.allowedNonAlphanumericCharacters.includes(o))}updatePasswordCharacterOptionsStatuses(e,t,o,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=o)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}class w1{constructor(e,t,o,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=o,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yh(this),this.idTokenSubscription=new yh(this),this.beforeStateQueue=new m1(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Fm,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=tn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await No.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await hr(this,{idToken:e}),o=await Rt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(o)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(lt(this.app)){const s=this.app.settings.authIdToken;return s?new Promise(r=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(r,r))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let o=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const s=this.redirectUser?._redirectEventId,r=o?._redirectEventId,l=await this.tryRedirectSignIn(e);(!s||s===r)&&l?.user&&(o=l.user,i=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(o)}catch(s){o=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return o?this.reloadAndSetCurrentUserOrClear(o):this.directlySetCurrentUser(null)}return K(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o):this.reloadAndSetCurrentUserOrClear(o)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await gr(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ZC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(lt(this.app))return Promise.reject(sn(this));const t=e?pe(e):null;return t&&K(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&K(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return lt(this.app)?Promise.reject(sn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return lt(this.app)?Promise.reject(sn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(tn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await p1(this),t=new v1(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new go("auth","Firebase",e())}onAuthStateChanged(e,t,o){return this.registerStateListener(this.authStateSubscription,e,t,o)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,o){return this.registerStateListener(this.idTokenSubscription,e,t,o)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const o=this.onAuthStateChanged(()=>{o(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),o={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(o.tenantId=this.tenantId),await h1(this,o)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const o=await this.getOrInitRedirectPersistenceManager(t);return e===null?o.removeCurrentUser():o.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&tn(e)||this._popupRedirectResolver;K(t,this,"argument-error"),this.redirectPersistenceManager=await No.create(this,[tn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,o,i){if(this._deleted)return()=>{};const s=typeof t=="function"?t:t.next.bind(t);let r=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(K(l,this,"internal-error"),l.then(()=>{r||s(this.currentUser)}),typeof t=="function"){const c=e.addObserver(t,o,i);return()=>{r=!0,c()}}else{const c=e.addObserver(t);return()=>{r=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return K(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=tp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);const o=await this._getAppCheckToken();return o&&(e["X-Firebase-AppCheck"]=o),e}async _getAppCheckToken(){if(lt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&YC(`Error while retrieving App Check token: ${e.error}`),e?.token}}function gn(n){return pe(n)}class yh{constructor(e){this.auth=e,this.observer=null,this.addObserver=sw(t=>this.observer=t)}get next(){return K(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}let na={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function b1(n){na=n}function np(n){return na.loadJS(n)}function _1(){return na.recaptchaEnterpriseScript}function k1(){return na.gapiScript}function C1(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class E1{constructor(){this.enterprise=new T1}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class T1{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const I1="recaptcha-enterprise",op="NO_RECAPTCHA";class A1{constructor(e){this.type=I1,this.auth=gn(e)}async verify(e="verify",t=!1){async function o(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(r,l)=>{r1(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new s1(c);return s.tenantId==null?s._agentRecaptchaConfig=d:s._tenantRecaptchaConfigs[s.tenantId]=d,r(d.siteKey)}}).catch(c=>{l(c)})})}function i(s,r,l){const c=window.grecaptcha;gh(c)?c.enterprise.ready(()=>{c.enterprise.execute(s,{action:e}).then(d=>{r(d)}).catch(()=>{r(op)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new E1().execute("siteKey",{action:"verify"}):new Promise((s,r)=>{o(this.auth).then(l=>{if(!t&&gh(window.grecaptcha))i(l,s,r);else{if(typeof window>"u"){r(new Error("RecaptchaVerifier is only supported in browser"));return}let c=_1();c.length!==0&&(c+=l),np(c).then(()=>{i(l,s,r)}).catch(d=>{r(d)})}}).catch(l=>{r(l)})})}}async function vh(n,e,t,o=!1,i=!1){const s=new A1(n);let r;if(i)r=op;else try{r=await s.verify(t)}catch{r=await s.verify(t,!0)}const l={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const c=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:r,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const c=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:r,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return o?Object.assign(l,{captchaResp:r}):Object.assign(l,{captchaResponse:r}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function fr(n,e,t,o,i){if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const s=await vh(n,e,t,t==="getOobCode");return o(n,s)}else return o(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const r=await vh(n,e,t,t==="getOobCode");return o(n,r)}else return Promise.reject(s)})}function ip(n,e){const t=un(n,"auth");if(t.isInitialized()){const i=t.getImmediate(),s=t.getOptions();if(Dn(s,e??{}))return i;St(i,"already-initialized")}return t.initialize({options:e})}function S1(n,e){const t=e?.persistence||[],o=(Array.isArray(t)?t:[t]).map(tn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(o,e?.popupRedirectResolver)}function mr(n,e,t){const o=gn(n);K(/^https?:\/\//.test(e),o,"invalid-emulator-scheme");const i=!!t?.disableWarnings,s=sp(e),{host:r,port:l}=x1(e),c=l===null?"":`:${l}`,d={url:`${s}//${r}${c}/`},u=Object.freeze({host:r,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!o._canInitEmulator){K(o.config.emulator&&o.emulatorConfig,o,"emulator-config-failed"),K(Dn(d,o.config.emulator)&&Dn(u,o.emulatorConfig),o,"emulator-config-failed");return}o.config.emulator=d,o.emulatorConfig=u,o.settings.appVerificationDisabledForTesting=!0,zt(r)?(Rr(`${s}//${r}${c}`),Pr("Auth",!0)):i||R1()}function sp(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function x1(n){const e=sp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const o=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(o);if(i){const s=i[1];return{host:s,port:wh(o.substr(s.length+1))}}else{const[s,r]=o.split(":");return{host:s,port:wh(r)}}}function wh(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function R1(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}class oa{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return en("not implemented")}_getIdTokenResponse(e){return en("not implemented")}_linkToIdToken(e,t){return en("not implemented")}_getReauthenticationResolver(e){return en("not implemented")}}async function P1(n,e){return Gt(n,"POST","/v1/accounts:signUp",e)}async function D1(n,e){return us(n,"POST","/v1/accounts:signInWithPassword",hn(n,e))}async function rp(n,e){return Gt(n,"POST","/v1/accounts:sendOobCode",hn(n,e))}async function M1(n,e){return rp(n,e)}async function N1(n,e){return rp(n,e)}async function L1(n,e){return us(n,"POST","/v1/accounts:signInWithEmailLink",hn(n,e))}async function O1(n,e){return us(n,"POST","/v1/accounts:signInWithEmailLink",hn(n,e))}class Go extends oa{constructor(e,t,o,i=null){super("password",o),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new Go(e,t,"password")}static _fromEmailAndCode(e,t,o=null){return new Go(e,t,"emailLink",o)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fr(e,t,"signInWithPassword",D1);case"emailLink":return L1(e,{email:this._email,oobCode:this._password});default:St(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const o={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fr(e,o,"signUpPassword",P1);case"emailLink":return O1(e,{idToken:t,email:this._email,oobCode:this._password});default:St(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}async function Lo(n,e){return us(n,"POST","/v1/accounts:signInWithIdp",hn(n,e))}const B1="http://localhost";class Fn extends oa{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Fn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):St("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:o,signInMethod:i,...s}=t;if(!o||!i)return null;const r=new Fn(o,i);return r.idToken=s.idToken||void 0,r.accessToken=s.accessToken||void 0,r.secret=s.secret,r.nonce=s.nonce,r.pendingToken=s.pendingToken||null,r}_getIdTokenResponse(e){const t=this.buildRequest();return Lo(e,t)}_linkToIdToken(e,t){const o=this.buildRequest();return o.idToken=t,Lo(e,o)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Lo(e,t)}buildRequest(){const e={requestUri:B1,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Xi(t)}return e}}function $1(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function F1(n){const e=bi(_i(n)).link,t=e?bi(_i(e)).deep_link_id:null,o=bi(_i(n)).deep_link_id;return(o?bi(_i(o)).link:null)||o||t||e||n}class ia{constructor(e){const t=bi(_i(e)),o=t.apiKey??null,i=t.oobCode??null,s=$1(t.mode??null);K(o&&i&&s,"argument-error"),this.apiKey=o,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=F1(e);try{return new ia(t)}catch{return null}}}class vo{constructor(){this.providerId=vo.PROVIDER_ID}static credential(e,t){return Go._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const o=ia.parseLink(t);return K(o,"argument-error"),Go._fromEmailAndCode(e,o.code,o.tenantId)}}vo.PROVIDER_ID="password";vo.EMAIL_PASSWORD_SIGN_IN_METHOD="password";vo.EMAIL_LINK_SIGN_IN_METHOD="emailLink";class Pc{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}class hs extends Pc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Qt extends hs{constructor(){super("facebook.com")}static credential(e){return Fn._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qt.credential(e.oauthAccessToken)}catch{return null}}}Qt.FACEBOOK_SIGN_IN_METHOD="facebook.com";Qt.PROVIDER_ID="facebook.com";class Ft extends hs{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Fn._fromParams({providerId:Ft.PROVIDER_ID,signInMethod:Ft.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Ft.credentialFromTaggedObject(e)}static credentialFromError(e){return Ft.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:o}=e;if(!t&&!o)return null;try{return Ft.credential(t,o)}catch{return null}}}Ft.GOOGLE_SIGN_IN_METHOD="google.com";Ft.PROVIDER_ID="google.com";class Xt extends hs{constructor(){super("github.com")}static credential(e){return Fn._fromParams({providerId:Xt.PROVIDER_ID,signInMethod:Xt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Xt.credentialFromTaggedObject(e)}static credentialFromError(e){return Xt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Xt.credential(e.oauthAccessToken)}catch{return null}}}Xt.GITHUB_SIGN_IN_METHOD="github.com";Xt.PROVIDER_ID="github.com";class Jt extends hs{constructor(){super("twitter.com")}static credential(e,t){return Fn._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:o}=e;if(!t||!o)return null;try{return Jt.credential(t,o)}catch{return null}}}Jt.TWITTER_SIGN_IN_METHOD="twitter.com";Jt.PROVIDER_ID="twitter.com";async function V1(n,e){return us(n,"POST","/v1/accounts:signUp",hn(n,e))}class uo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,o,i=!1){const s=await Rt._fromIdTokenResponse(e,o,i),r=bh(o);return new uo({user:s,providerId:r,_tokenResponse:o,operationType:t})}static async _forOperation(e,t,o){await e._updateTokensIfNecessary(o,!0);const i=bh(o);return new uo({user:e,providerId:i,_tokenResponse:o,operationType:t})}}function bh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}class pr extends kt{constructor(e,t,o,i){super(t.code,t.message),this.operationType=o,this.user=i,Object.setPrototypeOf(this,pr.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:o}}static _fromErrorAndOperation(e,t,o,i){return new pr(e,t,o,i)}}function ap(n,e,t,o){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?pr._fromErrorAndOperation(n,s,e,o):s})}async function U1(n,e,t=!1){const o=await zo(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return uo._forOperation(n,"link",o)}async function q1(n,e,t=!1){const{auth:o}=n;if(lt(o.app))return Promise.reject(sn(o));const i="reauthenticate";try{const s=await zo(n,ap(o,i,e,n),t);K(s.idToken,o,"internal-error");const r=xc(s.idToken);K(r,o,"internal-error");const{sub:l}=r;return K(n.uid===l,o,"user-mismatch"),uo._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&St(o,"user-mismatch"),s}}async function lp(n,e,t=!1){if(lt(n.app))return Promise.reject(sn(n));const o="signIn",i=await ap(n,o,e),s=await uo._fromIdTokenResponse(n,o,i);return t||await n._updateCurrentUser(s.user),s}async function cp(n,e){return lp(gn(n),e)}async function dp(n){const e=gn(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function up(n,e,t){const o=gn(n);await fr(o,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",N1)}async function hp(n,e,t){if(lt(n.app))return Promise.reject(sn(n));const o=gn(n),r=await fr(o,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",V1).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&dp(n),c}),l=await uo._fromIdTokenResponse(o,"signIn",r);return await o._updateCurrentUser(l.user),l}function gp(n,e,t){return lt(n.app)?Promise.reject(sn(n)):cp(pe(n),vo.credential(e,t)).catch(async o=>{throw o.code==="auth/password-does-not-meet-requirements"&&dp(n),o})}async function fp(n,e){const t=pe(n),i={requestType:"VERIFY_EMAIL",idToken:await n.getIdToken()},{email:s}=await M1(t.auth,i);s!==n.email&&await n.reload()}async function H1(n,e){return Gt(n,"POST","/v1/accounts:update",e)}async function mp(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const o=pe(n),s={idToken:await o.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},r=await zo(o,H1(o.auth,s));o.displayName=r.displayName||null,o.photoURL=r.photoUrl||null;const l=o.providerData.find(({providerId:c})=>c==="password");l&&(l.displayName=o.displayName,l.photoURL=o.photoURL),await o._updateTokensIfNecessary(r)}function pp(n,e,t,o){return pe(n).onIdTokenChanged(e,t,o)}function yp(n,e,t){return pe(n).beforeAuthStateChanged(e,t)}function vp(n,e,t,o){return pe(n).onAuthStateChanged(e,t,o)}function wp(n){return pe(n).signOut()}const yr="__sak";class bp{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(yr,"1"),this.storage.removeItem(yr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}const j1=1e3,z1=10;class _p extends bp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ep(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const o=this.storage.getItem(t),i=this.localCache[t];o!==i&&e(t,i,o)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((r,l,c)=>{this.notifyListeners(r,c)});return}const o=e.key;t?this.detachListener():this.stopPolling();const i=()=>{const r=this.storage.getItem(o);!t&&this.localCache[o]===r||this.notifyListeners(o,r)},s=this.storage.getItem(o);f1()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,z1):i()}notifyListeners(e,t){this.localCache[e]=t;const o=this.listeners[e];if(o)for(const i of Array.from(o))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,o)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:o}),!0)})},j1)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}_p.type="LOCAL";const kp=_p;class Cp extends bp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Cp.type="SESSION";const Dc=Cp;function G1(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}class sa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;const o=new sa(e);return this.receivers.push(o),o}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:o,eventType:i,data:s}=t.data,r=this.handlersMap[i];if(!r?.size)return;t.ports[0].postMessage({status:"ack",eventId:o,eventType:i});const l=Array.from(r).map(async d=>d(t.origin,s)),c=await G1(l);t.ports[0].postMessage({status:"done",eventId:o,eventType:i,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}sa.receivers=[];function Mc(n="",e=10){let t="";for(let o=0;o<e;o++)t+=Math.floor(Math.random()*10);return n+t}class W1{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,o=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,r;return new Promise((l,c)=>{const d=Mc("",20);i.port1.start();const u=setTimeout(()=>{c(new Error("unsupported_event"))},o);r={messageChannel:i,onMessage(g){const m=g;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(u),s=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(m.data.response);break;default:clearTimeout(u),clearTimeout(s),c(new Error("invalid_response"));break}}},this.handlers.add(r),i.port1.addEventListener("message",r.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[i.port2])}).finally(()=>{r&&this.removeMessageHandler(r)})}}function qt(){return window}function K1(n){qt().location.href=n}function Ep(){return typeof qt().WorkerGlobalScope<"u"&&typeof qt().importScripts=="function"}async function Y1(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Q1(){return navigator?.serviceWorker?.controller||null}function X1(){return Ep()?self:null}const Tp="firebaseLocalStorageDb",J1=1,vr="firebaseLocalStorage",Ip="fbase_key";class gs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function ra(n,e){return n.transaction([vr],e?"readwrite":"readonly").objectStore(vr)}function Z1(){const n=indexedDB.deleteDatabase(Tp);return new gs(n).toPromise()}function Il(){const n=indexedDB.open(Tp,J1);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const o=n.result;try{o.createObjectStore(vr,{keyPath:Ip})}catch(i){t(i)}}),n.addEventListener("success",async()=>{const o=n.result;o.objectStoreNames.contains(vr)?e(o):(o.close(),await Z1(),e(await Il()))})})}async function _h(n,e,t){const o=ra(n,!0).put({[Ip]:e,value:t});return new gs(o).toPromise()}async function eE(n,e){const t=ra(n,!1).get(e),o=await new gs(t).toPromise();return o===void 0?null:o.value}function kh(n,e){const t=ra(n,!0).delete(e);return new gs(t).toPromise()}const tE=800,nE=3;class Ap{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Il(),this.db)}async _withRetries(e){let t=0;for(;;)try{const o=await this._openDb();return await e(o)}catch(o){if(t++>nE)throw o;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ep()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=sa._getInstance(X1()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Y1(),!this.activeServiceWorker)return;this.sender=new W1(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Q1()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Il();return await _h(e,yr,"1"),await kh(e,yr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(o=>_h(o,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(o=>eE(o,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>kh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=ra(i,!1).getAll();return new gs(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],o=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)o.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!o.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;const o=this.listeners[e];if(o)for(const i of Array.from(o))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),tE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Ap.type="LOCAL";const Sp=Ap;new ds(3e4,6e4);function xp(n,e){return e?tn(e):(K(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}class Nc extends oa{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Lo(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Lo(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Lo(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function oE(n){return lp(n.auth,new Nc(n),n.bypassAuthState)}function iE(n){const{auth:e,user:t}=n;return K(t,e,"internal-error"),q1(t,new Nc(n),n.bypassAuthState)}async function sE(n){const{auth:e,user:t}=n;return K(t,e,"internal-error"),U1(t,new Nc(n),n.bypassAuthState)}class Rp{constructor(e,t,o,i,s=!1){this.auth=e,this.resolver=o,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(o){this.reject(o)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:o,postBody:i,tenantId:s,error:r,type:l}=e;if(r){this.reject(r);return}const c={auth:this.auth,requestUri:t,sessionId:o,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return oE;case"linkViaPopup":case"linkViaRedirect":return sE;case"reauthViaPopup":case"reauthViaRedirect":return iE;default:St(this.auth,"internal-error")}}resolve(e){dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}const rE=new ds(2e3,1e4);async function Pp(n,e,t){if(lt(n.app))return Promise.reject(Nt(n,"operation-not-supported-in-this-environment"));const o=gn(n);QC(n,e,Pc);const i=xp(o,t);return new eo(o,"signInViaPopup",e,i).executeNotNull()}class eo extends Rp{constructor(e,t,o,i,s){super(e,t,i,s),this.provider=o,this.authWindow=null,this.pollId=null,eo.currentPopupAction&&eo.currentPopupAction.cancel(),eo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return K(e,this.auth,"internal-error"),e}async onExecution(){dn(this.filter.length===1,"Popup operations only handle one event");const e=Mc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Nt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Nt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,eo.currentPopupAction=null}pollUserCancellation(){const e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Nt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,rE.get())};e()}}eo.currentPopupAction=null;const aE="pendingRedirect",Gs=new Map;class lE extends Rp{constructor(e,t,o=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,o),this.eventId=null}async execute(){let e=Gs.get(this.auth._key());if(!e){try{const o=await cE(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(o)}catch(t){e=()=>Promise.reject(t)}Gs.set(this.auth._key(),e)}return this.bypassAuthState||Gs.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function cE(n,e){const t=hE(e),o=uE(n);if(!await o._isAvailable())return!1;const i=await o._get(t)==="true";return await o._remove(t),i}function dE(n,e){Gs.set(n._key(),e)}function uE(n){return tn(n._redirectPersistence)}function hE(n){return zs(aE,n.config.apiKey,n.name)}async function gE(n,e,t=!1){if(lt(n.app))return Promise.reject(sn(n));const o=gn(n),i=xp(o,e),r=await new lE(o,i,t).execute();return r&&!t&&(delete r.user._redirectEventId,await o._persistUserIfCurrent(r.user),await o._setRedirectUser(null,e)),r}const fE=600*1e3;class mE{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(o=>{this.isEventForConsumer(e,o)&&(t=!0,this.sendToConsumer(e,o),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!pE(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Dp(e)){const o=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Nt(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const o=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&o}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=fE&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ch(e))}saveEventToCache(e){this.cachedEventUids.add(Ch(e)),this.lastProcessedEventTime=Date.now()}}function Ch(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Dp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function pE(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Dp(n);default:return!1}}async function yE(n,e={}){return Gt(n,"GET","/v1/projects",e)}const vE=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,wE=/^https?/;async function bE(n){if(n.config.emulator)return;const{authorizedDomains:e}=await yE(n);for(const t of e)try{if(_E(t))return}catch{}St(n,"unauthorized-domain")}function _E(n){const e=Cl(),{protocol:t,hostname:o}=new URL(e);if(n.startsWith("chrome-extension://")){const r=new URL(n);return r.hostname===""&&o===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&r.hostname===o}if(!wE.test(t))return!1;if(vE.test(n))return o===n;const i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(o)}const kE=new ds(3e4,6e4);function Eh(){const n=qt().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function CE(n){return new Promise((e,t)=>{function o(){Eh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Eh(),t(Nt(n,"network-request-failed"))},timeout:kE.get()})}if(qt().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(qt().gapi?.load)o();else{const i=C1("iframefcb");return qt()[i]=()=>{gapi.load?o():t(Nt(n,"network-request-failed"))},np(`${k1()}?onload=${i}`).catch(s=>t(s))}}).catch(e=>{throw Ws=null,e})}let Ws=null;function EE(n){return Ws=Ws||CE(n),Ws}const TE=new ds(5e3,15e3),IE="__/auth/iframe",AE="emulator/auth/iframe",SE={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},xE=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function RE(n){const e=n.config;K(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Sc(e,AE):`https://${n.config.authDomain}/${IE}`,o={apiKey:e.apiKey,appName:n.name,v:fo},i=xE.get(n.config.apiHost);i&&(o.eid=i);const s=n._getFrameworks();return s.length&&(o.fw=s.join(",")),`${t}?${Xi(o).slice(1)}`}async function PE(n){const e=await EE(n),t=qt().gapi;return K(t,n,"internal-error"),e.open({where:document.body,url:RE(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:SE,dontclear:!0},o=>new Promise(async(i,s)=>{await o.restyle({setHideOnLeave:!1});const r=Nt(n,"network-request-failed"),l=qt().setTimeout(()=>{s(r)},TE.get());function c(){qt().clearTimeout(l),i(o)}o.ping(c).then(c,()=>{s(r)})}))}const DE={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ME=500,NE=600,LE="_blank",OE="http://localhost";class Th{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function BE(n,e,t,o=ME,i=NE){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),r=Math.max((window.screen.availWidth-o)/2,0).toString();let l="";const c={...DE,width:o.toString(),height:i.toString(),top:s,left:r},d=ot().toLowerCase();t&&(l=Ym(d)?LE:t),Wm(d)&&(e=e||OE,c.scrollbars="yes");const u=Object.entries(c).reduce((m,[v,E])=>`${m}${v}=${E},`,"");if(g1(d)&&l!=="_self")return $E(e||"",l),new Th(null);const g=window.open(e||"",l,u);K(g,n,"popup-blocked");try{g.focus()}catch{}return new Th(g)}function $E(n,e){const t=document.createElement("a");t.href=n,t.target=e;const o=document.createEvent("MouseEvent");o.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(o)}const FE="__/auth/handler",VE="emulator/auth/handler",UE=encodeURIComponent("fac");async function Ih(n,e,t,o,i,s){K(n.config.authDomain,n,"auth-domain-config-required"),K(n.config.apiKey,n,"invalid-api-key");const r={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:o,v:fo,eventId:i};if(e instanceof Pc){e.setDefaultLanguage(n.languageCode),r.providerId=e.providerId||"",iw(e.getCustomParameters())||(r.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,g]of Object.entries({}))r[u]=g}if(e instanceof hs){const u=e.getScopes().filter(g=>g!=="");u.length>0&&(r.scopes=u.join(","))}n.tenantId&&(r.tid=n.tenantId);const l=r;for(const u of Object.keys(l))l[u]===void 0&&delete l[u];const c=await n._getAppCheckToken(),d=c?`#${UE}=${encodeURIComponent(c)}`:"";return`${qE(n)}?${Xi(l).slice(1)}${d}`}function qE({config:n}){return n.emulator?Sc(n,VE):`https://${n.authDomain}/${FE}`}const ja="webStorageSupport";class HE{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Dc,this._completeRedirectFn=gE,this._overrideRedirectResult=dE}async _openPopup(e,t,o,i){dn(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const s=await Ih(e,t,o,Cl(),i);return BE(e,s,Mc())}async _openRedirect(e,t,o,i){await this._originValidation(e);const s=await Ih(e,t,o,Cl(),i);return K1(s),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(dn(s,"If manager is not set, promise should be"),s)}const o=this.initAndGetManager(e);return this.eventManagers[t]={promise:o},o.catch(()=>{delete this.eventManagers[t]}),o}async initAndGetManager(e){const t=await PE(e),o=new mE(e);return t.register("authEvent",i=>(K(i?.authEvent,e,"invalid-auth-event"),{status:o.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:o},this.iframes[e._key()]=t,o}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(ja,{type:ja},i=>{const s=i?.[0]?.[ja];s!==void 0&&t(!!s),St(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=bE(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return ep()||Km()||Rc()}}const Mp=HE;var Ah="@firebase/auth",Sh="1.11.1";class jE{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(o=>{e(o?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){K(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}function zE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function GE(n){It(new _t("auth",(e,{options:t})=>{const o=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:r,authDomain:l}=o.options;K(r&&!r.includes(":"),"invalid-api-key",{appName:o.name});const c={apiKey:r,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:tp(n)},d=new w1(o,i,s,c);return S1(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,o)=>{e.getProvider("auth-internal").initialize()})),It(new _t("auth-internal",e=>{const t=gn(e.getProvider("auth").getImmediate());return(o=>new jE(o))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),nt(Ah,Sh,zE(n)),nt(Ah,Sh,"esm2020")}const WE=300,KE=vg("authIdTokenMaxAge")||WE;let xh=null;const YE=n=>async e=>{const t=e&&await e.getIdTokenResult(),o=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(o&&o>KE)return;const i=t?.token;xh!==i&&(xh=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Np(n=Ji()){const e=un(n,"auth");if(e.isInitialized())return e.getImmediate();const t=ip(n,{popupRedirectResolver:Mp,persistence:[Sp,kp,Dc]}),o=vg("authTokenSyncURL");if(o&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(o,location.origin);if(location.origin===s.origin){const r=YE(s.toString());yp(t,r,()=>r(t.currentUser)),pp(t,l=>r(l))}}const i=pg("auth");return i&&mr(t,`http://${i}`),t}function QE(){return document.getElementsByTagName("head")?.[0]??document}b1({loadJS(n){return new Promise((e,t)=>{const o=document.createElement("script");o.setAttribute("src",n),o.onload=e,o.onerror=i=>{const s=Nt("internal-error");s.customData=i,t(s)},o.type="text/javascript",o.charset="UTF-8",QE().appendChild(o)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});GE("Browser");const XE=Object.freeze(Object.defineProperty({__proto__:null,ActionCodeURL:ia,AuthCredential:oa,EmailAuthCredential:Go,EmailAuthProvider:vo,FacebookAuthProvider:Qt,GithubAuthProvider:Xt,GoogleAuthProvider:Ft,OAuthCredential:Fn,TwitterAuthProvider:Jt,beforeAuthStateChanged:yp,browserLocalPersistence:kp,browserPopupRedirectResolver:Mp,browserSessionPersistence:Dc,connectAuthEmulator:mr,createUserWithEmailAndPassword:hp,getAuth:Np,getIdTokenResult:Hm,inMemoryPersistence:Tl,indexedDBLocalPersistence:Sp,initializeAuth:ip,onAuthStateChanged:vp,onIdTokenChanged:pp,prodErrorMap:$m,reload:jm,sendEmailVerification:fp,sendPasswordResetEmail:up,signInWithCredential:cp,signInWithEmailAndPassword:gp,signInWithPopup:Pp,signOut:wp,updateProfile:mp},Symbol.toStringTag,{value:"Module"}));const Lp="firebasestorage.googleapis.com",Op="storageBucket",JE=120*1e3,ZE=600*1e3;class Se extends kt{constructor(e,t,o=0){super(za(e),`Firebase Storage: ${t} (${za(e)})`),this.status_=o,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Se.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return za(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var Ae;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(Ae||(Ae={}));function za(n){return"storage/"+n}function Lc(){const n="An unknown error occurred, please check the error payload for server response.";return new Se(Ae.UNKNOWN,n)}function eT(n){return new Se(Ae.OBJECT_NOT_FOUND,"Object '"+n+"' does not exist.")}function tT(n){return new Se(Ae.QUOTA_EXCEEDED,"Quota for bucket '"+n+"' exceeded, please view quota on https://firebase.google.com/pricing/.")}function nT(){const n="User is not authenticated, please authenticate using Firebase Authentication and try again.";return new Se(Ae.UNAUTHENTICATED,n)}function oT(){return new Se(Ae.UNAUTHORIZED_APP,"This app does not have permission to access Firebase Storage on this project.")}function iT(n){return new Se(Ae.UNAUTHORIZED,"User does not have permission to access '"+n+"'.")}function sT(){return new Se(Ae.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function rT(){return new Se(Ae.CANCELED,"User canceled the upload/download.")}function aT(n){return new Se(Ae.INVALID_URL,"Invalid URL '"+n+"'.")}function lT(n){return new Se(Ae.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function cT(){return new Se(Ae.NO_DEFAULT_BUCKET,"No default bucket found. Did you set the '"+Op+"' property when initializing the app?")}function dT(){return new Se(Ae.CANNOT_SLICE_BLOB,"Cannot slice blob for upload. Please retry the upload.")}function uT(){return new Se(Ae.NO_DOWNLOAD_URL,"The given file does not have any download URLs.")}function hT(n){return new Se(Ae.UNSUPPORTED_ENVIRONMENT,`${n} is missing. Make sure to install the required polyfills. See https://firebase.google.com/docs/web/environments-js-sdk#polyfills for more information.`)}function wr(n){return new Se(Ae.INVALID_ARGUMENT,n)}function Bp(){return new Se(Ae.APP_DELETED,"The Firebase app was deleted.")}function $p(n){return new Se(Ae.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}function Li(n,e){return new Se(Ae.INVALID_FORMAT,"String does not match format '"+n+"': "+e)}function vi(n){throw new Se(Ae.INTERNAL_ERROR,"Internal error: "+n)}class ft{constructor(e,t){this.bucket=e,this.path_=t}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,t){let o;try{o=ft.makeFromUrl(e,t)}catch{return new ft(e,"")}if(o.path==="")return o;throw lT(e)}static makeFromUrl(e,t){let o=null;const i="([A-Za-z0-9.\\-_]+)";function s(j){j.path.charAt(j.path.length-1)==="/"&&(j.path_=j.path_.slice(0,-1))}const r="(/(.*))?$",l=new RegExp("^gs://"+i+r,"i"),c={bucket:1,path:3};function d(j){j.path_=decodeURIComponent(j.path)}const u="v[A-Za-z0-9_]+",g=t.replace(/[.]/g,"\\."),m="(/([^?#]*).*)?$",v=new RegExp(`^https?://${g}/${u}/b/${i}/o${m}`,"i"),E={bucket:1,path:3},k=t===Lp?"(?:storage.googleapis.com|storage.cloud.google.com)":t,x="([^?#]*)",P=new RegExp(`^https?://${k}/${i}/${x}`,"i"),B=[{regex:l,indices:c,postModify:s},{regex:v,indices:E,postModify:d},{regex:P,indices:{bucket:1,path:2},postModify:d}];for(let j=0;j<B.length;j++){const V=B[j],$=V.regex.exec(e);if($){const A=$[V.indices.bucket];let b=$[V.indices.path];b||(b=""),o=new ft(A,b),V.postModify(o);break}}if(o==null)throw aT(e);return o}}class gT{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}function fT(n,e,t){let o=1,i=null,s=null,r=!1,l=0;function c(){return l===2}let d=!1;function u(...x){d||(d=!0,e.apply(null,x))}function g(x){i=setTimeout(()=>{i=null,n(v,c())},x)}function m(){s&&clearTimeout(s)}function v(x,...P){if(d){m();return}if(x){m(),u.call(null,x,...P);return}if(c()||r){m(),u.call(null,x,...P);return}o<64&&(o*=2);let B;l===1?(l=2,B=0):B=(o+Math.random())*1e3,g(B)}let E=!1;function k(x){E||(E=!0,m(),!d&&(i!==null?(x||(l=2),clearTimeout(i),g(0)):x||(l=1)))}return g(0),s=setTimeout(()=>{r=!0,k(!0)},t),k}function mT(n){n(!1)}function pT(n){return n!==void 0}function yT(n){return typeof n=="object"&&!Array.isArray(n)}function Oc(n){return typeof n=="string"||n instanceof String}function Rh(n){return Bc()&&n instanceof Blob}function Bc(){return typeof Blob<"u"}function Ph(n,e,t,o){if(o<e)throw wr(`Invalid value for '${n}'. Expected ${e} or greater.`);if(o>t)throw wr(`Invalid value for '${n}'. Expected ${t} or less.`)}function $c(n,e,t){let o=e;return t==null&&(o=`https://${e}`),`${t}://${o}/v0${n}`}function Fp(n){const e=encodeURIComponent;let t="?";for(const o in n)if(n.hasOwnProperty(o)){const i=e(o)+"="+e(n[o]);t=t+i+"&"}return t=t.slice(0,-1),t}var no;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(no||(no={}));function vT(n,e){const t=n>=500&&n<600,i=[408,429].indexOf(n)!==-1,s=e.indexOf(n)!==-1;return t||i||s}class wT{constructor(e,t,o,i,s,r,l,c,d,u,g,m=!0,v=!1){this.url_=e,this.method_=t,this.headers_=o,this.body_=i,this.successCodes_=s,this.additionalRetryCodes_=r,this.callback_=l,this.errorCallback_=c,this.timeout_=d,this.progressCallback_=u,this.connectionFactory_=g,this.retry=m,this.isUsingEmulator=v,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((E,k)=>{this.resolve_=E,this.reject_=k,this.start_()})}start_(){const e=(o,i)=>{if(i){o(!1,new Ns(!1,null,!0));return}const s=this.connectionFactory_();this.pendingConnection_=s;const r=l=>{const c=l.loaded,d=l.lengthComputable?l.total:-1;this.progressCallback_!==null&&this.progressCallback_(c,d)};this.progressCallback_!==null&&s.addUploadProgressListener(r),s.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&s.removeUploadProgressListener(r),this.pendingConnection_=null;const l=s.getErrorCode()===no.NO_ERROR,c=s.getStatus();if(!l||vT(c,this.additionalRetryCodes_)&&this.retry){const u=s.getErrorCode()===no.ABORT;o(!1,new Ns(!1,null,u));return}const d=this.successCodes_.indexOf(c)!==-1;o(!0,new Ns(d,s))})},t=(o,i)=>{const s=this.resolve_,r=this.reject_,l=i.connection;if(i.wasSuccessCode)try{const c=this.callback_(l,l.getResponse());pT(c)?s(c):s()}catch(c){r(c)}else if(l!==null){const c=Lc();c.serverResponse=l.getErrorText(),this.errorCallback_?r(this.errorCallback_(l,c)):r(c)}else if(i.canceled){const c=this.appDelete_?Bp():rT();r(c)}else{const c=sT();r(c)}};this.canceled_?t(!1,new Ns(!1,null,!0)):this.backoffId_=fT(e,t,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&mT(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Ns{constructor(e,t,o){this.wasSuccessCode=e,this.connection=t,this.canceled=!!o}}function bT(n,e){e!==null&&e.length>0&&(n.Authorization="Firebase "+e)}function _T(n,e){n["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function kT(n,e){e&&(n["X-Firebase-GMPID"]=e)}function CT(n,e){e!==null&&(n["X-Firebase-AppCheck"]=e)}function ET(n,e,t,o,i,s,r=!0,l=!1){const c=Fp(n.urlParams),d=n.url+c,u=Object.assign({},n.headers);return kT(u,e),bT(u,t),_T(u,s),CT(u,o),new wT(d,n.method,u,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,i,r,l)}function TT(){return typeof BlobBuilder<"u"?BlobBuilder:typeof WebKitBlobBuilder<"u"?WebKitBlobBuilder:void 0}function IT(...n){const e=TT();if(e!==void 0){const t=new e;for(let o=0;o<n.length;o++)t.append(n[o]);return t.getBlob()}else{if(Bc())return new Blob(n);throw new Se(Ae.UNSUPPORTED_ENVIRONMENT,"This browser doesn't seem to support creating Blobs")}}function AT(n,e,t){return n.webkitSlice?n.webkitSlice(e,t):n.mozSlice?n.mozSlice(e,t):n.slice?n.slice(e,t):null}function ST(n){if(typeof atob>"u")throw hT("base-64");return atob(n)}const Pt={RAW:"raw",BASE64:"base64",BASE64URL:"base64url",DATA_URL:"data_url"};class Ga{constructor(e,t){this.data=e,this.contentType=t||null}}function Vp(n,e){switch(n){case Pt.RAW:return new Ga(Up(e));case Pt.BASE64:case Pt.BASE64URL:return new Ga(qp(n,e));case Pt.DATA_URL:return new Ga(RT(e),PT(e))}throw Lc()}function Up(n){const e=[];for(let t=0;t<n.length;t++){let o=n.charCodeAt(t);if(o<=127)e.push(o);else if(o<=2047)e.push(192|o>>6,128|o&63);else if((o&64512)===55296)if(!(t<n.length-1&&(n.charCodeAt(t+1)&64512)===56320))e.push(239,191,189);else{const s=o,r=n.charCodeAt(++t);o=65536|(s&1023)<<10|r&1023,e.push(240|o>>18,128|o>>12&63,128|o>>6&63,128|o&63)}else(o&64512)===56320?e.push(239,191,189):e.push(224|o>>12,128|o>>6&63,128|o&63)}return new Uint8Array(e)}function xT(n){let e;try{e=decodeURIComponent(n)}catch{throw Li(Pt.DATA_URL,"Malformed data URL.")}return Up(e)}function qp(n,e){switch(n){case Pt.BASE64:{const i=e.indexOf("-")!==-1,s=e.indexOf("_")!==-1;if(i||s)throw Li(n,"Invalid character '"+(i?"-":"_")+"' found: is it base64url encoded?");break}case Pt.BASE64URL:{const i=e.indexOf("+")!==-1,s=e.indexOf("/")!==-1;if(i||s)throw Li(n,"Invalid character '"+(i?"+":"/")+"' found: is it base64 encoded?");e=e.replace(/-/g,"+").replace(/_/g,"/");break}}let t;try{t=ST(e)}catch(i){throw i.message.includes("polyfill")?i:Li(n,"Invalid character found")}const o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);return o}class Hp{constructor(e){this.base64=!1,this.contentType=null;const t=e.match(/^data:([^,]+)?,/);if(t===null)throw Li(Pt.DATA_URL,"Must be formatted 'data:[<mediatype>][;base64],<data>");const o=t[1]||null;o!=null&&(this.base64=DT(o,";base64"),this.contentType=this.base64?o.substring(0,o.length-7):o),this.rest=e.substring(e.indexOf(",")+1)}}function RT(n){const e=new Hp(n);return e.base64?qp(Pt.BASE64,e.rest):xT(e.rest)}function PT(n){return new Hp(n).contentType}function DT(n,e){return n.length>=e.length?n.substring(n.length-e.length)===e:!1}class Zt{constructor(e,t){let o=0,i="";Rh(e)?(this.data_=e,o=e.size,i=e.type):e instanceof ArrayBuffer?(t?this.data_=new Uint8Array(e):(this.data_=new Uint8Array(e.byteLength),this.data_.set(new Uint8Array(e))),o=this.data_.length):e instanceof Uint8Array&&(t?this.data_=e:(this.data_=new Uint8Array(e.length),this.data_.set(e)),o=e.length),this.size_=o,this.type_=i}size(){return this.size_}type(){return this.type_}slice(e,t){if(Rh(this.data_)){const o=this.data_,i=AT(o,e,t);return i===null?null:new Zt(i)}else{const o=new Uint8Array(this.data_.buffer,e,t-e);return new Zt(o,!0)}}static getBlob(...e){if(Bc()){const t=e.map(o=>o instanceof Zt?o.data_:o);return new Zt(IT.apply(null,t))}else{const t=e.map(r=>Oc(r)?Vp(Pt.RAW,r).data:r.data_);let o=0;t.forEach(r=>{o+=r.byteLength});const i=new Uint8Array(o);let s=0;return t.forEach(r=>{for(let l=0;l<r.length;l++)i[s++]=r[l]}),new Zt(i,!0)}}uploadData(){return this.data_}}function jp(n){let e;try{e=JSON.parse(n)}catch{return null}return yT(e)?e:null}function MT(n){if(n.length===0)return null;const e=n.lastIndexOf("/");return e===-1?"":n.slice(0,e)}function NT(n,e){const t=e.split("/").filter(o=>o.length>0).join("/");return n.length===0?t:n+"/"+t}function zp(n){const e=n.lastIndexOf("/",n.length-2);return e===-1?n:n.slice(e+1)}function LT(n,e){return e}class rt{constructor(e,t,o,i){this.server=e,this.local=t||e,this.writable=!!o,this.xform=i||LT}}let Ls=null;function OT(n){return!Oc(n)||n.length<2?n:zp(n)}function Gp(){if(Ls)return Ls;const n=[];n.push(new rt("bucket")),n.push(new rt("generation")),n.push(new rt("metageneration")),n.push(new rt("name","fullPath",!0));function e(s,r){return OT(r)}const t=new rt("name");t.xform=e,n.push(t);function o(s,r){return r!==void 0?Number(r):r}const i=new rt("size");return i.xform=o,n.push(i),n.push(new rt("timeCreated")),n.push(new rt("updated")),n.push(new rt("md5Hash",null,!0)),n.push(new rt("cacheControl",null,!0)),n.push(new rt("contentDisposition",null,!0)),n.push(new rt("contentEncoding",null,!0)),n.push(new rt("contentLanguage",null,!0)),n.push(new rt("contentType",null,!0)),n.push(new rt("metadata","customMetadata",!0)),Ls=n,Ls}function BT(n,e){function t(){const o=n.bucket,i=n.fullPath,s=new ft(o,i);return e._makeStorageReference(s)}Object.defineProperty(n,"ref",{get:t})}function $T(n,e,t){const o={};o.type="file";const i=t.length;for(let s=0;s<i;s++){const r=t[s];o[r.local]=r.xform(o,e[r.server])}return BT(o,n),o}function Wp(n,e,t){const o=jp(e);return o===null?null:$T(n,o,t)}function FT(n,e,t,o){const i=jp(e);if(i===null||!Oc(i.downloadTokens))return null;const s=i.downloadTokens;if(s.length===0)return null;const r=encodeURIComponent;return s.split(",").map(d=>{const u=n.bucket,g=n.fullPath,m="/b/"+r(u)+"/o/"+r(g),v=$c(m,t,o),E=Fp({alt:"media",token:d});return v+E})[0]}function VT(n,e){const t={},o=e.length;for(let i=0;i<o;i++){const s=e[i];s.writable&&(t[s.server]=n[s.local])}return JSON.stringify(t)}class Kp{constructor(e,t,o,i){this.url=e,this.method=t,this.handler=o,this.timeout=i,this.urlParams={},this.headers={},this.body=null,this.errorHandler=null,this.progressCallback=null,this.successCodes=[200],this.additionalRetryCodes=[]}}function Yp(n){if(!n)throw Lc()}function UT(n,e){function t(o,i){const s=Wp(n,i,e);return Yp(s!==null),s}return t}function qT(n,e){function t(o,i){const s=Wp(n,i,e);return Yp(s!==null),FT(s,i,n.host,n._protocol)}return t}function Qp(n){function e(t,o){let i;return t.getStatus()===401?t.getErrorText().includes("Firebase App Check token is invalid")?i=oT():i=nT():t.getStatus()===402?i=tT(n.bucket):t.getStatus()===403?i=iT(n.path):i=o,i.status=t.getStatus(),i.serverResponse=o.serverResponse,i}return e}function HT(n){const e=Qp(n);function t(o,i){let s=e(o,i);return o.getStatus()===404&&(s=eT(n.path)),s.serverResponse=i.serverResponse,s}return t}function jT(n,e,t){const o=e.fullServerUrl(),i=$c(o,n.host,n._protocol),s="GET",r=n.maxOperationRetryTime,l=new Kp(i,s,qT(n,t),r);return l.errorHandler=HT(e),l}function zT(n,e){return n&&n.contentType||e&&e.type()||"application/octet-stream"}function GT(n,e,t){const o=Object.assign({},t);return o.fullPath=n.path,o.size=e.size(),o.contentType||(o.contentType=zT(null,e)),o}function WT(n,e,t,o,i){const s=e.bucketOnlyServerUrl(),r={"X-Goog-Upload-Protocol":"multipart"};function l(){let B="";for(let j=0;j<2;j++)B=B+Math.random().toString().slice(2);return B}const c=l();r["Content-Type"]="multipart/related; boundary="+c;const d=GT(e,o,i),u=VT(d,t),g="--"+c+`\r
Content-Type: application/json; charset=utf-8\r
\r
`+u+`\r
--`+c+`\r
Content-Type: `+d.contentType+`\r
\r
`,m=`\r
--`+c+"--",v=Zt.getBlob(g,o,m);if(v===null)throw dT();const E={name:d.fullPath},k=$c(s,n.host,n._protocol),x="POST",P=n.maxUploadRetryTime,O=new Kp(k,x,UT(n,t),P);return O.urlParams=E,O.headers=r,O.body=v.uploadData(),O.errorHandler=Qp(e),O}class KT{constructor(){this.sent_=!1,this.xhr_=new XMLHttpRequest,this.initXhr(),this.errorCode_=no.NO_ERROR,this.sendPromise_=new Promise(e=>{this.xhr_.addEventListener("abort",()=>{this.errorCode_=no.ABORT,e()}),this.xhr_.addEventListener("error",()=>{this.errorCode_=no.NETWORK_ERROR,e()}),this.xhr_.addEventListener("load",()=>{e()})})}send(e,t,o,i,s){if(this.sent_)throw vi("cannot .send() more than once");if(zt(e)&&o&&(this.xhr_.withCredentials=!0),this.sent_=!0,this.xhr_.open(t,e,!0),s!==void 0)for(const r in s)s.hasOwnProperty(r)&&this.xhr_.setRequestHeader(r,s[r].toString());return i!==void 0?this.xhr_.send(i):this.xhr_.send(),this.sendPromise_}getErrorCode(){if(!this.sent_)throw vi("cannot .getErrorCode() before sending");return this.errorCode_}getStatus(){if(!this.sent_)throw vi("cannot .getStatus() before sending");try{return this.xhr_.status}catch{return-1}}getResponse(){if(!this.sent_)throw vi("cannot .getResponse() before sending");return this.xhr_.response}getErrorText(){if(!this.sent_)throw vi("cannot .getErrorText() before sending");return this.xhr_.statusText}abort(){this.xhr_.abort()}getResponseHeader(e){return this.xhr_.getResponseHeader(e)}addUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.addEventListener("progress",e)}removeUploadProgressListener(e){this.xhr_.upload!=null&&this.xhr_.upload.removeEventListener("progress",e)}}class YT extends KT{initXhr(){this.xhr_.responseType="text"}}function Xp(){return new YT}class ho{constructor(e,t){this._service=e,t instanceof ft?this._location=t:this._location=ft.makeFromUrl(t,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,t){return new ho(e,t)}get root(){const e=new ft(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return zp(this._location.path)}get storage(){return this._service}get parent(){const e=MT(this._location.path);if(e===null)return null;const t=new ft(this._location.bucket,e);return new ho(this._service,t)}_throwIfRoot(e){if(this._location.path==="")throw $p(e)}}function QT(n,e,t){n._throwIfRoot("uploadBytes");const o=WT(n.storage,n._location,Gp(),new Zt(e,!0),t);return n.storage.makeRequestWithTokens(o,Xp).then(i=>({metadata:i,ref:n}))}function XT(n){n._throwIfRoot("getDownloadURL");const e=jT(n.storage,n._location,Gp());return n.storage.makeRequestWithTokens(e,Xp).then(t=>{if(t===null)throw uT();return t})}function JT(n,e){const t=NT(n._location.path,e),o=new ft(n._location.bucket,t);return new ho(n.storage,o)}function ZT(n){return/^[A-Za-z]+:\/\//.test(n)}function eI(n,e){return new ho(n,e)}function Jp(n,e){if(n instanceof Fc){const t=n;if(t._bucket==null)throw cT();const o=new ho(t,t._bucket);return e!=null?Jp(o,e):o}else return e!==void 0?JT(n,e):n}function tI(n,e){if(e&&ZT(e)){if(n instanceof Fc)return eI(n,e);throw wr("To use ref(service, url), the first argument must be a Storage instance.")}else return Jp(n,e)}function Dh(n,e){const t=e?.[Op];return t==null?null:ft.makeFromBucketSpec(t,n)}function nI(n,e,t,o={}){n.host=`${e}:${t}`;const i=zt(e);i&&(Rr(`https://${n.host}/b`),Pr("Storage",!0)),n._isUsingEmulator=!0,n._protocol=i?"https":"http";const{mockUserToken:s}=o;s&&(n._overrideAuthToken=typeof s=="string"?s:wg(s,n.app.options.projectId))}class Fc{constructor(e,t,o,i,s,r=!1){this.app=e,this._authProvider=t,this._appCheckProvider=o,this._url=i,this._firebaseVersion=s,this._isUsingEmulator=r,this._bucket=null,this._host=Lp,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=JE,this._maxUploadRetryTime=ZE,this._requests=new Set,i!=null?this._bucket=ft.makeFromBucketSpec(i,this._host):this._bucket=Dh(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=ft.makeFromBucketSpec(this._url,e):this._bucket=Dh(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Ph("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Ph("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const t=await e.getToken();if(t!==null)return t.accessToken}return null}async _getAppCheckToken(){if(lt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new ho(this,e)}_makeRequest(e,t,o,i,s=!0){if(this._deleted)return new gT(Bp());{const r=ET(e,this._appId,o,i,t,this._firebaseVersion,s,this._isUsingEmulator);return this._requests.add(r),r.getPromise().then(()=>this._requests.delete(r),()=>this._requests.delete(r)),r}}async makeRequestWithTokens(e,t){const[o,i]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,t,o,i).getPromise()}}const Mh="@firebase/storage",Nh="0.14.0";const Zp="storage";function oI(n,e,t){return n=pe(n),QT(n,e,t)}function iI(n){return n=pe(n),XT(n)}function sI(n,e){return n=pe(n),tI(n,e)}function ey(n=Ji(),e){n=pe(n);const o=un(n,Zp).getImmediate({identifier:e}),i=Bl("storage");return i&&br(o,...i),o}function br(n,e,t,o={}){nI(n,e,t,o)}function rI(n,{instanceIdentifier:e}){const t=n.getProvider("app").getImmediate(),o=n.getProvider("auth-internal"),i=n.getProvider("app-check-internal");return new Fc(t,o,i,e,fo)}function aI(){It(new _t(Zp,rI,"PUBLIC").setMultipleInstances(!0)),nt(Mh,Nh,""),nt(Mh,Nh,"esm2020")}aI();const f2=Object.freeze(Object.defineProperty({__proto__:null,StorageError:Se,get StorageErrorCode(){return Ae},StringFormat:Pt,_FbsBlob:Zt,_Location:ft,_dataFromString:Vp,_invalidArgument:wr,_invalidRootOperation:$p,connectStorageEmulator:br,getDownloadURL:iI,getStorage:ey,ref:sI,uploadBytes:oI},Symbol.toStringTag,{value:"Module"}));const lI="type.googleapis.com/google.protobuf.Int64Value",cI="type.googleapis.com/google.protobuf.UInt64Value";function ty(n,e){const t={};for(const o in n)n.hasOwnProperty(o)&&(t[o]=e(n[o]));return t}function _r(n){if(n==null)return null;if(n instanceof Number&&(n=n.valueOf()),typeof n=="number"&&isFinite(n)||n===!0||n===!1||Object.prototype.toString.call(n)==="[object String]")return n;if(n instanceof Date)return n.toISOString();if(Array.isArray(n))return n.map(e=>_r(e));if(typeof n=="function"||typeof n=="object")return ty(n,e=>_r(e));throw new Error("Data cannot be encoded in JSON: "+n)}function Wo(n){if(n==null)return n;if(n["@type"])switch(n["@type"]){case lI:case cI:{const e=Number(n.value);if(isNaN(e))throw new Error("Data cannot be decoded from JSON: "+n);return e}default:throw new Error("Data cannot be decoded from JSON: "+n)}return Array.isArray(n)?n.map(e=>Wo(e)):typeof n=="function"||typeof n=="object"?ty(n,e=>Wo(e)):n}const Vc="functions";const Lh={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ct extends kt{constructor(e,t,o){super(`${Vc}/${e}`,t||""),this.details=o,Object.setPrototypeOf(this,ct.prototype)}}function dI(n){if(n>=200&&n<300)return"ok";switch(n){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function kr(n,e){let t=dI(n),o=t,i;try{const s=e&&e.error;if(s){const r=s.status;if(typeof r=="string"){if(!Lh[r])return new ct("internal","internal");t=Lh[r],o=r}const l=s.message;typeof l=="string"&&(o=l),i=s.details,i!==void 0&&(i=Wo(i))}}catch{}return t==="ok"?null:new ct(t,o,i)}class uI{constructor(e,t,o,i){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,lt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=t.getImmediate({optional:!0}),this.messaging=o.getImmediate({optional:!0}),this.auth||t.get().then(s=>this.auth=s,()=>{}),this.messaging||o.get().then(s=>this.messaging=s,()=>{}),this.appCheck||i?.get().then(s=>this.appCheck=s,()=>{})}async getAuthToken(){if(this.auth)try{return(await this.auth.getToken())?.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const t=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return t.error?null:t.token}return null}async getContext(e){const t=await this.getAuthToken(),o=await this.getMessagingToken(),i=await this.getAppCheckToken(e);return{authToken:t,messagingToken:o,appCheckToken:i}}}const Al="us-central1",hI=/^data: (.*?)(?:\n|$)/;function gI(n){let e=null;return{promise:new Promise((t,o)=>{e=setTimeout(()=>{o(new ct("deadline-exceeded","deadline-exceeded"))},n)}),cancel:()=>{e&&clearTimeout(e)}}}class fI{constructor(e,t,o,i,s=Al,r=(...l)=>fetch(...l)){this.app=e,this.fetchImpl=r,this.emulatorOrigin=null,this.contextProvider=new uI(e,t,o,i),this.cancelAllRequests=new Promise(l=>{this.deleteService=()=>Promise.resolve(l())});try{const l=new URL(s);this.customDomain=l.origin+(l.pathname==="/"?"":l.pathname),this.region=Al}catch{this.customDomain=null,this.region=s}}_delete(){return this.deleteService()}_url(e){const t=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${t}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${t}.cloudfunctions.net/${e}`}}function mI(n,e,t){const o=zt(e);n.emulatorOrigin=`http${o?"s":""}://${e}:${t}`,o&&(Rr(n.emulatorOrigin+"/backends"),Pr("Functions",!0))}function pI(n,e,t){const o=i=>vI(n,e,i,t||{});return o.stream=(i,s)=>bI(n,e,i,s),o}function ny(n){return n.emulatorOrigin&&zt(n.emulatorOrigin)?"include":void 0}async function yI(n,e,t,o,i){t["Content-Type"]="application/json";let s;try{s=await o(n,{method:"POST",body:JSON.stringify(e),headers:t,credentials:ny(i)})}catch{return{status:0,json:null}}let r=null;try{r=await s.json()}catch{}return{status:s.status,json:r}}async function oy(n,e){const t={},o=await n.contextProvider.getContext(e.limitedUseAppCheckTokens);return o.authToken&&(t.Authorization="Bearer "+o.authToken),o.messagingToken&&(t["Firebase-Instance-ID-Token"]=o.messagingToken),o.appCheckToken!==null&&(t["X-Firebase-AppCheck"]=o.appCheckToken),t}function vI(n,e,t,o){const i=n._url(e);return wI(n,i,t,o)}async function wI(n,e,t,o){t=_r(t);const i={data:t},s=await oy(n,o),r=o.timeout||7e4,l=gI(r),c=await Promise.race([yI(e,i,s,n.fetchImpl,n),l.promise,n.cancelAllRequests]);if(l.cancel(),!c)throw new ct("cancelled","Firebase Functions instance was deleted.");const d=kr(c.status,c.json);if(d)throw d;if(!c.json)throw new ct("internal","Response is not valid JSON object.");let u=c.json.data;if(typeof u>"u"&&(u=c.json.result),typeof u>"u")throw new ct("internal","Response is missing data field.");return{data:Wo(u)}}function bI(n,e,t,o){const i=n._url(e);return _I(n,i,t,o||{})}async function _I(n,e,t,o){t=_r(t);const i={data:t},s=await oy(n,o);s["Content-Type"]="application/json",s.Accept="text/event-stream";let r;try{r=await n.fetchImpl(e,{method:"POST",body:JSON.stringify(i),headers:s,signal:o?.signal,credentials:ny(n)})}catch(m){if(m instanceof Error&&m.name==="AbortError"){const E=new ct("cancelled","Request was cancelled.");return{data:Promise.reject(E),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(E)}}}}}}const v=kr(0,null);return{data:Promise.reject(v),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(v)}}}}}}let l,c;const d=new Promise((m,v)=>{l=m,c=v});o?.signal?.addEventListener("abort",()=>{const m=new ct("cancelled","Request was cancelled.");c(m)});const u=r.body.getReader(),g=kI(u,l,c,o?.signal);return{stream:{[Symbol.asyncIterator](){const m=g.getReader();return{async next(){const{value:v,done:E}=await m.read();return{value:v,done:E}},async return(){return await m.cancel(),{done:!0,value:void 0}}}}},data:d}}function kI(n,e,t,o){const i=(r,l)=>{const c=r.match(hI);if(!c)return;const d=c[1];try{const u=JSON.parse(d);if("result"in u){e(Wo(u.result));return}if("message"in u){l.enqueue(Wo(u.message));return}if("error"in u){const g=kr(0,u);l.error(g),t(g);return}}catch(u){if(u instanceof ct){l.error(u),t(u);return}}},s=new TextDecoder;return new ReadableStream({start(r){let l="";return c();async function c(){if(o?.aborted){const d=new ct("cancelled","Request was cancelled");return r.error(d),t(d),Promise.resolve()}try{const{value:d,done:u}=await n.read();if(u){l.trim()&&i(l.trim(),r),r.close();return}if(o?.aborted){const m=new ct("cancelled","Request was cancelled");r.error(m),t(m),await n.cancel();return}l+=s.decode(d,{stream:!0});const g=l.split(`
`);l=g.pop()||"";for(const m of g)m.trim()&&i(m.trim(),r);return c()}catch(d){const u=d instanceof ct?d:kr(0,null);r.error(u),t(u)}}},cancel(){return n.cancel()}})}const Oh="@firebase/functions",Bh="0.13.1";const CI="auth-internal",EI="app-check-internal",TI="messaging-internal";function II(n){const e=(t,{instanceIdentifier:o})=>{const i=t.getProvider("app").getImmediate(),s=t.getProvider(CI),r=t.getProvider(TI),l=t.getProvider(EI);return new fI(i,s,r,l,o)};It(new _t(Vc,e,"PUBLIC").setMultipleInstances(!0)),nt(Oh,Bh,n),nt(Oh,Bh,"esm2020")}function Sl(n=Ji(),e=Al){const o=un(pe(n),Vc).getImmediate({identifier:e}),i=Bl("functions");return i&&Cr(o,...i),o}function Cr(n,e,t){mI(pe(n),e,t)}function Yi(n,e,t){return pI(pe(n),e,t)}II();const AI=Object.freeze(Object.defineProperty({__proto__:null,FunctionsError:ct,connectFunctionsEmulator:Cr,getFunctions:Sl,httpsCallable:Yi},Symbol.toStringTag,{value:"Module"})),$h={apiKey:"AIzaSyBOYynR6kerLhgpzLbnmtEqWORVoptszw4",authDomain:"kina-resort-reservation-ae796.firebaseapp.com",projectId:"kina-resort-reservation-ae796",storageBucket:"kina-resort-reservation-ae796.firebasestorage.app",messagingSenderId:"137915745245",appId:"1:137915745245:web:0d7a6845f3ba1b96a4ac34",measurementId:"G-2M2XL903MR"};let Tt;try{Tt=Ig($h)}catch(n){console.error("Failed to initialize Firebase app:",n),Tt={_error:"Firebase app not available",options:$h}}let Oo=null,Ve=null,We=null,oo=null,tt=null;function Ko(n,e){try{return!Tt||Tt._error?(console.warn(`Firebase ${e} not initialized: app not available`),{_error:`${e} not available`}):n(Tt)}catch(t){return console.warn(`Firebase ${e} initialization failed:`,t.message||t),{_error:`${e} not available`}}}if(typeof window<"u")try{Oo=Ko(B0,"Analytics"),Oo._error&&(Oo=null)}catch(n){console.warn("Firebase Analytics module not available:",n)}try{Ve=Ko(km,"Firestore")}catch(n){console.warn("Firebase Firestore module not loaded:",n),Ve={_error:"Firestore not available"}}try{We=Ko(Np,"Auth")}catch(n){console.warn("Firebase Auth module not loaded:",n),We={_error:"Auth not available"}}try{oo=Ko(ey,"Storage")}catch(n){console.warn("Firebase Storage module not loaded:",n),oo={_error:"Storage not available"}}try{tt=Ko(()=>Sl(Tt,"asia-east1"),"Functions")}catch{try{tt=Ko(()=>Sl(Tt),"Functions")}catch(e){console.warn("Firebase Functions module not loaded:",e),tt={_error:"Functions not available"}}}const SI=typeof window<"u"&&localStorage.getItem("USE_EMULATORS")==="true";if(SI&&typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))try{if(Ve&&!Ve._error&&cr)try{cr(Ve,"localhost",8080),console.log("✅ Connected to Firestore Emulator")}catch{}if(We&&!We._error&&mr)try{mr(We,"http://localhost:9099"),console.log("✅ Connected to Auth Emulator")}catch{}if(oo&&!oo._error&&br)try{br(oo,"localhost",9199),console.log("✅ Connected to Storage Emulator")}catch{}if(tt&&!tt._error&&Cr)try{Cr(tt,"localhost",5001),console.log("✅ Connected to Functions Emulator")}catch{}}catch(n){console.warn("Emulator connection failed:",n)}else typeof window<"u"&&console.log("🌐 Using Production Firebase (seeded data available)");try{typeof window<"u"&&(window.firebase={app:Tt,analytics:Oo,db:Ve,auth:We,storage:oo,functions:tt})}catch{}const xI=localStorage.getItem("DEBUG_FIREBASE")==="true";if(xI)try{console.log("[FirebaseDBG] Firebase client initialized",{projectId:Tt.options.projectId,authDomain:Tt.options.authDomain,storageBucket:Tt.options.storageBucket,analyticsEnabled:Oo!==null})}catch(n){console.warn("[FirebaseDBG] Debug logging failed:",n)}const jt=Object.freeze(Object.defineProperty({__proto__:null,get analytics(){return Oo},get app(){return Tt},get auth(){return We},get db(){return Ve},get functions(){return tt},get storage(){return oo}},Symbol.toStringTag,{value:"Module"})),RI=4,Ti=8,Bo=100,Oi=150,aa=1500,PI=700,Fh=11,xl=1e4,iy=15e3,Vh=2400,Uh=2e3,qh=450,Ii=70,Hh=2500;let pt=null,p={reservationType:"room",category:"rooms",addCottageToRoom:!1,addRoomToCottage:!1,formData:{},errors:{},savedFormData:{},returningFromCottage:!1,editMode:!1,bookingId:null,cottageDates:[]};function DI(){console.log("[resetBookingModalState] Resetting modal state (NOT clearing global selections)");try{p.reservationType="room",p.category="rooms",p.addCottageToRoom=!1,p.addRoomToCottage=!1,p.formData={},p.errors={},p.savedFormData={},p.returningFromCottage=!1,p.editMode=!1,p.bookingId=null,p.preFillDates=null,p.selectedRoomsFromFlow=[],p.selectedCottagesFromFlow=[],p.guestInfo={},p.paymentMode=null,p.perRoomGuests=[],p.pendingRoomsSelection=null,p.pendingCottagesSelection=null,p.cottageDates=[]}catch{}try{window.preselectedCottageType&&delete window.preselectedCottageType}catch{}console.log("[resetBookingModalState] Modal state reset, global selections preserved")}const MI=["Room 01","Room 02","Room 03","Room 04"];async function NI(n,e,t){try{const{checkAvailability:o}=await H(async()=>{const{checkAvailability:r}=await Promise.resolve().then(()=>Ue);return{checkAvailability:r}},void 0),i=p.editMode&&p.bookingId?p.bookingId:null,s=await o(1,e,t,null,i);if(!s.available){let r=new Date(e);const l=new Date(t),c=d=>{const u=new Date(d);return u.setHours(0,0,0,0),`${u.getFullYear()}-${String(u.getMonth()+1).padStart(2,"0")}-${String(u.getDate()).padStart(2,"0")}`};for(;r<l;){const d=c(r);if(s.bookedDates?.some(g=>{const m=c(g.check_in),v=c(g.check_out);return d>=m&&d<v}))return!1;r.setDate(r.getDate()+1)}}return s.available}catch(o){return console.error("Error checking room availability:",o),!0}}function la(n="room",e="",t=null,o=!1,i=null,s=null,r=null){if(console.log("[BookingModal] openBookingModal called:",{initialType:n,packageTitle:e,editMode:o,bookingId:i,categoryArg:s,packageIdArg:r,hasPreFillData:!!t}),!o){const v=window.getAuthState?window.getAuthState():{isLoggedIn:!1};if(!v.isLoggedIn){console.log("[openBookingModal] User not authenticated, redirecting to login");const x={initialType:n,packageTitle:e,preFillData:t,categoryArg:s,timestamp:Date.now()};sessionStorage.setItem("bookingModalIntent",JSON.stringify(x)),window.showToast?window.showToast("Please login to continue booking","info"):alert("Please login to continue booking");const P=window.location.hash||"#/packages",O=P.includes("#/auth")||P.includes("#/register")?"#/packages":P;window.location.hash=`#/auth?return=${encodeURIComponent(O)}`;return}const E=v.user;if(E?.userType==="admin"||E?.role==="admin"){console.log("[openBookingModal] Admin user attempted to book, redirecting to admin panel"),window.showToast&&window.showToast("Admin users cannot make bookings. Please use the admin panel to manage bookings.","info"),window.location.hash="#/admin";return}}const l=document.getElementById("floating-continue-btn");l&&(l.style.display="none",console.log("[openBookingModal] Hiding continue button while modal is open")),rn(),p.reservationType=n;const c={room:"rooms",cottage:"cottages","function-hall":"function-halls"};p.category=s||c[n]||"rooms",p.editMode=o,p.bookingId=i,p.addCottageToRoom=!1,r?(p.packageId=r,console.log("[openBookingModal] Set packageId from argument:",r)):t?.packageId?(p.packageId=t.packageId,console.log("[openBookingModal] Set packageId from preFillData:",t.packageId)):(p.packageId=null,console.log("[openBookingModal] PackageId not provided, will be determined later")),p.addRoomToCottage=!1,p.formData={},p.errors={},o&&t?.selectedCottages&&t.selectedCottages.length>0&&n==="room"&&(p.addCottageToRoom=!0,console.log("[BookingModal] Edit mode with cottages detected, setting addCottageToRoom=true")),t?(o?(console.log("[BookingModal] Edit mode: Loading pre-fill data into form state"),p.preFillDates={checkin:t.checkIn||t.checkin,checkout:t.checkOut||t.checkout,date:t.date},p.selectedRoomsFromFlow=t.selectedRooms||[],p.selectedCottagesFromFlow=t.selectedCottages||[],p.cottageDates=t.cottageDates||[],p.guestInfo=t.guestInfo||{},p.paymentMode=t.paymentMode,p.perRoomGuests=t.perRoomGuests||[],t.selectedCottages&&t.selectedCottages.length>0&&(M.selectedCottages=Array.from(new Set(t.selectedCottages)),console.log("[BookingModal] Set bookingState.selectedCottages for edit mode (deduped):",M.selectedCottages)),console.log("[BookingModal] Pre-fill data loaded:",{dates:p.preFillDates,rooms:p.selectedRoomsFromFlow,cottages:p.selectedCottagesFromFlow,cottageDates:p.cottageDates,guestInfo:p.guestInfo,paymentMode:p.paymentMode,perRoomGuests:p.perRoomGuests?.length||0})):t.fromDateSelection?(p.preFillDates={checkin:t.checkin,checkout:t.checkout,date:t.date},p.selectedRoomsFromFlow=t.selectedRooms||[],p.selectedCottagesFromFlow=t.selectedCottages||[]):(p.preFillDates=t,p.selectedRoomsFromFlow=[],p.selectedCottagesFromFlow=[]),n==="function-hall"&&(console.log("[BookingModal] Setting up function hall formData from preFillData:",t),p.formData={eventDate:t.eventDate||t.date||null,startTime:t.startTime||null,endTime:t.endTime||null,eventName:t.eventName||null,eventType:t.eventType||null,setupType:t.setupType||null,decorationTheme:t.decorationTheme||null,organization:t.organization||null,guestCount:t.guestCount||null,hallId:t.hallId||null,hallName:t.hallName||null,soundSystemRequired:!!t.soundSystemRequired,projectorRequired:!!t.projectorRequired,cateringRequired:!!t.cateringRequired,equipmentAddons:Array.isArray(t.equipmentAddons)?t.equipmentAddons:[],specialRequests:t.specialRequests||null},console.log("[BookingModal] Function hall formData set:",{eventName:p.formData.eventName,eventType:p.formData.eventType,setupType:p.formData.setupType,startTime:p.formData.startTime,endTime:p.formData.endTime,decorationTheme:p.formData.decorationTheme,organization:p.formData.organization,soundSystemRequired:p.formData.soundSystemRequired,projectorRequired:p.formData.projectorRequired,cateringRequired:p.formData.cateringRequired,equipmentAddons:p.formData.equipmentAddons,specialRequests:p.formData.specialRequests}),p.preFillDates={...p.preFillDates||{},date:p.preFillDates&&(p.preFillDates.date||p.preFillDates.eventDate)||t.eventDate||t.date||null,hallId:t.hallId||p.preFillDates?.hallId||null,hallName:t.hallName||p.preFillDates?.hallName||null},console.log("[BookingModal] Function hall preFillDates set:",p.preFillDates))):(p.preFillDates=null,p.selectedRoomsFromFlow=[],p.selectedCottagesFromFlow=[],p.guestInfo={},p.paymentMode=null,p.perRoomGuests=[]);const d=`
    <div class="booking-modal-overlay" id="booking-modal-overlay">
      <div class="booking-modal">
        <button class="booking-modal-close" id="booking-modal-close" aria-label="Close booking modal" title="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div class="booking-modal-header">
          <h2>${p.editMode?"Edit Booking":hA()}</h2>
          <p class="booking-subtitle">${p.editMode?"Update your booking details below":"Complete your booking details below"}</p>
        </div>
        
        <form class="booking-form" id="booking-form">
          <div class="booking-form-content">
            ${Wt(n)}
          </div>
        </form>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",d),pt=document.getElementById("booking-modal-overlay"),pt.addEventListener("click",v=>{v.target===pt&&rn()});const u=document.getElementById("booking-modal-close");u&&u.addEventListener("click",()=>rn());const g=document.getElementById("booking-form");g&&g.addEventListener("submit",v=>{v.preventDefault(),window.submitBooking&&window.submitBooking(v)}),document.body.style.overflow="hidden",document.body.classList.add("modal-open");const m=window.lenisInstance||document.querySelector(".lenis")?.lenis;m&&m.stop(),pt.addEventListener("wheel",v=>{v.stopPropagation()},{passive:!1}),pt.addEventListener("mousedown",v=>{v.button===1&&v.preventDefault()}),document.addEventListener("keydown",gy),Kt(),setTimeout(()=>{pt.classList.add("show")},10)}function rn(){if(pt){pt.classList.remove("show"),document.body.style.overflow="",document.body.classList.remove("modal-open");const n=window.lenisInstance||document.querySelector(".lenis")?.lenis;n&&n.start(),setTimeout(()=>{pt&&pt.parentNode&&pt.parentNode.removeChild(pt),pt=null,DI()},300),document.removeEventListener("keydown",gy),setTimeout(()=>{if(document.querySelector(".booking-modal-overlay.show")){console.log("[closeBookingModal] Another modal is open, not restoring button");return}const t=document.getElementById("floating-continue-btn");if(t)if(M.selectedCottages&&M.selectedCottages.length>0||M.selectedRooms&&M.selectedRooms.length>0){if(console.log("[closeBookingModal] Selections still exist, showing continue button"),t.style.display="flex",M.selectedCottages&&M.selectedCottages.length>0){const i=M.selectedCottages.length;t.textContent=i>0?`Continue with ${i} cottage${i>1?"s":""}`:"Select at least one cottage",t.disabled=i===0,t.onclick=function(){M.selectedCottages.length>0&&window.openBookingModal("cottage","Cottage Booking",{date:M.dates.checkin,selectedCottages:M.selectedCottages,fromDateSelection:!0})}}else if(M.selectedRooms&&M.selectedRooms.length>0){const i=M.selectedRooms.length;t.textContent=i>0?`Continue with ${i} room${i>1?"s":""}`:"Select at least one room",t.disabled=i===0,t.onclick=function(){M.selectedRooms.length>0&&window.openBookingModal("room","Room Booking",{checkin:M.dates.checkin,checkout:M.dates.checkout,selectedRooms:M.selectedRooms,fromDateSelection:!0})}}}else console.log("[closeBookingModal] No selections, hiding continue button"),t.style.display="none"},350)}}function LI(n){p.reservationType=n;const e={room:"rooms",cottage:"cottages","function-hall":"function-halls"};p.category=e[n]||"rooms",p.addCottageToRoom=!1,p.addRoomToCottage=!1,document.querySelectorAll(".type-tab").forEach(o=>{o.classList.remove("active")}),document.querySelector(`[data-type="${n}"]`).classList.add("active");const t=document.querySelector(".booking-form-content");t.innerHTML=Wt(n),Kt()}function Wt(n){const e=`
    <div class="form-section">
      <h3>Main Booker Information</h3>
      <p class="section-description">Person making the reservation and responsible for payment</p>
      <div class="form-field">
        <label for="guest-name" class="form-label">Full Name *</label>
        <input type="text" id="guest-name" name="guestName" class="form-input" value="${p.guestInfo?.name||""}" required>
        <div class="form-error" id="guest-name-error"></div>
      </div>
      
      <div class="form-field">
        <label for="email" class="form-label">Email Address *</label>
        <input type="email" id="email" name="email" class="form-input" value="${p.guestInfo?.email||""}" required>
        <div class="form-error" id="email-error"></div>
      </div>
      
      <div class="form-field">
        <label for="contact" class="form-label">Contact Number *</label>
        <input type="tel" id="contact" name="contact" class="form-input" value="${p.guestInfo?.contact||""}" required>
        <div class="form-error" id="contact-error"></div>
      </div>
    </div>
  `;if(n==="room")return e+OI();if(n==="cottage")return e+BI();if(n==="function-hall")return e+$I()}function OI(){return`
    <div class="form-section">
      <h3>Room Details</h3>
      
      <div class="date-time-group">
        <div class="form-field">
          <label for="checkin-date" class="form-label">Check-in Date *</nlabel>
          <input type="date" id="checkin-date" name="checkinDate" class="form-input" readonly data-required="true">
          <div class="form-error" id="checkin-date-error"></div>
        </div>
        
        <div class="form-field">
          <label for="checkout-date" class="form-label">Check-out Date *</label>
          <input type="date" id="checkout-date" name="checkoutDate" class="form-input" readonly data-required="true">
          <div class="form-error" id="checkout-date-error"></div>
        </div>
      </div>
      
      <div class="date-time-group" style="margin-top: 16px;">
        <div class="form-field">
          <label for="checkin-time" class="form-label">Check-in Time</label>
          <input type="time" id="checkin-time" name="checkinTime" class="form-input">
          <div class="form-error" id="checkin-time-error"></div>
        </div>
        
        <div class="form-field">
          <label for="checkout-time" class="form-label">Check-out Time</label>
          <input type="time" id="checkout-time" name="checkoutTime" class="form-input">
          <div class="form-error" id="checkout-time-error"></div>
        </div>
      </div>
      
      <div class="form-field auto-calculated-field">
        <label class="form-label">Number of Nights</label>
        <div class="calculated-value" id="nights-display">0</div>
      </div>
      
      ${HI()}
        
        <div class="form-field">
        <div class="total-guests-display" id="total-guests-display">
          <strong>Total: 0 adults, 0 children across 0 rooms</strong>
        </div>
      </div>
      
      <div class="add-option-section">
        <button type="button" class="add-option-toggle" id="add-more-rooms-toggle" onclick="toggleAddMoreRooms()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add More Rooms
        </button>
        
        <div class="form-field" id="rooms-selection-field" style="display: none;" onclick="event.stopPropagation();">
          <label class="form-label">Available Rooms</label>
          <div class="room-selection-grid" id="inline-rooms-grid" style="grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 12px;">
            <!-- Rooms will be populated here -->
          </div>
          <div id="rooms-confirm-section" style="margin-top: 16px; display: none; text-align: right;">
            <button type="button" class="btn" onclick="event.stopPropagation(); cancelRoomsSelection()" style="margin-right: 8px;">Cancel</button>
            <button type="button" class="btn primary" onclick="event.stopPropagation(); confirmRoomsSelection()">Confirm Selection</button>
          </div>
          <div id="rooms-close-section" style="margin-top: 16px; display: none; text-align: right;">
            <button type="button" class="btn" onclick="event.stopPropagation(); closeRoomsSelection()">Close</button>
          </div>
        </div>
        
        ${jI()}
      </div>
      
      <div class="add-option-section">
        <button type="button" class="add-option-toggle" id="add-cottage-toggle" onclick="toggleAddCottage()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Cottage to Room Booking
        </button>
        
        <div class="form-field" id="cottage-selection-field" style="display: none;" onclick="event.stopPropagation();">
          <label class="form-label">Available Cottages</label>
          <div id="cottage-dates-display" style="background: #f0f9ff; padding: 12px; border-radius: 8px; margin: 12px 0; display: none; flex-direction: row; align-items: center;">
            <div style="flex: 1;">
              <strong style="color: #1e40af;">Selected Dates:</strong>
              <span id="cottage-dates-text" style="color: #1e40af; margin-left: 8px;"></span>
            </div>
            <button type="button" class="btn btn-sm" onclick="event.stopPropagation(); changeCottageDates()" style="margin-left: 12px; padding: 6px 12px; font-size: 13px;">
              Change Dates
            </button>
          </div>          <div class="room-selection-grid" id="inline-cottage-grid" style="grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 12px;">
            <!-- Cottages will be populated here -->
          </div>
          <div id="cottages-confirm-section" style="margin-top: 16px; display: none; text-align: right;">
            <button type="button" class="btn" onclick="event.stopPropagation(); cancelCottagesSelection()" style="margin-right: 8px;">Cancel</button>
            <button type="button" class="btn primary" onclick="event.stopPropagation(); confirmCottagesSelection()">Confirm Selection</button>
          </div>
          <div id="cottages-close-section" style="margin-top: 16px; display: none; text-align: right;">
            <button type="button" class="btn" onclick="event.stopPropagation(); closeCottagesSelection()">Close</button>
          </div>
        </div>
        
        ${zI()}
      </div>
    </div>
    
    ${Uc()}
  `}function BI(){return`
    <div class="form-section">
      <h3>Cottage Details</h3>
      
      <div class="form-field">
        <label for="cottage-date" class="form-label">Date of Visit *</label>
        <input type="date" id="cottage-date" name="cottageDate" class="form-input" onclick="openCalendarForCottage()" readonly data-required="true">
        <div class="form-error" id="cottage-date-error"></div>
      </div>
      
      <div class="guests-group">
        <div class="form-field">
          <label for="cottage-adults" class="form-label">Number of Adults *</label>
          <input type="number" id="cottage-adults" name="cottageAdults" class="form-input" min="1" value="1" required onchange="validateCottageCapacity('cottage-adults')" oninput="validateCottageCapacity('cottage-adults')" onfocus="validateCottageCapacity('cottage-adults')">
          <div class="form-error" id="cottage-adults-error"></div>
        </div>
        
        <div class="form-field">
          <label for="cottage-children" class="form-label">Number of Children</label>
          <input type="number" id="cottage-children" name="cottageChildren" class="form-input" min="0" value="0" onchange="validateCottageCapacity('cottage-children')" oninput="validateCottageCapacity('cottage-children')" onfocus="validateCottageCapacity('cottage-children')">
          <div class="form-error" id="cottage-children-error"></div>
        </div>
      </div>
      
      ${GI()}
      
      ${VI()}
      
    </div>
    
    ${Uc()}
  `}function $I(){const n=p.preFillDates?.hallName||"Not selected",e=n.includes("Grand"),t=e?"₱15,000/day":"₱10,000/day",o=e?"Capacity: 200 guests":"Capacity: 100 guests",i=p.formData||{};return`
    <div class="form-section">
      <div class="selected-hall-display" style="background: var(--color-bg); padding: 16px; border-radius: 12px; margin-bottom: 24px; border: 2px solid var(--color-primary);">
        <h4 style="margin: 0 0 8px; color: var(--color-text);">Selected Function Hall</h4>
        <div style="font-size: 18px; font-weight: 600; color: var(--color-primary);">
          ${n}
        </div>
        <div style="font-size: 14px; color: var(--color-muted); margin-top: 4px;">
          ${t} • ${o}
        </div>
      </div>
      
      <h3>Event Details</h3>
      
      <div class="form-field">
        <label for="organization" class="form-label">Organization (Optional)</label>
        <input type="text" id="organization" name="organization" class="form-input" placeholder="Company or organization name" value="${i.organization||""}">
      </div>
      
      <div class="form-field">
        <label for="event-name" class="form-label">Event Name *</label>
        <input type="text" id="event-name" name="eventName" class="form-input" placeholder="e.g., Corporate Seminar, Wedding Reception" data-required="true" value="${i.eventName||""}">
        <div class="form-error" id="event-name-error"></div>
      </div>
      
      <div class="form-field">
        <label for="event-date" class="form-label">Event Date *</label>
        <input type="date" id="event-date" name="eventDate" class="form-input" onclick="openCalendarForFunctionHall()" readonly data-required="true" value="${i.eventDate||p.preFillDates?.date||""}">
        <div class="form-error" id="event-date-error"></div>
      </div>
      
      <div class="form-field">
        <label class="form-label">Event Time Range *</label>
        <div style="display: flex; gap: 12px; align-items: center;">
          <div style="flex: 1;">
            <label for="event-start" class="form-label" style="font-size: 0.9em; margin-bottom: 4px;">Start Time</label>
            <input type="time" id="event-start" name="eventStart" class="form-input" required value="${i.startTime||""}">
            <div class="form-error" id="event-start-error"></div>
          </div>
          <div style="flex: 1;">
            <label for="event-end" class="form-label" style="font-size: 0.9em; margin-bottom: 4px;">End Time</label>
            <input type="time" id="event-end" name="eventEnd" class="form-input" required value="${i.endTime||""}">
            <div class="form-error" id="event-end-error"></div>
          </div>
        </div>
      </div>
      
      <div class="form-field">
        <label for="event-type" class="form-label">Event Type *</label>
        <select id="event-type" name="eventType" class="form-select" required data-required="true">
          <option value="" ${i.eventType?"":"selected"}>Select Event Type</option>
          <option value="wedding" ${i.eventType==="wedding"?"selected":""}>Wedding</option>
          <option value="birthday" ${i.eventType==="birthday"?"selected":""}>Birthday Party</option>
          <option value="conference" ${i.eventType==="conference"?"selected":""}>Conference</option>
          <option value="meeting" ${i.eventType==="meeting"?"selected":""}>Meeting</option>
          <option value="other" ${i.eventType==="other"?"selected":""}>Other</option>
        </select>
        <div class="form-error" id="event-type-error"></div>
      </div>
      
      <div class="form-field">
        <label for="setup-type" class="form-label">Setup Type *</label>
        <select id="setup-type" name="setupType" class="form-select" required data-required="true">
          <option value="" ${i.setupType?"":"selected"}>Select Setup Type</option>
          <option value="banquet" ${i.setupType==="banquet"?"selected":""}>Banquet</option>
          <option value="theater" ${i.setupType==="theater"?"selected":""}>Theater</option>
          <option value="classroom" ${i.setupType==="classroom"?"selected":""}>Classroom</option>
          <option value="other" ${i.setupType==="other"?"selected":""}>Other</option>
        </select>
        <div class="form-error" id="setup-type-error"></div>
      </div>
      
      <div class="form-field">
        <label for="event-guests" class="form-label">Number of Guests * (Recommended: ${Bo}, Max: ${Oi})</label>
        <input type="number" id="event-guests" name="eventGuests" class="form-input" min="1" max="${Oi}" required data-required="true" value="${i.guestCount||""}" onchange="validateFunctionHallGuests('event-guests'); updateFunctionHallCost()" oninput="validateFunctionHallGuests('event-guests'); updateFunctionHallCost()" onfocus="validateFunctionHallGuests('event-guests')">
        <div class="form-error" id="event-guests-error"></div>
      </div>
      
      <div class="form-field">
        <label for="decoration-theme" class="form-label">Decoration Theme (Optional)</label>
        <input type="text" id="decoration-theme" name="decorationTheme" class="form-input" placeholder="e.g., Rustic, Modern, Elegant" value="${i.decorationTheme||""}">
      </div>
      
      <div class="form-field">
        <label class="form-label">Equipment Requirements</label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px;">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" id="sound-system" name="soundSystem" value="true" style="width: 18px; height: 18px; cursor: pointer;" ${i.soundSystemRequired?"checked":""} onchange="updateFunctionHallCost()">
            <span>Sound System Required</span>
          </label>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" id="projector" name="projector" value="true" style="width: 18px; height: 18px; cursor: pointer;" ${i.projectorRequired?"checked":""} onchange="updateFunctionHallCost()">
            <span>Projector/Screen Required</span>
          </label>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" id="catering-required" name="cateringRequired" value="true" style="width: 18px; height: 18px; cursor: pointer;" ${i.cateringRequired?"checked":""} onchange="updateFunctionHallCost()">
            <span>Catering Required</span>
          </label>
        </div>
      </div>
      
      <div class="form-field">
        <label class="form-label">Additional Equipment Add-ons</label>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px;">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" name="equipmentAddons" value="lighting" style="width: 18px; height: 18px; cursor: pointer;" ${(i.equipmentAddons||[]).includes("lighting")?"checked":""} onchange="updateFunctionHallCost()">
            <span>Lighting</span>
          </label>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" name="equipmentAddons" value="extra-chairs" style="width: 18px; height: 18px; cursor: pointer;" ${(i.equipmentAddons||[]).includes("extra-chairs")?"checked":""} onchange="updateFunctionHallCost()">
            <span>Extra Chairs</span>
          </label>
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" name="equipmentAddons" value="extra-tables" style="width: 18px; height: 18px; cursor: pointer;" ${(i.equipmentAddons||[]).includes("extra-tables")?"checked":""} onchange="updateFunctionHallCost()">
            <span>Extra Tables</span>
          </label>
        </div>
      </div>
      
      <div class="form-field">
        <label for="special-requests" class="form-label">Special Requests</label>
        <textarea id="special-requests" name="specialRequests" class="form-textarea" rows="3" placeholder="Any special requirements or requests...">${i.specialRequests||""}</textarea>
      </div>
      
      ${ry()}
    </div>
    
    ${Uc()}
  `}function FI(){const n=ca();if(!n||!p.selectedRoomsFromFlow?.length)return"";let e="";if(M.selectedCottages.length>0){const t=M.selectedCottages.map(i=>Qe(i).price.replace("₱","")),o=[...new Set(t)];o.length===1?e=`₱${parseInt(o[0]).toLocaleString()}`:e="various prices"}return`
    <div class="booking-cost-summary">
      <h4>Cost Breakdown</h4>
      <div class="cost-line">
        <span>Rooms (${p.selectedRoomsFromFlow?.length||0} × ₱${aa.toLocaleString()} × ${n.nights} nights)</span>
        <span>₱${n.roomCost.toLocaleString()}</span>
      </div>
      ${M.selectedCottages.length>0?`
        <div class="cost-line">
          <span>Cottages (${M.selectedCottages.length} × ${e} × ${n.cottageDays||n.nights} ${n.cottageDays?"days":"nights"})</span>
          <span>₱${n.cottageCost.toLocaleString()}</span>
        </div>
      `:""}
      <div class="cost-total">
        <span><strong>Total</strong></span>
        <span><strong>₱${n.total.toLocaleString()}</strong></span>
      </div>
    </div>
  `}function VI(){const n=M.selectedCottages||[];if(n.length===0)return"";const e=n.reduce((o,i)=>{const s=Qe(i),r=parseInt(s.price.replace(/[₱,]/g,""))||0;return o+r},0),t=n.length===1?Qe(n[0]).price.replace("₱",""):"various prices";return`
    <div class="booking-cost-summary">
      <h4>Cost Breakdown</h4>
      <div class="cost-line">
        <span>Cottages (${n.length} × ${t==="various prices"?t:`₱${parseInt(t).toLocaleString()}`})</span>
        <span>₱${e.toLocaleString()}</span>
      </div>
      <div class="cost-total">
        <span><strong>Total</strong></span>
        <span><strong>₱${e.toLocaleString()}</strong></span>
      </div>
    </div>
  `}function sy(){const n=document.getElementById("sound-system")?.checked||!1,e=document.getElementById("projector")?.checked||!1,t=document.getElementById("catering-required")?.checked||!1,o=document.getElementById("event-guests"),i=parseInt(o?.value||"0")||0,s=Array.from(document.querySelectorAll('input[name="equipmentAddons"]:checked')).map(g=>g.value),r=s.includes("extra-chairs"),l=s.includes("extra-tables"),c=s.includes("lighting");let d=0;const u=[];if(n&&(d+=Vh,u.push({name:"Sound System",price:Vh})),e&&(d+=Uh,u.push({name:"Projector/Screen",price:Uh})),t&&i>0){const g=i*qh;d+=g,u.push({name:`Catering (${i} × ₱${qh})`,price:g})}if(i>Bo){const g=i-Bo,m=Math.ceil(g/10),v=m*Ii;d+=v,u.push({name:`Extra Chairs/Tables (Required: ${g} guests over recommended = ${m} unit${m>1?"s":""} × ₱${Ii})`,price:v})}return(r||l)&&(d+=Ii,u.push({name:"Extra Chairs/Tables (Additional)",price:Ii})),c&&(d+=Hh,u.push({name:"LED Lightings",price:Hh})),{items:u,total:d}}function ry(){const n=p.preFillDates?.hallName||"Not selected",t=n.includes("Grand")?iy:xl,o=sy(),i=t+o.total;return`
    <div class="booking-cost-summary">
      <h4>Cost Breakdown</h4>
      <div class="cost-line">
        <span>Function Hall (${n})</span>
        <span>₱${t.toLocaleString()}</span>
      </div>
      ${o.items.map(s=>`
        <div class="cost-line">
          <span>${s.name}</span>
          <span>₱${s.price.toLocaleString()}</span>
        </div>
      `).join("")}
      <div class="cost-total">
        <span><strong>Total</strong></span>
        <span><strong>₱${i.toLocaleString()}</strong></span>
      </div>
    </div>
  `}window.updateFunctionHallCost=function(){if(p.reservationType!=="function-hall")return;const n=document.querySelector(".booking-cost-summary");n&&(n.outerHTML=ry())};function Uc(){return`
    ${p.reservationType==="room"?FI():""}
    
    <div class="form-section">
      <h3>Payment</h3>
      
      <div class="form-field">
        <label for="payment-mode" class="form-label">Mode of Payment *</label>
        <select id="payment-mode" name="paymentMode" class="form-select" required>
          <option value="" ${p.paymentMode?"":"disabled selected"}>Select Payment Method</option>
          <option value="bank-transfer" ${p.paymentMode==="bank-transfer"?"selected":""}>Bank Transfer</option>
          <option value="gcash" ${p.paymentMode==="gcash"?"selected":""}>GCash</option>
          <option value="credit-card" ${p.paymentMode==="credit-card"?"selected":""}>Credit Card</option>
        </select>
        <div class="form-error" id="payment-mode-error"></div>
      </div>
      
      ${p.editMode?"":`
      <div class="agreement-section">
        <div class="terms-container" id="terms-container">
          <div class="terms-header" onclick="toggleTermsExpansion()">
            <h4>Terms & Conditions</h4>
            <button type="button" class="terms-toggle-btn" id="terms-toggle-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>
          <div class="terms-content collapsed" id="terms-content">
            <div class="terms-inner" id="terms-inner">
              Loading terms...
            </div>
          </div>
        </div>
        
        <label class="agreement-checkbox">
          <input type="checkbox" id="agreement" name="agreement" required>
          <span class="agreement-text">
            I have read and agree to the above booking and cancellation policy
          </span>
        </label>
        <div class="form-error" id="agreement-error"></div>
      </div>
      `}
      
      <button type="submit" class="booking-submit-btn" ${p.editMode?"":'disabled style="opacity: 0.5; cursor: not-allowed; background-color: #cccccc;"'}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 12l2 2 4-4"></path>
          ${p.editMode?'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>':'<path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"></path>'}
          <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"></path>
          <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3"></path>
          <path d="M12 21c0-1 1-3 3-3s3 2 3 3-1 3-3 3-3-2-3-3"></path>
        </svg>
        ${UI()}
      </button>
    </div>
  `}function jh(){const n=document.querySelector(".booking-submit-btn");if(n)if(p.editMode)n.disabled=!1,n.style.opacity="1",n.style.cursor="pointer",n.style.backgroundColor="";else{const e=document.getElementById("agreement");if(e){const t=e.checked;n.disabled=!t,t?(n.style.opacity="1",n.style.cursor="pointer",n.style.backgroundColor=""):(n.style.opacity="0.5",n.style.cursor="not-allowed",n.style.backgroundColor="#cccccc")}}}window.validateRoomCapacity=function(n=null,e=null){if(n){const t=document.getElementById(`${n}-adults`),o=document.getElementById(`${n}-children`);Bi(t,o,e)}else{const t=document.getElementById("adults"),o=document.getElementById("children");Bi(t,o,e)}};window.validateCottageCapacity=function(n=null){const e=document.getElementById("cottage-adults"),t=document.getElementById("cottage-children");hy(e,t,n)};window.validateFunctionHallGuests=function(n=null){const e=document.getElementById("event-guests");if(!e)return;const t=parseInt(e.value||"0")||0,o=e.id||e.name;if(En(o),e.classList.remove("error","warning"),t>Oi){const i=`Number of guests (${t}) exceeds maximum capacity of ${Oi}`;return ke(o,i),e.classList.add("error"),{isValid:!1,message:i}}else if(t>Bo){const i=t-Bo,s=Math.ceil(i/10),r=`Number of guests (${t}) exceeds recommended capacity of ${Bo} (maximum ${Oi}). Extra seating charges (${s} units × ₱${Ii}) will apply.`;return ke(o,r),e.classList.add("warning"),{isValid:!0,message:r}}else return{isValid:!0,message:""}};function UI(){if(p.editMode)return"Update Booking";switch(p.reservationType){case"room":return"Book My Room";case"cottage":return"Book Cottage";case"function-hall":return"Book Function Hall";default:return"Complete Booking"}}function qI(){const n=document.getElementById("checkin-date")?.value,e=document.getElementById("checkout-date")?.value;return MI.map(t=>{let o=!0,i="",s="";return n&&e&&(o=NI(t,n,e),o||(i="unavailable",s='<span class="not-available-label">Not Available</span>')),`
      <label class="checkbox-item ${i}">
        <input type="checkbox" name="selectedRooms" value="${t}" ${o?"":"disabled"}>
        <span class="checkbox-label">
          <span class="${o?"":"room-name-strike"}">${t}</span>
          ${s}
        </span>
      </label>
    `}).join("")}function HI(){const n=p.selectedRoomsFromFlow||[];if(n.length===0)return`
      <div class="guests-group">
        <div class="form-field">
          <label for="adults" class="form-label">Number of Adults *</label>
          <input type="number" id="adults" name="adults" class="form-input" min="1" value="1" required onchange="validateRoomCapacity(null, 'adults')" oninput="validateRoomCapacity(null, 'adults')" onfocus="validateRoomCapacity(null, 'adults')">
          <div class="form-error" id="adults-error"></div>
        </div>
        
        <div class="form-field">
          <label for="children" class="form-label">Number of Children</label>
          <input type="number" id="children" name="children" class="form-input" min="0" value="0" onchange="validateRoomCapacity(null, 'children')" oninput="validateRoomCapacity(null, 'children')" onfocus="validateRoomCapacity(null, 'children')">
          <div class="form-error" id="children-error"></div>
        </div>
      </div>
    `;let e='<div class="per-room-guests-section">';return n.forEach(t=>{const o=p.perRoomGuests?.find(l=>l.roomId===t),i=o?.guestName||"",s=o?.adults||1,r=o?.children||0;e+=`
      <div class="room-guests-card" data-room-id="${t}">
        <h5>${t}</h5>
        
        <div class="form-field">
          <label for="${t}-guest-name" class="form-label">Primary Guest Name (Optional)</label>
          <input type="text" id="${t}-guest-name" name="${t}-guestName" class="form-input" value="${i}" placeholder="Leave blank if same as main booker">
          <small class="form-hint">The person staying in this room</small>
        </div>
        
        <div class="guests-inputs-row">
          <div class="form-field">
            <label for="${t}-adults" class="form-label">Adults *</label>
            <input type="number" id="${t}-adults" name="${t}-adults" class="form-input" min="1" max="4" value="${s}" required onchange="updateTotalGuests(); validateRoomCapacity('${t}', '${t}-adults')" oninput="validateRoomCapacity('${t}', '${t}-adults')" onfocus="validateRoomCapacity('${t}', '${t}-adults')">
            <div class="form-error" id="${t}-adults-error"></div>
          </div>
          <div class="form-field">
            <label for="${t}-children" class="form-label">Children</label>
            <input type="number" id="${t}-children" name="${t}-children" class="form-input" min="0" max="3" value="${r}" onchange="updateTotalGuests(); validateRoomCapacity('${t}', '${t}-children')" oninput="validateRoomCapacity('${t}', '${t}-children')" onfocus="validateRoomCapacity('${t}', '${t}-children')">
            <div class="form-error" id="${t}-children-error"></div>
          </div>
        </div>
      </div>
    `}),e+="</div>",e}function jI(){const n=p.selectedRoomsFromFlow||[];if(n.length===0)return"";let e='<div style="margin-top: 16px;"><h4 style="margin: 0 0 12px 0; font-size: 14px; font-weight: 600;">Selected Rooms</h4><div class="selected-items-grid">';return n.forEach(t=>{e+=`
      <div class="selected-item-card">
        <div class="selected-item-icon">🏨</div>
        <div class="selected-item-info">
          <strong>${t}</strong>
          <span>Standard Room</span>
        </div>
      </div>
    `}),e+="</div></div>",e}function zI(){const n=M.selectedCottages||[];if(n.length===0)return"";let e='<div style="margin-top: 16px;"><h4 style="margin: 0 0 12px 0; font-size: 14px; font-weight: 600;">Selected Cottages</h4>';if(p.cottageDates&&p.cottageDates.length>0){const t=p.cottageDates.map(o=>new Date(o+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})).join(", ");e+=`<p style="margin: 0 0 12px 0; color: #1e40af; font-size: 13px;">Rental dates: ${t} (${p.cottageDates.length} ${p.cottageDates.length===1?"day":"days"})</p>`}return e+='<div class="selected-items-grid">',n.forEach(t=>{e+=`
      <div class="selected-item-card">
        <div class="selected-item-icon">🏡</div>
        <div class="selected-item-info">
          <strong>${t}</strong>
          <span>Cottage</span>
        </div>
      </div>
    `}),e+="</div></div>",e}function GI(){const n=p.selectedCottagesFromFlow||[];let e='<div class="form-section"><h3>Selected Cottages</h3><div class="selected-items-grid">';return n.length===0&&(e+='<div class="empty-selected" style="color: var(--color-muted);">No cottages selected yet.</div>'),n.forEach(t=>{e+=`
      <div class="selected-item-card">
        <div class="selected-item-icon">🏡</div>
        <div class="selected-item-info">
          <strong>${t}</strong>
          <span>Cottage</span>
        </div>
      </div>
    `}),e+="</div></div>",e}function WI(){const n=document.getElementById("room-checkboxes");n&&(n.innerHTML=qI())}function ay(){const n=p.selectedRoomsFromFlow||[];let e=0,t=0;n.forEach(i=>{const s=document.getElementById(`${i}-adults`),r=document.getElementById(`${i}-children`);s&&(e+=parseInt(s.value)||0),r&&(t+=parseInt(r.value)||0)});const o=document.getElementById("total-guests-display");o&&(o.innerHTML=`<strong>Total: ${e} adults, ${t} children across ${n.length} room${n.length>1?"s":""}</strong>`)}window.updateTotalGuests=ay;window.removeSelectedRoom=function(n){p.selectedRoomsFromFlow=(p.selectedRoomsFromFlow||[]).filter(t=>t!==n);const e=document.querySelector(".booking-form-content");e&&(e.innerHTML=Wt(p.reservationType),Kt())};window.removeSelectedCottage=function(n){M.removeCottage(n);const e=document.querySelector(".booking-form-content");e&&(e.innerHTML=Wt(p.reservationType),Kt())};window.removeCottageFromBooking=function(n){p.selectedCottagesFromFlow=(p.selectedCottagesFromFlow||[]).filter(t=>t!==n);const e=document.querySelector(".booking-form-content");e&&(e.innerHTML=Wt(p.reservationType),Kt())};window.openItemsManager=async function(){const n=document.querySelector(".booking-form-content");if(!n)return;const e="items-manager-panel";let t=document.getElementById(e);t||(t=document.createElement("div"),t.id=e,t.style.position="relative",t.innerHTML=`
      <div class="form-section" id="items-manager" style="border:1px solid var(--border); border-radius:8px; padding:12px; background:#fafafa;">
        <h3>Manage Items</h3>
        <div id="items-manager-grid">Loading...</div>
      </div>
    `,n.appendChild(t)),await qc();function o(i){const s=document.getElementById("items-manager");s&&!s.contains(i.target)&&(t.remove(),document.removeEventListener("click",o,!0))}setTimeout(()=>document.addEventListener("click",o,!0),0)};async function qc(){const n=document.getElementById("items-manager-grid");if(!n)return;const e=p.category,t=p.preFillDates||{};try{if(e==="rooms"){const o=t.checkin,i=t.checkout,s=await M.getAvailableRooms(o,i);n.innerHTML=`
        <div class="room-selection-grid" style="grid-template-columns: repeat(4, 1fr);">${s.map(r=>`
          <div class="room-selection-card ${(p.selectedRoomsFromFlow||[]).includes(r)?"selected":""}" data-room-id="${r}" onclick="toggleManagerRoom('${r}')">
            <div class="room-card-image"><img src="images/packages/Standard_Room.png" alt="${r}"><div class="room-selection-indicator"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"></path></svg></div></div>
            <div class="room-card-content"><h4>${r}</h4><div class="room-price">₱${aa.toLocaleString()}/night</div><button class="room-select-btn">${(p.selectedRoomsFromFlow||[]).includes(r)?"Selected":"Select"}</button></div>
          </div>`).join("")}
        </div>`}else if(e==="cottages"){const o=t.date,{checkAvailability:i}=await H(async()=>{const{checkAvailability:c}=await Promise.resolve().then(()=>Ue);return{checkAvailability:c}},void 0);let r=(await i(1,o,o,"cottages"))?.dateAvailability?.[o]?.availableCottages||["Standard Cottage","Open Cottage","Family Cottage"];const l=["Standard Cottage","Open Cottage","Family Cottage"];n.innerHTML=`
        <div class="room-selection-grid" style="grid-template-columns: repeat(3, 1fr);">${l.map(c=>{const d=r.includes(c),u=(M.selectedCottages||[]).includes(c);return`
          <div class="room-selection-card ${u?"selected":""} ${d?"":"unavailable"}" data-cottage-id="${c}" onclick="toggleManagerCottage('${c}')">
            <div class="room-card-image"><img src="images/cottage_1.JPG" alt="${c}"><div class="room-selection-indicator"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"></path></svg></div></div>
            <div class="room-card-content"><h4>${c}</h4><div class="room-price">${Qe(c).price}</div><button class="room-select-btn" ${d?"":"disabled"}>${u?"Selected":d?"Select":"Unavailable"}</button></div>
          </div>`}).join("")}
        </div>`}}catch{n.innerHTML='<div style="padding:12px; color:#c00;">Failed to load availability.</div>'}}window.toggleManagerRoom=function(n){const e=p.selectedRoomsFromFlow||[],t=e.indexOf(n);t>=0?e.splice(t,1):e.push(n),p.selectedRoomsFromFlow=e,qc()};window.toggleManagerCottage=function(n){(M.selectedCottages||[]).includes(n)?M.removeCottage(n):M.addCottage(n),qc()};window.openCottageItemsManager=async function(){const n=document.querySelector(".booking-form-content");if(!n)return;const e="cottage-items-manager-panel";let t=document.getElementById(e);t||(t=document.createElement("div"),t.id=e,t.style.position="relative",t.innerHTML=`
      <div class="form-section" id="cottage-items-manager" style="border:1px solid var(--border); border-radius:8px; padding:12px; background:#fafafa;">
        <h3>Add/Remove Cottages</h3>
        <div id="cottage-items-manager-grid">Loading...</div>
        <div style="margin-top: 16px; display: flex; justify-content: flex-end; gap: 12px;">
          <button type="button" class="btn" onclick="closeCottageItemsManager()">Cancel</button>
          <button type="button" class="btn primary" onclick="confirmCottageItemsManager()">Confirm</button>
        </div>
      </div>
    `,n.appendChild(t)),await ly();function o(i){const s=document.getElementById("cottage-items-manager"),r=i.target.closest(".btn"),l=i.target.closest(".btn.primary");s&&!s.contains(i.target)&&!r&&!l&&(t.remove(),document.removeEventListener("click",o,!0))}setTimeout(()=>document.addEventListener("click",o,!0),0)};async function ly(){const n=document.getElementById("cottage-items-manager-grid");if(!n)return;const t=(p.preFillDates||{}).date;try{const o=await M.getAvailableCottages(t);n.innerHTML=`
      <div class="room-selection-grid" style="grid-template-columns: repeat(3, 1fr);">
        ${o.map(i=>{const s=(p.selectedCottagesFromFlow||[]).includes(i),r=Qe(i);return`
            <div class="room-selection-card ${s?"selected":""}" data-cottage-id="${i}" onclick="toggleCottageInManager('${i}')">
              <div class="room-card-image">
                <img src="${r.image}" alt="${i}">
                <div class="room-selection-indicator">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                </div>
              </div>
              <div class="room-card-content">
                <h4>${i}</h4>
                <div class="room-price">${r.price}</div>
                <button class="room-select-btn">${s?"Selected":"Select"}</button>
              </div>
            </div>
          `}).join("")}
      </div>
    `}catch(o){console.error("[Cottage Manager] Error loading cottages:",o),n.innerHTML='<div style="padding:12px; color:#c00;">Failed to load available cottages.</div>'}}window.toggleCottageInManager=function(n){const e=p.selectedCottagesFromFlow||[],t=e.indexOf(n);t>=0?e.splice(t,1):e.push(n),p.selectedCottagesFromFlow=e,ly()};window.closeCottageItemsManager=function(){const n=document.getElementById("cottage-items-manager-panel");n&&n.remove()};window.confirmCottageItemsManager=function(){const n=document.querySelector(".booking-form-content");n&&(n.innerHTML=Wt(p.reservationType),Kt());const e=document.getElementById("cottage-items-manager-panel");e&&e.remove()};window.toggleInlineCottage=function(n){const e=document.getElementById("inline-cottage-grid"),t=document.getElementById("cottage-selection-field");if(e&&t&&t.style.display!=="none"&&p.reservationType==="room"){togglePendingCottage(n);return}if((M.selectedCottages||[]).includes(n)?M.removeCottage(n):M.addCottage(n),e){const o=document.querySelector(".booking-form-content");o&&(o.innerHTML=Wt(p.reservationType),Kt())}};function ca(){if(console.log("[calculateTotalCost] Starting cost calculation"),console.log("[calculateTotalCost] Reservation type:",p.reservationType),p.reservationType==="function-hall"){let l=p.preFillDates?.hallName||window.selectedHallId||"";l||console.warn("[calculateTotalCost] Hall name not found in state, checking form..."),console.log("[calculateTotalCost] Function hall - hallName:",l);let c=0;l.includes("Grand")?c=iy:(l.includes("Intimate")||console.warn("[calculateTotalCost] Unknown function hall name:",l),c=xl);const d=sy(),u=c+d.total;return console.log("[calculateTotalCost] Function hall cost calculated:",{baseCost:c,equipmentTotal:d.total,totalCost:u}),{functionHallCost:c,equipmentCost:d.total,total:u}}const n=p.preFillDates?.checkin,e=p.preFillDates?.checkout;if(!n||!e)return console.log("[calculateTotalCost] No checkin/checkout dates, returning null"),null;const t=Math.ceil((new Date(e)-new Date(n))/(1e3*60*60*24));console.log("[calculateTotalCost] Nights calculated:",t);const o=p.selectedRoomsFromFlow?.length*aa*t||0;console.log("[calculateTotalCost] Room cost:",o);let i=0,s=t;if(Array.isArray(M.selectedCottages)&&M.selectedCottages.length>0)p.cottageDates&&p.cottageDates.length>0&&(s=p.cottageDates.length),i=M.selectedCottages.map(l=>{const c=Qe(l);return parseInt(c.price.replace(/[₱,]/g,""))}).reduce((l,c)=>l+c*s,0);else{const c=document.getElementById("cottage-type")?.value||"";if(c){const d=Qe(c);i=parseInt(d.price.replace(/[₱,]/g,""))||0}}console.log("[calculateTotalCost] Cottage cost:",i);const r=o+i;return console.log("[calculateTotalCost] Total cost:",r),{roomCost:o,cottageCost:i,nights:t,cottageDays:s,total:r}}async function KI(){p.returningFromCottage=!1,document.getElementById("booking-form")&&(p.savedFormData={guestName:document.getElementById("guest-name")?.value||"",email:document.getElementById("email")?.value||"",contact:document.getElementById("contact")?.value||"",paymentMode:document.getElementById("payment-mode")?.value||"",agreement:document.getElementById("agreement")?.checked||!1},(p.selectedRoomsFromFlow||[]).forEach(r=>{const l=document.getElementById(`${r}-guest-name`)?.value,c=document.getElementById(`${r}-adults`)?.value,d=document.getElementById(`${r}-children`)?.value;l!==void 0&&(p.savedFormData[`${r}-guest-name`]=l||""),c!==void 0&&(p.savedFormData[`${r}-adults`]=c||"1"),d!==void 0&&(p.savedFormData[`${r}-children`]=d||"0")}),console.log("[showCottageSelection] Saved form values before cottage view:",p.savedFormData));const e=p.preFillDates?.checkin,t=p.preFillDates?.checkout;if(!e||!t){alert("Please select dates first");return}console.log("Checking cottage availability for dates:",e,"to",t);const o=await YI(e,t);console.log("Available cottages:",o);const i=document.querySelector(".booking-form-content");i&&(i.innerHTML=cy(o,e,t))}async function YI(n,e){try{const t=["Standard Cottage","Open Cottage","Family Cottage"],o=[];for(const i of t)await QI(i,n,e)&&o.push(i);return o.length>0?o:t}catch(t){return console.error("Error getting available cottages:",t),["Standard Cottage","Open Cottage","Family Cottage"]}}async function QI(n,e,t){try{return!0}catch(o){return console.error("Error checking cottage availability:",o),!0}}function cy(n,e,t){return n.length===0?`
      <div class="cottage-selection-view">
        <button type="button" class="back-to-booking-btn" onclick="showBookingForm()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
          Back to Booking
        </button>
        
        <div class="no-cottages-available">
          <h3>No Cottages Available</h3>
          <p>No cottages are available for the selected dates (${e} to ${t}).</p>
          <button type="button" class="btn" onclick="showBookingForm()">Return to Booking</button>
        </div>
      </div>
    `:`
    <div class="cottage-selection-view">
      <button type="button" class="back-to-booking-btn" onclick="showBookingForm()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
        Back to Booking
      </button>
      
      <div class="cottage-selection-header">
        <h3>Select Cottages</h3>
        <p>Available for ${e} to ${t}</p>
      </div>
      
      <div class="cottage-selection-grid">
        ${n.map(o=>{const i=Qe(o);return`
            <div class="cottage-selection-card ${M.selectedCottages.includes(o)?"selected":""}" 
                 data-cottage-id="${o}"
                 onclick="toggleCottageSelection('${o}')">
              <div class="cottage-card-image">
                <img src="${i.image}" alt="${o}" loading="lazy">
                <div class="cottage-selection-indicator">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                </div>
              </div>
              <div class="cottage-card-content">
                <h4>${o}</h4>
                <p class="cottage-price">${i.price}</p>
                <p class="cottage-capacity">Up to ${i.capacity} guests</p>
                <button class="cottage-select-btn">${M.selectedCottages.includes(o)?"Selected":"Select Cottage"}</button>
              </div>
            </div>
          `}).join("")}
      </div>
      
      ${M.selectedCottages.length>0?`
        <div class="cottage-selection-summary">
          <div>
            <p><strong>${M.selectedCottages.length} cottage${M.selectedCottages.length>1?"s":""} selected</strong></p>
            ${(()=>{const o=ca();return o&&o.cottageCost>0?`<p class="cost-preview">Additional: ₱${o.cottageCost.toLocaleString()}</p>`:""})()}
          </div>
          <button type="button" class="btn primary" onclick="addSelectedCottagesToBooking()">
            Add to Booking
          </button>
        </div>
      `:""}
    </div>
  `}function Qe(n){return{"Standard Cottage":{image:"images/cottage_1.JPG",price:"₱400",capacity:Ti},"Open Cottage":{image:"images/cottage_2.JPG",price:"₱300",capacity:Ti},"Family Cottage":{image:"images/packages/Family_Cottage.png",price:"₱500",capacity:Ti}}[n]||{image:"images/packages/Open_Cottage.png",price:`₱${PI}`,capacity:Ti}}function Wa(){const n=document.getElementById("cottage-adults"),e=document.getElementById("cottage-children"),t=M.selectedCottages&&M.selectedCottages[0]||"",o=Math.max(0,parseInt(n?.value||"0")),i=Math.max(0,parseInt(e?.value||"0")),s=document.getElementById("cottage-capacity-note");if(s&&t){const c=Qe(t).capacity||0,d=c;s.textContent=`Capacity: up to ${d} guests (${c} per cottage)`}else s&&(s.textContent="");const r=document.getElementById("cottage-price-preview");if(r&&t){const c=Qe(t),u=parseInt(c.price.replace(/[₱,]/g,""))||0;r.textContent=`Estimated: ₱${u.toLocaleString()} (${t})`}else r&&(r.textContent="");const l=o+i;if(s&&t){const d=Qe(t).capacity||0;s.style.color=l>d?"#d32f2f":"var(--color-text-secondary)"}}function XI(n){M.selectedCottages.includes(n)?M.removeCottage(n):M.addCottage(n),console.log("[toggleCottageSelection] Updated cottages:",M.selectedCottages);const e=document.querySelector(`.cottage-selection-card[data-cottage-id="${n}"]`);e&&(M.selectedCottages.includes(n)?(e.classList.add("selected"),e.querySelector(".cottage-select-btn").textContent="Selected"):(e.classList.remove("selected"),e.querySelector(".cottage-select-btn").textContent="Select Cottage")),JI()}function JI(){const n=document.querySelector(".cottage-selection-summary");if(M.selectedCottages.length>0)if(n)n.querySelector("p strong").textContent=`${M.selectedCottages.length} cottage${M.selectedCottages.length>1?"s":""} selected`;else{const e=document.querySelector(".cottage-selection-view"),t=`
        <div class="cottage-selection-summary">
          <p><strong>${M.selectedCottages.length} cottage${M.selectedCottages.length>1?"s":""} selected</strong></p>
          <button type="button" class="btn primary" onclick="addSelectedCottagesToBooking()">
            Add to Booking
          </button>
        </div>
      `;e.insertAdjacentHTML("beforeend",t)}else n&&n.remove()}function ZI(){if(M.selectedCottages.length===0){alert("Please select at least one cottage");return}p.returningFromCottage=!0;const n=document.querySelector(".modal");n&&n.remove(),dy()}function dy(){console.warn("[showBookingForm] Called - preserving form state");const n=document.getElementById("booking-form");!p.returningFromCottage&&n?(p.savedFormData={guestName:document.getElementById("guest-name")?.value||"",email:document.getElementById("email")?.value||"",contact:document.getElementById("contact")?.value||"",paymentMode:document.getElementById("payment-mode")?.value||"",agreement:document.getElementById("agreement")?.checked||!1},(p.selectedRoomsFromFlow||[]).forEach(o=>{const i=document.getElementById(`${o}-guest-name`)?.value,s=document.getElementById(`${o}-adults`)?.value,r=document.getElementById(`${o}-children`)?.value;i!==void 0&&(p.savedFormData[`${o}-guest-name`]=i||""),s!==void 0&&(p.savedFormData[`${o}-adults`]=s||"1"),r!==void 0&&(p.savedFormData[`${o}-children`]=r||"0")}),console.log("[showBookingForm] Saved to state (from form):",p.savedFormData)):p.returningFromCottage&&console.log("[showBookingForm] Returning from cottage - using existing saved state:",p.savedFormData);const e=document.querySelector(".booking-form-content");e&&p.reservationType&&(e.innerHTML=Wt(p.reservationType),Kt(),p.savedFormData&&(Object.entries(p.savedFormData).forEach(([t,o])=>{const i=document.getElementById(t);i&&(i.type==="checkbox"?i.checked=o:i.value=o,i.dispatchEvent(new Event("change",{bubbles:!0})))}),console.log("[showBookingForm] Form values restored from state")),p.returningFromCottage=!1)}window.showCottageSelection=KI;window.toggleAddMoreRooms=function(){const n=document.getElementById("rooms-selection-field"),e=document.getElementById("add-more-rooms-toggle");if(!n||!e)return;n.style.display!=="none"?(n.style.display="none",p.pendingRoomsSelection=null,e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add More Rooms
    `):(n.style.display="block",p.pendingRoomsSelection=null,e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Hide Rooms
    `,da())};window.toggleAddCottage=function(){const n=document.getElementById("cottage-selection-field"),e=document.getElementById("add-cottage-toggle");if(!n||!e)return;const t=document.getElementById("checkin-date"),o=document.getElementById("checkout-date");let i=t?.value?.trim()||null,s=o?.value?.trim()||null;if(!i||!s){const r=p.preFillDates||{};i=i||r.checkin,s=s||r.checkout}if(n.style.display==="none"||!n.style.display){if(!i||!s){alert("Please select check-in and check-out dates first for your room booking");return}if(!p.cottageDates||p.cottageDates.length===0){console.log("[toggleAddCottage] No cottage dates yet, opening calendar"),window.changeCottageDates();return}n.style.display="block",p.addCottageToRoom=!0,e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Hide Cottages
    `;const r=document.getElementById("cottage-dates-display");r&&(r.style.display="block"),ua()}else n.style.display="none",p.addCottageToRoom=!1,e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add Cottage to Room Booking
    `};window.changeCottageDates=function(){const n=document.getElementById("checkin-date"),e=document.getElementById("checkout-date");let t=n?.value?.trim()||null,o=e?.value?.trim()||null;if(!t||!o){const i=p.preFillDates||{};t=t||i.checkin,o=o||i.checkout}if(!t||!o){alert("Please select check-in and check-out dates first for your room booking");return}if(console.log("[changeCottageDates] Opening cottage calendar with date constraints:",{checkin:t,checkout:o,source:n?.value||e?.value?"form-inputs":"preFillDates",editBookingId:p.bookingId}),window.openCalendarModal){const i={startDate:t,endDate:o};window.bookingModalCottageMode=!0;const s=p.bookingId||null;console.log("[changeCottageDates] editBookingId:",s),console.log("[changeCottageDates] Skipping booked dates for current booking:",s),window.openCalendarModal("Select Cottage Dates",3,"cottages",s,i)}else alert("Calendar modal not available")};window.updateCottageDatesForRoomBooking=async function(n){if(console.log("[updateCottageDatesForRoomBooking] Cottage dates selected:",n),!Array.isArray(n)||n.length===0){alert("No dates selected for cottage rental");return}p.cottageDates=n.sort();const e=document.getElementById("cottage-selection-field"),t=document.getElementById("add-cottage-toggle");if(e&&t){e.style.display="block";const o=n.length>3?`${n.length} days selected`:n.join(", ");t.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Hide Cottages (${o})
    `;const i=document.getElementById("cottage-dates-display"),s=document.getElementById("cottage-dates-text");if(i&&s){i.style.display="block";const r=n.map(l=>new Date(l+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})).join(", ");s.textContent=`${r} (${n.length} ${n.length===1?"day":"days"})`}try{const r=n.map(k=>M.getAvailableCottages(k,k)),l=await Promise.all(r);console.log("[updateCottageDatesForRoomBooking] Availability results:",l);let c=l[0]||[];for(let k=1;k<l.length;k++)c=c.filter(x=>l[k].includes(x));console.log("[updateCottageDatesForRoomBooking] Available cottages for all dates:",c);const d=document.getElementById("inline-cottage-grid");if(!d)return;const u=p.pendingCottagesSelection,g=M.selectedCottages||[],m=u??g;if(c.length===0){d.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">No cottages available for all selected dates.</div>';return}d.innerHTML=c.map(k=>{const x=m.includes(k);return`
          <div class="room-selection-card ${x?"selected":""}" data-cottage-id="${k}" onclick="togglePendingCottage('${k}', event)">
            <div class="room-card-image">
              <img src="${Qe(k).image}" alt="${k}">
              <div class="room-selection-indicator">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <path d="M20 6L9 17l-5-5"></path>
                </svg>
              </div>
            </div>
            <div class="room-card-content">
              <h4>${k}</h4>
              <div class="room-price">${Qe(k).price}</div>
              <button type="button" class="room-select-btn" onclick="event.stopPropagation(); togglePendingCottage('${k}', event)">${x?"Selected":"Select"}</button>
            </div>
          </div>
        `}).join("");const v=document.getElementById("cottages-confirm-section"),E=document.getElementById("cottages-close-section");if(v&&E){const k=u!=null&&JSON.stringify(u)!==JSON.stringify(g);v.style.display=k?"block":"none",E.style.display=k?"none":"block"}}catch(r){console.error("[updateCottageDatesForRoomBooking] Error checking availability:",r),console.error("[updateCottageDatesForRoomBooking] Error stack:",r.stack),console.error("[updateCottageDatesForRoomBooking] Error message:",r.message),alert("Error checking cottage availability: "+r.message)}}};async function da(){const n=document.getElementById("inline-rooms-grid");if(!n)return;const e=p.preFillDates||{},t=e.checkin,o=e.checkout;if(!t||!o){n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">Please select check-in and check-out dates first.</div>';return}try{const i=await M.getAvailableRooms(t,o),s=p.pendingRoomsSelection,r=p.selectedRoomsFromFlow||[],l=s??r;if(i.length===0){n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">No rooms available for selected dates.</div>';return}n.innerHTML=i.map(u=>{const g=l.includes(u);return`
        <div class="room-selection-card ${g?"selected":""}" data-room-id="${u}" onclick="togglePendingRoom('${u}', event)">
          <div class="room-card-image">
            <img src="images/packages/Standard_Room.png" alt="${u}">
            <div class="room-selection-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <path d="M20 6L9 17l-5-5"></path>
              </svg>
            </div>
          </div>
          <div class="room-card-content">
            <h4>${u}</h4>
            <div class="room-price">₱${aa.toLocaleString()}/night</div>
            <button type="button" class="room-select-btn" onclick="event.stopPropagation(); togglePendingRoom('${u}', event)">${g?"Selected":"Select"}</button>
          </div>
        </div>
      `}).join("");const c=document.getElementById("rooms-confirm-section"),d=document.getElementById("rooms-close-section");if(c&&d){const u=s!=null&&JSON.stringify(s)!==JSON.stringify(r);c.style.display=u?"block":"none",d.style.display=u?"none":"block"}}catch(i){console.error("[populateInlineRoomsGrid] Error:",i),n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">Failed to load rooms.</div>'}}async function ua(){const n=document.getElementById("inline-cottage-grid");if(!n)return;console.log("[populateInlineCottageGrid] 🔍 Called");const e=p.preFillDates||{},t=e.checkin,o=e.checkout;if(!t||!o){n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">Please select check-in and check-out dates first.</div>';return}try{const i=await M.getAvailableCottages(t,o);console.log("[populateInlineCottageGrid] Available cottages:",i);const s=[...new Set(i)];console.log("[populateInlineCottageGrid] Unique cottages:",s);const r=p.pendingCottagesSelection,l=M.selectedCottages||[],c=r??l;if(console.log("[populateInlineCottageGrid] Selected cottages:",c),s.length===0){n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">No cottages available for selected dates.</div>';return}n.innerHTML=s.map(g=>{const m=c.includes(g);return`
        <div class="room-selection-card ${m?"selected":""}" data-cottage-id="${g}" onclick="togglePendingCottage('${g}', event)">
          <div class="room-card-image">
            <img src="${Qe(g).image}" alt="${g}">
            <div class="room-selection-indicator">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <path d="M20 6L9 17l-5-5"></path>
              </svg>
            </div>
          </div>
          <div class="room-card-content">
            <h4>${g}</h4>
            <div class="room-price">${Qe(g).price}</div>
            <button type="button" class="room-select-btn" onclick="event.stopPropagation(); togglePendingCottage('${g}', event)">${m?"Selected":"Select"}</button>
          </div>
        </div>
      `}).join("");const d=document.getElementById("cottages-confirm-section"),u=document.getElementById("cottages-close-section");if(d&&u){const g=r!==null&&JSON.stringify(r)!==JSON.stringify(l);d.style.display=g?"block":"none",u.style.display=g?"none":"block"}}catch(i){console.error("[populateInlineCottageGrid] Error:",i),n.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">Failed to load cottages.</div>'}}window.togglePendingRoom=function(n,e){e&&(e.preventDefault(),e.stopPropagation()),p.pendingRoomsSelection==null&&(p.pendingRoomsSelection=[...p.selectedRoomsFromFlow||[]]);const t=p.pendingRoomsSelection,o=t.indexOf(n);o>=0?t.splice(o,1):t.push(n),da()};window.confirmRoomsSelection=function(){p.pendingRoomsSelection!=null&&(p.selectedRoomsFromFlow=[...p.pendingRoomsSelection],p.pendingRoomsSelection=null);const n=document.querySelector(".booking-form-content");n&&(n.innerHTML=Wt(p.reservationType),Kt()),closeRoomsSelection()};window.cancelRoomsSelection=function(){p.pendingRoomsSelection=null,da(),closeRoomsSelection()};window.closeRoomsSelection=function(){const n=document.getElementById("rooms-selection-field"),e=document.getElementById("add-more-rooms-toggle");n&&(n.style.display="none"),e&&(e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add More Rooms
    `),p.pendingRoomsSelection=null};window.toggleInlineRoom=function(n,e){togglePendingRoom(n,e)};window.togglePendingCottage=function(n,e){e&&(e.preventDefault(),e.stopPropagation()),p.pendingCottagesSelection==null&&(p.pendingCottagesSelection=[...M.selectedCottages||[]]);const t=p.pendingCottagesSelection,o=t.indexOf(n);o>=0?t.splice(o,1):t.push(n),ua()};window.confirmCottagesSelection=function(){p.pendingCottagesSelection!=null&&(M.selectedCottages=[...p.pendingCottagesSelection],p.pendingCottagesSelection=null);const n=document.querySelector(".booking-form-content");n&&(n.innerHTML=Wt(p.reservationType),Kt()),closeCottagesSelection()};window.cancelCottagesSelection=function(){p.pendingCottagesSelection=null,ua(),closeCottagesSelection()};window.closeCottagesSelection=function(){const n=document.getElementById("cottage-selection-field"),e=document.getElementById("add-cottage-toggle");n&&(n.style.display="none"),e&&(e.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
      Add Cottage to Room Booking
    `),p.pendingCottagesSelection=null};window.toggleCottageSelection=XI;window.addSelectedCottagesToBooking=ZI;window.showBookingForm=dy;function Kt(){const n=new Date;n.setHours(0,0,0,0);const e=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;document.querySelectorAll('input[type="date"]').forEach(u=>{u.min=e});const t=localStorage.getItem("auth_user");if(t)try{const u=JSON.parse(t),g=document.getElementById("guest-name"),m=document.getElementById("email");g&&!g.value&&u.firstName&&u.lastName&&(g.value=`${u.firstName} ${u.lastName}`),m&&!m.value&&u.email&&(m.value=u.email)}catch(u){console.error("Failed to parse user data:",u)}if(p.preFillDates){if(p.preFillDates.checkin&&p.preFillDates.checkout){const u=document.getElementById("checkin-date"),g=document.getElementById("checkout-date");u&&(u.value=p.preFillDates.checkin,console.log("Pre-filled checkin date:",u.value)),g&&(g.value=p.preFillDates.checkout,console.log("Pre-filled checkout date:",g.value))}else if(p.preFillDates.date){const u=document.getElementById("cottage-date")||document.getElementById("event-date");u&&(u.value=p.preFillDates.date)}}const o=document.getElementById("checkin-date"),i=document.getElementById("checkout-date"),s=document.getElementById("nights-display");if(o&&o.addEventListener("click",u=>{u.preventDefault(),fy()}),i&&i.addEventListener("click",u=>{u.preventDefault(),my()}),o&&i&&s){const u=()=>{const v=new Date(o.value),E=new Date(i.value);if(v&&E){if(v.getTime()===E.getTime()){const k=document.getElementById("checkin-time"),x=document.getElementById("checkout-time");if(k?.value&&x?.value){const P=k.value,O=x.value;if(O>P){const[B,j]=P.split(":").map(Number),[V,$]=O.split(":").map(Number),A=B*60+j,T=(V*60+$-A)/60;s.textContent=`${T.toFixed(1)} hours`}else s.textContent="Same-day"}else s.textContent="Same-day"}else if(E>v){const k=Math.abs(E-v),x=Math.ceil(k/(1e3*60*60*24));s.textContent=x}else s.textContent="0";WI()}else s.textContent="0"};o.addEventListener("change",u),i.addEventListener("change",u);const g=document.getElementById("checkin-time"),m=document.getElementById("checkout-time");g&&g.addEventListener("change",u),m&&m.addEventListener("change",u),o.value&&i.value&&u()}const r=document.getElementById("num-rooms");if(r&&r.addEventListener("change",u=>{const g=parseInt(u.target.value),m=document.createElement("div");m.className="room-selection-instruction",m.textContent=`Please select ${g} room${g>1?"s":""}`;const v=document.querySelector(".room-selection-instruction");v&&v.remove(),document.getElementById("room-selection-field").appendChild(m)}),document.querySelectorAll(".form-input, .form-select").forEach(u=>{u.addEventListener("blur",()=>Ks(u)),u.addEventListener("input",()=>{u.name==="contact"?(clearTimeout(window.contactValidationTimeout),window.contactValidationTimeout=setTimeout(()=>{Ks(u)},300)):Ks(u)})}),p.selectedRoomsFromFlow&&p.selectedRoomsFromFlow.length>0&&ay(),!p.editMode){eA();const u=document.getElementById("agreement");u&&u.addEventListener("change",()=>{jh()})}jh(),p.reservationType==="function-hall"&&updateFunctionHallCost();const l=document.getElementById("cottage-type"),c=document.getElementById("cottage-adults"),d=document.getElementById("cottage-children");if((l||c||d)&&([l,c,d].forEach(u=>{u&&u.addEventListener("change",Wa),u&&u.addEventListener("input",Wa)}),Wa()),p.reservationType==="cottage"){const u=document.getElementById("inline-cottage-grid"),g=p.preFillDates?.date;u&&g&&(async()=>{try{const{checkAvailability:m}=await H(async()=>{const{checkAvailability:P}=await Promise.resolve().then(()=>Ue);return{checkAvailability:P}},void 0);let E=(await m(1,g,g,"cottages"))?.dateAvailability?.[g]?.availableCottages||["Standard Cottage","Open Cottage","Family Cottage"];const k=M.selectedCottages||[],x=["Standard Cottage","Open Cottage","Family Cottage"];u.innerHTML=x.map(P=>{const O=E.includes(P),B=k.includes(P);return`
              <div class="room-selection-card ${B?"selected":""} ${O?"":"unavailable"}" data-cottage-id="${P}" onclick="toggleInlineCottage('${P}')">
                <div class="room-card-image">
                  <img src="${Qe(P).image}" alt="${P}">
                  <div class="room-selection-indicator"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"></path></svg></div>
                </div>
                <div class="room-card-content">
                  <h4>${P}</h4>
                  <div class="room-price">${Qe(P).price}</div>
                  <button class="room-select-btn" ${O?"":"disabled"}>${B?"Selected":O?"Select":"Unavailable"}</button>
                </div>
              </div>`}).join("")}catch{u.innerHTML='<div style="grid-column:1/-1; padding:12px; color:#c00;">Failed to load cottages.</div>'}})()}if(p.reservationType==="room"){const u=document.getElementById("rooms-selection-field"),g=document.getElementById("cottage-selection-field");if(u&&u.style.display!=="none"&&da(),g&&g.style.display!=="none"&&ua(),p.cottageDates&&p.cottageDates.length>0){const m=document.getElementById("cottage-dates-display"),v=document.getElementById("cottage-dates-text");if(m&&v){const E=p.cottageDates.map(k=>new Date(k+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})).join(", ");v.textContent=`${E} (${p.cottageDates.length} ${p.cottageDates.length===1?"day":"days"})`}}}}window.toggleTermsExpansion=function(){const n=document.getElementById("terms-content"),e=document.getElementById("terms-toggle-btn");n&&e&&(n.classList.contains("collapsed")?(n.classList.remove("collapsed"),e.classList.add("expanded")):(n.classList.add("collapsed"),e.classList.remove("expanded")))};async function eA(){const n=document.getElementById("terms-inner");if(!n)return;if(window.__bookingTermsCache){n.innerHTML=window.__bookingTermsCache;return}if(p.category==="cottages"&&window.preselectedCottageType){const t=String(window.preselectedCottageType);!Array.isArray(M.selectedCottages)||M.selectedCottages.length===0?M.selectedCottages=[t]:M.selectedCottages.includes(t)||M.selectedCottages.push(t);try{delete window.preselectedCottageType}catch{}}try{const{request:t}=await H(async()=>{const{request:i}=await Promise.resolve().then(()=>Ue);return{request:i}},void 0),o=await t("/settings/booking_terms");if(o&&(o.data?.content||o.content)){const i=o.data?.content||o.content;window.__bookingTermsCache=i,n.innerHTML=i;return}}catch(t){console.log("API terms not available, using fallback:",t.message)}const e=`
    <div style="line-height: 1.6; color: #333;">
      <h3 style="margin-top: 0; color: #667eea; font-size: 18px;">Reservations and Payment</h3>
      <p><strong>Booking Process:</strong> All reservations are subject to availability and confirmation. A valid payment method is required to secure your booking.</p>
      <p><strong>Payment Terms:</strong> Full payment is required at the time of booking. We accept major credit cards, bank transfers, and other approved payment methods. All prices are in Philippine Peso (PHP) and include applicable taxes.</p>
      
      <h3 style="margin-top: 24px; color: #667eea; font-size: 18px;">Cancellation and Refund Policy</h3>
      <ul style="margin: 12px 0; padding-left: 20px;">
        <li><strong>7 days or more before arrival:</strong> Full refund</li>
        <li><strong>3-6 days before arrival:</strong> 50% refund</li>
        <li><strong>Less than 3 days before arrival:</strong> No refund</li>
        <li><strong>No-shows:</strong> Full amount charged, no refund</li>
      </ul>
      
      <h3 style="margin-top: 24px; color: #667eea; font-size: 18px;">Guest Responsibilities</h3>
      <ul style="margin: 12px 0; padding-left: 20px;">
        <li>Provide accurate information during booking and check-in</li>
        <li>Follow resort policies, safety guidelines, and local regulations</li>
        <li>Respect other guests, staff, and resort property</li>
        <li>Report any damages, safety concerns, or issues immediately</li>
      </ul>
      
      <p style="margin-top: 24px; font-size: 14px; color: #666; font-style: italic;">
        <strong>Note:</strong> For complete Terms & Conditions, please visit our 
        <a href="#/terms" style="color: #667eea; text-decoration: underline;" target="_blank">Terms & Conditions</a> page.
      </p>
    </div>
  `;window.__bookingTermsCache=e,n.innerHTML=e}function tA(n){return!n||typeof n!="string"?{isValid:!1,message:"Contact number is required"}:n.replace(/\D/g,"").length!==Fh?{isValid:!1,message:`Contact number must be exactly ${Fh} digits`}:{isValid:!0,message:""}}function uy(n,e,t,o,i=null){if(!n||!e)return{isValid:!0,message:""};const s=parseInt(n.value||"0")||0,r=parseInt(e.value||"0")||0,l=s+r,c=n.id||n.name,d=e.id||e.name;if(l>t){const u=`Total guests (${l}) exceeds ${o} capacity of ${t}`;return n.classList.add("error"),e.classList.add("error"),i===c||document.activeElement===n?(ke(c,u),En(d)):i===d||document.activeElement===e?(ke(d,u),En(c)):s>r?(ke(c,u),En(d)):(ke(d,u),En(c)),{isValid:!1,message:u}}else return En(c),En(d),n.classList.remove("error"),e.classList.remove("error"),{isValid:!0,message:""}}function Bi(n,e,t=null){return uy(n,e,RI,"room",t)}function hy(n,e,t=null){return uy(n,e,Ti,"cottage",t)}function Ks(n){const e=n.value.trim(),t=n.name;let o=!0,i="";if(n.hasAttribute("readonly")&&(t==="checkinDate"||t==="checkoutDate"||t==="cottageDate"||t==="eventDate")&&p.preFillDates){const r=n.hasAttribute("required")||n.getAttribute("data-required")==="true";if(!e&&r)return console.warn(`Readonly date field ${t} is required but empty. Checking state...`),console.log("bookingFormState.preFillDates:",p.preFillDates),!0}if((n.hasAttribute("required")||n.getAttribute("data-required")==="true")&&!e&&(n.hasAttribute("readonly")&&(t==="checkinDate"||t==="checkoutDate"||t==="cottageDate"||t==="eventDate")&&p.preFillDates||(o=!1,i="This field is required")),t==="email"&&e&&(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)||(o=!1,i="Please enter a valid email address")),t==="contact"){const r=tA(e);r.isValid||(o=!1,i=r.message)}if(n.type==="date"&&e){const r=new Date(e),l=new Date;l.setHours(0,0,0,0),r<l&&(o=!1,i="Date cannot be in the past")}if(t==="checkoutDate"&&e){const r=document.getElementById("checkin-date")?.value;r&&e<r&&(o=!1,i="Check-out date cannot be before check-in date")}if(n.type==="time"&&e){const r=document.getElementById("start-time")?.value;document.getElementById("end-time")?.value,t==="endTime"&&r&&e<=r&&(o=!1,i="End time must be after start time")}if(n.type==="time"&&e&&(t==="checkinTime"||t==="checkoutTime")){const r=document.getElementById("checkin-date")?.value,l=document.getElementById("checkout-date")?.value;if(r&&l&&r===l){const c=document.getElementById("checkin-time")?.value,d=document.getElementById("checkout-time")?.value;if(t==="checkinTime"&&!d||t==="checkoutTime"&&!c)return!0;if(c&&d&&d<=c&&(o=!1,i="Check-out time must be after check-in time"),c&&d&&d>c){const[u,g]=c.split(":").map(Number),[m,v]=d.split(":").map(Number),E=u*60+g;(m*60+v-E)/60<2&&(o=!1,i="Same-day bookings must be at least 2 hours")}}}if(n.type==="number"&&e){const r=n.getAttribute("min");r&&parseInt(e)<parseInt(r)&&(o=!1,i=`Value must be at least ${r}`)}return o?(n.classList.remove("error"),En(n)):(n.classList.add("error"),ke(n,i)),o}function ke(n,e){let t=typeof n=="string"?n:n?.id||n?.name||"unknown";(t.includes("paymentMode")||t.includes("checkinDate")||t.includes("checkoutDate")||t.includes("endTime")||t.includes("startTime"))&&(t=t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase());const o=document.getElementById(`${t}-error`);o?(o.textContent=e,o.style.display="block",console.warn(`Validation error on ${t}: ${e}`)):console.warn("Error element not found for field:",t,"Message:",e)}function En(n){let e=typeof n=="string"?n:n?.id||n?.name||"unknown";(e.includes("paymentMode")||e.includes("checkinDate")||e.includes("checkoutDate")||e.includes("endTime")||e.includes("startTime"))&&(e=e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase());const t=document.getElementById(`${e}-error`);t&&(t.textContent="",t.style.display="none"),n&&n.classList&&n.classList.remove("error")}function nA(){let n=!0;if(console.log("=== Form Validation Details ==="),console.log("Reservation type:",p.reservationType),p.reservationType==="room"){const e=document.getElementById("checkin-date")?.value,t=document.getElementById("checkout-date")?.value;if(e&&t){const o=new Date(e),i=new Date(t),s=new Date;s.setHours(0,0,0,0),o>=i&&(n=!1,ke("checkout-date","Check-out date must be after check-in date")),o<s&&(n=!1,ke("checkin-date","Check-in date cannot be in the past"));const r=Math.ceil((i-o)/(1e3*60*60*24));r<1&&(n=!1,ke("checkout-date","Minimum stay is 1 night")),r>14&&(n=!1,ke("checkout-date","Maximum stay is 14 nights. Please contact admin for longer stays."));const l=document.getElementById("checkin-time")?.value;if(l){const[c]=l.split(":").map(Number);c<14&&(n=!1,ke("checkin-time","Check-in time must be at or after 2:00 PM"))}if(o.getTime()===i.getTime()){const c=document.getElementById("checkout-time")?.value;if(c){const[d]=c.split(":").map(Number);d>12&&(n=!1,ke("checkout-time","Check-out time must be at or before 12:00 PM for same-day bookings"))}}}}if(document.querySelectorAll(".form-input, .form-select").forEach(e=>{Ks(e)?console.log(`Validation passed: ${e.id||e.name}`):(console.error(`Validation failed for field: ${e.id||e.name}`,`Value: "${e.value}", Required: ${e.required||"N/A"}`),n=!1)}),p.reservationType==="room"){const e=document.getElementById("checkin-date")?.value,t=document.getElementById("checkout-date")?.value;if(e&&t&&e===t){const o=document.getElementById("checkin-time")?.value,i=document.getElementById("checkout-time")?.value;(!o||!i)&&(n=!1,ke("checkin-time","Check-in and check-out times are required for same-day bookings"),ke("checkout-time","Check-in and check-out times are required for same-day bookings"))}if(p.selectedRoomsFromFlow?.length>0){if(console.log("Rooms pre-selected from flow:",p.selectedRoomsFromFlow),p.selectedRoomsFromFlow.forEach(o=>{const i=document.getElementById(`${o}-adults`),s=document.getElementById(`${o}-children`);i&&s&&(Bi(i,s,o).isValid||(n=!1))}),p.selectedRoomsFromFlow.length===0){const o=document.getElementById("adults"),i=document.getElementById("children");o&&i&&(Bi(o,i).isValid||(n=!1))}}else{const o=document.querySelectorAll('input[name="selectedRooms"]:checked'),i=parseInt(document.getElementById("num-rooms")?.value||"1");console.log(`Room validation: ${o.length} selected, ${i} expected`),o.length!==i&&(n=!1,document.getElementById("num-rooms")&&ke("num-rooms",`Please select exactly ${i} room${i>1?"s":""}`));const s=document.getElementById("adults"),r=document.getElementById("children");s&&r&&(Bi(s,r).isValid||(n=!1))}}if(p.reservationType==="cottage"){(p.selectedCottagesFromFlow||M.selectedCottages||[]).length||(n=!1,ke("cottage-date","Select a cottage type via Add/Remove Items"));const t=document.getElementById("cottage-adults"),o=document.getElementById("cottage-children");t&&o&&((parseInt(t.value||"0")||0)+(parseInt(o.value||"0")||0)<1?(n=!1,ke("cottage-adults","At least one guest is required")):hy(t,o).isValid||(n=!1))}if(p.reservationType==="function-hall"){document.getElementById("event-name")?.value?.trim()||(n=!1,ke("event-name","Event name is required")),document.getElementById("event-date")?.value||(n=!1,ke("event-date","Event date is required"));const o=document.getElementById("event-start"),i=document.getElementById("event-end");o?.value||(n=!1,ke("event-start","Start time is required")),i?.value||(n=!1,ke("event-end","End time is required")),o?.value&&i?.value&&i.value<=o.value&&(n=!1,ke("event-end","End time must be after start time")),document.getElementById("event-type")?.value||(n=!1,ke("event-type","Event type is required")),document.getElementById("setup-type")?.value||(n=!1,ke("setup-type","Setup type is required"));const l=document.getElementById("event-guests");!l?.value||parseInt(l.value)<1?(n=!1,ke("event-guests","Number of guests must be at least 1")):validateFunctionHallGuests().isValid||(n=!1),!p.preFillDates?.hallId&&!window.selectedHallId&&(n=!1,alert("Please select a function hall before continuing"))}return p.editMode||document.getElementById("agreement")?.checked||(n=!1,ke("agreement","You must agree to the booking policy")),n}async function oA(n){console.log("[Booking] saveBooking called with:",n);try{console.log("[saveBooking] Starting cost calculation for booking type:",p.reservationType);const e=ca(),t=e?e.total:0;console.log("[saveBooking] Cost calculation result:",e),console.log("[saveBooking] Total cost extracted:",t),t===0&&p.reservationType==="function-hall"&&console.warn("[saveBooking] ⚠️ Function hall booking has zero cost! Check hall selection and calculation.");const i={room:"rooms",cottage:"cottages","function-hall":"function-halls"}[p.reservationType]||"rooms",{getPackageIdByCategory:s}=await H(async()=>{const{getPackageIdByCategory:u}=await import("./packageMapping-2FSDXQ8a.js");return{getPackageIdByCategory:u}},[]),r=s(i);console.log("[Booking] Determined packageId:",{category:i,packageId:r,reservationType:p.reservationType});const l={packageId:r,checkIn:n.dates.checkin||n.dates.eventDate||n.dates.date,checkOut:n.dates.checkout||n.dates.eventDate||n.dates.date,guests:n.guests,totalCost:t,paymentMode:n.payment,perRoomGuests:n.perRoomGuests||[],contactNumber:n.guestInfo.contact,specialRequests:n.selections.specialRequests||"",selectedCottages:i==="cottages"?p.selectedCottagesFromFlow||n.selections?.cottages||[]:M.selectedCottages||[],selectedHall:null,category:i,cottageDates:n.dates.cottageDates||[]};if(i==="rooms"&&(n.dates.checkinTime&&(l.checkInTime=n.dates.checkinTime),n.dates.checkoutTime&&(l.checkOutTime=n.dates.checkoutTime)),i==="cottages"&&(l.usage_date=n.dates.usage_date||n.dates.date,l.duration_type=n.dates.duration_type||n.dates.durationType,n.dates.startTime&&(l.start_time=n.dates.startTime),n.dates.endTime&&(l.end_time=n.dates.endTime)),i==="function-halls"&&(l.hallId=n.selections?.hallId,l.hallName=n.selections?.hallName,l.eventName=n.selections?.eventName,l.eventType=n.selections?.eventType,l.setupType=n.selections?.setupType,l.decorationTheme=n.selections?.decorationTheme,l.organization=n.selections?.organization,l.soundSystemRequired=n.selections?.soundSystemRequired||!1,l.projectorRequired=n.selections?.projectorRequired||!1,l.cateringRequired=n.selections?.cateringRequired||!1,l.equipmentAddons=n.selections?.equipmentAddons||[],l.startTime=n.dates?.startTime,l.endTime=n.dates?.endTime,l.selectedHall=n.selections?.hallId),i==="cottages"){const u={category:"cottages",visit_date:n.dates.usage_date||n.dates.date,selected_cottages:n.selections?.cottages||[],adults:Number(n.guests?.adults||0),children:Number(n.guests?.children||0),guest_info:n.guestInfo,payment_mode:n.payment,special_requests:n.selections?.specialRequests||n.specialRequests||"",agreement:n.agreement===!0};console.log("[UI Preview] Cottage payload shape:",u)}else if(i==="function-halls"){const u={category:"function-hall",hall_id:n.selections?.hallId,hall_name:n.selections?.hallName,event_name:n.selections?.eventName,event_type:n.selections?.eventType,event_date:n.dates?.eventDate,start_time:n.dates?.startTime,end_time:n.dates?.endTime,setup_type:n.selections?.setupType,decoration_theme:n.selections?.decorationTheme,organization:n.selections?.organization,guest_count:Number((n.guests?.adults||0)+(n.guests?.children||0)||n.guests?.total||0),sound_system_required:n.selections?.soundSystemRequired||!1,projector_required:n.selections?.projectorRequired||!1,catering_required:n.selections?.cateringRequired||!1,equipment_addons:n.selections?.equipmentAddons||[],special_requests:n.selections?.specialRequests||"",guest_info:n.guestInfo,payment_mode:n.payment,agreement:n.agreement===!0};console.log("[UI Preview] Function Hall payload shape:",u)}console.log("[Booking] Booking payload:",JSON.stringify(l,null,2));const{createBooking:c}=await H(async()=>{const{createBooking:u}=await Promise.resolve().then(()=>Ty);return{createBooking:u}},void 0);return await c(l)}catch(e){throw console.error("[Booking] Save booking error:",e),console.error("[Booking] Error stack:",e.stack),e.message.includes("backend server")||e.message==="Failed to fetch"?new Error('Backend server is not running. Please start the server with "npm start" in the server directory and try again.'):e}}async function iA(n,e){console.log("[BookingModal] updateExistingBooking called"),console.log("[BookingModal] Update parameters:",{bookingId:n,bookingData:e});try{const t=ca(),o=t?t.total:0;console.log("[Booking] Calculated total cost:",o);const s={room:"rooms",cottage:"cottages","function-hall":"function-halls"}[p.reservationType]||"rooms",{getPackageIdByCategory:r}=await H(async()=>{const{getPackageIdByCategory:v}=await import("./packageMapping-2FSDXQ8a.js");return{getPackageIdByCategory:v}},[]),l=r(s);console.log("[Booking] Determined packageId for update:",{category:s,packageId:l,reservationType:p.reservationType});const c={packageId:l,checkIn:e.dates.checkin||e.dates.eventDate||e.dates.date,checkOut:e.dates.checkout||e.dates.eventDate||e.dates.date,guests:e.guests,totalCost:o,paymentMode:e.payment,perRoomGuests:e.perRoomGuests||[],contactNumber:e.guestInfo.contact,specialRequests:e.selections.specialRequests||"",selectedCottages:M.selectedCottages||[],selectedHall:null,category:s,cottageDates:e.dates.cottageDates||[]};s==="cottages"&&(c.usage_date=e.dates.usage_date||e.dates.date,c.duration_type=e.dates.duration_type||e.dates.durationType,e.dates.startTime&&(c.start_time=e.dates.startTime),e.dates.endTime&&(c.end_time=e.dates.endTime)),s==="function-halls"&&(c.hallId=e.selections?.hallId,c.hallName=e.selections?.hallName,c.eventName=e.selections?.eventName,c.eventType=e.selections?.eventType,c.setupType=e.selections?.setupType,c.decorationTheme=e.selections?.decorationTheme,c.organization=e.selections?.organization,c.soundSystemRequired=e.selections?.soundSystemRequired||!1,c.projectorRequired=e.selections?.projectorRequired||!1,c.cateringRequired=e.selections?.cateringRequired||!1,c.equipmentAddons=e.selections?.equipmentAddons||[],c.startTime=e.dates?.startTime,c.endTime=e.dates?.endTime,c.selectedHall=e.selections?.hallId),console.log("[Booking] Update payload:",JSON.stringify(c,null,2)),c.cottageDates&&c.cottageDates.length>0?console.log("[Booking] 🏠 Update includes cottage dates:",c.cottageDates):console.log("[Booking] ⚠️ Update does NOT include cottage dates");const u=!(window.location.hostname!=="localhost"&&window.location.hostname!=="127.0.0.1");console.log("[Booking] Updating via",u?"mock":"real","API");const{updateBooking:g}=await H(async()=>{const{updateBooking:v}=await Promise.resolve().then(()=>Ty);return{updateBooking:v}},void 0),m=await g(n,c);return console.log("[Booking] Update response:",m),m}catch(t){throw console.error("[Booking] Update booking error:",t),t}}window.submitBooking=async function(n){if(n.preventDefault(),console.log("=== Booking Submission Started ==="),console.log("Form validation starting..."),!nA()){console.error("Form validation failed");const o=document.querySelector(".form-input.error, .form-select.error");o&&o.scrollIntoView({behavior:"smooth",block:"center"});return}console.log("Form validation passed"),console.log("Collecting form data...");const e=new FormData(n.target),t={reservationType:p.reservationType,guestInfo:{name:e.get("guestName"),email:e.get("email"),contact:e.get("contact")},dates:{},guests:{},selections:{},payment:e.get("paymentMode"),agreement:e.get("agreement")==="on"};if(p.reservationType==="room"){const o=p.preFillDates?.checkin||e.get("checkinDate"),i=p.preFillDates?.checkout||e.get("checkoutDate");t.dates={checkin:o,checkout:i,checkinTime:e.get("checkinTime"),checkoutTime:e.get("checkoutTime"),nights:document.getElementById("nights-display")?.textContent||"0"};let s=0,r=0;p.selectedRoomsFromFlow?.length>0?p.selectedRoomsFromFlow.forEach(d=>{const u=document.getElementById(`${d}-adults`),g=document.getElementById(`${d}-children`);s+=parseInt(u?.value||0),r+=parseInt(g?.value||0)}):(s=parseInt(e.get("adults")||0),r=parseInt(e.get("children")||0)),t.guests={adults:s,children:r};const l=p.selectedRoomsFromFlow||Array.from(e.getAll("selectedRooms"));t.selections={rooms:l,cottages:p.addCottageToRoom?M.selectedCottages||[]:[]},console.log("[Booking] 🏠 Cottage selection:",{addCottageToRoom:p.addCottageToRoom,selectedCottages:M.selectedCottages,cottageDates:p.cottageDates}),p.cottageDates&&p.cottageDates.length>0&&M.selectedCottages&&M.selectedCottages.length>0?(t.dates.cottageDates=p.cottageDates,console.log("[Booking] Including cottage dates:",p.cottageDates)):M.selectedCottages&&M.selectedCottages.length>0&&(!p.cottageDates||p.cottageDates.length===0)&&console.warn("[Booking] ⚠️ Cottages selected but no cottage dates - will use booking date range");const c=[];if(p.selectedRoomsFromFlow?.length>0)p.selectedRoomsFromFlow.forEach(d=>{const u=document.getElementById(`${d}-guest-name`),g=document.getElementById(`${d}-adults`),m=document.getElementById(`${d}-children`);c.push({roomId:d,guestName:u?.value||t.guestInfo.name,adults:parseInt(g?.value||1),children:parseInt(m?.value||0)})});else if(l.length>0){const d=parseInt(e.get("adults")||1),u=parseInt(e.get("children")||0);l.forEach(g=>{c.push({roomId:g,guestName:t.guestInfo.name,adults:d,children:u})}),console.log("[Booking] Created per-room guests from modal selection:",c)}c.length>0?t.perRoomGuests=c:console.warn("[Booking] ⚠️ No rooms selected - booking will have no booking_items!")}else if(p.reservationType==="cottage"){const o=p.preFillDates?.date||e.get("cottageDate");t.dates={date:o,usage_date:o},t.guests={adults:parseInt(e.get("cottageAdults")||1),children:parseInt(e.get("cottageChildren")||0)};const i=p.selectedCottagesFromFlow||[];t.selections={cottages:i,rooms:p.addRoomToCottage?Array.from(e.getAll("selectedRooms")):[]},p.addRoomToCottage&&(t.dates.roomCheckin=e.get("roomCheckin"),t.dates.roomCheckout=e.get("roomCheckout"))}else if(p.reservationType==="function-hall"){t.dates={eventDate:e.get("eventDate"),startTime:e.get("eventStart"),endTime:e.get("eventEnd")},t.selections={hallId:p.preFillDates?.hallId||window.selectedHallId,hallName:p.preFillDates?.hallName||window.selectedHallId,eventName:e.get("eventName"),eventType:e.get("eventType"),setupType:e.get("setupType"),decorationTheme:e.get("decorationTheme"),organization:e.get("organization"),soundSystemRequired:document.getElementById("sound-system")?.checked||!1,projectorRequired:document.getElementById("projector")?.checked||!1,cateringRequired:document.getElementById("catering-required")?.checked||!1,equipmentAddons:Array.from(e.getAll("equipmentAddons")),specialRequests:e.get("specialRequests")};const o=parseInt(e.get("eventGuests")||0);t.guests={adults:o,children:0}}console.log("=== Attempting to save booking ==="),console.log("Booking data:",JSON.stringify(t,null,2));try{if(p.reservationType==="room"){const o=t.dates.checkin,i=t.dates.checkout,s=t.selections.rooms||[];if(console.log("[Booking] Validating availability before save:",{checkIn:o,checkOut:i,selectedRooms:s,editMode:p.editMode}),o&&i&&s.length>0){const{checkAvailability:r}=await H(async()=>{const{checkAvailability:u}=await Promise.resolve().then(()=>Ue);return{checkAvailability:u}},void 0),l="rooms",c=p.editMode&&p.bookingId?p.bookingId:null,d=await r(1,o,i,l,c);if(console.log("[Booking] Availability check result:",d),d&&d.dateAvailability&&s.length>0){const u=[],g=d.dateAvailability,m=new Date(o),v=new Date(i);m.setHours(0,0,0,0),v.setHours(0,0,0,0);const E=Object.keys(g).filter(k=>{const x=new Date(k);return x.setHours(0,0,0,0),x>=m&&x<v});if(console.log("[Booking] Availability validation:",{checkIn:o,checkOut:i,selectedRooms:s,datesInRange:E,totalDatesInAvailability:Object.keys(g).length,dateAvailabilityKeys:Object.keys(g)}),s.forEach(k=>{const x=[],P=String(k).trim();E.forEach(O=>{const B=g[O];if(!B){console.warn(`[Booking] No availability data for date ${O}`),x.push(O);return}const V=(B.availableRooms||[]).map(A=>String(A).trim());V.includes(P)||(x.push(O),console.log(`[Booking] Room ${P} unavailable on ${O}:`,{availableRooms:V,selectedRoom:P}))}),x.length>0&&u.push({room:k,unavailableDates:x})}),u.length>0){console.error("[Booking] Availability check failed: Some rooms are not available on all dates:",u);const x=`Selected rooms are not available for all dates:
${u.map(({room:O,unavailableDates:B})=>{const j=B.join(", ");return`${O} is not available on: ${j}`}).join(`
`)}

Please choose different dates or rooms.`,{showToast:P}=await H(async()=>{const{showToast:O}=await Promise.resolve().then(()=>Co);return{showToast:O}},void 0);P(x,"error");return}console.log("[Booking] ✓ All selected rooms are available on all dates")}else if(d&&d.available===!1){console.error("[Booking] Availability check failed: Overall availability is false");const{showToast:u}=await H(async()=>{const{showToast:g}=await Promise.resolve().then(()=>Co);return{showToast:g}},void 0);u("No rooms available for the selected dates. Please choose different dates.","error");return}}}if(p.reservationType==="function-hall"){const o=t.dates.eventDate,i=t.selections.hallId||t.selections.hallName;if(o&&i){const{checkAvailability:s}=await H(async()=>{const{checkAvailability:d}=await Promise.resolve().then(()=>Ue);return{checkAvailability:d}},void 0),r=p.editMode&&p.bookingId?p.bookingId:null,l=await s(1,o,o,"function-halls",r),c=l?.dateAvailability?.[o]?.availableHalls||l?.availableHalls||l?.availableItems||[];if(!Array.isArray(c)||!c.includes(i)){const{showToast:d}=await H(async()=>{const{showToast:u}=await Promise.resolve().then(()=>Co);return{showToast:u}},void 0);d(`Selected hall is not available on ${o}. Please choose a different date or hall.`,"error");return}}}if(p.reservationType==="cottage"){const o=t.dates.date,i=p.selectedCottagesFromFlow||t.selections.cottages||[];if(console.log("[Booking] Validating cottage availability before save:",{visitDate:o,selectedCottages:i,editMode:p.editMode}),o&&i.length>0){const{checkAvailability:s}=await H(async()=>{const{checkAvailability:d}=await Promise.resolve().then(()=>Ue);return{checkAvailability:d}},void 0),r="cottages",l=p.editMode&&p.bookingId?p.bookingId:null,c=await s(1,o,o,r,l);if(console.log("[Booking] Cottage availability check result:",c),c&&c.dateAvailability&&i.length>0){const d=[],u=c.dateAvailability;if(i.forEach(g=>{u[o]&&((u[o].availableCottages||[]).includes(g)||d.push(g))}),d.length>0){console.error("[Booking] Availability check failed: Some cottages are not available:",d);const g=d.join(", "),m=`❌ Booking Conflict

The following cottages are not available on ${o}:
${g}

Please select different cottages or choose another date.`,{showToast:v}=await H(async()=>{const{showToast:E}=await Promise.resolve().then(()=>Co);return{showToast:E}},void 0);v(m,"error");return}console.log("[Booking] ✓ All selected cottages are available on the visit date")}else if(c&&c.available===!1){console.error("[Booking] Cottage availability check failed: Overall availability is false");const{showToast:d}=await H(async()=>{const{showToast:u}=await Promise.resolve().then(()=>Co);return{showToast:u}},void 0);d("No cottages available for the selected date. Please choose a different date.","error");return}}}if(p.editMode&&p.bookingId){console.log("Updating existing booking...");const o=await iA(p.bookingId,t);console.log("Booking updated successfully:",o),window.clearCalendarCache&&window.clearCalendarCache();const{showToast:i}=await H(async()=>{const{showToast:s}=await Promise.resolve().then(()=>Co);return{showToast:s}},void 0);i("Booking updated successfully!","success"),rn(),location.reload()}else{console.log("Calling saveBooking...");const o=await oA(t);console.log("[Booking] Created booking with ID:",o?.id),console.log("Booking saved successfully:",o),typeof window.refreshBookingsList=="function"?(console.log("[Booking] Refreshing bookings list..."),await window.refreshBookingsList()):console.log("[Booking] refreshBookingsList not available, will refresh on next page load"),window.clearCalendarCache&&(console.log("[Booking] Clearing calendar cache after successful booking..."),window.clearCalendarCache()),sA(t,o),console.log("=== Booking Submission Complete ===")}}catch(o){console.error("Failed to save booking:",o),console.error("Error details:",o.message),alert(`Failed to complete booking: ${o.message}

Please try again or contact support.`);return}};function sA(n,e){console.log("[showBookingSuccess] Starting success modal display"),console.log("[showBookingSuccess] Booking data:",JSON.stringify(n,null,2)),console.log("[showBookingSuccess] Saved booking:",JSON.stringify(e,null,2)),console.log("[showBookingSuccess] Reservation type:",n.reservationType),console.log("[showBookingSuccess] Guests data:",n.guests);const t=n.reservationType==="room"?"Standard Room":n.reservationType==="cottage"?"Cottage":"Function Hall",o=n.selections.rooms||[],i=M.selectedCottages||n.selections.cottages||[];let s="";o.length>0&&(s=`
      <div class="success-section">
        <h4>Selected Rooms</h4>
        <ul class="booking-items-list">
          ${o.map(u=>{const g=n.perRoomGuests?.find(m=>m.roomId===u);return`
              <li>
                <strong>${u}</strong>
                ${g?`<br><small>Guest: ${g.guestName}, Adults: ${g.adults}, Children: ${g.children}</small>`:""}
              </li>
            `}).join("")}
        </ul>
      </div>
    `);let r="",l="";if(n.reservationType==="function-hall"){const u=n.selections||{};l=`
      <div class="success-section">
        <h4>Function Hall Details</h4>
        <ul class="booking-items-list">
          <li><strong>Hall:</strong> ${u.hallName||u.hallId||"N/A"}</li>
          <li><strong>Date:</strong> ${n.dates.eventDate||"N/A"}</li>
          <li><strong>Time:</strong> ${n.dates.startTime&&n.dates.endTime?`${n.dates.startTime} - ${n.dates.endTime}`:"N/A"}</li>
          <li><strong>Guests:</strong> ${(n.guests?.adults||0)+(n.guests?.children||0)||n.guests?.total||"N/A"}</li>
          <li><strong>Event:</strong> ${u.eventName||"N/A"} (${u.eventType||"type N/A"})</li>
          <li><strong>Setup:</strong> ${u.setupType||"N/A"}</li>
          ${u.decorationTheme?`<li><strong>Theme:</strong> ${u.decorationTheme}</li>`:""}
          ${u.organization?`<li><strong>Organization:</strong> ${u.organization}</li>`:""}
          <li><strong>Requirements:</strong> ${[u.soundSystemRequired?"Sound System":null,u.projectorRequired?"Projector/Screen":null,u.cateringRequired?"Catering":null].filter(Boolean).join(", ")||"None"}</li>
          ${Array.isArray(u.equipmentAddons)&&u.equipmentAddons.length?`<li><strong>Add-ons:</strong> ${u.equipmentAddons.join(", ")}</li>`:""}
        </ul>
      </div>
    `}if(i.length>0){const u=p.cottageDates||n.dates.cottageDates||[];r=`
      <div class="success-section">
        <h4>Selected Cottages</h4>
        ${u.length>0?`<p style="color: #1e40af; font-size: 13px; margin-bottom: 8px;">Rental dates: ${u.map(m=>new Date(m+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})).join(", ")} (${u.length} ${u.length===1?"day":"days"})</p>`:""}
        <ul class="booking-items-list">
          ${i.map(m=>`<li><strong>${m}</strong></li>`).join("")}
        </ul>
      </div>
    `}const c=`
    <div class="booking-success-modal">
      <div class="success-content">
        <div class="success-icon-outer">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #4caf50;">
            <path d="M9 12l2 2 4-4"></path>
            <circle cx="12" cy="12" r="10"></circle>
          </svg>
        </div>
        <h3>Booking Confirmed!</h3>
        <p>Your reservation has been successfully created.</p>
        
        <div class="booking-summary">
          <h4>Booking Summary</h4>
          <div class="summary-details">
            <div class="summary-item">
              <span>Booking ID:</span>
              <strong>#${e.id}</strong>
            </div>
            <div class="summary-item">
              <span>Package:</span>
              <strong>${t}</strong>
            </div>
            ${n.dates.checkin?`
              <div class="summary-item">
                <span>Check-in:</span>
                <strong>${n.dates.checkin}</strong>
              </div>
              <div class="summary-item">
                <span>Check-out:</span>
                <strong>${n.dates.checkout}</strong>
              </div>
            `:""}
            ${n.dates.nights?`
              <div class="summary-item">
                <span>Nights:</span>
                <strong>${n.dates.nights}</strong>
              </div>
            `:""}
            ${n.reservationType==="function-hall"?`
              <div class="summary-item">
                <span>Total Guests:</span>
                <strong>${(n.guests?.adults||0)+(n.guests?.children||0)||n.guests?.total||"N/A"} Guests</strong>
              </div>
            `:`
              <div class="summary-item">
                <span>Total Guests:</span>
                <strong>${n.guests?.adults||0} Adults, ${n.guests?.children||0} Children</strong>
              </div>
            `}
            <div class="summary-item">
              <span>Total Cost:</span>
              <strong>₱${(e.total_cost||0).toLocaleString()}</strong>
            </div>
            <div class="summary-item">
              <span>Payment:</span>
              <strong>${n.payment}</strong>
            </div>
          </div>
          
          ${s}
          ${r}
          ${l}
        </div>
        
        <div class="success-actions">
          <button class="btn primary" onclick="window.goToMyBookings()">View My Bookings</button>
          <button class="btn" onclick="document.querySelector('.booking-success-modal')?.remove()">Close</button>
        </div>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",c),setTimeout(()=>{const u=document.querySelector(".booking-success-modal"),g=u?.querySelector(".success-content");if(u&&g){u.addEventListener("click",P=>{P.target===u&&u.remove()});let m=0,v=!1;const E=P=>{P.button===1&&(P.preventDefault(),v=!0,m=P.clientY)},k=P=>{if(v&&P.buttons===4){P.preventDefault();const O=m-P.clientY;g.scrollTop+=O*2,m=P.clientY}},x=P=>{P.button===1&&(v=!1)};g.addEventListener("mousedown",E),g.addEventListener("mousemove",k),document.addEventListener("mouseup",x)}},0),console.log("[showBookingSuccess] Booking successful, clearing selections"),M.selectedCottages=[],M.selectedRooms=[];const d=document.getElementById("floating-continue-btn");d&&(d.style.display="none"),setTimeout(()=>{rn()},1e3)}window.goToMyBookings=function(){document.querySelector(".booking-success-modal")?.remove(),rn(),location.hash="#/my-bookings"};function gy(n){n.key==="Escape"&&rn()}function rA(){alert(`Booking and Cancellation Policy:

- Cancellations made 48 hours before check-in: Full refund
- Cancellations made 24-48 hours before check-in: 50% refund
- Cancellations made less than 24 hours before check-in: No refund
- No-shows: No refund

For more details, please contact our reservations team.`)}function fy(){window.bookingModalCalendarMode="checkin";const n=document.getElementById("checkin-date")?.value,e=document.getElementById("checkout-date")?.value;if(window.bookingModalCurrentDates={checkin:n&&n.trim()!==""?n:null,checkout:e&&e.trim()!==""?e:null},window.openCalendarModal){const t=p.editMode&&p.bookingId?p.bookingId:null;window.openCalendarModal("Room Booking",15,"rooms",t)}}function my(){window.bookingModalCalendarMode="checkout";const n=document.getElementById("checkin-date")?.value,e=document.getElementById("checkout-date")?.value;if(window.bookingModalCurrentDates={checkin:n&&n.trim()!==""?n:null,checkout:e&&e.trim()!==""?e:null},window.openCalendarModal){const t=p.editMode&&p.bookingId?p.bookingId:null;window.openCalendarModal("Room Booking",15,"rooms",t)}}function aA(n,e){const t=document.getElementById("checkin-date"),o=document.getElementById("checkout-date");t&&n&&(t.value=n),o&&e&&(o.value=e),t&&t.dispatchEvent(new Event("change")),o&&o.dispatchEvent(new Event("change"))}function lA(n){const e=document.getElementById("cottage-date");if(e&&n){const t=Ys(n);t?(e.value=t,e.dispatchEvent(new Event("change")),console.log("[updateCottageDate] Date normalized:",n,"->",t)):console.warn("[updateCottageDate] Failed to normalize date:",n)}}window.openBookingModal=la;window.closeBookingModal=rn;window.changeReservationType=LI;window.toggleAddCottage=toggleAddCottage;window.submitBooking=submitBooking;window.showPolicy=rA;function cA(){window.bookingModalCalendarMode="cottage";const n=document.getElementById("cottage-date")?.value;if(window.bookingModalCurrentDates={date:n&&n.trim()!==""?n:null},window.openCalendarModal){const e=p.editMode&&p.bookingId?p.bookingId:null;window.openCalendarModal("Cottage Booking",8,"cottages",e)}}function dA(){window.bookingModalCalendarMode="function-hall";const n=document.getElementById("event-date")?.value;if(window.bookingModalCurrentDates={date:n&&n.trim()!==""?n:null},window.openCalendarModal){const e=p.editMode&&p.bookingId?p.bookingId:null;window.openCalendarModal("Function Hall Booking",5,"function-halls",e)}}function uA(n){const e=document.getElementById("event-date");e&&n&&(e.value=n,e.dispatchEvent(new Event("change")))}window.openCalendarForCheckin=fy;window.openCalendarForCheckout=my;window.updateBookingDates=aA;window.openCalendarForCottage=cA;window.openCalendarForFunctionHall=dA;window.updateCottageDate=lA;window.updateFunctionHallDate=uA;window.bookingFormState=p;window.openCottageSelectionModal=async function(){const n=document.getElementById("cottage-date")?.value||p.preFillDates?.date;if(!n){alert("Please select a date first");return}try{const e=cy(await(async()=>{const{checkAvailability:t}=await H(async()=>{const{checkAvailability:r}=await Promise.resolve().then(()=>Ue);return{checkAvailability:r}},void 0);let i=(await t(1,n,n,"cottages"))?.dateAvailability?.[n]?.availableCottages||["Standard Cottage","Open Cottage","Family Cottage"];const s=M.selectedCottages||[];return i=i.filter(r=>!s.includes(r)),i})(),n,n);if(window.openModal)window.openModal(e);else{const t=document.querySelector(".booking-form-content");t&&(t.innerHTML=e)}}catch{alert("Failed to load cottage availability. Please try again.")}};function hA(){return p.editMode?"Edit Booking":{rooms:"Book a Room",cottages:"Book a Cottage","function-halls":"Book a Function Hall"}[p.category]||"Make a Reservation"}const py=Object.freeze(Object.defineProperty({__proto__:null,closeBookingModal:rn,openBookingModal:la},Symbol.toStringTag,{value:"Module"}));async function gA(){return window.kinaFilterPackages=n=>{const e=(n||"").toLowerCase();document.querySelectorAll(".package-card").forEach(t=>{const o=t.getAttribute("data-id")||"";t.style.display=o.includes(e)?"":"none"})},`
        <section class="packages-section">
          <!-- Header spacer to prevent overlap -->
          <div class="header-spacer"></div>
          
          <div class="container">
            <!-- Modern Search and Filter Controls -->
            <div class="search-filter-wrapper">
              <div class="search-filter-container">
                <div class="search-header">
                  <h2 class="search-title">Find Your Perfect Stay</h2>
                  <p class="search-subtitle">Browse our selection of rooms, cottages, and function halls</p>
                </div>
                
                <div class="search-box">
                  <div class="search-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                  </div>
                  <input 
                    type="text" 
                    id="package-search" 
                    placeholder="Search packages..." 
                    class="search-input"
                    onkeyup="filterPackages()"
                  />
                  <button class="clear-search" onclick="clearSearch()" style="display: none;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                
                <div class="filter-section">
                  <span class="filter-label">Filter by category:</span>
                  <div class="filter-tabs">
                    <button class="filter-tab active" data-category="" onclick="setActiveFilter(this, '')">All</button>
                    <button class="filter-tab" data-category="rooms" onclick="setActiveFilter(this, 'rooms')">Rooms</button>
                    <button class="filter-tab" data-category="cottages" onclick="setActiveFilter(this, 'cottages')">Cottages</button>
                    <button class="filter-tab" data-category="function-halls" onclick="setActiveFilter(this, 'function-halls')">Function Halls</button>
                  </div>
                </div>
              </div>
            </div>
        
        <!-- Rooms Section -->
        <div class="package-section" id="rooms-section">
          <h3 class="section-title">Rooms & Suites</h3>
          <div class="category-card-container" id="rooms-container">
            <div style="text-align: center; padding: 40px; color: var(--color-muted);">
              <p>Loading rooms...</p>
            </div>
          </div>
        </div>
        
        <!-- Cottages Section -->
        <div class="package-section" id="cottages-section">
          <h3 class="section-title">Cottage</h3>
          <div class="category-cards-grid" id="cottages-container">
            <div style="text-align: center; padding: 40px; color: var(--color-muted);">
              <p>Loading cottages...</p>
            </div>
          </div>
        </div>
        
        <!-- Function Halls Section -->
        <div class="package-section" id="function-halls-section">
          <h3 class="section-title">Function Hall Services</h3>
          <div class="category-card-container" id="function-halls-container">
            <div style="text-align: center; padding: 40px; color: var(--color-muted);">
              <p>Loading function halls...</p>
            </div>
          </div>
        </div>
      </div>
      
      <style>
        .packages-hero {
          background: linear-gradient(135deg, var(--color-accent) 0%, #2c5aa0 100%);
          padding: 120px 0 40px 0;
          margin: 0 -20px 0 -20px;
          border-radius: 0 0 20px 20px;
          position: relative;
          overflow: hidden;
        }
        
        .packages-hero .container {
          max-width: 1000px;
          position: relative;
          z-index: 1;
        }
        
        .packages-hero::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('images/pool/pool-1.jpg') center/cover;
          opacity: 0.1;
          z-index: 0;
        }
        
        .packages-hero h2 {
          color: white;
          font-size: 42px;
          font-weight: 700;
          margin: 0 0 24px 0;
          text-align: center;
        }
        
        .search-filter-container {
          background: white;
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 0;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border: none;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .search-box {
          position: relative;
          margin-bottom: 16px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          color: #64748b;
          pointer-events: none;
          z-index: 2;
        }
        
        .search-input {
          width: 100%;
          height: 40px;
          padding: 0 40px 0 36px;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          font-size: 14px;
          background: #f9fafb;
          transition: all 0.2s ease;
          outline: none;
          font-weight: 400;
        }
        
        .search-input:focus {
          background: white;
          border-color: #38b6ff;
          box-shadow: 0 0 0 3px rgba(56, 182, 255, 0.1);
        }
        
        .search-input::placeholder {
          color: #9ca3af;
          font-weight: 400;
        }
        
        .clear-search {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          background: none;
          border: none;
          color: #9ca3af;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 2;
        }
        
        .clear-search:hover {
          color: #64748b;
          transform: translateY(-50%) scale(1.1);
        }
        
        .filter-tabs {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          justify-content: center;
        }
        
        .filter-tab {
          padding: 8px 16px;
          border: 1px solid #d1d5db;
          border-radius: 16px;
          background: #f9fafb;
          color: #6b7280;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          outline: none;
          white-space: nowrap;
        }
        
        .filter-tab:hover {
          background: #f3f4f6;
          border-color: #9ca3af;
        }
        
        .filter-tab.active {
          background: #38b6ff;
          border-color: #38b6ff;
          color: white;
          box-shadow: 0 2px 8px rgba(56, 182, 255, 0.2);
        }
        
        .filter-tab.active:hover {
          background: #2a9ce8;
          border-color: #2a9ce8;
        }
        
        @media (max-width: 768px) {
          .search-filter-container {
            padding: 16px;
            margin-bottom: 20px;
            margin-left: 16px;
            margin-right: 16px;
          }
          
          .search-box {
            max-width: 100%;
          }
          
          .search-input {
            height: 38px;
            font-size: 14px;
          }
          
          .filter-tabs {
            gap: 4px;
          }
          
          .filter-tab {
            padding: 6px 12px;
            font-size: 12px;
          }
        }
        
        /* Package section styles moved to packages-enhancements.css */
        
        
        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
          margin: 30px 0;
        }
        
        .package-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          min-height: 320px;
        }
        
        .package-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        
        .package-media {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transition: filter 0.4s ease, transform 0.4s ease;
        }
        
        .package-card:hover .package-media {
          filter: blur(2px) brightness(0.9);
          transform: scale(1.05);
        }
        
        .package-meta {
          position: absolute;
          left: 16px;
          bottom: 16px;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(8px);
          padding: 12px 16px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.2);
        }
        
        .package-title {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 4px;
          color: var(--color-text);
        }
        
        .package-price {
          color: var(--color-accent);
          font-weight: 600;
          font-size: 16px;
        }
        
        .package-overlay {
          position: absolute;
          top: 0;
          right: -100%;
          bottom: 0;
          width: 100%;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(8px);
          transition: right 0.4s ease;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 20px;
          border-left: 1px solid rgba(255,255,255,0.2);
        }
        
        .package-card:hover .package-overlay {
          right: 0;
        }
        
        .package-overlay h4 {
          margin: 0;
          font-size: 22px;
          color: var(--color-text);
          font-weight: 600;
        }
        
        .package-overlay p {
          color: var(--color-muted);
          margin: 0;
          line-height: 1.5;
          flex: 1;
        }
        
        .package-overlay small {
          color: var(--color-muted);
          font-style: italic;
        }
        
        .package-cta {
          display: flex;
          gap: 8px;
          margin-top: auto;
        }
        
        .package-cta .btn {
          flex: 1;
          text-align: center;
        }
        
        .package-cta .btn.primary {
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .packages-grid {
            grid-template-columns: 1fr;
          }
          
          .package-section {
            padding: 20px;
            margin-bottom: 40px;
          }
          
          .package-overlay {
            position: static;
            right: auto;
            width: auto;
            background: white;
            backdrop-filter: none;
            border-left: 0;
            padding: 16px;
            transition: none;
          }
          
          .package-card:hover .package-media {
            filter: none;
            transform: none;
          }
          
          .package-card:hover .package-overlay {
            right: auto;
          }
        }

        /* Category card styles moved to packages-enhancements.css */

        /* Room Selection Styles */
        .back-to-calendar-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: var(--color-accent);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .back-to-calendar-btn:hover {
          background: #2a9ce8;
          transform: translateY(-2px);
        }

        .exit-selection-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .exit-selection-btn:hover {
          background: #dc2626;
          transform: translateY(-2px);
        }

        .room-selection-header {
          width: 100%;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          justify-content: space-between;
        }

        .room-selection-header-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .room-selection-header-right {
          display: flex;
          gap: 12px;
        }

        .room-selection-header > div {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .room-selection-header h4 {
          font-size: 24px;
          font-weight: 700;
          color: var(--color-text);
          margin: 0;
        }

        .room-selection-header p {
          color: var(--color-muted);
          font-size: 14px;
          margin: 0;
        }

        .room-selection-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin: 30px auto;
          max-width: 100%;
        }

        .room-selection-card {
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .room-selection-card:hover {
          border-color: #cbd5e1;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }

        .room-selection-card.selected {
          border-color: var(--color-accent);
          background: #f0f9ff;
          box-shadow: 0 8px 24px rgba(56, 182, 255, 0.2);
        }

        .room-card-image {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
        }

        .room-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .room-selection-card:hover .room-card-image img {
          transform: scale(1.05);
        }

        .room-selection-indicator {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 32px;
          height: 32px;
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .room-selection-card.selected .room-selection-indicator {
          opacity: 1;
        }

        .room-selection-indicator svg {
          color: white;
        }

        .room-card-content {
          padding: 20px;
        }

        .room-card-content h4 {
          font-size: 20px;
          font-weight: 600;
          color: var(--color-text);
          margin: 0 0 8px 0;
        }

        .room-price {
          font-size: 18px;
          font-weight: 600;
          color: var(--color-accent);
          margin: 0 0 16px 0;
        }

        .room-select-btn {
          width: 100%;
          padding: 12px 24px;
          background: var(--color-accent);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .room-select-btn:hover {
          background: #2a9ce8;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(56, 182, 255, 0.4);
        }

        .room-selection-card.selected .room-select-btn {
          background: #2a9ce8;
        }

        .floating-continue-btn {
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          padding: 16px 32px;
          background: var(--color-accent);
          color: white;
          border: none;
          border-radius: 999px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(56, 182, 255, 0.4);
          transition: all 0.3s ease;
          z-index: 999;
          display: none;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .floating-continue-btn:hover:not(:disabled) {
          background: #2a9ce8;
          transform: translateX(-50%) translateY(-4px);
          box-shadow: 0 12px 32px rgba(56, 182, 255, 0.5);
        }

        .floating-continue-btn:disabled {
          background: #94a3b8;
          cursor: not-allowed;
          transform: translateX(-50%);
        }

        .no-rooms-available {
          text-align: center;
          padding: 60px 20px;
          background: #f8fafc;
          border-radius: 12px;
        }

        .no-rooms-available p {
          font-size: 16px;
          color: var(--color-muted);
          margin-bottom: 24px;
        }

        @media (max-width: 1024px) {
          .room-selection-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .room-selection-grid {
            grid-template-columns: 1fr;
          }

          .room-selection-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .room-selection-header-left,
          .room-selection-header-right {
            width: 100%;
          }

          .floating-continue-btn {
            bottom: 20px;
            left: 20px;
            right: 20px;
            width: auto;
            transform: none;
          }
        }
      </style>
    </section>`}function fA(){console.log("[initLuxuryPackages] Starting initialization..."),console.log("[initLuxuryPackages] allPackages:",je),setTimeout(()=>{try{je&&je.rooms?(console.log("[initLuxuryPackages] Initializing rooms section..."),$i("rooms",je.rooms)):console.warn("[initLuxuryPackages] No rooms data found"),je&&je.cottages?(console.log("[initLuxuryPackages] Initializing cottages section..."),Hc("cottages",je.cottages)):console.warn("[initLuxuryPackages] No cottages data found"),je&&je.functionHalls?(console.log("[initLuxuryPackages] Initializing function halls section..."),$i("function-halls",je.functionHalls)):console.warn("[initLuxuryPackages] No function halls data found"),console.log("[initLuxuryPackages] Initialization complete")}catch(n){console.error("[initLuxuryPackages] Error during initialization:",n)}typeof window.showAvailableFunctionHalls!="function"&&(window.showAvailableFunctionHalls=async function(n,e){const t=document.getElementById("function-halls-container");if(!t)return;console.log("[showAvailableFunctionHalls] 🏛️ Called with checkin:",n,"checkout:",e),Yo(),t.innerHTML='<div style="text-align:center; padding: 20px; color: var(--color-muted);">Checking availability...</div>';const o=n||null;window.functionHallVisitDate=o,console.log("[showAvailableFunctionHalls] 🏛️ Visit date set to:",o);let i=[];const s=M.allFunctionHalls||["Grand Function Hall","Intimate Function Hall"];console.log("[showAvailableFunctionHalls] 🏛️ All halls:",s);try{i=o?await M.getAvailableFunctionHalls(o):M.allFunctionHalls,console.log("[showAvailableFunctionHalls] ✅ Available halls from API:",i)}catch(r){console.error("[showAvailableFunctionHalls] ❌ Error fetching availability:",r),i=M.allFunctionHalls||["Grand Function Hall","Intimate Function Hall"],console.log("[showAvailableFunctionHalls] ⚠️ Falling back to all halls:",i)}t.innerHTML=`
          <div class="fh-wrap" style="width:100%; max-width:1100px; margin:0 auto;">
          <div class="room-selection-header" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
            <div style="min-width:240px; flex:1 1 auto;">
              <h4 style="margin:0; text-align:left;">Select Your Function Hall</h4>
              <p style="margin:4px 0 0 0; text-align:left;">${o?`Date: ${o}`:"Pick a date to view availability"}</p>
            </div>
            <div style="display:flex; gap:10px; flex:0 0 auto;">
              <button class="back-to-calendar-btn" onclick="openCalendarModal('Function Hall Booking', 5, 'function-halls')">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Change Dates
              </button>
              <button id="fh-exit-btn" class="exit-selection-btn" onclick="handleHallExitOrCancel()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ${window.selectedHallId?"Cancel Selection":"Exit"}
              </button>
            </div>
          </div>
          <div class="room-selection-grid" style="grid-template-columns: repeat(2, 1fr);">
            ${s.filter(r=>{const l=Array.isArray(i)&&i.includes(r);return console.log(`[showAvailableFunctionHalls] 🏛️ Hall "${r}": isAvailable=${l} (available array:`,i,")"),l||console.log(`[showAvailableFunctionHalls] ❌ Filtering out unavailable hall: ${r}`),l}).map(r=>(console.log(`[showAvailableFunctionHalls] ✅ Rendering available hall: ${r}`),`
              <div class="room-selection-card" data-hall-id="${r}" onclick="toggleHallSelection('${r}')">
                <div class="room-card-image">
          <img src="images/packages/Function_Hall.png" alt="${r}">
                  <div class="room-selection-indicator">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"></path></svg>
                  </div>
                </div>
                <div class="room-card-content">
                  <h4>${r}</h4>
                  <div class="room-price">${r.includes("Grand")?"₱15,000/day":"₱10,000/day"}</div>
                  <button class="room-select-btn">Select</button>
                </div>
              </div>`)).join("")}
          </div>
          </div>`,renderFunctionHallsContinueCTA()},window.toggleHallSelection=function(n){console.log("[toggleHallSelection] 🏛️ Called with hallId:",n);const e=document.querySelectorAll(".room-selection-card[data-hall-id]");let t=null;e.forEach(o=>{o.getAttribute("data-hall-id")===n?(console.log("[toggleHallSelection] ✅ Processing selection for hall:",n),e.forEach(r=>r.classList.remove("selected")),!o.classList.contains("selected")&&(o.classList.add("selected"),t=n,console.log("[toggleHallSelection] ✅ Hall selected:",n))):o.classList.remove("selected")}),e.forEach(o=>{const i=o.querySelector(".room-select-btn");i&&(i.textContent=o.classList.contains("selected")?"Selected":"Select")}),window.selectedHallId=t,console.log("[toggleHallSelection] 🏛️ Final selectedHallId:",window.selectedHallId),renderFunctionHallsContinueCTA()},window.renderFunctionHallsContinueCTA=function(){let n=document.getElementById("floating-continue-btn");n||(n=document.createElement("button"),n.id="floating-continue-btn",n.className="floating-continue-btn",document.body.appendChild(n)),console.log("[renderFunctionHallsContinueCTA] Setting function hall handler and text"),n.textContent="Continue Booking",n.onclick=continueFunctionHallBooking,n.style.display="flex",n.disabled=!window.selectedHallId||!window.functionHallVisitDate;const e=document.getElementById("fh-exit-btn");e&&(e.innerHTML=`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ${window.selectedHallId?"Cancel Selection":"Exit"}
          `)},window.continueFunctionHallBooking=function(){if(!(!window.selectedHallId||!window.functionHallVisitDate)&&window.openBookingModal){const n={date:window.functionHallVisitDate,hallId:window.selectedHallId,hallName:window.selectedHallId};window.openBookingModal("function-hall","Function Hall Booking",n,!1,null,"function-halls")}},window.cancelHallSelection=function(){window.selectedHallId=null;const n=document.querySelectorAll(".room-selection-card[data-hall-id]");n.forEach(e=>e.classList.remove("selected")),n.forEach(e=>{const t=e.querySelector(".room-select-btn");t&&!e.classList.contains("unavailable")&&(t.textContent="Select")}),renderFunctionHallsContinueCTA()},window.exitHallSelection=function(){Yo();const n=document.getElementById("function-halls-container");n&&(n.innerHTML="<!-- Category card will be inserted here -->",setTimeout(()=>$i("function-halls",je.functionHalls),50))},window.handleHallExitOrCancel=function(){window.selectedHallId?cancelHallSelection():exitHallSelection()})},100)}async function $i(n,e){console.log(`[initializeCategorySection] Initializing ${n} with`,e);const t=document.getElementById(`${n}-container`);if(!t){console.error(`[initializeCategorySection] Container not found: ${n}-container`);return}if(!e||e.length===0){console.warn(`[initializeCategorySection] No packages provided for ${n}`);return}t.innerHTML="";let o;if(n==="rooms"){let s=[];try{const{fetchRooms:l}=await H(async()=>{const{fetchRooms:c}=await Promise.resolve().then(()=>Wc);return{fetchRooms:c}},void 0);s=await l()}catch(l){console.error("Error fetching rooms for category:",l)}const r=s.find(l=>l.available!==!1)||s[0];r?o={title:r.name||r.title||"Standard Room",price:r.price?`₱${r.price.toLocaleString()}/night`:"₱1,500/night",capacity:r.capacity||4,availableCount:`${s.filter(l=>l.available!==!1).length} rooms`,description:r.description||"Comfortable rooms with air conditioning, family-sized bed and private bathroom. All rooms are identically designed with modern amenities and stunning garden views.",category:"rooms",image:r.imageUrl||r.images?.[0]||"images/packages/Standard_Room.png"}:o={title:"Standard Room",price:"₱1,500/night",capacity:4,availableCount:"4 rooms",description:"Comfortable rooms with air conditioning, family-sized bed and private bathroom. All 4 rooms are identically designed with modern amenities and stunning garden views.",category:"rooms",image:"images/packages/Standard_Room.png"}}else if(n==="function-halls"){const s=e.length;Math.min(...e.map(l=>l.capacity||100)),o={title:"Function Hall",price:"₱10,000 - ₱15,000/day",capacity:Math.max(...e.map(l=>l.capacity||200)),availableCount:`${s} halls`,description:"Spacious function halls perfect for weddings, conferences, and large events. Includes tables, chairs, sound system, and air conditioning.",category:"function-halls",image:"images/packages/Function_Hall.png"}}const i=sg(o);t.appendChild(i)}function Hc(n,e){const t=document.getElementById(`${n}-container`);if(!t||!e||e.length===0)return;t.innerHTML="",e.forEach(s=>{const r={title:s.title,price:s.price,capacity:s.capacity||6,availableCount:"1 cottage",description:s.description,category:s.category,image:s.image},l=sg(r);t.appendChild(l)});const o=Array.from(t.querySelectorAll(".category-card"));o.forEach(s=>{s.addEventListener("click",r=>{if(r.target.closest(".category-book-btn"))return;o.forEach(c=>c.classList.remove("selected")),s.classList.add("selected");const l=s.querySelector(".category-title")?.textContent||"";window.selectedCottageType=l})});function i(s){t.contains(s.target)||(o.forEach(r=>r.classList.remove("selected")),window.selectedCottageType=null)}document.addEventListener("click",i,{capture:!0})}window.filterPackages=function(){const n=document.getElementById("package-search")?.value.toLowerCase()||"",t=document.querySelector(".filter-tab.active")?.getAttribute("data-category")||"",o=document.querySelector(".clear-search");o&&(o.style.display=n?"block":"none"),["rooms","cottages","function-halls"].forEach(s=>{const r=document.getElementById(`${s}-section`),l=r?.querySelectorAll(".category-card");if(!l||l.length===0)return;let c=!1;l.forEach(d=>{const u=d.querySelector(".category-title")?.textContent.toLowerCase()||"",g=d.querySelector(".category-description")?.textContent.toLowerCase()||"",m=d.getAttribute("data-category")||"";(!n||u.includes(n)||g.includes(n))&&(!t||m===t)?(d.style.display="flex",c=!0):d.style.display="none"}),c?r.style.display="block":r.style.display="none"})};window.setActiveFilter=function(n,e){document.querySelectorAll(".filter-tab").forEach(t=>{t.classList.remove("active")}),n.classList.add("active"),filterPackages()};window.clearSearch=function(){const n=document.getElementById("package-search");n&&(n.value="",n.focus(),filterPackages())};function Yo(){console.log("[resetFloatingContinueButton] Resetting all category states and button"),M.selectedRooms=[],M.selectedCottages=[],window.selectedHallId=null,window.functionHallVisitDate=null;const n=document.getElementById("floating-continue-btn");n&&(n.style.display="none",n.textContent="",n.onclick=null,n.disabled=!1,console.log("[resetFloatingContinueButton] Button reset complete"))}window.showAvailableRooms=async function(n,e){console.log("[showAvailableRooms] Starting with dates:",n,e),Yo();const t=document.getElementById("cottages-container"),o=document.getElementById("cottages-section");t&&o&&t.querySelector(".cottage-selection-grid")&&(console.log("[showAvailableRooms] Exiting cottage selection mode"),t.innerHTML="<!-- Category cards will be inserted here -->",setTimeout(()=>{Hc("cottages",je.cottages)},100)),await M.setDates(n,e);const i=await M.getAvailableRooms(n,e);console.log("[showAvailableRooms] Available rooms count:",i.length,"Rooms:",i);const s=document.getElementById("rooms-section"),r=document.getElementById("rooms-container");if(!s||!r)return;r.innerHTML=`
    <div class="rooms-wrap" style="width:100%; max-width:1100px; margin:0 auto;">
      <div class="room-selection-header" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
        <div style="min-width:240px; flex:1 1 auto;">
          <h4 style="margin:0; text-align:left;">Select Your Rooms</h4>
          <p style="margin:4px 0 0 0; text-align:left;">Check-in: ${n} | Check-out: ${e}</p>
        </div>
        <div style="display:flex; gap:10px; flex:0 0 auto;">
          <button class="back-to-calendar-btn" data-action="rooms-change-dates">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Change Dates
          </button>
          <button id="rooms-exit-btn" class="exit-selection-btn" data-action="rooms-exit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ${(M.selectedRooms||[]).length>0?"Cancel Selection":"Exit"}
          </button>
        </div>
      </div>
      <div class="room-selection-grid" id="room-selection-grid" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;"></div>
    </div>
  `;const l=document.getElementById("room-selection-grid");if(i.length===0)console.log("[showAvailableRooms] No rooms available, showing message"),l.innerHTML=`
      <div class="no-rooms-available" style="grid-column: 1 / -1; padding: 40px; text-align: center; background: #fff3cd; border-radius: 12px; margin: 20px 0;">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#f57c00" stroke-width="2" style="margin: 0 auto 16px;">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <h3 style="color: #d84315; margin-bottom: 12px;">No Rooms Available</h3>
        <p style="color: #666; margin-bottom: 20px;">All rooms are fully booked for the selected dates (${n} to ${e}).</p>
        <button class="btn" data-action="rooms-change-dates" style="background: #1976d2; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer;">Try Different Dates</button>
      </div>
    `;else{let u=[];try{const{fetchRooms:g}=await H(async()=>{const{fetchRooms:m}=await Promise.resolve().then(()=>Wc);return{fetchRooms:m}},void 0);u=await g()}catch(g){console.error("Error fetching rooms data:",g)}for(const g of i){const m=u.find(E=>E.id===g||E.roomId===g||E.name===g),v=await mA(g,m);l.appendChild(v)}}r.querySelectorAll('[data-action="rooms-change-dates"]').forEach(u=>u.addEventListener("click",()=>ug("Standard Room",4,"rooms")));const d=document.getElementById("rooms-exit-btn");d&&d.addEventListener("click",()=>handleRoomsExitOrCancel()),pA()};async function mA(n,e=null){const t=document.createElement("div");if(t.className="room-selection-card",t.setAttribute("data-room-id",n),t.addEventListener("click",()=>toggleRoomSelection(n)),!e)try{const{fetchRooms:l}=await H(async()=>{const{fetchRooms:d}=await Promise.resolve().then(()=>Wc);return{fetchRooms:d}},void 0);e=(await l()).find(d=>d.id===n||d.roomId===n||d.name===n)}catch(l){console.error("Error fetching room data:",l)}const o=e?.name||e?.title||n,i=e?.price?`₱${e.price.toLocaleString()}/night`:"₱1,500/night",s=e?.imageUrl||e?.images?.[0]||"images/packages/Standard_Room.png";t.innerHTML=`
    <div class="room-card-image">
      <img src="${s}" alt="${o}" loading="lazy" onerror="this.src='images/packages/Standard_Room.png'">
      <div class="room-selection-indicator">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
    </div>
    <div class="room-card-content">
      <h4>${o}</h4>
      <p class="room-price">${i}</p>
      <button class="room-select-btn">Select Room</button>
    </div>
  `;const r=t.querySelector(".room-select-btn");return r&&r.addEventListener("click",l=>{l.stopPropagation(),toggleRoomSelection(n)}),t}window.toggleRoomSelection=function(n){M.toggleRoom(n);const e=document.querySelector(`.room-selection-card[data-room-id="${n}"]`);e&&(M.selectedRooms.includes(n)?e.classList.add("selected"):e.classList.remove("selected")),jc()};window.cancelRoomSelection=function(){M.selectedRooms=[];const n=document.querySelectorAll(".room-selection-card[data-room-id]");n.forEach(e=>e.classList.remove("selected")),n.forEach(e=>{const t=e.querySelector(".room-select-btn");t&&(t.textContent="Select Room")}),jc()};window.handleRoomsExitOrCancel=function(){(M.selectedRooms||[]).length>0?cancelRoomSelection():exitRoomSelection()};function pA(){let n=document.getElementById("floating-continue-btn");n||(n=document.createElement("button"),n.id="floating-continue-btn",n.className="floating-continue-btn",document.body.appendChild(n)),console.log("[addFloatingContinueButton] Setting onclick handler for ROOM selection mode"),n.onclick=function(){console.log("[Continue Button] Clicked in ROOM mode with",M.selectedRooms.length,"rooms"),M.selectedRooms.length>0&&la("room","Room Booking",{checkin:M.dates.checkin,checkout:M.dates.checkout,selectedRooms:M.selectedRooms,fromDateSelection:!0})},n.style.display="flex",jc()}function jc(){const n=document.getElementById("floating-continue-btn");if(n){const t=M.selectedRooms.length;n.textContent=t>0?`Continue with ${t} room${t>1?"s":""}`:"Select at least one room",n.disabled=t===0}const e=document.getElementById("rooms-exit-btn");if(e){const t='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';e.innerHTML=`${t} ${M.selectedRooms.length>0?"Cancel Selection":"Exit"}`,e.onclick||(e.onclick=handleRoomsExitOrCancel)}}window.exitRoomSelection=function(){Yo();const n=document.getElementById("rooms-section"),e=document.getElementById("rooms-container");n&&e&&(e.innerHTML="<!-- Category card will be inserted here -->",setTimeout(()=>{$i("rooms",je.rooms)},100))};async function yA(n){try{const e=Ys(n);if(!e)throw console.error("[fetchCottageAvailability] Failed to normalize date:",n),new Error("Invalid date format");console.log("[fetchCottageAvailability] Fetching availability for date:",n,"-> normalized:",e);const{checkAvailability:t}=await H(async()=>{const{checkAvailability:i}=await Promise.resolve().then(()=>Ue);return{checkAvailability:i}},void 0),o=await t(1,e,e,"cottages",null);if(console.log("[fetchCottageAvailability] API Response:",o),console.log("[fetchCottageAvailability] dateAvailability:",o?.dateAvailability),console.log("[fetchCottageAvailability] Keys in dateAvailability:",o?.dateAvailability?Object.keys(o.dateAvailability):"N/A"),o&&o.dateAvailability){const i=o.dateAvailability[e];if(i)return console.log("[fetchCottageAvailability] Day Data for",e,":",i),console.log("[fetchCottageAvailability] Available:",i.availableCottages),console.log("[fetchCottageAvailability] Booked:",i.bookedCottages),{availableCottages:i.availableCottages||[],bookedCottages:i.bookedCottages||[],status:i.status,availableCount:i.availableCount,bookedCount:i.bookedCount};console.warn("[fetchCottageAvailability] No dayData for",e,"in dateAvailability. Available dates:",Object.keys(o.dateAvailability).join(", "))}return console.warn("[fetchCottageAvailability] No data from API, defaulting to all available"),{availableCottages:["Standard Cottage","Open Cottage","Family Cottage"],bookedCottages:[],status:"cottage-available"}}catch(e){return console.error("[fetchCottageAvailability] Error:",e),{availableCottages:["Standard Cottage","Open Cottage","Family Cottage"],bookedCottages:[],status:"cottage-available"}}}window.showAvailableCottages=async function(n){console.log("[showAvailableCottages] Starting with date:",n),Yo();const e=document.getElementById("rooms-container"),t=document.getElementById("rooms-section");if(e&&t&&e.querySelector(".room-selection-grid")){console.log("[showAvailableCottages] Exiting room selection mode"),e.innerHTML="<!-- Category card will be inserted here -->",setTimeout(()=>{$i("rooms",je.rooms)},100);const g=document.getElementById("floating-continue-btn");g&&(g.style.display="none")}await M.setDates(n,n);const o=await yA(n),i=o.availableCottages||[],s=o.bookedCottages||[],r=["Standard Cottage","Open Cottage","Family Cottage"];console.log("=".repeat(60)),console.log("[showAvailableCottages] RENDERING COTTAGE SELECTION"),console.log("[showAvailableCottages] Visit Date:",n),console.log("[showAvailableCottages] Available Cottages:",i),console.log("[showAvailableCottages] Booked Cottages:",s),console.log("[showAvailableCottages] Will render",i.length,"cards"),console.log("=".repeat(60));const l=document.getElementById("cottages-section"),c=document.getElementById("cottages-container");if(!l||!c)return;c.innerHTML=`
    <div class="cottages-wrap" style="width:100%; max-width:1100px; margin:0 auto;">
      <div class="cottage-selection-header" style="margin-bottom:16px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
        <div style="min-width:240px; flex:1 1 auto;">
          <h4 style="margin:0; text-align:left;">Select Your Cottages</h4>
          <p style="margin:4px 0 0 0; text-align:left;">Visit Date: ${n}</p>
        </div>
        <div style="display:flex; gap:10px; flex:0 0 auto;">
          <button class="back-to-calendar-btn" onclick="openCalendarModal('Cottage Booking', 8, 'cottages')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Change Date
          </button>
          <button id="cottages-exit-btn" class="exit-selection-btn" onclick="handleCottagesExitOrCancel()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ${(M.selectedCottages||[]).length>0?"Cancel Selection":"Exit"}
          </button>
        </div>
      </div>
      <div class="cottage-selection-grid room-selection-grid" id="cottage-selection-grid" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;"></div>
    </div>
  `;const d=document.getElementById("cottage-selection-grid");if(i.length===0)console.log("[showAvailableCottages] No cottages available, showing message"),d.innerHTML=`
      <div class="no-cottages-available" style="grid-column: 1 / -1; padding: 40px; text-align: center; background: #fff3cd; border-radius: 12px; margin: 20px 0;">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#f57c00" stroke-width="2" style="margin: 0 auto 16px;">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <h3 style="color: #d84315; margin-bottom: 12px;">All Cottages Fully Booked</h3>
        <p style="color: #666; margin-bottom: 20px;">All cottages are fully booked for ${n}.</p>
        <button class="btn" onclick="openCalendarModal('Cottage Booking', 8, 'cottages')" style="background: #1976d2; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer;">Try Different Date</button>
      </div>
    `;else{if(s.length>0){const g=document.createElement("div");g.className="availability-summary",g.style.cssText="width: 100%; flex-basis: 100%; text-align: center; padding: 12px; background: #e3f2fd; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #2196f3;",g.innerHTML=`
        <p style="margin: 0; color: #1976d2; font-weight: 500;">
          📊 ${i.length} of ${r.length} cottages available for ${n}
        </p>
      `,d.appendChild(g)}const u=window.preselectedCottageType;i.forEach((g,m)=>{console.log(`[showAvailableCottages] Rendering card ${m+1}/${i.length}: ${g}`);const v=vA(g);d.appendChild(v),u&&g===u&&(console.log("[showAvailableCottages] Auto-selecting preselected cottage:",g),setTimeout(()=>{toggleCottageSelection(g)},100))}),console.log("[showAvailableCottages] ✓ Rendered",i.length,"cottage cards"),u&&delete window.preselectedCottageType}wA()};function vA(n){const e=document.createElement("div");e.className="cottage-selection-card room-selection-card",e.setAttribute("data-cottage-id",n),e.setAttribute("onclick",`toggleCottageSelection('${n}')`);let t="images/cottage_1.JPG",o="₱9,500/day";return n.includes("Open")?(t="images/packages/Open_Cottage.png",o="₱7,500/day"):n.includes("Family")&&(t="images/packages/Family_Cottage.png",o="₱10,200/day"),e.innerHTML=`
    <div class="room-card-image">
      <img src="${t}" alt="${n}" loading="lazy">
      <div class="room-selection-indicator">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <path d="M20 6L9 17l-5-5"></path>
        </svg>
      </div>
    </div>
    <div class="room-card-content">
      <h4>${n}</h4>
      <p class="room-price">${o}</p>
      <button class="room-select-btn cottage-select-btn" onclick="event.stopPropagation(); toggleCottageSelection('${n}')">Select Cottage</button>
    </div>
  `,e}window.toggleCottageSelection=function(n){console.log("[toggleCottageSelection] Toggling:",n),console.log("[toggleCottageSelection] Before toggle:",M.selectedCottages),M.toggleCottage(n),console.log("[toggleCottageSelection] After toggle:",M.selectedCottages);const e=document.querySelector(`.cottage-selection-card[data-cottage-id="${n}"]`);e?M.selectedCottages.includes(n)?(e.classList.add("selected"),console.log("[toggleCottageSelection] Card marked as selected")):(e.classList.remove("selected"),console.log("[toggleCottageSelection] Card selection removed")):console.warn("[toggleCottageSelection] Card element not found for:",n),console.log("[toggleCottageSelection] Calling updateFloatingCottageContinueButton()"),yy()};window.cancelCottageSelection=function(){console.log("=".repeat(60)),console.log("[cancelCottageSelection] CLEARING SELECTIONS"),console.log("[cancelCottageSelection] Date will be kept:",M.dates.checkin),console.log("[cancelCottageSelection] Current selections before clear:",M.selectedCottages),M.selectedCottages=[],console.log("[cancelCottageSelection] Selections cleared, now:",M.selectedCottages);const n=document.querySelectorAll(".cottage-selection-card[data-cottage-id]");console.log("[cancelCottageSelection] Updating",n.length,"cottage cards UI"),n.forEach(o=>{o.classList.remove("selected");const i=o.querySelector(".cottage-select-btn");i&&(i.textContent="Select Cottage")});const e=document.getElementById("floating-continue-btn");e?(console.log("[cancelCottageSelection] Hiding continue button"),e.style.display="none"):console.warn("[cancelCottageSelection] Continue button not found in DOM");const t=document.getElementById("cottages-exit-btn");if(t){const o='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';t.innerHTML=`${o} Exit`,t.onclick||(t.onclick=handleCottagesExitOrCancel)}console.log("[cancelCottageSelection] ✓ Cancel complete, staying in selection view"),console.log("=".repeat(60))};window.handleCottagesExitOrCancel=function(){const n=(M.selectedCottages||[]).length;console.log("[handleCottagesExitOrCancel] Current selections:",n),n>0?(console.log("[handleCottagesExitOrCancel] -> Calling cancelCottageSelection() (clear selections, stay in view)"),cancelCottageSelection()):(console.log("[handleCottagesExitOrCancel] -> Calling exitCottageSelection() (return to calendar)"),exitCottageSelection())};function wA(){let n=document.getElementById("floating-continue-btn");n||(n=document.createElement("button"),n.id="floating-continue-btn",n.className="floating-continue-btn",document.body.appendChild(n)),console.log("[addFloatingCottageContinueButton] Setting onclick handler for COTTAGE selection mode"),n.onclick=function(){console.log("[Continue Button] Clicked in COTTAGE mode with",M.selectedCottages.length,"cottages"),M.selectedCottages.length>0&&la("cottage","Cottage Booking",{date:M.dates.checkin,selectedCottages:M.selectedCottages,fromDateSelection:!0})},n.style.display="flex",yy()}function yy(){console.log("[updateFloatingCottageContinueButton] Current selections:",M.selectedCottages);const n=document.getElementById("floating-continue-btn");if(n){const t=M.selectedCottages.length;t>0?(n.textContent=`Continue with ${t} cottage${t>1?"s":""}`,n.disabled=!1,n.style.display="flex",console.log("[updateFloatingCottageContinueButton] Showing button with",t,"selections")):(n.style.display="none",console.log("[updateFloatingCottageContinueButton] Hiding button (no selections)"))}else console.warn("[updateFloatingCottageContinueButton] Button element not found in DOM");const e=document.getElementById("cottages-exit-btn");if(e){const t='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';e.innerHTML=`${t} ${M.selectedCottages.length>0?"Cancel Selection":"Exit"}`,e.onclick||(e.onclick=handleCottagesExitOrCancel)}}window.exitCottageSelection=function(){console.log("[exitCottageSelection] Exiting cottage selection, returning to category card"),Yo();const n=document.getElementById("cottages-section"),e=document.getElementById("cottages-container");n&&e&&(e.innerHTML="<!-- Category cards will be inserted here -->",setTimeout(()=>{Hc("cottages",je.cottages)},100)),console.log("[exitCottageSelection] ✓ Returned to cottage category cards")};const wo={BOOKINGS:"bookings",ROOMS:"rooms",PACKAGES:"packages",USERS:"users",WEATHER_CACHE:"weather_cache"};async function vy(n){try{const e=Yr(Ve,wo.BOOKINGS),t=kc(e,Cc("userId","==",n),Rm("createdAt","desc"));return(await Ec(t)).docs.map(i=>({id:i.id,...i.data()}))}catch(e){throw console.error("Error fetching user bookings:",e),e}}async function wy(n){try{const e=yo(Ve,wo.BOOKINGS,n),t=await ls(e);if(!t.exists())throw new Error("Booking not found");return{id:t.id,...t.data()}}catch(e){throw console.error("Error fetching booking:",e),e}}async function by(n){try{const{httpsCallable:e}=await H(async()=>{const{httpsCallable:l}=await Promise.resolve().then(()=>AI);return{httpsCallable:l}},void 0),{functions:t}=await H(async()=>{const{functions:l}=await Promise.resolve().then(()=>jt);return{functions:l}},void 0);if(t&&!t._error)try{const c=await e(t,"checkAvailability")({roomId:n.roomId,packageId:n.packageId,hallId:n.hallId||n.selectedHall,selectedCottages:n.selectedCottages||[],checkIn:n.checkIn,checkOut:n.checkOut,category:n.category||"rooms"});if(c.data&&!c.data.available){const d=c.data.errors||[],u=c.data.suggestions||[];throw new Error(d.join(" ")+(u.length>0?" Suggestions: "+JSON.stringify(u):""))}}catch(l){throw console.error("[Firestore] Booking validation failed:",l),l}const o=Yr(Ve,wo.BOOKINGS),i=l=>{if(!l)return null;try{return we.fromDate(new Date(l))}catch(c){return console.warn("Invalid date format:",l,c),null}},s={userId:n.userId,packageId:n.packageId||null,roomId:n.roomId||null,category:n.category||"rooms",checkIn:i(n.checkIn),checkOut:i(n.checkOut),visitDate:i(n.visitDate),guests:n.guests||1,perRoomGuests:n.perRoomGuests||[],totalAmount:n.totalAmount||n.totalCost||0,paymentStatus:n.paymentStatus||"pending",paymentMode:n.paymentMode||"",status:n.status||"pending",contactNumber:n.contactNumber||"",contactEmail:n.contactEmail||"",specialRequests:n.specialRequests||"",bookingItems:n.bookingItems||[],selectedCottages:n.selectedCottages||[],cottageDates:n.cottageDates||[],usage_date:n.usage_date?i(n.usage_date):null,duration_type:n.duration_type||null,start_time:n.start_time||null,end_time:n.end_time||null,hallId:n.hallId||n.selectedHall||null,hallName:n.hallName||null,eventName:n.eventName||null,eventType:n.eventType||null,setupType:n.setupType||null,decorationTheme:n.decorationTheme||null,organization:n.organization||null,soundSystemRequired:n.soundSystemRequired||!1,projectorRequired:n.projectorRequired||!1,cateringRequired:n.cateringRequired||!1,equipmentAddons:n.equipmentAddons||[],eventStartTime:n.startTime?i(n.startTime):null,eventEndTime:n.endTime?i(n.endTime):null,createdAt:Rn(),updatedAt:Rn()};console.log("[Firestore] Creating booking with data:",{...s,checkIn:s.checkIn?.toDate?.()?.toISOString(),checkOut:s.checkOut?.toDate?.()?.toISOString(),createdAt:"serverTimestamp",updatedAt:"serverTimestamp"});const r=await Om(o,s);return console.log("[Firestore] ✅ Booking created successfully with ID:",r.id),{id:r.id,...s}}catch(e){throw console.error("[Firestore] ❌ Error creating booking:",e),e}}async function zc(n,e){try{const t=yo(Ve,wo.BOOKINGS,n),o=s=>{if(!s)return null;try{return we.fromDate(new Date(s))}catch(r){return console.warn("Invalid date format:",s,r),null}},i={...e};return e.checkIn&&(i.checkIn=o(e.checkIn)),e.checkOut&&(i.checkOut=o(e.checkOut)),e.visitDate&&(i.visitDate=o(e.visitDate)),e.usage_date&&(i.usage_date=o(e.usage_date)),e.startTime&&(i.eventStartTime=o(e.startTime),delete i.startTime),e.endTime&&(i.eventEndTime=o(e.endTime),delete i.endTime),e.totalCost&&!e.totalAmount&&(i.totalAmount=e.totalCost,delete i.totalCost),e.guests&&typeof e.guests=="object"&&!e.guests.adults&&(i.guests=e.guests),i.updatedAt=Rn(),console.log("[Firestore] Updating booking:",n,{...i,checkIn:i.checkIn?.toDate?.()?.toISOString(),checkOut:i.checkOut?.toDate?.()?.toISOString(),updatedAt:"serverTimestamp"}),await Tc(t,i),console.log("[Firestore] ✅ Booking updated successfully"),wy(n)}catch(t){throw console.error("[Firestore] ❌ Error updating booking:",t),t}}async function Rl(n){return zc(n,{status:"cancelled",updatedAt:Rn()})}async function _y(){try{const n=Yr(Ve,wo.ROOMS),e=kc(n,Cc("available","==",!0));return(await Ec(e)).docs.map(o=>({id:o.id,roomId:o.id,...o.data()}))}catch(n){throw console.error("Error fetching rooms:",n),n}}async function ky(n){try{const e=yo(Ve,wo.USERS,n),t=await ls(e);return t.exists()?{id:t.id,...t.data()}:null}catch(e){throw console.error("Error fetching user:",e),e}}async function Cy(n,e){try{const t=yo(Ve,wo.USERS,n);if((await ls(t)).exists())await Tc(t,{...e,updatedAt:Rn()});else{const i={email:e.email||"",userType:e.userType||e.role||"customer",createdAt:Rn(),updatedAt:Rn(),...e};await Lm(t,i,{merge:!0})}return ky(n)}catch(t){throw console.error("Error saving user:",t),t}}const Gc=Object.freeze(Object.defineProperty({__proto__:null,cancelBooking:Rl,createBooking:by,getAllRooms:_y,getBooking:wy,getUser:ky,getUserBookings:vy,saveUser:Cy,updateBooking:zc},Symbol.toStringTag,{value:"Module"}));let bA=null,Pl=null;if(tt&&!tt._error)try{bA=Yi(tt,"checkAvailability"),Pl=Yi(tt,"cancelBooking")}catch(n){console.warn("Failed to initialize Cloud Functions:",n)}async function Er(){try{const n=We.currentUser;if(!n)throw new Error("User not authenticated");return(await vy(n.uid)).map(t=>({id:t.id,packageId:t.packageId,roomId:t.roomId,check_in:t.checkIn?.toDate?.()?.toISOString()?.split("T")[0]||t.checkIn,check_out:t.checkOut?.toDate?.()?.toISOString()?.split("T")[0]||t.checkOut,guests:t.guests,totalCost:t.totalAmount,status:t.status,user_id:t.userId,email:t.contactEmail||"",guest_email:t.contactEmail||"",contactNumber:t.contactNumber,specialRequests:t.specialRequests,createdAt:t.createdAt?.toDate?.()?.toISOString()||t.createdAt,...t}))}catch(n){throw console.error("Error fetching bookings:",n),n}}async function _A(n){try{const e=We.currentUser;if(!e)throw new Error("User not authenticated");const t={userId:e.uid,packageId:n.packageId||null,roomId:n.roomId||null,checkIn:n.checkIn,checkOut:n.checkOut||n.checkIn,visitDate:n.visitDate||n.checkIn,guests:typeof n.guests=="object"?n.guests:{adults:n.guests||1,children:0},totalAmount:n.totalCost||n.totalAmount||0,status:"pending",specialRequests:n.specialRequests||"",paymentStatus:"pending",paymentMode:n.paymentMode||"",contactNumber:n.contactNumber||"",bookingItems:n.bookingItems||[],perRoomGuests:n.perRoomGuests||[],category:n.category||"rooms",contactEmail:e.email||"",selectedCottages:n.selectedCottages||[],cottageDates:n.cottageDates||[],usage_date:n.usage_date||null,duration_type:n.duration_type||null,start_time:n.start_time||null,end_time:n.end_time||null,hallId:n.hallId||n.selectedHall||null,hallName:n.hallName||null,eventName:n.eventName||null,eventType:n.eventType||null,setupType:n.setupType||null,decorationTheme:n.decorationTheme||null,organization:n.organization||null,soundSystemRequired:n.soundSystemRequired||!1,projectorRequired:n.projectorRequired||!1,cateringRequired:n.cateringRequired||!1,equipmentAddons:n.equipmentAddons||[],startTime:n.startTime||null,endTime:n.endTime||null};console.log("[BookingsService] Creating booking with full payload:",t);const o=await by(t);return{success:!0,data:{id:o.id,...o}}}catch(e){throw console.error("Error creating booking:",e),e}}async function kA(n,e){try{if(!We.currentUser)throw new Error("User not authenticated");const o={...e};return e.check_in&&(o.checkIn=e.check_in,delete o.check_in),e.check_out&&(o.checkOut=e.check_out,delete o.check_out),e.totalCost&&(o.totalAmount=e.totalCost,delete o.totalCost),{success:!0,data:await zc(n,o)}}catch(t){throw console.error("Error updating booking:",t),t}}async function Ey(n){try{if(!We.currentUser)throw new Error("User not authenticated");if(Pl)try{return{success:!0,message:(await Pl({bookingId:n})).data.message||"Booking cancelled successfully"}}catch(t){return console.warn("Cloud Function failed, using direct update:",t),await Rl(n),{success:!0,message:"Booking cancelled successfully"}}else return await Rl(n),{success:!0,message:"Booking cancelled successfully"}}catch(e){throw console.error("Error cancelling booking:",e),e}}const Ty=Object.freeze(Object.defineProperty({__proto__:null,cancelBooking:Ey,createBooking:_A,listBookings:Er,updateBooking:kA},Symbol.toStringTag,{value:"Module"}));async function CA(){const n=Ir();if(!n.isLoggedIn)return location.hash="#/auth?return="+encodeURIComponent("#/my-bookings"),'<div class="container"><p>Redirecting to login...</p></div>';const e=`${n.user?.firstName||""} ${n.user?.lastName||""}`.trim()||"Guest";let t=[];try{const l=await Er();t=l?.data||l||[];const c=n.user;if(c&&(c.id||c.email)){const d=t.filter(u=>{const g=u.user_id===c.id||String(u.user_id)===String(c.id)||u.userId===c.id||String(u.userId)===String(c.id),m=u.guest_email===c.email||u.email===c.email||String(u.guest_email||"").toLowerCase()===String(c.email||"").toLowerCase();return!g&&!m&&console.log("[MyBookings] Booking filtered out:",{bookingId:u.id,bookingUserId:u.user_id||u.userId,bookingEmail:u.guest_email||u.email,currentUserId:c.id,currentUserEmail:c.email,idMatch:g,emailMatch:m}),g||m});console.log("[MyBookings] Filtered bookings by user:",{totalBookings:t.length,userBookings:d.length,userId:c.id,email:c.email,userIdType:typeof c.id}),console.log("[MyBookings] Scope check:",{totalBookings:t.length,visibleToUser:d.length,calendarHighlights:"N/A (global, not filtered)"}),t=d}else console.warn("[MyBookings] No user logged in, showing all bookings (should not happen)");console.log("[MyBookings] Final bookings count:",{count:t.length,ids:t.map(d=>({id:d.id,type:typeof d.id,user_id:d.user_id}))})}catch(l){console.error("Failed to fetch bookings:",l),W("Failed to load bookings","error")}window.refreshBookingsList=async function(){try{console.log("[MyBookings] Refreshing bookings list...");const l=await Er();t=l?.data||l||[],console.log("[MyBookings] Refreshed bookings:",{count:t.length,ids:t.map(c=>c.id).join(", ")}),location.hash="#/my-bookings"}catch(l){console.error("[MyBookings] Failed to refresh bookings:",l)}};const o=new Date;o.setHours(0,0,0,0);const i=t.filter(l=>{const c=new Date(l.check_out);return c.setHours(0,0,0,0),c>=o&&l.status!=="cancelled"}),s=t.filter(l=>{const c=new Date(l.check_out);return c.setHours(0,0,0,0),c<o||l.status==="cancelled"});window.kinaCancelBooking=async l=>{if(confirm("Are you sure you want to cancel this booking?"))try{await Ey(l),window.clearCalendarCache&&window.clearCalendarCache(),W("Booking cancelled successfully","success"),location.reload()}catch(c){console.error("Failed to cancel booking:",c),W("Failed to cancel booking","error")}},window.kinaEditBooking=async l=>{console.log("[Re-Edit] Button clicked, bookingId:",l,"type:",typeof l),console.log("[Re-Edit] Current allBookings:",{count:t.length,ids:t.map(c=>({id:c.id,type:typeof c.id,user_id:c.user_id}))});try{const c=t.find(V=>{const $=Number(l),A=String(l);return V.id===l||V.id===$||String(V.id)===A});if(!c){console.error("[Re-Edit] Booking not found in list:",l),console.error("[Re-Edit] Available booking IDs:",t.map(V=>({id:V.id,type:typeof V.id}))),console.error("[Re-Edit] Current user:",{id:n.user?.id,email:n.user?.email,userIdType:typeof n.user?.id}),W("Booking not found","error");return}const d=n.user;if(d&&(d.id||d.email)&&!(d.id&&(c.user_id===d.id||c.userId===d.id)||d.email&&(c.guest_email===d.email||c.email===d.email))){console.error("[Re-Edit] Unauthorized: Booking does not belong to user",{bookingUserId:c.user_id||c.userId,bookingEmail:c.guest_email||c.email,currentUserId:d.id,currentEmail:d.email}),W("Unauthorized: Cannot edit this booking","error");return}console.log("[Re-Edit] Found booking (ownership verified):",c);const u=c.booking_items||[],g=u.filter(V=>V.item_type==="room"),m=u.filter(V=>V.item_type==="cottage"),v=c.guest_name||c.guests?.name||e,E=c.guest_email||c.guests?.email||n.user?.email||"",k=c.contact_number||c.contact||"",x=m.map(V=>V.usage_date).filter(V=>V).filter((V,$,A)=>A.indexOf(V)===$).sort(),P={checkIn:c.check_in,checkOut:c.check_out,selectedRooms:g.map(V=>V.item_id),selectedCottages:m.map(V=>V.item_id),cottageDates:x,guestInfo:{name:v,email:E,contact:k},paymentMode:c.payment_mode,perRoomGuests:g.map(V=>({roomId:V.item_id,guestName:V.guest_name||v,adults:V.adults||1,children:V.children||0})),guests:c.guests},O=u.filter(V=>V.item_type==="function-hall");if(O.length>0){const V=O[0];P.eventDate=V.usage_date||c.check_in,P.hallId=V.item_id,P.hallName=V.item_id;const $=c.function_hall_metadata||{};console.log("[Re-Edit] Function hall metadata from booking:",$),P.eventName=$.eventName||c.event_name||c.selections?.eventName||null,P.eventType=$.eventType||c.event_type||c.selections?.eventType||null,P.setupType=$.setupType||c.setup_type||c.selections?.setupType||null,P.startTime=$.startTime||c.start_time||c.dates?.startTime||null,P.endTime=$.endTime||c.end_time||c.dates?.endTime||null,P.decorationTheme=$.decorationTheme||c.decoration_theme||c.selections?.decorationTheme||null,P.organization=$.organization||c.organization||c.selections?.organization||null;let A=null;if(typeof c.guests=="object"){const b=c.guests.adults||0,T=c.guests.children||0,I=c.guests.total||0;A=b+T>0?b+T:I||null}else A=c.guests||null;P.guestCount=A,P.soundSystemRequired=$.soundSystemRequired!==void 0?$.soundSystemRequired:c.sound_system_required||c.selections?.soundSystemRequired||!1,P.projectorRequired=$.projectorRequired!==void 0?$.projectorRequired:c.projector_required||c.selections?.projectorRequired||!1,P.cateringRequired=$.cateringRequired!==void 0?$.cateringRequired:c.catering_required||c.selections?.cateringRequired||!1,P.equipmentAddons=Array.isArray($.equipmentAddons)?$.equipmentAddons:Array.isArray(c.equipment_addons)?c.equipment_addons:Array.isArray(c.selections?.equipmentAddons)?c.selections.equipmentAddons:[],P.specialRequests=c.special_requests||null,console.log("[Re-Edit] Special requests extracted:",P.specialRequests),$.hallName&&(P.hallName=$.hallName),console.log("[Re-Edit] Function hall prefill data extracted:",{eventName:P.eventName,eventType:P.eventType,setupType:P.setupType,startTime:P.startTime,endTime:P.endTime,decorationTheme:P.decorationTheme,organization:P.organization,soundSystemRequired:P.soundSystemRequired,projectorRequired:P.projectorRequired,cateringRequired:P.cateringRequired,equipmentAddons:P.equipmentAddons,specialRequests:P.specialRequests})}console.log("[Re-Edit] Pre-fill data prepared:",P);let B="room";c.category?B={rooms:"room",cottages:"cottage","function-halls":"function-hall"}[c.category]||"room":m.length>0&&g.length===0?B="cottage":c.packages?.category==="function-halls"&&(B="function-hall"),console.log("[Re-Edit] Category detected:",c.category||c.packages?.category),console.log("[Re-Edit] Reservation type determined:",B),console.log("[Re-Edit] Loading booking modal module...");const{openBookingModal:j}=await H(async()=>{const{openBookingModal:V}=await Promise.resolve().then(()=>py);return{openBookingModal:V}},void 0);console.log("[Re-Edit] Modal module loaded successfully, opening with editMode=true"),console.log("[Re-Edit] Opening modal with:",{reservationType:B,packageTitle:c.packages?.title||"Booking",bookingId:l,hasPreFillData:!!P}),j(B,c.packages?.title||"Booking",P,!0,l,c.category||c.packages?.category,c.package_id),console.log("[Re-Edit] Modal open call completed")}catch(c){console.error("[Re-Edit] Failed to open booking modal:",c),console.error("[Re-Edit] Error stack:",c.stack),W("Failed to open booking editor: "+c.message,"error")}},window.kinaViewBookingDetails=l=>{const c=t.find($=>$.id===l);if(!c)return;const d=c.category||c.packages?.category||"";console.log("[Table] Package lookup for booking details:",{bookingId:c.id,package_id:c.package_id,category:d,hasPackages:!!c.packages,packageTitle:c.packages?.title,packageCategory:c.packages?.category});const g={rooms:"Room",cottages:"Cottage","function-halls":"Function Hall","function-hall":"Function Hall"}[d]||"Room",m=c.packages?.category||"room";let v="";typeof c.guests=="object"?v=`${c.guests.adults||0} Adults, ${c.guests.children||0} Children`:v=c.guests||"N/A";const E=c.booking_items||[],k=E.filter($=>$.item_type==="room"),x=E.filter($=>$.item_type==="cottage"),P=E.filter($=>$.item_type==="function-hall");let O="";k.length>0&&(O=`
        <div class="detail-section">
          <strong>Selected Rooms:</strong>
          <ul class="room-details-list">
            ${k.map($=>`
              <li>
                <strong>${$.item_id}</strong><br>
                <small>Guest: ${$.guest_name||"N/A"}, Adults: ${$.adults}, Children: ${$.children}</small>
              </li>
            `).join("")}
          </ul>
        </div>
      `);let B="";if(x.length>0){const $={};x.forEach(A=>{$[A.item_id]||($[A.item_id]=[]),A.usage_date&&$[A.item_id].push(A.usage_date)}),B=`
        <div class="detail-section">
          <strong>Selected Cottages:</strong>
          <ul class="cottage-details-list">
            ${Object.entries($).map(([A,b])=>{let T="";return b.length>0&&(T=`<br><small style="color: #1e40af;">Rental dates: ${b.map(C=>new Date(C+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})).join(", ")} (${b.length} ${b.length===1?"day":"days"})</small>`),`<li><strong>${A}</strong>${T}</li>`}).join("")}
          </ul>
        </div>
      `}let j="";P.length>0&&(j=`
        <div class="detail-section">
          <strong>Selected Function Halls:</strong>
          <ul class="hall-details-list">
            ${P.map($=>`<li><strong>${$.item_id}</strong></li>`).join("")}
          </ul>
        </div>
      `);const V=`
      <div class="booking-details-modal">
        <h3>Booking Details</h3>
        <div class="booking-details-content">
          <div class="detail-row">
            <strong>Booking ID:</strong> ${c.id}
          </div>
          <div class="detail-row">
            <strong>Package:</strong> ${g}
          </div>
          <div class="detail-row">
            <strong>Type:</strong> ${m}
          </div>
          <div class="detail-row">
            <strong>Check-in:</strong> ${new Date(c.check_in).toLocaleDateString()}
          </div>
          <div class="detail-row">
            <strong>Check-out:</strong> ${new Date(c.check_out).toLocaleDateString()}
          </div>
          <div class="detail-row">
            <strong>Guests:</strong> ${v}
          </div>
          ${O}
          ${B}
          ${j}
          <div class="detail-row">
            <strong>Contact:</strong> ${c.contact_number||"N/A"}
          </div>
          <div class="detail-row">
            <strong>Total Cost:</strong> ₱${c.total_cost?.toLocaleString()||"N/A"}
          </div>
          <div class="detail-row">
            <strong>Payment Mode:</strong> ${c.payment_mode||"N/A"}
          </div>
          <div class="detail-row">
            <strong>Status:</strong> <span class="booking-status-badge ${c.status.toLowerCase()}">${c.status}</span>
          </div>
          <div class="detail-row">
            <strong>Booked on:</strong> ${new Date(c.created_at).toLocaleDateString()}
          </div>
          ${c.special_requests?`
            <div class="detail-row">
              <strong>Special Requests:</strong>
              <p>${c.special_requests}</p>
            </div>
          `:""}
        </div>
        <div class="modal-actions">
          <button class="btn" onclick="document.querySelector('.modal').remove()">Close</button>
        </div>
      </div>
    `;window.openModal&&window.openModal(V)};const r=(l,c=!0)=>l.length===0?`
        <tr>
          <td colspan="${c?"8":"7"}" class="empty-state">
            <div class="bookings-empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                <path d="M3 7v6h6"/>
                <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>
              </svg>
              <p>${c?"No current bookings. Start planning your stay!":"No past bookings yet."}</p>
            </div>
          </td>
        </tr>
      `:l.map(d=>{console.log("[Table] Package lookup for booking row:",{bookingId:d.id,package_id:d.package_id,category:d.category,hasPackages:!!d.packages,packageTitle:d.packages?.title,packageCategory:d.packages?.category,fallback:"Standard Room"});const u=d.category||d.packages?.category||"",m={rooms:"Room",cottages:"Cottage","function-halls":"Function Hall","function-hall":"Function Hall"}[u]||"Room";d.packages?.category;const v=d.status==="confirmed"?"confirmed":d.status==="pending"?"pending":"cancelled",E=u==="function-halls"||u==="function-hall";console.log("[generateBookingRows] Processing booking:",{id:d.id,category:u,isFunctionHall:E,guests:d.guests,guestsType:typeof d.guests});let k="";if(typeof d.guests=="object")if(d.guests.adults!==void 0||d.guests.children!==void 0){const S=d.guests.adults||0,_=d.guests.children||0,Q=S+_;E?(k=`${Q} Guests`,console.log("[generateBookingRows] Function hall - using adults+children:",Q)):(k=`${S}A, ${_}C`,console.log("[generateBookingRows] Room/cottage - using adults/children:",k))}else E&&d.guests.total!==void 0?(k=`${d.guests.total} Guests`,console.log("[generateBookingRows] Function hall - using total (backward compat):",d.guests.total)):(k="N/A",console.warn("[generateBookingRows] Unknown guests format:",d.guests));else k=d.guests||"N/A",console.log("[generateBookingRows] Guests is not an object:",k);const x=d.booking_items||[],P=x.filter(S=>S.item_type==="room"),O=x.filter(S=>S.item_type==="cottage"),B=x.filter(S=>S.item_type==="function-hall"),j=[...new Set(P.map(S=>S.item_id))],V=[...new Set(O.map(S=>S.item_id))],$=[...new Set(B.map(S=>S.item_id))],A=[];j.length>0&&A.push(j.length>2?`${j.length} rooms`:j.join(", ")),V.length>0&&A.push(V.length>2?`${V.length} cottages`:V.join(", ")),$.length>0&&A.push($.join(", "));const b=A.join(" + ")||"N/A",T=u==="cottages"||u==="cottage",I=new Date(d.check_in).toLocaleDateString(),C=T?"-":new Date(d.check_out).toLocaleDateString();return`
      <tr>
        <td>${d.id}</td>
        <td>${m}</td>
        <td>${b}</td>
        <td>${I}</td>
        <td>${C}</td>
        <td>${k}</td>
        <td><span class="booking-status-badge ${v}">${d.status}</span></td>
        ${c?`
          <td class="booking-actions">
            ${(d.status==="confirmed"||d.status==="pending")&&new Date(d.check_in)>new Date?`<button class="btn small danger" onclick="kinaCancelBooking('${d.id}')">Cancel</button>`:""}
            ${(d.status==="confirmed"||d.status==="pending")&&new Date(d.check_in)>new Date?`<button class="btn small btn-edit" onclick="kinaEditBooking('${d.id}')">Re-Edit</button>`:""}
          </td>
        `:""}
      </tr>
    `}).join("");return`
    <section class="container my-bookings-page">
      <div class="bookings-header">
        <h2>My Bookings</h2>
        <div class="bookings-controls">
          <button class="btn primary" onclick="location.hash='#/packages'">Make a Booking</button>
        </div>
      </div>

      <!-- Current Bookings Section -->
      <div class="bookings-section">
        <h3>Current Bookings</h3>
        <div class="bookings-table-wrapper">
          <table class="bookings-table" aria-label="Current bookings">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Type</th>
                <th>Rooms/Cottages</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${r(i,!0)}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Past Bookings Section -->
      <div class="bookings-section">
        <h3>Past Bookings</h3>
        <div class="bookings-table-wrapper">
          <table class="bookings-table" aria-label="Past bookings">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Type</th>
                <th>Rooms/Cottages</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Guests</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${r(s,!1)}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <style>
      .my-bookings-page {
        padding: 120px 20px 40px 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .bookings-header {
        text-align: center;
        margin-bottom: 48px;
        padding-bottom: 24px;
        border-bottom: 2px solid rgba(14, 165, 233, 0.15);
      }

      .bookings-header h2 {
        margin: 0 0 24px 0;
        color: #1a1a1a;
        font-size: 2.5rem;
        font-weight: 800;
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.02em;
        background: linear-gradient(135deg, #1a1a1a 0%, #0ea5e9 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .bookings-controls {
        margin-top: 32px;
        padding-top: 24px;
      }
      
      .bookings-controls .btn.primary {
        padding: 16px 32px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 12px;
        box-shadow: 0 6px 20px rgba(14, 165, 233, 0.3);
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .bookings-controls .btn.primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 28px rgba(14, 165, 233, 0.4);
      }

      .bookings-section {
        margin-bottom: 48px;
      }

      .bookings-section h3 {
        color: #1a1a1a;
        margin-bottom: 24px;
        font-size: 1.75rem;
        font-weight: 700;
        font-family: 'Outfit', sans-serif;
        padding-left: 16px;
        border-left: 4px solid #0ea5e9;
        position: relative;
      }
      
      .bookings-section h3::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 16px;
        width: 60px;
        height: 3px;
        background: linear-gradient(90deg, #0ea5e9 0%, rgba(14, 165, 233, 0.3) 100%);
        border-radius: 2px;
      }

      .bookings-table-wrapper {
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 8px 32px rgba(14, 165, 233, 0.12), 
                    0 2px 8px rgba(0, 0, 0, 0.08);
        overflow-x: auto;
        border: 1px solid rgba(14, 165, 233, 0.1);
      }

      .bookings-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        min-width: 800px;
        font-family: 'Inter', sans-serif;
      }

      .bookings-table th {
        background: linear-gradient(135deg, rgba(14, 165, 233, 0.95) 0%, rgba(2, 132, 199, 0.95) 100%);
        color: #ffffff;
        padding: 20px 16px;
        text-align: left;
        font-weight: 700;
        font-size: 13px;
        font-family: 'Outfit', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        border-bottom: 2px solid rgba(255, 255, 255, 0.2);
        position: sticky;
        top: 0;
        z-index: 10;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
      
      .bookings-table th:first-child {
        border-radius: 20px 0 0 0;
      }
      
      .bookings-table th:last-child {
        border-radius: 0 20px 0 0;
      }

      .bookings-table td {
        padding: 20px 16px;
        border-bottom: 1px solid rgba(14, 165, 233, 0.08);
        vertical-align: middle;
        background: #ffffff;
        transition: all 0.2s ease;
        font-size: 14px;
        color: #475569;
      }
      
      .bookings-table tbody tr {
        transition: all 0.2s ease;
      }

      .bookings-table tbody tr:hover {
        background: linear-gradient(to right, rgba(14, 165, 233, 0.05) 0%, transparent 100%);
        transform: translateX(4px);
      }
      
      .bookings-table tbody tr:hover td {
        color: #1a1a1a;
      }
      
      .bookings-table tbody tr:last-child td {
        border-bottom: none;
      }

      .booking-status-badge {
        padding: 8px 16px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 700;
        font-family: 'Inter', sans-serif;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: all 0.2s ease;
      }
      
      .booking-status-badge::before {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: currentColor;
        opacity: 0.8;
      }

      .booking-status-badge.confirmed {
        background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
        color: #155724;
        border: 1px solid rgba(21, 87, 36, 0.2);
      }

      .booking-status-badge.pending {
        background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
        color: #856404;
        border: 1px solid rgba(133, 100, 4, 0.2);
      }

      .booking-status-badge.cancelled {
        background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
        color: #721c24;
        border: 1px solid rgba(114, 28, 36, 0.2);
      }

      .booking-status-badge.completed {
        background: linear-gradient(135deg, #cce5ff 0%, #b3d9ff 100%);
        color: #004085;
        border: 1px solid rgba(0, 64, 133, 0.2);
      }

      .booking-actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }

      .btn.small {
        padding: 10px 18px;
        font-size: 13px;
        font-weight: 600;
        font-family: 'Inter', sans-serif;
        border-radius: 10px;
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        border: none;
      }

      .btn.danger {
        background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        color: white;
        border: none;
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
      }

      .btn.danger:hover {
        background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(239, 68, 68, 0.4);
      }

      .btn-edit {
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        border: none;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
      }

      .btn-edit:hover {
        background: linear-gradient(135deg, #059669 0%, #10b981 100%);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(16, 185, 129, 0.4);
      }

      .btn-edit:disabled {
        background: #e2e8f0;
        color: #94a3b8;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
      }

      .bookings-empty-state {
        text-align: center;
        padding: 40px 20px;
        color: var(--color-text-secondary);
      }

      .bookings-empty-state svg {
        margin-bottom: 16px;
        opacity: 0.5;
      }

      .bookings-empty-state p {
        margin: 0;
        font-size: 1.1rem;
      }

      .empty-state {
        text-align: center;
      }

      /* Booking Details Modal Styles */
      .booking-details-modal h3 {
        margin-top: 0;
        color: var(--color-text);
        border-bottom: 2px solid var(--border);
        padding-bottom: 12px;
      }

      .booking-details-content {
        margin: 20px 0;
      }

      .detail-row {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid var(--border);
      }

      .detail-row:last-child {
        border-bottom: none;
      }

      .modal-actions {
        text-align: right;
        margin-top: 20px;
        padding-top: 20px;
        border-top: 2px solid var(--border);
      }

      /* Mobile Responsive */
      @media (max-width: 768px) {
        .my-bookings-page {
          padding: 20px 10px;
        }

        .bookings-header h2 {
          font-size: 2rem;
        }

        .bookings-table {
          font-size: 0.9rem;
        }

        .bookings-table th,
        .bookings-table td {
          padding: 12px 8px;
        }

        .booking-actions {
          flex-direction: column;
        }

        .btn.small {
          width: 100%;
          text-align: center;
        }

        .detail-row {
          flex-direction: column;
          gap: 4px;
        }
      }
    </style>
  `}async function Iy(){try{return(await _y()).map(e=>({id:e.id||e.roomId,roomId:e.id||e.roomId,title:e.name||e.title,name:e.name||e.title,type:e.type,category:e.category||"rooms",price:e.price,capacity:e.capacity||e.maxGuests,description:e.description,amenities:e.amenities||[],images:e.images||[],imageUrl:e.images?.[0]||e.imageUrl,available:e.available!==!1}))}catch(n){throw console.error("Error fetching rooms:",n),n}}const Ay=Iy,Wc=Object.freeze(Object.defineProperty({__proto__:null,fetchRooms:Iy,getRooms:Ay},Symbol.toStringTag,{value:"Module"}));async function EA(){if(!window.kinaAuth||!window.kinaAuth.isLoggedIn())return W("Please log in to access your dashboard","error"),location.hash="#/auth","";window.kinaAuth.getCurrentUser();let n=[],e=0,t=0,o=[];try{const c=await Er();n=c?.data||c||[],e=n.filter(g=>g.status!=="cancelled").length,n.forEach(g=>{if(g.check_in&&g.check_out&&g.status!=="cancelled"){const m=new Date(g.check_in),v=new Date(g.check_out),E=Math.ceil((v-m)/(1e3*60*60*24));t+=E>0?E:0}});const d=new Date;d.setHours(0,0,0,0);const u=new Date(d);u.setDate(d.getDate()+30),o=n.filter(g=>{if(!g.check_in||g.status==="cancelled")return!1;const m=new Date(g.check_in);return m>=d&&m<=u}).slice(0,5).map(g=>({id:g.id,room:g.roomId||g.packageId||"Room",checkIn:g.check_in,checkOut:g.check_out,status:g.status==="confirmed"?"Confirmed":g.status==="pending"?"Pending":g.status,guests:typeof g.guests=="object"&&g.guests.adults||g.guests,total:g.totalCost||g.totalAmount||0}))}catch(c){console.error("Error fetching dashboard data:",c),W("Failed to load dashboard data","error")}let i=[];try{i=(await Ay()).slice(0,3).map(d=>({name:d.name||d.type||"Room",price:d.price||0}))}catch(c){console.error("Error fetching featured rooms:",c),i=[{name:"Deluxe Suite",price:299},{name:"Ocean View",price:399},{name:"Garden Villa",price:499}]}const s=n.slice(0,3).map(c=>{const d=c.createdAt?new Date(c.createdAt):new Date,u=Math.floor((new Date-d)/(1e3*60*60*24));let g="";return u===0?g="Today":u===1?g="Yesterday":u<7?g=`${u} days ago`:u<30?g=`${Math.floor(u/7)} weeks ago`:g=`${Math.floor(u/30)} months ago`,{type:"booking",message:`Booking ${c.status==="confirmed"?"confirmed":"created"} for ${c.check_in||"N/A"}`,time:g,icon:c.status==="confirmed"?"✅":"📅"}});s.length===0&&s.push({type:"welcome",message:"Welcome to Kina Resort!",time:"Just now",icon:"👋"}),window.kinaViewBooking=c=>{W("Viewing booking details for "+c,"info")},window.kinaModifyBooking=c=>{W("Modify booking feature coming soon!","info")},window.kinaCancelBooking=c=>{confirm("Are you sure you want to cancel this booking?")&&W("Booking cancelled successfully","success")},window.kinaSearchAvailability=()=>{const c=document.getElementById("checkin-date").value,d=document.getElementById("checkout-date").value,u=document.getElementById("guests-count").value;if(!c||!d||!u){W("Please fill in all fields","error");return}if(new Date(d)<=new Date(c)){W("Check-out date must be after check-in date","error");return}W("Searching for available rooms...","info"),setTimeout(()=>{location.hash="#/my-bookings"},1e3)};const r=o.map(c=>`
    <div class="booking-item ${c.status==="Confirmed"?"confirmed":""}">
      <div class="booking-info">
        <h4>${c.room}</h4>
        <div class="booking-details">
          <span class="booking-date">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            ${c.checkIn} - ${c.checkOut}
          </span>
          <span class="booking-guests">
            <svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            ${c.guests} Guests
          </span>
        </div>
      </div>
      <button class="btn outline" onclick="kinaViewBooking('${c.id}')">View</button>
    </div>
  `).join(""),l=s.map(c=>`
    <div class="activity-item">
      <svg class="activity-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12,6 12,12 16,14"></polyline>
      </svg>
      <span class="activity-time">${c.time}</span>
      <span class="activity-text">${c.message}</span>
    </div>
  `).join("");return`
    <section class="dashboard-container">
      <!-- Main Dashboard Grid -->
      <div class="dashboard-grid">
        <!-- Your Reservations Card -->
        <div class="dashboard-card reservations-card">
          <div class="card-header">
            <h3>Your Reservations</h3>
            <p class="card-subtitle">Manage your upcoming stays</p>
          </div>
          <div class="bookings-list">
            ${r}
          </div>
        </div>

        <!-- Quick Stats Card -->
        <div class="dashboard-card stats-card">
          <h3>Quick Stats</h3>
          <div class="stats-list">
            <div class="stat-item">
              <div class="stat-number">${e}</div>
              <div class="stat-label">Active Bookings</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${t}</div>
              <div class="stat-label">Total Nights</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">${Math.floor(t*10)}</div>
              <div class="stat-label">Loyalty Points</div>
            </div>
          </div>
        </div>

        <!-- New Reservation Card -->
        <div class="dashboard-card new-reservation-card">
          <div class="card-header">
            <h3>New Reservation</h3>
            <p class="card-subtitle">Book your next stay with us</p>
          </div>
          <div class="reservation-form">
            <div class="form-row">
              <div class="form-group">
                <label>Check-in</label>
                <input type="date" id="checkin-date" min="${new Date().toISOString().split("T")[0]}">
              </div>
              <div class="form-group">
                <label>Check-out</label>
                <input type="date" id="checkout-date" min="${new Date().toISOString().split("T")[0]}">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Guests</label>
                <input type="number" placeholder="2" min="1" max="8" id="guests-count">
              </div>
              <div class="form-group search-group">
                <button class="btn primary search-btn" onclick="kinaSearchAvailability()">Search Availability</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Featured Rooms Card -->
        <div class="dashboard-card featured-rooms-card">
          <h3>Featured Rooms</h3>
          <div class="rooms-list">
            ${i.map(c=>`
              <div class="room-item" onclick="location.hash='#/rooms'">
                <h4>${c.name}</h4>
                <p>From ₱${c.price.toLocaleString()}/night</p>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Recent Activity Card -->
        <div class="dashboard-card activity-card">
          <h3>Recent Activity</h3>
          <div class="activity-list">
            ${l}
          </div>
        </div>
      </div>
    </section>

    <style>
      .dashboard-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 32px 24px;
      }

      .dashboard-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
      }

      .dashboard-card {
        background: white;
        border-radius: 12px;
        padding: 24px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        border: 1px solid var(--border);
        transition: all 0.2s ease;
      }

      .dashboard-card:hover {
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }

      .dashboard-card h3 {
        margin: 0 0 8px;
        font-size: 20px;
        font-weight: 600;
        color: var(--color-text);
      }

      .card-subtitle {
        margin: 0 0 20px;
        font-size: 14px;
        color: var(--color-muted);
      }

      /* Reservations Card - spans 2 columns */
      .reservations-card {
        grid-column: span 2;
      }

      .booking-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        border-radius: 8px;
        margin-bottom: 12px;
        transition: all 0.2s ease;
      }

      .booking-item.confirmed {
        background: rgba(56, 182, 255, 0.1);
        border: 1px solid rgba(56, 182, 255, 0.3);
      }

      .booking-item:not(.confirmed) {
        border: 1px solid var(--border);
      }

      .booking-item:hover {
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      }

      .booking-info h4 {
        margin: 0 0 8px;
        font-size: 16px;
        font-weight: 600;
        color: var(--color-text);
      }

      .booking-details {
        display: flex;
        gap: 16px;
        font-size: 14px;
        color: var(--color-muted);
      }

      .booking-date, .booking-guests {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .icon {
        width: 16px;
        height: 16px;
        color: var(--color-muted);
      }

      /* Stats Card */
      .stats-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .stat-item {
        text-align: center;
      }

      .stat-number {
        display: block;
        font-size: 32px;
        font-weight: 700;
        color: var(--color-accent);
        margin-bottom: 4px;
      }

      .stat-label {
        font-size: 14px;
        color: var(--color-muted);
      }

      /* New Reservation Card - spans 2 columns */
      .new-reservation-card {
        grid-column: span 2;
      }

      .reservation-form {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }

      .form-group {
        display: flex;
        flex-direction: column;
      }

      .form-group label {
        font-size: 14px;
        font-weight: 500;
        color: var(--color-text);
        margin-bottom: 8px;
      }

      .form-group input {
        padding: 8px 12px;
        border: 1px solid var(--border);
        border-radius: 6px;
        font-size: 14px;
        transition: all 0.2s ease;
        height: 40px;
      }

      .form-group input:focus {
        outline: none;
        border-color: var(--color-accent);
        box-shadow: 0 0 0 3px rgba(56, 182, 255, 0.1);
      }

      .search-group {
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }

      .search-group .search-btn {
        height: 40px;
        width: 100%;
        margin-top: 0;
        padding: 8px 16px;
        box-sizing: border-box;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      /* Featured Rooms Card */
      .rooms-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .room-item {
        padding: 12px;
        border: 1px solid var(--border);
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .room-item:hover {
        border-color: var(--color-accent);
        background: var(--color-bg);
      }

      .room-item h4 {
        margin: 0 0 4px;
        font-size: 14px;
        font-weight: 600;
        color: var(--color-text);
      }

      .room-item p {
        margin: 0;
        font-size: 12px;
        color: var(--color-muted);
      }

      /* Activity Card - spans all 3 columns */
      .activity-card {
        grid-column: span 3;
      }

      .activity-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .activity-item {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
      }

      .activity-icon {
        width: 16px;
        height: 16px;
        color: var(--color-muted);
        flex-shrink: 0;
      }

      .activity-time {
        color: var(--color-muted);
        font-size: 14px;
        min-width: 80px;
      }

      .activity-text {
        color: var(--color-text);
        font-size: 14px;
      }

      /* Button Styles */
      .btn {
        padding: 10px 16px;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        border: none;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .btn.primary {
        background: var(--color-accent);
        color: white;
      }

      .btn.primary:hover {
        background: #2c5aa0;
      }

      .btn.outline {
        background: white;
        color: var(--color-accent);
        border: 1px solid var(--color-accent);
      }

      .btn.outline:hover {
        background: var(--color-accent);
        color: white;
      }

      /* Responsive Design */
      @media (max-width: 1024px) {
        .dashboard-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        
        .reservations-card,
        .new-reservation-card {
          grid-column: span 2;
        }
        
        .activity-card {
          grid-column: span 2;
        }
      }

      @media (max-width: 768px) {
        .dashboard-container {
          padding: 16px;
        }

        .dashboard-grid {
          grid-template-columns: 1fr;
        }

        .reservations-card,
        .new-reservation-card,
        .activity-card {
          grid-column: span 1;
        }

        .form-row {
          grid-template-columns: 1fr;
        }

        .booking-item {
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .booking-details {
          flex-direction: column;
          gap: 8px;
        }

        .action-buttons {
          grid-template-columns: 1fr;
        }

        .stats-list {
          flex-direction: row;
          justify-content: space-around;
        }

        .stat-item {
          text-align: center;
          flex: 1;
        }
      }

      @media (max-width: 480px) {
        .dashboard-container {
          padding: 12px;
        }

        .dashboard-card {
          padding: 16px;
        }

        .booking-item {
          padding: 12px;
        }

        .form-group input {
          font-size: 16px; /* Prevents zoom on iOS */
        }

        .btn {
          width: 100%;
          padding: 12px;
        }

        .stats-list {
          flex-direction: column;
          gap: 12px;
        }

        .stat-number {
          font-size: 24px;
        }

        .stat-label {
          font-size: 12px;
        }
      }
    </style>
  `}let Dl=null,TA=null;if(tt&&!tt._error)try{Dl=Yi(tt,"getOccupancyReport"),TA=Yi(tt,"getRevenueReport")}catch(n){console.warn("Failed to initialize admin report functions:",n)}async function IA(){const n=We.currentUser;if(!n)return W("Please log in to access admin panel","error"),sessionStorage.setItem("adminReturnUrl","#/admin"),location.hash="#/auth?return="+encodeURIComponent("#/admin"),"";try{const t=await ls(yo(Ve,"users",n.uid));if(!t.exists())return W("User profile not found. Please contact support.","error"),location.hash="#/packages","";const o=t.data();if(!(o?.userType==="admin"||o?.role==="admin"))return W("Access denied. Admin privileges required.","error"),location.hash="#/packages",""}catch(t){return console.error("Error checking admin status:",t),W("Error verifying admin access. Please try again.","error"),location.hash="#/packages",""}let e={totalBookings:0,totalRevenue:0,activeUsers:0,availableRooms:0,pendingBookings:0,occupancyRate:0};try{const{collection:t,getDocs:o,query:i,where:s}=await H(async()=>{const{collection:m,getDocs:v,query:E,where:k}=await Promise.resolve().then(()=>co);return{collection:m,getDocs:v,query:E,where:k}},void 0),r=await o(t(Ve,"bookings"));e.totalBookings=r.size;const l=i(t(Ve,"bookings"),s("status","==","pending")),c=await o(l);e.pendingBookings=c.size;const d=await o(t(Ve,"users"));e.activeUsers=d.size;const u=i(t(Ve,"rooms"),s("available","==",!0)),g=await o(u);e.availableRooms=g.size,r.forEach(m=>{const v=m.data();v.status==="confirmed"&&v.totalAmount&&(e.totalRevenue+=v.totalAmount)});try{if(Dl){const m=new Date,v=new Date;v.setDate(v.getDate()-30);const E=await Dl({startDate:v.toISOString().split("T")[0],endDate:m.toISOString().split("T")[0]}),k=E.data?.data||E.data;k?.occupancyRate&&(e.occupancyRate=Math.round(parseFloat(k.occupancyRate)))}}catch(m){console.warn("Could not fetch occupancy rate:",m),e.occupancyRate=0}}catch(t){console.error("Error fetching admin stats:",t),W("Failed to load some statistics","error")}return window.adminNavigateTo=async t=>{document.querySelectorAll(".admin-section").forEach(r=>{r.style.display="none",r.setAttribute("aria-hidden","true")});const i=document.getElementById(`admin-${t}`);i&&(i.style.display="block",i.setAttribute("aria-hidden","false")),document.querySelectorAll(".admin-nav-item").forEach(r=>{r.classList.remove("active"),r.setAttribute("aria-selected","false")});const s=document.querySelector(`[data-section="${t}"]`);if(s&&(s.classList.add("active"),s.setAttribute("aria-selected","true")),t==="bookings"&&!window.adminBookingsInitialized)try{const{AdminBookingsManager:r}=await H(async()=>{const{AdminBookingsManager:c}=await import("./adminBookingsManager-DikdOs8P.js");return{AdminBookingsManager:c}},[]),l=document.getElementById("admin-bookings-content");l&&(l.innerHTML=await r(),window.adminBookingsInitialized=!0)}catch(r){console.error("Error loading bookings manager:",r),W("Failed to load bookings","error")}if(t==="rooms"&&!window.adminRoomsInitialized)try{const{AdminRoomsManager:r}=await H(async()=>{const{AdminRoomsManager:c}=await import("./adminRoomsManager-B03YQP9r.js");return{AdminRoomsManager:c}},[]),l=document.getElementById("admin-rooms-content");l&&(l.innerHTML=await r(),window.adminRoomsInitialized=!0)}catch(r){console.error("Error loading rooms manager:",r),W("Failed to load rooms","error")}if(t==="users"&&!window.adminUsersInitialized)try{const{AdminUsersManager:r}=await H(async()=>{const{AdminUsersManager:c}=await import("./adminUsersManager-CR2VAKp6.js");return{AdminUsersManager:c}},[]),l=document.getElementById("admin-users-content");l&&(l.innerHTML=await r(),window.adminUsersInitialized=!0)}catch(r){console.error("Error loading users manager:",r),W("Failed to load users","error")}if(t==="reports"&&!window.adminReportsInitialized)try{const{AdminReports:r}=await H(async()=>{const{AdminReports:c}=await import("./adminReports-XIwKc54Z.js");return{AdminReports:c}},[]),l=document.getElementById("admin-reports-content");l&&(l.innerHTML=await r(),window.adminReportsInitialized=!0)}catch(r){console.error("Error loading reports:",r),W("Failed to load reports","error")}},`
    <div class="admin-header-spacer"></div>
    <section class="admin-container">
      <div class="admin-header">
        <h1>Admin Dashboard</h1>
        <p class="admin-subtitle">Manage your resort system</p>
      </div>
      
      <!-- Stats Overview -->
      <div class="admin-stats-grid">
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${e.totalBookings}</div>
            <div class="stat-label">Total Bookings</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">₱${e.totalRevenue.toLocaleString()}</div>
            <div class="stat-label">Total Revenue</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${e.activeUsers}</div>
            <div class="stat-label">Active Users</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${e.availableRooms}</div>
            <div class="stat-label">Available Rooms</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${e.pendingBookings}</div>
            <div class="stat-label">Pending Bookings</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${e.occupancyRate}%</div>
            <div class="stat-label">Occupancy Rate</div>
          </div>
        </div>
      </div>
      
      <!-- Admin Navigation -->
      <div class="admin-nav" role="tablist" aria-label="Admin navigation">
        <button class="admin-nav-item active" data-section="overview" onclick="adminNavigateTo('overview')" role="tab" aria-selected="true" aria-controls="admin-overview" id="admin-overview-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          Overview
        </button>
        <button class="admin-nav-item" data-section="bookings" onclick="adminNavigateTo('bookings')" role="tab" aria-selected="false" aria-controls="admin-bookings" id="admin-bookings-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Bookings
        </button>
        <button class="admin-nav-item" data-section="rooms" onclick="adminNavigateTo('rooms')" role="tab" aria-selected="false" aria-controls="admin-rooms" id="admin-rooms-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          Rooms
        </button>
        <button class="admin-nav-item" data-section="users" onclick="adminNavigateTo('users')" role="tab" aria-selected="false" aria-controls="admin-users" id="admin-users-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          Users
        </button>
        <button class="admin-nav-item" data-section="reports" onclick="adminNavigateTo('reports')" role="tab" aria-selected="false" aria-controls="admin-reports" id="admin-reports-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          Reports
        </button>
      </div>
      
      <!-- Admin Sections -->
      <div id="admin-overview" class="admin-section" style="display: block;" role="tabpanel" aria-labelledby="admin-overview-tab" aria-hidden="false">
        <div class="admin-section-header">
          <div>
            <h2>System Overview</h2>
            <p>Welcome back! Here's what's happening at Kina Resort today.</p>
          </div>
        </div>
        
        <div class="admin-content">
          <!-- Quick Stats Grid -->
          <div class="overview-stats-grid">
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #ef4444;">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${e.pendingBookings}</div>
                <div class="overview-stat-label">Pending Bookings</div>
                <div class="overview-stat-change">Requires attention</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #10b981;">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${e.availableRooms}</div>
                <div class="overview-stat-label">Available Rooms</div>
                <div class="overview-stat-change">Ready for booking</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(2, 132, 199, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #0ea5e9;">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${e.activeUsers}</div>
                <div class="overview-stat-label">Active Users</div>
                <div class="overview-stat-change">Registered accounts</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f59e0b;">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">₱${e.totalRevenue.toLocaleString()}</div>
                <div class="overview-stat-label">Total Revenue</div>
                <div class="overview-stat-change">All time</div>
              </div>
            </div>
          </div>
          
          <!-- Recent Activity & Quick Actions -->
          <div class="overview-content-grid">
            <!-- Quick Actions -->
            <div class="overview-card">
              <div class="overview-card-header">
                <h3>Quick Actions</h3>
                <p>Common administrative tasks</p>
              </div>
              <div class="overview-card-body">
                <div class="quick-actions-grid">
                  <button class="quick-action-btn" onclick="adminNavigateTo('bookings')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>View Bookings</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('rooms')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    <span>Manage Rooms</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('users')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>Manage Users</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('reports')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="20" x2="18" y2="10"></line>
                      <line x1="12" y1="20" x2="12" y2="4"></line>
                      <line x1="6" y1="20" x2="6" y2="14"></line>
                    </svg>
                    <span>View Reports</span>
                  </button>
                </div>
              </div>
            </div>
            
            <!-- System Status -->
            <div class="overview-card">
              <div class="overview-card-header">
                <h3>System Status</h3>
                <p>Current system health</p>
              </div>
              <div class="overview-card-body">
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Database</div>
                    <div class="status-value">Connected</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Authentication</div>
                    <div class="status-value">Active</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Storage</div>
                    <div class="status-value">Operational</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator" style="background: ${e.occupancyRate>80?"#ef4444":e.occupancyRate>60?"#f59e0b":"#10b981"};"></div>
                  <div class="status-content">
                    <div class="status-label">Occupancy Rate</div>
                    <div class="status-value">${e.occupancyRate.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Summary Info -->
          <div class="overview-summary">
            <div class="overview-summary-card">
              <h4>Total Bookings</h4>
              <div class="overview-summary-value">${e.totalBookings}</div>
              <p>All time bookings</p>
            </div>
            <div class="overview-summary-card">
              <h4>Occupancy Rate</h4>
              <div class="overview-summary-value">${e.occupancyRate.toFixed(1)}%</div>
              <p>Last 30 days</p>
            </div>
            <div class="overview-summary-card">
              <h4>Revenue</h4>
              <div class="overview-summary-value">₱${(e.totalRevenue/1e3).toFixed(0)}K</div>
              <p>Total confirmed</p>
            </div>
          </div>
        </div>
      </div>
      
      <div id="admin-bookings" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-bookings-tab" aria-hidden="true">
        <div id="admin-bookings-content"></div>
      </div>
      
      <div id="admin-rooms" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-rooms-tab" aria-hidden="true">
        <div id="admin-rooms-content"></div>
      </div>
      
      <div id="admin-users" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-users-tab" aria-hidden="true">
        <div id="admin-users-content"></div>
      </div>
      
      <div id="admin-reports" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-reports-tab" aria-hidden="true">
        <div id="admin-reports-content"></div>
      </div>
    </section>
  `}const Sy=new Ft;Sy.setCustomParameters({prompt:"select_account"});async function AA(n,e){try{const o=(await gp(We,n,e)).user,{getUser:i}=await H(async()=>{const{getUser:r}=await Promise.resolve().then(()=>Gc);return{getUser:r}},void 0),s=await i(o.uid);return{success:!0,user:{id:o.uid,email:o.email,emailVerified:o.emailVerified,displayName:o.displayName,photoURL:o.photoURL,...s},token:await o.getIdToken()}}catch(t){console.error("Sign in error:",t);let o="Failed to sign in";switch(t.code){case"auth/user-not-found":o="No account found with this email";break;case"auth/wrong-password":o="Incorrect password";break;case"auth/invalid-email":o="Invalid email address";break;case"auth/user-disabled":o="This account has been disabled";break;case"auth/too-many-requests":o="Too many failed attempts. Please try again later";break;default:o=t.message||"Failed to sign in"}return{success:!1,message:o}}}async function SA(n,e,t={}){try{const i=(await hp(We,n,e)).user;if(t.firstName||t.lastName){const r=`${t.firstName||""} ${t.lastName||""}`.trim();await mp(i,{displayName:r})}try{await fp(i)}catch(r){console.warn("Failed to send verification email:",r)}const s={email:i.email,firstName:t.firstName||"",lastName:t.lastName||"",displayName:i.displayName||"",emailVerified:!1,userType:"customer",role:"customer",createdAt:new Date().toISOString(),memberSince:new Date().toISOString(),loyaltyPoints:0,totalBookings:0,avatar_url:i.photoURL||""};return await Cy(i.uid,s),{success:!0,user:{id:i.uid,email:i.email,emailVerified:i.emailVerified,displayName:i.displayName,photoURL:i.photoURL,...s},token:await i.getIdToken()}}catch(o){console.error("Registration error:",o);let i="Failed to create account",s=null;switch(o.code){case"auth/email-already-in-use":i="An account with this email already exists",s="email";break;case"auth/invalid-email":i="Invalid email address",s="email";break;case"auth/weak-password":i="Password is too weak. Please use at least 6 characters",s="password";break;default:i=o.message||"Failed to create account"}return{success:!1,message:i,field:s}}}async function xA(){try{const e=(await Pp(We,Sy)).user,{getUser:t,saveUser:o}=await H(async()=>{const{getUser:s,saveUser:r}=await Promise.resolve().then(()=>Gc);return{getUser:s,saveUser:r}},void 0);let i=await t(e.uid);if(!i){const s=e.displayName?.split(" ")||[],r=s[0]||"",l=s.slice(1).join(" ")||"";i={email:e.email,firstName:r,lastName:l,displayName:e.displayName||"",emailVerified:e.emailVerified,userType:"customer",role:"customer",createdAt:new Date().toISOString(),memberSince:new Date().toISOString(),loyaltyPoints:0,totalBookings:0,avatar_url:e.photoURL||""},await o(e.uid,i)}return{success:!0,user:{id:e.uid,email:e.email,emailVerified:e.emailVerified,displayName:e.displayName,photoURL:e.photoURL,...i},token:await e.getIdToken()}}catch(n){console.error("Google sign in error:",n);let e="Failed to sign in with Google";switch(n.code){case"auth/popup-closed-by-user":e="Sign in cancelled";break;case"auth/popup-blocked":e="Popup was blocked. Please allow popups and try again";break;case"auth/cancelled-popup-request":e="Sign in cancelled";break;default:e=n.message||"Failed to sign in with Google"}return{success:!1,message:e}}}async function RA(){try{return await wp(We),{success:!0}}catch(n){return console.error("Sign out error:",n),{success:!1,message:n.message}}}async function PA(n){try{return await up(We,n),{success:!0,message:"Password reset email sent"}}catch(e){console.error("Password reset error:",e);let t="Failed to send password reset email";switch(e.code){case"auth/user-not-found":t="No account found with this email";break;case"auth/invalid-email":t="Invalid email address";break;default:t=e.message||"Failed to send password reset email"}return{success:!1,message:t}}}function DA(n){return vp(We,async e=>{if(e)try{const{getUser:t}=await H(async()=>{const{getUser:i}=await Promise.resolve().then(()=>Gc);return{getUser:i}},void 0),o=await t(e.uid);n({id:e.uid,email:e.email,emailVerified:e.emailVerified,displayName:e.displayName,photoURL:e.photoURL,...o})}catch(t){console.error("Error fetching user data:",t),n(null)}else n(null)})}class MA{constructor(){this.currentUser=null,this.unsubscribeAuth=null,this.init()}init(){this.unsubscribeAuth=DA(e=>{if(e){if(this.currentUser=e,this.updateHeaderForLoggedInUser(),localStorage.setItem("auth_user",JSON.stringify(e)),$s({isLoggedIn:!0,user:this.currentUser,role:this.currentUser.role||this.currentUser.userType||"customer"}),setTimeout(()=>{this.updateHomepageButtons()},100),this.currentUser.userType==="admin"||this.currentUser.role==="admin"){const i=(location.hash.replace("#","")||"/").split("?")[0];(i==="/"||i==="/packages")&&setTimeout(()=>{(location.hash==="#/"||location.hash==="#/packages"||!location.hash)&&(location.hash="#/admin")},200)}}else this.currentUser=null,localStorage.removeItem("auth_user"),localStorage.removeItem("auth_token"),this.updateHeaderForLoggedOut(),$s({isLoggedIn:!1,user:null,role:"guest"})})}getTestUsers(){return[{id:"test1",firstName:"John",lastName:"Doe",email:"john@test.com",password:"password123",memberSince:"2024-01-15",loyaltyPoints:1250,totalBookings:3},{id:"test2",firstName:"Jane",lastName:"Smith",email:"jane@test.com",password:"password123",memberSince:"2024-03-20",loyaltyPoints:850,totalBookings:2}]}async login(e,t){try{const o=await AA(e,t);return o.success?(o.token&&localStorage.setItem("auth_token",o.token),{success:!0,user:o.user}):o}catch(o){return console.error("Login error:",o),{success:!1,message:o.message||"Failed to sign in"}}}async register(e){try{const t=await SA(e.email,e.password,{firstName:e.firstName,lastName:e.lastName});return t.success?(t.token&&localStorage.setItem("auth_token",t.token),{success:!0,user:t.user}):t}catch(t){console.error("Register error:",t);const o={success:!1,message:t?.message||"Failed to create account"};return t?.field&&(o.field=t.field),t?.code&&(o.code=t.code),o}}async signInWithGoogle(){try{const e=await xA();return e.success?(e.token&&localStorage.setItem("auth_token",e.token),{success:!0,user:e.user}):e}catch(e){return console.error("Google sign in error:",e),{success:!1,message:e.message||"Failed to sign in with Google"}}}async forgotPassword(e){try{return await PA(e)}catch(t){return console.error("Password reset error:",t),{success:!1,message:t.message||"Failed to send password reset email"}}}async logout(){try{await RA()}catch(e){console.error("Logout error:",e)}localStorage.removeItem("auth_token"),localStorage.removeItem("auth_user"),localStorage.removeItem("kina_user"),this.currentUser=null,this.updateHeaderForLoggedOut(),$s({isLoggedIn:!1,user:null,role:"guest"}),this.updateHomepageButtons(),location.hash="#/",location.reload()}isLoggedIn(){return this.currentUser!==null}getCurrentUser(){return this.currentUser}updateHeaderForLoggedInUser(){const e=document.getElementById("primary-menu");if(!e)return;e.querySelector('a[data-nav="packages"]');const t=e.querySelector('a[data-nav="bookings"]'),o=e.querySelector('a[data-nav="weather"]');e.querySelector('a[data-nav="about"]');const i=document.querySelector(".nav-actions"),s=i?i.querySelector('a[data-nav="account"], .account-btn'):null;if(o&&(o.textContent="Calendar"),t&&t.parentElement&&(t.parentElement.style.display="",t.style.display=""),s&&this.currentUser){const r=this.currentUser.firstName||this.currentUser.displayName||"User";s.innerHTML=`
        <div class="user-menu" style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span class="user-name" style="font-weight: 600;">${r}</span>
        </div>
      `,s.removeAttribute("href"),s.onclick=l=>{l.preventDefault(),H(()=>import("./profileModal-BOfvTCK0.js"),[]).then(c=>{c.openProfileModal()})}}}updateHeaderForLoggedOut(){const e=document.getElementById("primary-menu");if(!e)return;e.querySelector('a[data-nav="packages"]');const t=e.querySelector('a[data-nav="bookings"]'),o=e.querySelector('a[data-nav="weather"]');e.querySelector('a[data-nav="about"]');const i=document.querySelector(".nav-actions"),s=i?i.querySelector('a[data-nav="account"], .account-btn'):null;o&&(o.textContent="Weather"),t&&t.parentElement&&(t.parentElement.style.display="none",t.style.display="none"),s&&(s.innerHTML="Login",s.setAttribute("href","#/auth"),s.onclick=null)}updateHomepageButtons(){H(()=>Promise.resolve().then(()=>Tv),void 0).then(e=>{e.updateHomepageButtonsOnAuthChange&&e.updateHomepageButtonsOnAuthChange()}).catch(()=>{})}}window.kinaAuth=new MA;async function xy(){return window.kinaLogin=async n=>{n.preventDefault();const e=n.target.closest("form"),t=e.querySelector('input[name="email"]').value.trim(),o=e.querySelector('input[name="password"]').value.trim();if(!t||!o){W("Please fill in all fields","error");return}const i=await window.kinaAuth.login(t,o);if(i.success){W("Login successful! Welcome back, "+(i.user.firstName||i.user.displayName||"User")+"!","success"),window.kinaCloseModal();try{const{getDoc:s,doc:r}=await H(async()=>{const{getDoc:u,doc:g}=await Promise.resolve().then(()=>co);return{getDoc:u,doc:g}},void 0),{db:l,auth:c}=await H(async()=>{const{db:u,auth:g}=await Promise.resolve().then(()=>jt);return{db:u,auth:g}},void 0),d=c.currentUser;if(d){const g=(await s(r(l,"users",d.uid))).data(),m=g?.userType==="admin"||g?.role==="admin",v=location.hash||"",E=v.indexOf("?");let k=null;if(E!==-1){const O=new URLSearchParams(v.substring(E+1)).get("return");if(O){const B=decodeURIComponent(O);m&&!B.includes("/admin")||!m&&B.includes("/admin")?k=null:k=B}}const x=m?"#/admin":"#/packages";sessionStorage.removeItem("bookingIntent"),sessionStorage.removeItem("calendarIntent"),sessionStorage.removeItem("bookingModalIntent"),location.hash=k||x}else location.hash="#/packages"}catch(s){console.error("Error fetching user data after login:",s),location.hash="#/packages"}}else W(i.message,"error")},window.kinaShowRegister=()=>{document.querySelectorAll(".auth-modal").forEach(n=>n.remove()),setTimeout(()=>{location.hash="#/register"},10)},window.kinaShowLogin=()=>{document.querySelectorAll(".auth-modal").forEach(n=>n.remove()),setTimeout(()=>{location.hash="#/auth"},10)},window.kinaShowForgotPassword=()=>{document.querySelectorAll(".auth-modal").forEach(n=>n.remove()),setTimeout(()=>{location.hash="#/forgot-password"},10)},window.kinaCloseModal=()=>{document.querySelectorAll(".auth-modal").forEach(n=>n.remove()),location.hash="#/"},window.kinaForgotPassword=n=>{if(n.preventDefault(),!n.target.closest("form").querySelector('input[name="email"]').value.trim()){W("Please enter your email address","error");return}W("Password reset instructions have been sent to your email.","success"),window.kinaShowLogin()},window.kinaTogglePassword=n=>{const e=document.getElementById(n),t=e.nextElementSibling;e.type==="password"?(e.type="text",t.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',t.style.color="#666"):(e.type="password",t.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',t.style.color="#333")},window.kinaGoogleSignIn=async()=>{try{const n=await window.kinaAuth.signInWithGoogle();if(n.success){W("Login successful! Welcome, "+(n.user.firstName||n.user.displayName||"User")+"!","success"),window.kinaCloseModal();try{const{getDoc:e,doc:t}=await H(async()=>{const{getDoc:r,doc:l}=await Promise.resolve().then(()=>co);return{getDoc:r,doc:l}},void 0),{db:o,auth:i}=await H(async()=>{const{db:r,auth:l}=await Promise.resolve().then(()=>jt);return{db:r,auth:l}},void 0),s=i.currentUser;if(s){const l=(await e(t(o,"users",s.uid))).data(),c=l?.userType==="admin"||l?.role==="admin",d=location.hash||"",u=d.indexOf("?");let g=null;if(u!==-1){const E=new URLSearchParams(d.substring(u+1)).get("return");if(E){const k=decodeURIComponent(E);c&&!k.includes("/admin")||!c&&k.includes("/admin")?g=null:g=k}}const m=c?"#/admin":"#/packages";sessionStorage.removeItem("bookingIntent"),sessionStorage.removeItem("calendarIntent"),sessionStorage.removeItem("bookingModalIntent"),location.hash=g||m}else location.hash="#/packages"}catch(e){console.error("Error fetching user data after login:",e),location.hash="#/packages"}}else W(n.message,"error")}catch(n){console.error("[OAuth] Google sign-in error:",n),W("Couldn't start Google Sign-In. Please try again.","error")}},`
  <div class="auth-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px;">
    <div class="auth-modal-content" style="background: white; border-radius: 20px; max-width: 450px; width: 100%; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); position: relative;">
      <!-- Close button -->
      <button onclick="kinaCloseModal()" style="position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; background: transparent; border: none; color: white; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; opacity: 0.8; font-weight: 900; font-size: 24px; z-index: 1;" onmouseover="this.style.backgroundColor='rgba(255,255,255,0.1)'; this.style.opacity='1'" onmouseout="this.style.backgroundColor='transparent'; this.style.opacity='0.8'">×</button>
      
      <!-- Header -->
      <div class="auth-header" style="background: linear-gradient(135deg, rgba(14, 165, 233, 0.98) 0%, rgba(2, 132, 199, 0.98) 100%); padding: 48px 32px 32px; border-radius: 24px 24px 0 0; text-align: center; position: relative; overflow: hidden;">
        <div style="position: relative; z-index: 1;">
          <h2 style="color: white; font-size: 32px; margin: 0 0 12px; font-family: 'Outfit', sans-serif; font-weight: 800; letter-spacing: -0.02em;">Welcome to Kina Resort</h2>
          <p style="color: rgba(255,255,255,0.95); margin: 0; font-size: 16px; font-family: 'Inter', sans-serif;">Sign in to access your account</p>
        </div>
      </div>
      
      <!-- Login Form -->
      <div class="auth-login-form" style="padding: 24px; display: block;">
        <form onsubmit="kinaLogin(event)" style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Email Address</label>
            <input type="email" name="email" required placeholder="Enter your email" style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
          </div>
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Password</label>
            <div style="position: relative;">
              <input type="password" name="password" id="login-password" required placeholder="Enter your password" style="width: 100%; padding: 14px 50px 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
              <button type="button" onclick="kinaTogglePassword('login-password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #333; transition: color 0.2s ease;" onmouseover="this.style.color='#ffd21c'" onmouseout="this.style.color='#333'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
            </div>
          </div>
          <div style="text-align: right; margin-top: -4px;">
            <a href="#/forgot-password" onclick="kinaShowForgotPassword()" style="color: #0ea5e9; text-decoration: none; font-size: 14px; font-weight: 600;">Forgot password?</a>
          </div>
          <button type="submit" style="width: 100%; padding: 16px; background: #ffd21c; color: var(--color-text); border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='#e6c200'" onmouseout="this.style.background='#ffd21c'">Sign In</button>
          
          <!-- Register Link -->
          <div style="text-align: center; margin-top: 12px;">
            <p style="color: var(--color-muted); margin: 0; font-size: 14px;">
              Don't have an account? 
              <a href="#/register" onclick="kinaShowRegister()" style="color: #0ea5e9; text-decoration: none; font-weight: 600;">Create one here</a>
            </p>
          </div>
          
          <!-- Divider -->
          <div style="display: flex; align-items: center; margin: 16px 0;">
            <div style="flex: 1; height: 1px; background: var(--border);"></div>
            <span style="padding: 0 16px; color: var(--color-muted); font-size: 14px;">or</span>
            <div style="flex: 1; height: 1px; background: var(--border);"></div>
          </div>
          
          <!-- Google Sign In -->
          <button type="button" onclick="kinaGoogleSignIn()" style="width: 100%; padding: 14px; background: white; color: var(--color-text); border: 2px solid var(--border); border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; gap: 8px;" onmouseover="this.style.borderColor='#ffd21c'" onmouseout="this.style.borderColor='var(--border)'">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  </div>
  
  <style>
    .auth-modal {
      animation: fadeIn 0.15s ease;
    }
    .auth-modal-content {
      animation: slideUp 0.15s ease;
    }
    .auth-tab-login.active, .auth-tab-register.active {
      color: #ffd21c !important;
      border-bottom-color: #ffd21c !important;
    }
    .auth-tab-login.active {
      color: #ffd21c !important;
      border-bottom: 3px solid #ffd21c !important;
    }
    .auth-tab-register.active {
      color: #ffd21c !important;
      border-bottom: 3px solid #ffd21c !important;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @media (max-width: 480px) {
      .auth-modal {
        padding: 10px;
      }
      .auth-modal-content {
        max-height: 95vh;
      }
      .auth-header {
        padding: 32px 24px 24px !important;
      }
      .auth-login-form, .auth-register-form {
        padding: 24px !important;
      }
      .auth-register-form div[style*="grid-template-columns: 1fr 1fr"] {
        grid-template-columns: 1fr !important;
        gap: 12px !important;
      }
    }
  </style>`}function zh(n,e,t={}){const o={},i=(e||"").trim(),s=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;switch(n){case"firstName":i||(o.firstName="First name is required");break;case"lastName":i||(o.lastName="Last name is required");break;case"email":i?s.test(i)||(o.email="Enter a valid email address"):o.email="Email is required";break;case"password":i?i.length<8&&(o.password="Password must be at least 8 characters"):o.password="Password is required",t.confirmPassword&&i!==(t.confirmPassword||"").trim()&&(o.confirmPassword="Passwords do not match");break;case"confirmPassword":i?i!==(t.password||"").trim()&&(o.confirmPassword="Passwords do not match"):o.confirmPassword="Please confirm your password";break;case"agreements":{const{termsAgreed:r,privacyAgreed:l,cookiesAgreed:c,personalInfoAgreed:d}=t;(!r||!l||!c||!d)&&(o.agreements="Please accept all agreements to continue");break}}return o}function NA(n){const e=["firstName","lastName","email","password","confirmPassword"];let t={};return e.forEach(o=>{t={...t,...zh(o,n[o],n)}}),t={...t,...zh("agreements",null,n)},t}function LA(n){return Object.keys(n||{})[0]||null}async function Ry(){return setTimeout(()=>{const n=document.querySelector(".auth-modal"),e=document.querySelector(".auth-modal-content");if(n&&e){document.body.style.overflow="hidden",e.style.overflowY="auto",e.style.overflowX="hidden",e.style.maxHeight="90vh",window.innerWidth<=768&&(e.style.maxHeight="calc(100vh - 20px)");let t=0,o=!1;const i=d=>{const{scrollTop:u,scrollHeight:g,clientHeight:m}=e,v=u===0,E=u+m>=g-1;d.deltaY<0&&v||d.deltaY>0&&E||d.stopPropagation()},s=d=>{d.button===1&&(d.preventDefault(),o=!0,t=d.clientY)},r=d=>{if(o&&d.buttons===4){d.preventDefault();const u=t-d.clientY;e.scrollTop+=u*2,t=d.clientY}},l=d=>{d.button===1&&(o=!1)};e.addEventListener("wheel",i,{passive:!0}),e.addEventListener("mousedown",s),e.addEventListener("mousemove",r),document.addEventListener("mouseup",l);const c=window.kinaCloseModal||function(){document.querySelectorAll(".auth-modal").forEach(d=>d.remove()),location.hash="#/"};window.kinaCloseModal=function(){document.body.style.overflow="",e.removeEventListener("wheel",i),e.removeEventListener("mousedown",s),e.removeEventListener("mousemove",r),document.removeEventListener("mouseup",l),c()}}},100),window.kinaRegister=async n=>{n.preventDefault();const e=n.target.closest("form"),t=e.querySelector('input[name="firstName"]').value.trim(),o=e.querySelector('input[name="lastName"]').value.trim(),i=e.querySelector('input[name="email"]').value.trim(),s=e.querySelector('input[name="password"]').value.trim(),r=e.querySelector('input[name="confirmPassword"]').value.trim(),l=e.querySelector('input[name="termsAgreed"]').checked,c=e.querySelector('input[name="privacyAgreed"]').checked,d=e.querySelector('input[name="cookiesAgreed"]').checked,u=e.querySelector('input[name="personalInfoAgreed"]').checked,g={firstName:t,lastName:o,email:i,password:s,confirmPassword:r,termsAgreed:l,privacyAgreed:c,cookiesAgreed:d,personalInfoAgreed:u};OA(e);const m=NA(g);if(Object.keys(m).length>0){Gh(e,m);const k=LA(m);if(k){const x=Ml(e,k);x&&x.focus()}return}const v=e.querySelector('button[type="submit"]');v&&(v.disabled=!0,v.textContent="Creating Account...");const E=await window.kinaAuth.register({firstName:t,lastName:o,email:i,password:s});if(E.success)W("Registration successful! Welcome to Kina Resort, "+E.user.firstName+"!","success"),window.kinaCloseModal(),setTimeout(()=>{const k=new URLSearchParams(location.hash.split("?")[1]||"").get("return");location.hash=k||"#/"},1e3);else{const k={};if(E.field?k[E.field]=E.message||"Registration failed":k.form=E.message||"Registration failed",Gh(e,k),E.field){const x=Ml(e,E.field);x&&x.focus()}else W(E.message,"error")}v&&(v.disabled=!1,v.textContent="Create Account")},window.kinaShowLogin=()=>{location.hash="#/auth"},window.kinaTogglePassword=n=>{const e=document.getElementById(n),t=e.nextElementSibling;e.type==="password"?(e.type="text",t.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',t.style.color="#666"):(e.type="password",t.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',t.style.color="#333")},window.kinaSelectAll=n=>{[document.getElementById("termsAgreed"),document.getElementById("privacyAgreed"),document.getElementById("cookiesAgreed"),document.getElementById("personalInfoAgreed")].forEach(t=>{t&&(t.checked=n.checked)})},`
  <div class="auth-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: flex-start; z-index: 1000; padding: 40px 20px 20px; overflow-y: auto; -webkit-overflow-scrolling: touch;">
    <div class="auth-modal-content" style="background: white; border-radius: 20px; max-width: 500px; width: 100%; margin: 0 auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); position: relative;">
      <!-- Close button -->
      <button onclick="kinaCloseModal()" style="position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; background: transparent; border: none; color: white; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; opacity: 0.8; font-weight: 900; font-size: 24px; z-index: 1;" onmouseover="this.style.backgroundColor='rgba(255,255,255,0.1)'; this.style.opacity='1'" onmouseout="this.style.backgroundColor='transparent'; this.style.opacity='0.8'">×</button>
      
      <!-- Header -->
      <div class="auth-header" style="background: linear-gradient(135deg, var(--color-accent) 0%, #2c5aa0 100%); padding: 40px 32px 32px; border-radius: 20px 20px 0 0; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: url('images/hero/room.JPG') center/cover; opacity: 0.1; z-index: 0;"></div>
        <div style="position: relative; z-index: 1;">
          <h2 style="color: white; font-size: 28px; margin: 0 0 8px;">Join Kina Resort</h2>
          <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 16px;">Create your account to get started</p>
        </div>
      </div>
      
      <!-- Register Form -->
      <div class="auth-register-form" style="padding: 32px; display: block;">
        <form onsubmit="kinaRegister(event)" style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Name Fields -->
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
              <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">First Name <span style="color: red;">*</span></label>
              <input type="text" name="firstName" required placeholder="First name" style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
              <div class="field-error" data-error-for="firstName" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
            </div>
            <div>
              <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Last Name <span style="color: red;">*</span></label>
              <input type="text" name="lastName" required placeholder="Last name" style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
              <div class="field-error" data-error-for="lastName" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
            </div>
          </div>
          
          <!-- Email Field -->
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Email Address <span style="color: red;">*</span></label>
            <input type="email" name="email" required placeholder="Enter your email address" style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
            <small style="color: var(--color-muted); font-size: 12px; margin-top: 4px; display: block;">We'll send a verification email to this address</small>
            <div class="field-error" data-error-for="email" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
          </div>
          
          <!-- Password Fields -->
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Password <span style="color: red;">*</span></label>
            <div style="position: relative;">
              <input type="password" name="password" id="register-password" required placeholder="Create a strong password" style="width: 100%; padding: 14px 50px 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
              <button type="button" onclick="kinaTogglePassword('register-password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #333; transition: color 0.2s ease;" onmouseover="this.style.color='#ffd21c'" onmouseout="this.style.color='#333'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
            </div>
            <small style="color: var(--color-muted); font-size: 12px; margin-top: 4px; display: block;">Must be at least 8 characters long</small>
            <div class="field-error" data-error-for="password" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
          </div>
          
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Confirm Password <span style="color: red;">*</span></label>
            <div style="position: relative;">
              <input type="password" name="confirmPassword" id="register-confirm-password" required placeholder="Confirm your password" style="width: 100%; padding: 14px 50px 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
              <button type="button" onclick="kinaTogglePassword('register-confirm-password')" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: #333; transition: color 0.2s ease;" onmouseover="this.style.color='#ffd21c'" onmouseout="this.style.color='#333'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
            </div>
            <div class="field-error" data-error-for="confirmPassword" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
          </div>
          
          <!-- Agreement Checkboxes -->
          <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; border: 1px solid var(--border);">
            <h4 style="margin: 0 0 16px; color: var(--color-text); font-size: 16px;">Terms & Agreements <span style="color: red;">*</span></h4>
            
            <!-- Select All Checkbox -->
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #ddd;">
              <input type="checkbox" id="selectAll" style="accent-color: #2c5aa0;" onchange="kinaSelectAll(this)">
              <label for="selectAll" style="font-size: 14px; color: var(--color-text); cursor: pointer; line-height: 1.4; font-weight: 600;">
                Select All Agreements
              </label>
            </div>
            
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <input type="checkbox" name="termsAgreed" id="termsAgreed" required style="accent-color: #2c5aa0;">
              <label for="termsAgreed" style="font-size: 14px; color: var(--color-text); cursor: pointer; line-height: 1.4;">
                I agree to the <a href="#/terms" style="color: #2c5aa0; text-decoration: none;">Terms and Conditions</a>
              </label>
            </div>
            
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <input type="checkbox" name="privacyAgreed" id="privacyAgreed" required style="accent-color: #2c5aa0;">
              <label for="privacyAgreed" style="font-size: 14px; color: var(--color-text); cursor: pointer; line-height: 1.4;">
                I agree to the <a href="#/" style="color: #2c5aa0; text-decoration: none;">Privacy Policy</a>
              </label>
            </div>
            
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <input type="checkbox" name="cookiesAgreed" id="cookiesAgreed" required style="accent-color: #2c5aa0;">
              <label for="cookiesAgreed" style="font-size: 14px; color: var(--color-text); cursor: pointer; line-height: 1.4;">
                I agree to the <a href="#/" style="color: #2c5aa0; text-decoration: none;">Cookie Policy</a>
              </label>
            </div>
            
            <div style="display: flex; align-items: center; gap: 12px;">
              <input type="checkbox" name="personalInfoAgreed" id="personalInfoAgreed" required style="accent-color: #2c5aa0;">
              <label for="personalInfoAgreed" style="font-size: 14px; color: var(--color-text); cursor: pointer; line-height: 1.4;">
                I consent to the use of my personal information for account management and service delivery
              </label>
            </div>
            <div class="field-error" data-error-for="agreements" aria-live="polite" style="color:#dc2626; font-size:12px; margin-top:6px;"></div>
          </div>
          
          <button type="submit" style="width: 100%; padding: 16px; background: #ffd21c; color: var(--color-text); border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='#e6c200'" onmouseout="this.style.background='#ffd21c'">Create Account</button>
          
          <!-- Login Link -->
          <div style="text-align: center; margin-top: 16px;">
            <p style="color: var(--color-muted); margin: 0; font-size: 14px;">
              Already have an account? 
              <a href="#/auth" onclick="kinaShowLogin()" style="color: #ffd21c; text-decoration: none; font-weight: 600;">Sign in here</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
  
  <style>
    .auth-modal {
      animation: fadeIn 0.15s ease;
    }
    .auth-modal-content {
      animation: slideUp 0.15s ease;
      max-height: 90vh;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
      cursor: default;
      /* Ensure scrollbar is visible when needed */
      scrollbar-width: thin;
      scrollbar-color: rgba(0, 0, 0, 0.3) transparent;
    }
    
    /* Webkit scrollbar styling */
    .auth-modal-content::-webkit-scrollbar {
      width: 8px;
    }
    
    .auth-modal-content::-webkit-scrollbar-track {
      background: transparent;
      border-radius: 4px;
    }
    
    .auth-modal-content::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.3);
      border-radius: 4px;
      transition: background 0.3s ease;
    }
    
    .auth-modal-content::-webkit-scrollbar-thumb:hover {
      background: rgba(0, 0, 0, 0.5);
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @media (max-width: 768px) {
      .auth-modal {
        padding: 10px !important;
        padding-top: 20px !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch !important;
        align-items: flex-start !important;
      }
      .auth-modal-content {
        max-height: calc(100vh - 20px) !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        -webkit-overflow-scrolling: touch !important;
        width: 100% !important;
        margin: 0 !important;
      }
      .auth-header {
        padding: 24px 20px 20px !important;
      }
      .auth-header h2 {
        font-size: 24px !important;
      }
      .auth-register-form {
        padding: 20px !important;
      }
      .auth-register-form div[style*="grid-template-columns: 1fr 1fr"] {
        grid-template-columns: 1fr !important;
        gap: 12px !important;
      }
    }
    
    /* Ensure scrolling works on desktop */
    @media (min-width: 769px) {
      .auth-modal {
        align-items: flex-start;
        padding-top: 40px;
        padding-bottom: 40px;
      }
      .auth-modal-content {
        max-height: 90vh;
      }
    }
    
    /* Tablet responsiveness */
    @media (min-width: 481px) and (max-width: 768px) {
      .auth-modal {
        padding: 20px !important;
      }
      .auth-modal-content {
        max-height: 85vh !important;
      }
    }
  </style>`}function Ml(n,e){switch(e){case"firstName":case"lastName":case"email":case"password":case"confirmPassword":return n.querySelector(`input[name="${e}"]`);case"agreements":return n.querySelector("#termsAgreed")||n.querySelector("#privacyAgreed");default:return null}}function OA(n){n.querySelectorAll(".field-error").forEach(t=>t.textContent=""),n.querySelectorAll("input").forEach(t=>t.removeAttribute("aria-invalid"));const e=n.querySelector(".form-error-summary");e&&e.remove()}function Gh(n,e){Object.entries(e).forEach(([t,o])=>{const i=n.querySelector(`.field-error[data-error-for="${t}"]`);i&&(i.textContent=o);const s=Ml(n,t);s&&s.setAttribute("aria-invalid","true")})}async function Py(){return window.kinaForgotPassword=async n=>{n.preventDefault();const e=n.target.closest("form"),t=e.querySelector('input[name="email"]').value.trim();if(!t){W("Please enter your email address","error");return}const o=e.querySelector('button[type="submit"]');o&&(o.disabled=!0,o.textContent="Sending...");const i=await window.kinaAuth.forgotPassword(t);i.success?(W("Password reset instructions have been sent to your email.","success"),setTimeout(()=>{window.kinaShowLogin()},1500)):W(i.message||"Failed to send password reset email","error"),o&&(o.disabled=!1,o.textContent="Send Reset Instructions")},window.kinaShowLogin=()=>{document.querySelector(".auth-modal")?.remove(),location.hash="#/auth"},window.kinaCloseModal=()=>{document.querySelectorAll(".auth-modal").forEach(n=>n.remove()),location.hash="#/"},`
  <div class="auth-modal" style="position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px;">
    <div class="auth-modal-content" style="background: white; border-radius: 20px; max-width: 450px; width: 100%; max-height: 90vh; overflow-y: auto; box-shadow: 0 25px 50px rgba(0,0,0,0.25); position: relative;">
      <!-- Close button -->
      <button onclick="kinaCloseModal()" style="position: absolute; top: 16px; right: 16px; width: 32px; height: 32px; background: transparent; border: none; color: white; cursor: pointer; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; opacity: 0.8; font-weight: 900; font-size: 24px; z-index: 1;" onmouseover="this.style.backgroundColor='rgba(255,255,255,0.1)'; this.style.opacity='1'" onmouseout="this.style.backgroundColor='transparent'; this.style.opacity='0.8'">×</button>
      
      <!-- Header -->
      <div class="auth-header" style="background: linear-gradient(135deg, var(--color-accent) 0%, #2c5aa0 100%); padding: 24px 32px 20px; border-radius: 20px 20px 0 0; text-align: center; position: relative; overflow: hidden;">
        <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: url('images/hero/room.JPG') center/cover; opacity: 0.1; z-index: 0;"></div>
        <div style="position: relative; z-index: 1;">
          <h2 style="color: white; font-size: 28px; margin: 0 0 8px;">Reset Your Password</h2>
          <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 16px;">Enter your email to receive reset instructions</p>
        </div>
      </div>
      
      <!-- Forgot Password Form -->
      <div class="auth-forgot-form" style="padding: 24px; display: block;">
        <form onsubmit="kinaForgotPassword(event)" style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label style="display: block; margin-bottom: 8px; font-weight: 600; color: var(--color-text);">Email Address</label>
            <input type="email" name="email" required placeholder="Enter your email address" style="width: 100%; padding: 14px 16px; border-radius: 12px; border: 1px solid #d1d5db; background: #f9fafb; transition: all 0.2s ease; font-size: 16px; outline: none;" onfocus="this.style.background='white'; this.style.borderColor='#38b6ff'; this.style.boxShadow='0 0 0 3px rgba(56, 182, 255, 0.1)'" onblur="this.style.background='#f9fafb'; this.style.borderColor='#d1d5db'; this.style.boxShadow='none'">
            <small style="color: var(--color-muted); font-size: 12px; margin-top: 4px; display: block;">We'll send you a link to reset your password</small>
          </div>
          
          <button type="submit" style="width: 100%; padding: 16px; background: #ffd21c; color: var(--color-text); border: none; border-radius: 12px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.2s ease;" onmouseover="this.style.background='#e6c200'" onmouseout="this.style.background='#ffd21c'">Send Reset Instructions</button>
          
          <!-- Back to Login Link -->
          <div style="text-align: center; margin-top: 12px;">
            <p style="color: var(--color-muted); margin: 0; font-size: 14px;">
              Remember your password? 
              <a href="#/auth" onclick="kinaShowLogin()" style="color: #ffd21c; text-decoration: none; font-weight: 600;">Sign in here</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
  
  <style>
    .auth-modal {
      animation: fadeIn 0.15s ease;
    }
    .auth-modal-content {
      animation: slideUp 0.15s ease;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @media (max-width: 480px) {
      .auth-modal {
        padding: 10px;
      }
      .auth-modal-content {
        max-height: 95vh;
      }
      .auth-header {
        padding: 20px 24px 16px !important;
      }
      .auth-forgot-form {
        padding: 20px !important;
      }
    }
  </style>`}async function BA(n,e,t,o,i,s,r=!1){const l=new Date(n,e,1),c=new Date,d=c.getFullYear(),u=c.getMonth(),g=d+1,m=u,v=new Date(n,e+1,0).getDate(),E=l.getDay(),k=r===!0||typeof r=="boolean"&&r,x=k?"window.calendarPageNavigateMonth":"navigateMonth",P=k?"window.calendarPageChangeMonth":"changeMonth",O=k?"window.calendarPageChangeYear":"changeYear";let B=`
    <div class="calendar-header">
      <button class="calendar-nav-btn" onclick="${x}(-1)" ${n<=d&&e<=u?"disabled":""}>
        <span>‹</span>
      </button>
      <div class="calendar-month-year">
        <select class="calendar-month-select" onchange="${P}(this.value)">
          ${$A(e)}
        </select>
        <select class="calendar-year-select" onchange="${O}(this.value)">
          ${FA(n,d,g)}
        </select>
      </div>
      <button class="calendar-nav-btn" onclick="${x}(1)" ${n>=g&&e>=m?"disabled":""}>
        <span>›</span>
      </button>
    </div>
    ${k?"":`<div class="calendar-selection-instruction">
      ${VA(i)}
    </div>`}
    <div class="calendar-grid">
      <div class="calendar-day-header">Sun</div>
      <div class="calendar-day-header">Mon</div>
      <div class="calendar-day-header">Tue</div>
      <div class="calendar-day-header">Wed</div>
      <div class="calendar-day-header">Thu</div>
      <div class="calendar-day-header">Fri</div>
      <div class="calendar-day-header">Sat</div>
  `;for(let X=0;X<E;X++)B+='<div class="calendar-date empty"></div>';const j=new Date(n,e,1),V=new Date(n,e+1,0),$=Os(j),A=Os(V),b=performance.now(),T={fetchTime:0,cacheHits:0,cacheMisses:0,totalDates:v},I=`${o}-${i.packageCategory}-${n}-${e}${i.editBookingId?`-b${i.editBookingId}`:""}`;let C={};if(s.loadedMonths.has(I)){localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar Perf] Month ${n}-${e} already loaded (cache hit)`);for(let X=1;X<=v;X++){const ie=new Date(n,e,X),ge=Os(ie),Be=`${o}-${i.packageCategory}-${ge}`,fe=s.availabilityCache.get(Be);fe&&(C[ge]=fe)}}else{localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar] Fetching availability for entire month: ${$} to ${A}`);const X=performance.now();try{const{checkAvailability:ie}=await H(async()=>{const{checkAvailability:fe}=await Promise.resolve().then(()=>Ue);return{checkAvailability:fe}},void 0),ge=i.editBookingId||null;ge&&console.log(`[Calendar] 🔄 Re-edit mode: Month fetch excluding booking ${ge} from availability`),console.log(`[Calendar] 📅 Calendar Page: Fetching availability for ${i.packageCategory} from ${$} to ${A}`);const Be=await ie(o,$,A,i.packageCategory,ge);T.fetchTime=performance.now()-X,Be&&Be.dateAvailability&&(C=Be.dateAvailability,localStorage.getItem("DEBUG_CALENDAR")==="true"&&console.log(`[Calendar] Retrieved availability for ${Object.keys(C).length} dates`),console.log("[Calendar] monthAvailability keys:",Object.keys(C||{}).slice(0,10)),Object.keys(C).forEach(fe=>{const De=C[fe],Te=`${o}-${i.packageCategory}-${fe}${i.editBookingId?`-b${i.editBookingId}`:""}`;s.availabilityCache.set(Te,De)}),s.loadedMonths.add(I))}catch(ie){if(console.error("[Calendar] Error fetching month availability:",ie),localStorage.getItem("DEBUG_CALENDAR")==="true")console.error("[Calendar] Error details:",ie.message,ie.stack);else{const ge=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?"3001":window.location.port||"3001";console.warn(`[Calendar] Backend server may be unavailable. Check if server is running on http://localhost:${ge}`)}T.fetchTime=performance.now()-X}}const S={};Object.keys(C||{}).forEach(X=>{const ie=C[X];ie&&Array.isArray(ie.bookedRooms)&&ie.bookedRooms.length>0&&(S[X]=ie.bookedRooms.slice())}),console.log(`[Calendar] Derived bookingsMap from availability for ${Object.keys(S).length} dates`);const _=[],Q=[];for(let X=1;X<=v;X++){const ie=new Date(n,e,X),ge=Os(ie);Q.push({day:X,dateString:ge,currentDate:ie});const Be=`${o}-${i.packageCategory}-${ge}`,fe=s.availabilityCache.get(Be);if(fe)_.push(fe);else{const De=new Date;De.setHours(0,0,0,0);let Te;ie<De?Te={status:"past",availableCount:0}:ie.toDateString()===De.toDateString()?Te=i.packageCategory==="rooms"?{status:"today",availableCount:4}:{status:"today",isBooked:!1,availableCount:i.packageCategory==="cottages"?3:2}:i.packageCategory==="rooms"?Te={status:"available-all",availableCount:4,bookedCount:0}:i.packageCategory==="cottages"?Te={status:"cottage-available",isBooked:!1,availableCount:3,bookedCount:0}:Te={status:"cottage-available",isBooked:!1,availableCount:2,bookedCount:0},_.push(Te)}}console.log("[Calendar] ===== RENDERING CALENDAR ====="),console.log("[Calendar] Month being rendered:",n,e+1,`(month index ${e})`),console.log("[Calendar] Calendar state:",{checkin:i.selectedCheckin,checkout:i.selectedCheckout,packageCategory:i.packageCategory});for(let X=0;X<v;X++){const{day:ie,dateString:ge,currentDate:Be}=Q[X],fe=_[X],De=typeof fe=="object"?fe.status:fe,Te=typeof fe=="object"&&fe.availableCount||0;let it="";const G=new Date;G.setHours(0,0,0,0),new Date(Be).setHours(0,0,0,0);const se=Be<G,ne=Be.toDateString()===G.toDateString();let ye=!1;(i.constraintStartDate||i.constraintEndDate)&&(i.constraintStartDate&&ge<i.constraintStartDate&&(ye=!0),i.constraintEndDate&&ge>=i.constraintEndDate&&(ye=!0));let Ct=De;se?Ct="past":ye&&(Ct="constrained",it+=" constrained"),ne&&(it+=" today");const fn=S[ge]||[],Yt=fn.length>0;Yt&&(it+=" booked");let Z="";if(Yt)Z=`title="Booked: ${Array.from(new Set(fn)).map(he=>he.startsWith("Room ")?he.replace("Room ",""):he).join(", ")}"`;else if(i.packageCategory==="rooms"&&Te!==void 0&&!se)Z=`title="${Te} of 4 rooms available"`;else if(De&&De.includes("cottage-booked")){const Xe=i.packageCategory==="function-halls"?"Function hall":"Cottage",he=typeof _[X]=="object"?_[X]:null;if(he&&he.bookedCottages&&Array.isArray(he.bookedCottages)&&he.bookedCottages.length>0){const $e=he.bookedCottages.join(", "),pn=he.availableCount||0,ha=i.packageCategory==="cottages"?3:2;Z=`title="Booked: ${$e} | ${pn} of ${ha} available"`}else Z=`title="${Xe} booked on this date"`}else if(De&&De.includes("cottage")){const Xe=i.packageCategory==="function-halls"?"Function hall":"Cottage",he=typeof _[X]=="object"?_[X]:null;if(he&&he.availableCount!==void 0){const $e=i.packageCategory==="cottages"?3:2,pn=Xe.toLowerCase()+(Xe.toLowerCase()==="function hall","s");Z=`title="${he.availableCount} of ${$e} ${pn} available"`}else Z=`title="${Xe} available on this date"`}let ce="";if(i.packageCategory==="rooms"&&Te!==void 0&&!se&&Te<4)ce=`<div class="available-rooms-badge">${Te}</div>`;else if((i.packageCategory==="cottages"||i.packageCategory==="function-halls")&&fe&&typeof fe=="object"&&!se){const Xe=fe.availableCount!==void 0?fe.availableCount:fe.availableItems?.length,he=i.packageCategory==="cottages"?3:2;Xe!==void 0&&(Xe>0&&Xe<he?ce=`<div class="available-rooms-badge">${Xe}</div>`:Xe===0&&(ce='<div class="available-rooms-badge fully-booked">0</div>'))}const be=k&&!se&&!ye?`onclick="if(window.handleCalendarPageDateClick){window.handleCalendarPageDateClick('${ge}', '${i.packageCategory}');}"`:"",ve=(i.packageCategory==="cottages"||i.packageCategory==="function-halls")&&De&&De.includes("booked")?" booked":"",mn=`calendar-date ${Ct}${ve}${it}`.trim().replace(/\s+/g," ");B+=`
      <div class="${mn}" 
           data-date="${ge}" 
           data-datestring="${ge}"
           data-status="${Ct}"
           data-available-count="${Te}"
           ${Z}
           ${be}>
        <span class="date-number">${ie}</span>
        ${ce}
      </div>
    `}console.log("[Calendar] ===== END RENDERING ====="),B+="</div>";const ue=performance.now()-b;return localStorage.getItem("DEBUG_CALENDAR")==="true"&&(console.log(`[Calendar Perf] Month ${n}-${e}: ${ue.toFixed(0)}ms total`),T.fetchTime>0&&(console.log(`  - API fetch: ${T.fetchTime.toFixed(0)}ms`),console.log(`  - Generation: ${(ue-T.fetchTime).toFixed(0)}ms`))),B}function $A(n){return["January","February","March","April","May","June","July","August","September","October","November","December"].map((t,o)=>`<option value="${o}" ${o===n?"selected":""}>${t}</option>`).join("")}function FA(n,e,t){let o="";for(let i=e;i<=t;i++)o+=`<option value="${i}" ${i===n?"selected":""}>${i}</option>`;return o}function VA(n){if(n.modifyingDate){if(n.modifyingDate==="checkin")return"Click a date to select your check-in date";if(n.modifyingDate==="checkout")return"Click a date after check-in to select your check-out date"}if(n.packageCategory==="rooms"){if(n.selectionStep===1)return"Click a date to select check-in date";{const e=n.selectedCheckin?new Date(n.selectedCheckin+"T00:00:00"):null;return"Click a date after "+(e?e.toLocaleDateString():n.selectedCheckin)+" to select check-out date"}}else return"Click a date to select your preferred date"}function Os(n){if(!n)return null;const e=new Date(n);e.setHours(0,0,0,0);const t=e.getFullYear(),o=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${o}-${i}`}let yt=null;async function Dy(n,e="rooms"){console.log("[AvailabilityModal] Opening modal for date:",n,"category:",e),Qo();const{checkAvailability:t}=await H(async()=>{const{checkAvailability:i}=await Promise.resolve().then(()=>Ue);return{checkAvailability:i}},void 0),o=1;try{const i=await t(o,n,n,e);console.log("[AvailabilityModal] Availability result:",i),console.log("[AvailabilityModal] dateAvailability keys:",i?.dateAvailability?Object.keys(i.dateAvailability):"none"),console.log("[AvailabilityModal] Looking for date:",n);const s=i?.dateAvailability?.[n];console.log("[AvailabilityModal] dateData for",n,":",s);let r="",l="",c="";if(e==="rooms"){const u=s?.availableCount||0,g=s?.bookedCount||0,m=4,v=s?.availableRooms||[],E=s?.bookedRooms||[],k=u===0,x=u>0&&u<m;r=`
        <div class="availability-info">
          <h3>Room Availability</h3>
          <div class="availability-date">${Ka(n)}</div>
          
          <div class="availability-summary">
            <div class="availability-stat">
              <span class="stat-label">Available:</span>
              <span class="stat-value ${k?"booked":"available"}">${u} of ${m} rooms</span>
            </div>
            <div class="availability-stat">
              <span class="stat-label">Booked:</span>
              <span class="stat-value booked">${g} rooms</span>
            </div>
          </div>
          
          ${v.length>0?`
            <div class="availability-details">
              <div class="available-items">
                <strong>Available Rooms:</strong>
                <div class="items-list">${v.map(P=>`<span class="item-tag available">${P}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${E.length>0?`
            <div class="availability-details">
              <div class="booked-items">
                <strong>Booked Rooms:</strong>
                <div class="items-list">${E.map(P=>`<span class="item-tag booked">${P}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${k?`
            <div class="availability-warning">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              All rooms are booked for this date.
            </div>
          `:""}
        </div>
      `,l="Book Rooms",c="room"}else if(e==="cottages"){const u=s?.availableCount??0,g=s?.bookedCount??0,m=3,v=s?.availableCottages||s?.availableItems||[],E=s?.bookedCottages||s?.bookedItems||[],k=s?.isBooked??!1;console.log("[AvailabilityModal] Cottage data:",{availableCount:u,bookedCount:g,availableCottages:v,bookedCottages:E,isBooked:k,allDateDataKeys:s?Object.keys(s):"no dateData"}),r=`
        <div class="availability-info">
          <h3>Cottage Availability</h3>
          <div class="availability-date">${Ka(n)}</div>
          
          <div class="availability-summary">
            <div class="availability-stat">
              <span class="stat-label">Available:</span>
              <span class="stat-value ${k?"booked":"available"}">${u} of ${m} cottages</span>
            </div>
            <div class="availability-stat">
              <span class="stat-label">Booked:</span>
              <span class="stat-value booked">${g} cottages</span>
            </div>
          </div>
          
          ${v.length>0?`
            <div class="availability-details">
              <div class="available-items">
                <strong>Available Cottages:</strong>
                <div class="items-list">${v.map(x=>`<span class="item-tag available">${x}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${E.length>0?`
            <div class="availability-details">
              <div class="booked-items">
                <strong>Booked Cottages:</strong>
                <div class="items-list">${E.map(x=>`<span class="item-tag booked">${x}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${k?`
            <div class="availability-warning">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              All cottages are booked for this date.
            </div>
          `:""}
        </div>
      `,l="Book Cottages",c="cottage"}else if(e==="function-halls"){const u=s?.availableCount||0,g=s?.bookedCount||0,m=2,v=s?.availableHalls||[],E=s?.bookedHalls||[],k=s?.isBooked||!1;r=`
        <div class="availability-info">
          <h3>Function Hall Availability</h3>
          <div class="availability-date">${Ka(n)}</div>
          
          <div class="availability-summary">
            <div class="availability-stat">
              <span class="stat-label">Available:</span>
              <span class="stat-value ${k?"booked":"available"}">${u} of ${m} halls</span>
            </div>
            <div class="availability-stat">
              <span class="stat-label">Booked:</span>
              <span class="stat-value booked">${g} halls</span>
            </div>
          </div>
          
          ${v.length>0?`
            <div class="availability-details">
              <div class="available-items">
                <strong>Available Halls:</strong>
                <div class="items-list">${v.map(x=>`<span class="item-tag available">${x}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${E.length>0?`
            <div class="availability-details">
              <div class="booked-items">
                <strong>Booked Halls:</strong>
                <div class="items-list">${E.map(x=>`<span class="item-tag booked">${x}</span>`).join("")}</div>
              </div>
            </div>
          `:""}
          
          ${k?`
            <div class="availability-warning">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              All function halls are booked for this date.
            </div>
          `:""}
        </div>
      `,l="Book Function Halls",c="function-hall"}const d=`
      <div class="availability-modal-overlay" id="availability-modal-overlay">
        <div class="availability-modal">
          <button class="availability-modal-close" onclick="closeAvailabilityModal()" aria-label="Close availability modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          ${r}
          
          <div class="availability-modal-actions">
            <button class="availability-modal-close-btn" onclick="closeAvailabilityModal()">Close</button>
            <button class="availability-modal-book-btn" onclick="window.handleAvailabilityBookClick('${n}', '${c}', '${e}')" 
                    ${s?.isBooked||e==="rooms"&&s?.availableCount===0?"disabled":""}>
              ${l}
            </button>
          </div>
        </div>
      </div>
    `;document.body.insertAdjacentHTML("beforeend",d),yt=document.getElementById("availability-modal-overlay"),document.body.style.overflow="hidden",document.body.classList.add("modal-open"),yt.addEventListener("click",u=>{u.target===yt&&Qo()}),document.addEventListener("keydown",My),setTimeout(()=>{yt.classList.add("show")},10)}catch(i){console.error("[AvailabilityModal] Error fetching availability:",i),document.body.insertAdjacentHTML("beforeend",`
      <div class="availability-modal-overlay" id="availability-modal-overlay">
        <div class="availability-modal">
          <button class="availability-modal-close" onclick="closeAvailabilityModal()" aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div class="availability-info">
            <h3>Error Loading Availability</h3>
            <p>Unable to fetch availability information. Please try again later.</p>
          </div>
          
          <div class="availability-modal-actions">
            <button class="availability-modal-close-btn" onclick="closeAvailabilityModal()">Close</button>
          </div>
        </div>
      </div>
    `),yt=document.getElementById("availability-modal-overlay"),setTimeout(()=>{yt.classList.add("show")},10)}}function Qo(){yt&&(yt.classList.remove("show"),document.body.style.overflow="",document.body.classList.remove("modal-open"),setTimeout(()=>{yt&&yt.parentNode&&yt.parentNode.removeChild(yt),yt=null},300),document.removeEventListener("keydown",My))}function My(n){n.key==="Escape"&&Qo()}function Ka(n){return new Date(n+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}window.handleAvailabilityBookClick=async function(n,e,t){console.log("[AvailabilityModal] Book button clicked:",{dateString:n,reservationType:e,category:t}),Qo();const{openBookingModal:o}=await H(async()=>{const{openBookingModal:r}=await Promise.resolve().then(()=>py);return{openBookingModal:r}},void 0);let i={};e==="room"?i={checkin:n,checkout:n}:i={date:n},o(e,t==="rooms"?"Room Booking":t==="cottages"?"Cottage Booking":"Function Hall Booking",i,!1,null,t)};window.closeAvailabilityModal=Qo;window.openAvailabilityModal=Dy;const UA=Object.freeze(Object.defineProperty({__proto__:null,closeAvailabilityModal:Qo,openAvailabilityModal:Dy},Symbol.toStringTag,{value:"Module"}));let Pn={packageCategory:"rooms",packageTitle:"",selectedCheckin:null,selectedCheckout:null,editBookingId:null,constraintStartDate:null,constraintEndDate:null},Nl={availabilityCache:new Map,loadedMonths:new Set};async function qA(){try{let s=function(c,d){let u;if(c.fullDate){const[E,k,x]=c.fullDate.split("-").map(Number);u=new Date(Date.UTC(E,k-1,x)+e*36e5)}else u=new Date(o.getTime()+d*864e5),u.setHours(0,0,0,0);const g=u.toLocaleDateString("en-US",{weekday:"short"}),m=u.toLocaleDateString("en-US",{month:"short",day:"numeric"});return{head:d===0?"Today":d===1?"Tomorrow":g,shortDate:m}};const n=await Ar(),e=8,t=new Date,o=new Date(t.getTime()+t.getTimezoneOffset()*6e4+e*36e5),i=(n.nextDays||[]).slice(0,Math.min((n.nextDays||[]).length,5)),r=i.map((c,d)=>{const{head:u,shortDate:g}=s(c,d),m=c.t??c.temp??"--",v=c.condition||c.c||"",E=c.tMin!=null?`<div class="low">low ${c.tMin}°C</div>`:"",k=c.humidity!=null?`<div class="hum">humidity ${c.humidity}%</div>`:"";return`
        <div class="chip">
          <div class="day">${u}, ${g}</div>
          <div class="temp">${m}°C</div>
          ${v?`<div class="condition">${v}</div>`:""}
          ${E||k?`<div class="meta" style="font-size:11px;color:var(--color-muted);display:flex;gap:6px;justify-content:center;">${E}${k}</div>`:""}
        </div>`}).join(""),l=i.map((c,d)=>{const{head:u,shortDate:g}=s(c,d),m=c.t??c.temp??"--",v=c.condition||c.c||"",E=v?` · ${v}`:"";return`<li class="forecast-item">${u}, ${g}: ${m}°C${E}</li>`}).join("");return`
      <div class="header-spacer"></div>
      <section class="container" style="padding-top: 40px;">
        <div class="weather" role="region" aria-label="Current weather">
          <div class="current">
            <div class="temp">${n.current.tempC}°C</div>
            <div class="weather-info">
              <div class="condition">${n.current.icon} ${n.current.condition}</div>
              <div class="location">📍 ${n.location}</div>
              <div class="suggestion">💡 ${n.suggestion}</div>
            </div>
          </div>
          <div class="future">${r}</div>
        </div>
        
        
        
        <!-- Calendar Section with Filters -->
        <div class="section-head">
          <h2>Reservation Calendar</h2>
          <p>View availability and book your stay</p>
        </div>
        
        <div class="calendar-page-container">
          <!-- Filter Buttons -->
          <div class="calendar-filter-tabs">
            <button class="filter-tab active" data-category="rooms" onclick="window.switchCalendarFilter('rooms')">
              Rooms
            </button>
            <button class="filter-tab" data-category="cottages" onclick="window.switchCalendarFilter('cottages')">
              Cottages
            </button>
            <button class="filter-tab" data-category="function-halls" onclick="window.switchCalendarFilter('function-halls')">
              Function Halls
            </button>
          </div>
          
          <!-- Calendar Container -->
          <div class="calendar-page-wrapper">
            <div class="calendar-container" id="calendar-page-content">
              <div style="text-align: center; padding: 40px;">Loading calendar...</div>
            </div>
            
            <!-- Calendar Legend -->
            <div class="calendar-legend" id="calendar-page-legend"></div>
          </div>
        </div>
        
        <style>
          .weather {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            margin-bottom: 30px;
          }
          
          .current {
            display: flex;
            align-items: center;
            gap: 24px;
            margin-bottom: 24px;
          }
          
          .temp {
            font-size: 48px;
            font-weight: 700;
            color: var(--color-accent);
          }
          
          .weather-info {
            flex: 1;
          }
          
          .condition {
            font-weight: 600;
            font-size: 20px;
            color: var(--color-text);
            margin-bottom: 8px;
          }
          
          .location {
            color: var(--color-muted);
            margin-bottom: 4px;
          }
          
          .suggestion {
            color: var(--color-muted);
            font-style: italic;
          }
          
          .future {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 12px;
          }
          
          .chip {
            background: var(--color-bg);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 16px;
            text-align: center;
            transition: transform 0.2s ease;
          }
          
          .chip:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          }
          
          .chip .day {
            font-weight: 600;
            color: var(--color-text);
            margin-bottom: 8px;
          }
          
          .chip .temp {
            font-size: 18px;
            font-weight: 600;
            color: var(--color-accent);
            margin-bottom: 4px;
          }
          
          .chip .condition {
            font-size: 12px;
            color: var(--color-muted);
          }
          
          .forecast-container {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          }
          
          .forecast-list {
            list-style: none;
            padding: 0;
            display: grid;
            gap: 12px;
          }
          
          .forecast-item {
            padding: 12px;
            background: var(--color-bg);
            border-radius: 8px;
            border: 1px solid var(--border);
          }
          
          .calendar-page-container {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            margin-bottom: 30px;
          }
          
          .calendar-filter-tabs {
            display: flex;
            gap: 12px;
            margin-bottom: 24px;
            border-bottom: 2px solid var(--border);
          }
          
          .filter-tab {
            padding: 12px 24px;
            background: transparent;
            border: none;
            border-bottom: 3px solid transparent;
            cursor: pointer;
            font-size: 16px;
            font-weight: 600;
            color: var(--color-muted);
            transition: all 0.2s ease;
            margin-bottom: -2px;
          }
          
          .filter-tab:hover {
            color: var(--color-text);
          }
          
          .filter-tab.active {
            color: var(--color-accent);
            border-bottom-color: var(--color-accent);
          }
          
          .calendar-page-wrapper {
            margin-top: 20px;
          }
          
          @media (max-width: 768px) {
            .current {
              flex-direction: column;
              text-align: center;
              gap: 16px;
            }
            
            .future {
              grid-template-columns: repeat(2, 1fr);
            }
            
            .calendar-filter-tabs {
              flex-wrap: wrap;
            }
            
            .filter-tab {
              flex: 1;
              min-width: 100px;
              padding: 10px 16px;
              font-size: 14px;
            }
          }
        </style>
      </section>`}catch{return W("Weather unavailable","error"),`
      <div class="header-spacer"></div>
      <section class="container">
        <div class="section-head">
          <h2>Weather</h2>
          <p>Try again later.</p>
        </div>
      </section>`}}window.initCalendarPage=async function(){console.log("[CalendarPage] Initializing calendar page"),Pn.packageCategory="rooms",Pn.packageTitle="Room Booking",await fs(),Ny(),console.log("[CalendarPage] Calendar page initialized")};window.switchCalendarFilter=async function(n){console.log("[CalendarPage] Switching filter to:",n),document.querySelectorAll(".filter-tab").forEach(t=>{t.classList.remove("active"),t.dataset.category===n&&t.classList.add("active")});const e=Pn.packageCategory;e&&e!==n&&(console.log(`[CalendarPage] Category changed from '${e}' to '${n}', clearing cache`),Nl.availabilityCache.clear(),Nl.loadedMonths.clear()),Pn.packageCategory=n,Pn.packageTitle=n==="rooms"?"Room Booking":n==="cottages"?"Cottage Booking":"Function Hall Booking",await fs(),Ny()};async function fs(n=null,e=null){const t=document.getElementById("calendar-page-content");if(!t){console.warn("[CalendarPage] Calendar container not found");return}const o=new Date;if(n===null||e===null){const i=t.querySelector(".calendar-month-select"),s=t.querySelector(".calendar-year-select");i&&s?(n=parseInt(s.value),e=parseInt(i.value)):(n=o.getFullYear(),e=o.getMonth())}t.innerHTML='<div style="text-align: center; padding: 40px;">Loading calendar...</div>';try{const i=await BA(n,e,Pn.packageTitle,1,Pn,Nl,!0);t.innerHTML=i,console.log("[CalendarPage] Calendar rendered successfully")}catch(i){console.error("[CalendarPage] Error generating calendar:",i);const s=i.message.includes("backend server")?i.message:"Error loading calendar. Please try again.";t.innerHTML=`
      <div style="text-align: center; padding: 40px; color: #d32f2f; background: #ffebee; border-radius: 8px;">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom: 16px;">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3 style="margin: 0 0 8px 0;">Unable to Load Calendar</h3>
        <p style="margin: 0;">${s}</p>
      </div>
    `}}window.handleCalendarPageDateClick=async function(n,e){console.log("[CalendarPage] Date clicked:",n,"category:",e);const{openAvailabilityModal:t}=await H(async()=>{const{openAvailabilityModal:o}=await Promise.resolve().then(()=>UA);return{openAvailabilityModal:o}},void 0);t(n,e)};window.calendarPageNavigateMonth=function(n){const e=new Date,t=e.getFullYear(),o=e.getMonth(),i=document.getElementById("calendar-page-content");if(!i)return;const s=i.querySelector(".calendar-month-select"),r=i.querySelector(".calendar-year-select");if(!s||!r)return;let l=parseInt(s.value)+n,c=parseInt(r.value);l<0?(l=11,c--):l>11&&(l=0,c++);const d=t+1,u=o;c<t||c===t&&l<o||c>d||c===d&&l>u||(clearTimeout(window.calendarPageNavTimer),window.calendarPageNavTimer=setTimeout(()=>{fs(c,l)},150))};window.calendarPageChangeMonth=function(n){const e=document.querySelector("#calendar-page-content .calendar-year-select");if(!e)return;const t=parseInt(e.value),o=parseInt(n);fs(t,o)};window.calendarPageChangeYear=function(n){const e=document.querySelector("#calendar-page-content .calendar-month-select");if(!e)return;const t=parseInt(n),o=parseInt(e.value);fs(t,o)};function Ny(){const n=document.getElementById("calendar-page-legend");if(!n)return;const e=Pn.packageCategory;let t="";e==="rooms"?t=`
      <div class="legend-item">
        <div class="legend-color past"></div>
        <span>Past Dates</span>
      </div>
      <div class="legend-item">
        <div class="legend-color today"></div>
        <span>Today</span>
      </div>
      <div class="legend-item">
        <div class="legend-color room-available-4"></div>
        <span>All Available</span>
      </div>
      <div class="legend-item">
        <div class="legend-color room-available-2"></div>
        <span>Partial</span>
      </div>
      <div class="legend-item">
        <div class="legend-color room-available-1"></div>
        <span>Limited</span>
      </div>
      <div class="legend-item">
        <div class="legend-color booked-all"></div>
        <span>Fully Booked</span>
      </div>
    `:(e==="cottages"||e==="function-halls")&&(t=`
      <div class="legend-item">
        <div class="legend-color past"></div>
        <span>Past Dates</span>
      </div>
      <div class="legend-item">
        <div class="legend-color today"></div>
        <span>Today</span>
      </div>
      <div class="legend-item">
        <div class="legend-color cottage-available"></div>
        <span>Available</span>
      </div>
      <div class="legend-item">
        <div class="legend-color cottage-partial"></div>
        <span>Partially Booked</span>
      </div>
      <div class="legend-item">
        <div class="legend-color cottage-booked"></div>
        <span>Fully Booked</span>
      </div>
    `),n.innerHTML=t}async function HA(){return`
    <section class="container">
      <div class="section-head"><h2>Checkout</h2></div>
      <form class="form" onsubmit="event.preventDefault();showToast('Payment successful (demo)', 'success');location.hash='#/my-bookings'">
        <div class="form-row">
          <div style="min-width:260px"><label>Full Name</label><input class="input" required></div>
          <div style="min-width:260px"><label>Email</label><input class="input" type="email" required></div>
        </div>
        <div class="form-row">
          <div style="min-width:260px"><label>Card Number</label><input class="input" inputmode="numeric" placeholder="4242 4242 4242 4242" required></div>
          <div><label>Expiry</label><input class="input" placeholder="MM/YY" required></div>
          <div><label>CVC</label><input class="input" placeholder="CVC" required></div>
        </div>
        <div style="margin-top:12px"><button class="btn primary" type="submit">Pay Now</button></div>
      </form>
    </section>`}async function jA(){return`
    <div class="about-page-spacer"></div>
    <section class="about-hero">
      <div class="container">
        <h1>About Kina Resort</h1>
        <p class="about-subtitle">Experience tropical paradise with modern comfort</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Our Story</h2>
        <p>Nestled along the pristine shores of the Island Province, Kina Resort has been welcoming guests to experience the perfect blend of tropical serenity and modern comfort since our founding. We believe that every guest deserves an authentic island experience that rejuvenates the soul while providing all the conveniences of contemporary living.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>What you can expect at Kina Resort</h2>
        
        <div class="about-features">
          <div class="feature-item">
            <h3>🏊 Pool Access</h3>
            <p>Relax and refresh in our spacious pool with long slide</p>
          </div>
          <div class="feature-item">
            <h3>🏠 Garden View Cottages</h3>
            <p>Modern accommodations surrounded by tropical greenery</p>
          </div>
          <div class="feature-item">
            <h3>🌴 Tropical Gardens</h3>
            <p>Lush native palms and tropical vegetation throughout</p>
          </div>
          <div class="feature-item">
            <h3>🎉 Function Halls</h3>
            <p>Perfect venues for events and celebrations up to 100 guests</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Guest Experience</h2>
        <p>We believe that exceptional hospitality is about creating moments that matter. From the moment you arrive, our dedicated team is committed to ensuring your stay exceeds expectations.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Our Commitment to Sustainability</h2>
        <p>Kina Resort is committed to preserving the natural beauty of our island home. We implement eco-friendly practices throughout our operations and work closely with local communities to ensure sustainable tourism.</p>
      </div>
    </section>

    <section class="about-content">
      <div class="container">
        <h2>Plan Your Visit</h2>
        <p>Ready to experience the magic of Kina Resort? We're here to help you plan the perfect tropical getaway.</p>
        
        <div class="cta-buttons">
          ${Ir().isLoggedIn?'<a class="btn primary" href="#/packages">View Packages</a>':'<a class="btn primary" href="#/packages">Book Your Stay</a>'}
          <a class="btn hollow" href="#/weather">Check Weather</a>
        </div>
      </div>
    </section>

    <style>
      .about-page-spacer {
        height: 100px;
        width: 100%;
        background: transparent;
      }
      
      .about-hero {
        padding: 80px 20px 60px 20px;
        margin-top: 0;
        text-align: center;
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
        position: relative;
        overflow: hidden;
      }
      
      .about-hero::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, 
          rgba(14, 165, 233, 0.8) 0%, 
          rgba(255, 215, 0, 0.8) 50%, 
          rgba(14, 165, 233, 0.8) 100%);
        animation: shimmer 3s ease-in-out infinite;
      }
      
      @keyframes shimmer {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }

      .about-hero .container {
        max-width: 900px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
      }

      .about-hero h1 {
        font-size: clamp(42px, 7vw, 64px);
        font-weight: 800;
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.03em;
        margin: 0 0 24px 0;
        background: linear-gradient(135deg, #1a1a1a 0%, #0ea5e9 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        position: relative;
        display: inline-block;
      }

      .about-hero h1::after {
        content: '';
        position: absolute;
        bottom: -12px;
        left: 50%;
        transform: translateX(-50%);
        width: 120px;
        height: 4px;
        background: linear-gradient(90deg, #0ea5e9 0%, rgba(14, 165, 233, 0.3) 100%);
        border-radius: 2px;
      }

      .about-subtitle {
        font-size: clamp(18px, 2.5vw, 22px);
        margin: 0;
        font-family: 'Inter', sans-serif;
        color: #64748b;
        font-weight: 400;
        line-height: 1.6;
      }

      .about-content {
        padding: 60px 20px;
        margin-bottom: 0;
        background: #ffffff;
        position: relative;
        z-index: 1;
      }
      
      .about-content:nth-child(even) {
        background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
      }

      .about-content .container {
        max-width: 900px;
        margin: 0 auto;
        padding: 0;
      }

      .about-content h2 {
        font-size: clamp(28px, 4vw, 36px);
        font-weight: 700;
        font-family: 'Outfit', sans-serif;
        letter-spacing: -0.02em;
        margin: 0 0 24px 0;
        color: #1a1a1a;
        position: relative;
        display: block;
        text-align: left;
        width: 100%;
        padding-bottom: 16px;
      }

      .about-content h2::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 80px;
        height: 4px;
        background: linear-gradient(90deg, #0ea5e9 0%, rgba(14, 165, 233, 0.3) 100%);
        border-radius: 2px;
      }

      .about-content p {
        font-size: 18px;
        line-height: 1.8;
        margin: 0 0 32px 0;
        color: #475569;
        text-align: left;
        font-family: 'Inter', sans-serif;
        font-weight: 400;
      }

      .about-features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 24px;
        margin: 40px 0;
      }

      .feature-item {
        background: linear-gradient(to bottom, #ffffff 0%, #f8f9fa 100%);
        padding: 32px 24px;
        border-radius: 20px;
        border: 2px solid rgba(14, 165, 233, 0.1);
        text-align: left;
        box-shadow: 0 4px 16px rgba(14, 165, 233, 0.08), 
                    0 2px 8px rgba(0, 0, 0, 0.04);
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        position: relative;
        overflow: hidden;
      }
      
      .feature-item::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .feature-item:hover {
        transform: translateY(-6px);
        box-shadow: 0 8px 32px rgba(14, 165, 233, 0.15), 
                    0 4px 16px rgba(0, 0, 0, 0.08);
        border-color: rgba(14, 165, 233, 0.3);
      }
      
      .feature-item:hover::before {
        opacity: 1;
      }

      .feature-item h3 {
        font-size: 20px;
        font-weight: 700;
        font-family: 'Outfit', sans-serif;
        margin: 0 0 12px 0;
        color: #1a1a1a;
        letter-spacing: -0.01em;
      }

      .feature-item p {
        margin: 0;
        color: #64748b;
        font-size: 15px;
        line-height: 1.6;
        font-family: 'Inter', sans-serif;
      }

      .cta-buttons {
        display: flex;
        gap: 16px;
        justify-content: center;
        margin: 40px 0 20px 0;
        flex-wrap: wrap;
      }

      .cta-buttons .btn {
        min-width: 180px;
        padding: 16px 32px;
        font-size: 16px;
        font-weight: 600;
        font-family: 'Inter', sans-serif;
        border-radius: 12px;
        transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .cta-buttons .btn.primary {
        background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
        color: #ffffff;
        box-shadow: 0 6px 20px rgba(14, 165, 233, 0.3);
      }
      
      .cta-buttons .btn.primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 28px rgba(14, 165, 233, 0.4);
      }
      
      .cta-buttons .btn.hollow {
        background: transparent;
        border: 2px solid #0ea5e9;
        color: #0ea5e9;
      }
      
      .cta-buttons .btn.hollow:hover {
        background: rgba(14, 165, 233, 0.05);
        transform: translateY(-2px);
      }

      @media (max-width: 768px) {
        .about-page-spacer {
          height: 100px;
        }
        
        .about-hero {
          padding: 60px 15px 40px 15px;
        }

        .about-content {
          padding: 40px 15px;
        }
        
        .about-content h2 {
          font-size: clamp(24px, 5vw, 32px);
        }
        
        .about-content p {
          font-size: 16px;
          line-height: 1.7;
        }

        .about-features {
          grid-template-columns: 1fr;
          gap: 20px;
          margin: 32px 0;
        }
        
        .feature-item {
          padding: 24px 20px;
        }

        .cta-buttons {
          flex-direction: column;
          align-items: stretch;
          gap: 12px;
        }

        .cta-buttons .btn {
          width: 100%;
          max-width: 100%;
        }
      }
    </style>
  `}function zA(){return setTimeout(()=>{window.scrollTo({top:0,behavior:"smooth"})},100),`
    <style>
      .terms-hero {
        padding: 100px 20px 0px 20px;
        text-align: center;
        background: white;
        padding-block: 0 !important;
        margin: 0;
      }

      .terms-hero .container {
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
      }

      .terms-hero h1 {
        font-size: clamp(36px, 6vw, 56px);
        font-weight: 700;
        margin: 0 0 20px 0;
        color: var(--color-text);
        position: relative;
        display: inline-block;
      }

      .terms-hero h1::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 100px;
        height: 3px;
        background: linear-gradient(90deg, #ffd700, #ffed4e, #ffd700);
        border-radius: 2px;
        box-shadow: 0 2px 4px rgba(251, 191, 36, 0.3);
      }

      .terms-hero p {
        font-size: 18px;
        margin: 0;
        color: var(--color-muted);
      }

      .terms-content {
        max-width: 800px;
        margin: 0 auto 12px auto;
        padding: 0 20px;
        line-height: 1.7;
        background: #f8f9fa;
        position: relative;
        z-index: 1;
      }

      .terms-content h2 {
        color: var(--color-text);
        font-size: 24px;
        font-weight: 600;
        margin: 30px 0 15px 0;
        position: relative;
        display: block;
        text-align: left;
        width: 100%;
      }

      .terms-content h2::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 100px;
        height: 3px;
        background: #ffd700;
        border-radius: 2px;
      }

      .terms-content h3 {
        color: var(--color-text);
        font-size: 20px;
        font-weight: 600;
        margin: 25px 0 10px 0;
      }

      .terms-content p {
        margin: 0 0 20px 0;
        color: var(--color-text);
        font-size: 16px;
        text-align: left;
      }

      .terms-content ul {
        margin: 0 0 15px 20px;
        padding: 0;
      }

      .terms-content li {
        margin: 0 0 8px 0;
        color: var(--color-text);
        font-size: 16px;
      }

      .terms-content strong {
        color: var(--color-text);
        font-weight: 600;
      }

      .last-updated {
        background: white;
        padding: 20px;
        border-radius: 12px;
        margin: 30px 0;
        border: 2px solid var(--color-accent);
        box-shadow: 0 4px 12px rgba(56, 182, 255, 0.1);
        font-style: italic;
        color: #666;
        position: relative;
      }

      .last-updated::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(56, 182, 255, 0.05) 0%, rgba(44, 90, 160, 0.05) 100%);
        border-radius: 10px;
        z-index: 0;
      }

      .last-updated > * {
        position: relative;
        z-index: 1;
      }

      @media (max-width: 768px) {
        .terms-hero {
          padding: 80px 15px 0px 15px;
        }

        .terms-content {
          padding: 0 15px;
          margin: 0 auto 12px auto;
        }

        .terms-content h2 {
          font-size: 22px;
        }

        .terms-content h3 {
          font-size: 18px;
        }

        .last-updated {
          padding: 15px;
          margin: 20px 0;
        }
      }
    </style>

    <section class="terms-hero">
      <div class="container">
        <h1>Terms & Conditions</h1>
        <p>Please read these terms carefully before booking your stay at Kina Resort</p>
      </div>
    </section>

    <section class="terms-content">
      <div class="last-updated">
        <strong>Last Updated:</strong> December 2024
      </div>

      <h2>1. Resort Booking Agreement</h2>
      <p>By making a reservation at Kina Resort, you accept and agree to be bound by these terms and conditions. These terms govern your stay at our tropical paradise resort located in Barangay Coastline, Island Province, Philippines.</p>

      <h2>2. Resort Services and Amenities</h2>
      <p>Kina Resort offers luxury accommodations, dining services, recreational activities, and resort amenities. All services are subject to availability and seasonal variations. We reserve the right to modify or discontinue services with reasonable notice.</p>
      
      <h3>2.1 Accommodation Services</h3>
      <p>Our resort features luxury cottages, ocean-view rooms, and premium suites. All accommodations include daily housekeeping, resort amenities, and access to resort facilities.</p>
      
      <h3>2.2 Dining and Culinary Services</h3>
      <p>We offer fine dining experiences, beachside dining, and room service. Special dietary requirements can be accommodated with advance notice.</p>

      <h2>3. Reservations and Payment</h2>
      <h3>3.1 Booking Process</h3>
      <p>All reservations are subject to availability and confirmation. A valid credit card is required to secure your booking. We reserve the right to refuse service to anyone for any reason at any time.</p>
      
      <h3>3.2 Payment Terms</h3>
      <p>Full payment is required at the time of booking. We accept major credit cards, bank transfers, and other approved payment methods. All prices are in Philippine Peso (PHP) and include applicable taxes.</p>
      
      <h3>3.3 Cancellation and Refund Policy</h3>
      <p>Cancellations made 7 days or more before arrival: Full refund. Cancellations made 3-6 days before arrival: 50% refund. Cancellations made less than 3 days before arrival: No refund. No-shows will be charged the full amount.</p>

      <h2>4. Guest Responsibilities and Resort Policies</h2>
      <p>Guests are responsible for:</p>
      <ul>
        <li>Providing accurate information during booking and check-in</li>
        <li>Following resort policies, safety guidelines, and local regulations</li>
        <li>Respecting other guests, staff, and resort property</li>
        <li>Reporting any damages, safety concerns, or issues immediately</li>
        <li>Maintaining appropriate behavior throughout their stay</li>
        <li>Complying with dress codes in dining areas and common spaces</li>
      </ul>

      <h2>5. Resort Safety and Security</h2>
      <p>Guest safety is our priority. We maintain 24/7 security services and emergency procedures. Guests must follow all safety instructions, especially during water activities and resort excursions. Children must be supervised at all times.</p>

      <h2>6. Privacy and Data Protection</h2>
      <p>We collect and process your personal information in accordance with Philippine data protection laws. Your information is used for reservation management, service delivery, and communication purposes. We do not share your information with third parties without consent.</p>

      <h2>7. Resort Liability and Limitations</h2>
      <p>Kina Resort is not liable for personal injuries, lost or stolen property, or damages resulting from guest negligence, weather conditions, or circumstances beyond our control. We recommend travel insurance for all guests.</p>

      <h2>8. Environmental and Sustainability</h2>
      <p>We are committed to environmental conservation and sustainable tourism. Guests are expected to respect our eco-friendly policies, including proper waste disposal, water conservation, and protection of marine life and coral reefs.</p>

      <h2>9. Force Majeure</h2>
      <p>Kina Resort is not liable for cancellations or service interruptions due to natural disasters, government restrictions, pandemics, or other force majeure events. In such cases, we will work with guests to reschedule or provide appropriate alternatives.</p>

      <h2>10. Governing Law and Disputes</h2>
      <p>These terms are governed by Philippine law. Any disputes will be resolved through local courts in the Philippines. We encourage amicable resolution of any concerns through direct communication with resort management.</p>

      <h2>11. Changes to Terms</h2>
      <p>We reserve the right to modify these terms at any time. Significant changes will be communicated to guests with advance notice. Continued use of our services constitutes acceptance of updated terms.</p>

      <h2>12. Contact Information</h2>
      <p>For questions about these Terms and Conditions or resort services, please contact us:</p>
      <ul>
        <li><strong>Email:</strong> book@kinaresort.ph</li>
        <li><strong>Phone:</strong> +63 900 111 2222</li>
        <li><strong>Address:</strong> Barangay Coastline, Island Province, Philippines</li>
        <li><strong>Resort Hours:</strong> Open daily, 8:00 AM - 10:00 PM</li>
      </ul>

      <div class="last-updated">
        <p><strong>Important Note:</strong> These terms and conditions are subject to change without notice. Please review them periodically for any updates. By booking with Kina Resort, you acknowledge that you have read, understood, and agree to these terms.</p>
      </div>
    </section>
  `}let xt=null;function GA(){if(typeof Lenis>"u")return console.warn("Lenis library not loaded. Smooth scrolling disabled."),null;xt&&xt.destroy(),xt=new Lenis({duration:1.2,easing:e=>Math.min(1,1.001-Math.pow(2,-10*e)),orientation:"vertical",gestureOrientation:"vertical",smoothWheel:!0,wheelMultiplier:1,touchMultiplier:2,infinite:!1});function n(e){xt.raf(e),requestAnimationFrame(n)}return requestAnimationFrame(n),document.documentElement.classList.add("lenis","lenis-smooth"),window.lenisInstance=xt,xt}function WA(){xt&&(xt.destroy(),xt=null,window.lenisInstance=null,document.documentElement.classList.remove("lenis","lenis-smooth"))}function KA(n,e={}){if(!xt){console.warn("Lenis not initialized. Using native scroll."),n instanceof HTMLElement&&n.scrollIntoView({behavior:"smooth"});return}xt.scrollTo(n,e)}function YA(){KA(0)}function Bs(n,e={}){const t=document.querySelectorAll(n);if(t.length===0)return null;const{threshold:o=.1,rootMargin:i="0px 0px -10% 0px",triggerOnce:s=!0,animationClass:r="is-visible"}=e,l=new IntersectionObserver(c=>{c.forEach(d=>{d.isIntersecting?(d.target.classList.add(r),s&&l.unobserve(d.target)):s||d.target.classList.remove(r)})},{threshold:o,rootMargin:i});return t.forEach(c=>{c.classList.add("scroll-animate"),l.observe(c)}),l}function QA(){const n={};return n.galleryFeatures=Bs("#section-gallery .feature",{threshold:.15,rootMargin:"0px 0px -10% 0px",triggerOnce:!0}),n.videoSection=Bs("#section-video",{threshold:.1,rootMargin:"0px 0px -5% 0px",triggerOnce:!0}),n.weatherSection=Bs("#section-weather",{threshold:.1,rootMargin:"0px 0px -5% 0px",triggerOnce:!0}),n.ctaSection=Bs("#section-cta",{threshold:.1,rootMargin:"0px 0px -5% 0px",triggerOnce:!0}),n}function Ly(n){n&&Object.values(n).forEach(e=>{e&&typeof e.disconnect=="function"&&e.disconnect()})}function Ya(){if(!("IntersectionObserver"in window)){document.querySelectorAll("img[data-src]").forEach(o=>{o.dataset.src&&(o.src=o.dataset.src,o.classList.add("loaded"))});return}const n=new IntersectionObserver((t,o)=>{t.forEach(i=>{if(i.isIntersecting){const s=i.target;if(s.dataset.src){s.style.opacity="0";const r=new Image;r.onload=()=>{s.src=s.dataset.src,s.classList.add("loaded"),s.style.opacity="1",s.removeAttribute("data-src")},r.onerror=()=>{console.warn("Failed to load image:",s.dataset.src),s.style.opacity="1",s.classList.add("loaded")},r.src=s.dataset.src}o.unobserve(s)}})},{rootMargin:"50px",threshold:.01});document.querySelectorAll("img[data-src]").forEach(t=>{n.observe(t)})}function XA(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ya):Ya(),new MutationObserver(()=>{Ya()}).observe(document.body,{childList:!0,subtree:!0})}const at={API_KEY:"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",MODEL:"openai/gpt-4o-mini",API_ENDPOINT:"https://openrouter.ai/api/v1/chat/completions",SYSTEM_PROMPT:`You are Kina Resort's AI assistant located in Island Province, Philippines. You help guests with resort information, bookings, and inquiries.

WEBSITE SNAPSHOT (authoritative current info):
- Navigation: Packages, My Bookings, Weather, About, Login
- Location: Barangay Coastline, Island Province, Philippines
- Contact: book@kinaresort.ph | +63 900 111 2222
- Resort Hours: Open daily, 8:00 AM – 10:00 PM
- Pool Hours: Mon–Fri 6:00 AM–10:00 PM, Sat 6:00 AM–6:00 PM
- Highlights: Pool with long slide, tropical gardens, pool playground
- Promos: 10% off for groups of 4+ (and children)
- Entrance Fees: Adult (₱70 AM / ₱120 PM), Kids (₱60 AM / ₱100 PM), 1 year old FREE, Height-based pricing available
- Rooms (site highlight): Standard Room only — ₱1,500/night, up to 4 guests; 4 identical rooms total; modern amenities and garden views
- Function Halls (site highlight): Events up to ~100 guests, day rates ₱10,000–₱15,000
- Cottages (site highlight): Standard, Garden, Family (example prices visible in UI: ₱7,500–₱10,200/day)
- Day Pass: ₱1,200 (pool + facilities), shown in Packages
- Dining: Options presented in UI (seafood/menus); pricing guidance may vary by package
- Special: Group discounts and event rates shown across hero & packages
- Weather Page: Real weather summary + 7-day view; calendar filters for Rooms/Cottages/Function Halls

Answer strictly using these facts when relevant. For weather/date recommendations, prefer the live forecast context provided at runtime. Do not invent unavailable details.

ACCOMMODATIONS & PRICING:
- ROOMS: Standard Room only — ₱1,500/night, up to 4 guests, 4 identical rooms available
- COTTAGES (day use only): Standard Cottage, Open Cottage, Family Cottage (example day rates visible on site UI)
- FUNCTION HALLS: ₱10,000+ per day; Grand Function Hall and Intimate Function Hall (example capacities ~100)

ENTRANCE FEES (pool access):
- Adults: Morning ₱70, Night ₱120
- Kids: Morning ₱60, Night ₱100, 1 year old FREE
- Height-based pricing available

DINING OPTIONS:
- Breakfast: ₱800/person
- Lunch Special: ₱1,200/person
- Dinner Experience: ₱1,800/person
- All-Day Dining: ₱2,500/person

ACTIVITIES:
- Water Sports Package: ₱1,500/person
- Island Tour: ₱2,000/person
- Spa Treatment: ₱1,800/person

AMENITIES:
- Pool with 15-meter water slide and pool playground
- Tropical gardens
- Air-conditioned rooms with private bathrooms
- Modern resort facilities

OPERATING HOURS:
- Pool: Monday-Friday 6:00 AM-10:00 PM, Saturday 6:00 AM-6:00 PM
- Closed on Sundays

SPECIAL OFFERS:
- 10% discount for groups of 4+ guests and children
- Extra function hall chairs/tables: ₱70

Be friendly, helpful, and professional. Keep responses concise and accurate. Direct guests to our booking system for reservations.`,MAX_TOKENS:500,TEMPERATURE:.7,MAX_HISTORY:10},Yn={hello:"Hello! Welcome to Kina Resort in Island Province, Philippines. How can I help you today?",booking:"I can help you with bookings! We offer Standard Room only (₱1,500/night, up to 4 guests, 4 rooms total), cottages (day use), and function halls (₱10,000+ per day). Entrance fees start from ₱70. What would you like to book?",weather:"The weather at Kina Resort is typically tropical and sunny. You can check our weather page for current conditions and forecasts.",amenities:"We have a pool with 15-meter water slide, pool playground, tropical gardens, air-conditioned rooms, dining options, and water sports. What would you like to know more about?",pricing:"Rooms: ₱1,500/night. Cottages: ₱300-₱500/day. Entrance: Adult ₱70-₱120, Kids ₱60-₱100. Function halls: ₱10,000+. Dining: ₱800-₱2,500/person. We offer 10% off for groups of 4+ guests!",contact:"You can reach us through our website or visit our resort. We're located in Island Province, Philippines. Pool hours: Mon-Fri 6AM-10PM, Sat 6AM-6PM, Closed Sundays.",default:"I'm here to help with your Kina Resort inquiries. Ask me about accommodations, pricing, amenities, operating hours, or bookings!"};function Kc(){const n=at.API_KEY.startsWith("sk-or-v1-"),e=at.API_ENDPOINT.includes("openrouter.ai");return localStorage.getItem("DEBUG_AI")==="true"&&(console.log("API Configuration Check:"),console.log("- API_KEY:","Present"),console.log("- API_ENDPOINT:",at.API_ENDPOINT),console.log("- Has valid key:",n),console.log("- Has valid endpoint:",e),console.log("- Final result:",n&&e)),n&&e}function Wh(n){const e=n.toLowerCase();return e.includes("hello")||e.includes("hi")?Yn.hello:e.includes("book")||e.includes("reservation")?Yn.booking:e.includes("weather")?Yn.weather:e.includes("amenities")||e.includes("facilities")?Yn.amenities:e.includes("price")||e.includes("cost")?Yn.pricing:e.includes("contact")||e.includes("reach")?Yn.contact:Yn.default}let Fi=!1,Qn=[],Qa=!1;function Oy(){console.log("Opening AI chat...");const n=document.getElementById("ai-chat-popup"),e=document.getElementById("resort-ai"),t=document.getElementById("ai-notification"),o=document.getElementById("ai-chat-messages");if(n){console.log("Chat popup found, showing..."),n.style.display="flex",setTimeout(()=>{n.classList.add("show"),console.log("Chat popup should be visible now")},10),Fi=!0,e&&e.classList.add("hidden"),t&&(t.style.display="none");const i=o?Array.from(o.children).some(s=>s.classList.contains("user-message-group")):!1;setTimeout(()=>{o&&!i&&t2()},300)}else console.error("Chat popup element not found!")}function Tr(){console.log("Closing AI chat...");const n=document.getElementById("ai-chat-popup"),e=document.getElementById("resort-ai");n?(n.classList.remove("show"),setTimeout(()=>{n.style.display="none",console.log("Chat popup hidden")},300),Fi=!1,e&&e.classList.remove("hidden")):console.error("Chat popup element not found for closing!")}function JA(n){n.key==="Enter"&&!n.shiftKey&&(n.preventDefault(),Yc())}function By(){const n=document.getElementById("ai-chat-input");if(n&&n.tagName==="TEXTAREA"){n.style.height="auto";const e=120,t=Math.min(n.scrollHeight,e);n.style.height=t+"px",n.style.overflowY=n.scrollHeight>e?"auto":"hidden"}}function Kh(n){const e=document.getElementById("ai-chat-input"),t=document.querySelector(".ai-chat-send");e&&(e.disabled=!n,e.tagName==="TEXTAREA"&&(e.style.opacity=n?"1":"0.6",e.style.cursor=n?"text":"not-allowed")),t&&(t.disabled=!n,t.style.opacity=n?"1":"0.6",t.style.cursor=n?"pointer":"not-allowed")}async function Yc(){if(console.log("sendAIMessage called"),Qa){console.log("AI is already generating a response, ignoring new message");return}const n=document.getElementById("ai-chat-input"),e=document.getElementById("ai-chat-messages");if(!n||!e){console.error("Input or messages container not found");return}const t=n.value.trim();if(!t){console.log("No message to send");return}console.log("Sending message:",t),Qa=!0,Kh(!1),n.value="",n.tagName==="TEXTAREA"&&By(),Xa(t,"user");const o=e2();try{console.log("Calling getAIResponse...");const i=await o2(t);console.log("AI Response received:",i),Yh(o),Xa(i,"ai")}catch(i){console.error("AI Chat Error:",i),Yh(o),Xa("Sorry, there was an error. Please try again.","ai")}finally{Qa=!1,Kh(!0);const i=document.getElementById("ai-chat-input");i&&!i.disabled&&i.focus()}}function Xa(n,e){const t=document.getElementById("ai-chat-messages");if(!t)return;const o=document.createElement("div");o.className=`message-group ${e==="user"?"user-message-group":"ai-message-group"}`;const i=e==="user"?"👤":"🤖",s=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),r=e==="user"?"":`
    <div class="message-avatar">
      <div class="avatar-img">${i}</div>
    </div>`,l=e==="ai"?ZA(n):n.replace(/\n/g,"<br>");o.innerHTML=`
    ${r}
    <div class="message-bubble ${e==="user"?"user-message-bubble":"ai-message-bubble"}">
      <div class="message-text">
        ${l}
      </div>
      <div class="message-time">${s}</div>
    </div>`,t.appendChild(o),t.scrollTop=t.scrollHeight}function ZA(n){if(!n)return"";const e=n.split(`
`),t=[];let o=!1,i=null,s=[],r=!1,l=[];function c(){s.length>0&&(t.push(`<ul>${s.join("")}</ul>`),s=[],o=!1,i=null)}function d(){l.length>0&&(t.push(`<pre><code>${l.join(`
`)}</code></pre>`),l=[],r=!1)}function u(m){if(!m||typeof m!="string")return"";let v=m.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");const E=[];return v=v.replace(/`([^`]+)`/g,(k,x)=>{const P=`__CODE_${E.length}__`;return E.push(`<code>${x}</code>`),P}),v=v.replace(/\*\*\*([^*]+?)\*\*\*/g,"<strong><em>$1</em></strong>"),v=v.replace(/___([^_]+?)___/g,"<strong><em>$1</em></strong>"),v=v.replace(/\*\*([^*]+?)\*\*/g,"<strong>$1</strong>"),v=v.replace(/__([^_]+?)__/g,"<strong>$1</strong>"),v=v.replace(/~~([^~]+?)~~/g,"<del>$1</del>"),v=v.replace(/\+\+([^+]+?)\+\+/g,"<u>$1</u>"),v=v.replace(/\*([^*\n<]+?)\*/g,(k,x)=>k.includes("**")||k.includes("<strong>")||k.includes("<em>")||k.includes("<code>")||k.includes("<del>")||k.includes("<u>")?k:"<em>"+x+"</em>"),v=v.replace(/_([^_\n<]+?)_/g,(k,x)=>k.includes("__")||k.includes("<strong>")||k.includes("<em>")||k.includes("<code>")||k.includes("<del>")||k.includes("<u>")?k:"<em>"+x+"</em>"),E.forEach((k,x)=>{v=v.replace(`__CODE_${x}__`,k)}),v}for(let m=0;m<e.length;m++){const v=e[m];if(v.trim().startsWith("```")){r?d():(c(),r=!0);continue}if(r){l.push(v);continue}const E=v.trim();if(E===""){c(),d();continue}const k=E.match(/^(\d+)\.\s+(.+)$/);if(k){(!o||i!=="ul")&&(c(),o=!0,i="ul");const O=u(k[2]);s.push(`<li>${O}</li>`);continue}const x=E.match(/^[-•*]\s+(.+)$/);if(x){(!o||i!=="ul")&&(c(),o=!0,i="ul");const O=u(x[1]);s.push(`<li>${O}</li>`);continue}c();const P=u(E);t.push(`<p>${P}</p>`)}if(c(),d(),t.length===0)return"<p></p>";let g=t.join("");return g=g.replace(/(<\/p>)(<[uo]l>)/g,"$1$2"),g=g.replace(/(<\/[uo]l>)(<p>)/g,"$1$2"),g=g.replace(/([^<])\*\*\s*$/gm,"$1"),g=g.replace(/([^<])__\s*$/gm,"$1"),g=g.replace(/([^<*])\*\s*$/gm,"$1"),g=g.replace(/([^<_])_\s*$/gm,"$1"),g}function e2(){const n=document.getElementById("ai-chat-messages");if(!n)return null;const e="typing-"+Date.now(),t=document.createElement("div");return t.id=e,t.className="message-group ai-message-group typing-indicator",t.innerHTML=`
    <div class="message-avatar">
      <div class="avatar-img">🤖</div>
    </div>
    <div class="message-bubble ai-message-bubble">
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>`,n.appendChild(t),n.scrollTop=n.scrollHeight,e}function Yh(n){if(!n)return;const e=document.getElementById(n);e&&e.remove()}function t2(){const n=document.getElementById("ai-chat-messages");if(!n)return;n2();const e=document.createElement("div");e.id="ai-suggested-questions",e.className="ai-suggested-questions";const t=["What rooms are available and how much?","Can you recommend the best days to visit this week?","What are the pool hours and entrance fees?","Do you have function halls and rates?","How do I book cottages for a specific date?"];e.innerHTML=`
    <div class="suggested-questions-list">
      ${t.map(i=>`
        <button class="suggested-question-button" data-question="${i.replace(/"/g,"&quot;")}">${i}</button>
      `).join("")}
    </div>
  `,e.querySelectorAll(".suggested-question-button").forEach(i=>{i.addEventListener("click",function(){const s=this.getAttribute("data-question"),r=document.getElementById("ai-chat-input");r&&(r.value=s,r.tagName==="TEXTAREA"&&By(),Yc())})}),n.appendChild(e),n.scrollTop=n.scrollHeight}function n2(){const n=document.getElementById("ai-suggested-questions");n&&n.remove()}async function o2(n){if(console.log("Getting AI response for:",n),!Kc())return console.log("API not configured, using mock response"),Wh(n);Qn.push({role:"user",content:n}),Qn.length>at.MAX_HISTORY*2&&(Qn=Qn.slice(-20));try{console.log("Sending request to OpenRouter API...");let e="";try{const l=await Ar();if(l&&Array.isArray(l.nextDays)&&l.nextDays.length){const d=new Date,u=new Date(d.getTime()+d.getTimezoneOffset()*6e4+8*36e5),g=u.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}),m=l.nextDays.slice(0,5).map((v,E)=>{let k;if(v.fullDate){const[V,$,A]=v.fullDate.split("-").map(Number);k=new Date(Date.UTC(V,$-1,A)+8*36e5)}else k=new Date(u.getTime()+E*864e5),k.setHours(0,0,0,0);const x=E===0?`Today, ${k.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}`:E===1?`Tomorrow, ${k.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}`:k.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}),P=v.condition||v.c||"Clear",O=v.t??v.temp??"--",B=v.humidity!=null?`, humidity ${v.humidity}%`:"",j=v.icon?` ${v.icon}`:"";return`- ${x}: ${P}, ${O}°C${B}${j}`}).join(`
`);e=`

CURRENT DATE AND WEATHER FORECAST (UTC+8)
Current Date: ${g}

5-Day Forecast:
${m}

Use ONLY these dates when recommending best days to visit. Do not invent or calculate dates.`}}catch{}const o=[{role:"system",content:at.SYSTEM_PROMPT+e},...Qn],i=await i2(at.API_ENDPOINT,{method:"POST",headers:{Authorization:`Bearer ${at.API_KEY}`,"Content-Type":"application/json","HTTP-Referer":window.location.origin,"X-Title":"Kina Resort AI Assistant"},body:JSON.stringify({model:at.MODEL,messages:o,max_tokens:at.MAX_TOKENS,temperature:at.TEMPERATURE})},{timeoutMs:15e3,retries:2,backoffMs:800});if(console.log("API response status:",i.status),!i.ok){const l=await i.text();throw new Error(`API error: ${i.status} - ${l}`)}const s=await i.json();console.log("API response data:",s);const r=s.choices?.[0]?.message?.content?.trim()||"No response received.";return Qn.push({role:"assistant",content:r}),r}catch(e){console.error("AI API Error:",e),Qn.pop();const t=e&&e.message?String(e.message):"";if(t.includes("401")||t.toLowerCase().includes("unauthorized")||t.toLowerCase().includes("user not found"))try{return Wh(n)}catch{}return`Sorry, there was an error processing your request: ${e.message}. Please try again.`}}async function i2(n,e,{timeoutMs:t=15e3,retries:o=2,backoffMs:i=800}={}){for(let s=0;s<=o;s++){const r=new AbortController,l=setTimeout(()=>r.abort(),t);try{const c=await fetch(n,{...e,signal:r.signal});return clearTimeout(l),c}catch(c){clearTimeout(l);const d=s===o,u=c&&c.name==="AbortError",g=c&&(c.message==="Failed to fetch"||c.name==="TypeError");if(d||!u&&!g)throw c;await new Promise(m=>setTimeout(m,i*Math.pow(2,s)))}}}function $y(){localStorage.getItem("DEBUG_AI")==="true"&&(console.log("Initializing AI chat..."),console.log("AI_CONFIG:",at),console.log("isAPIConfigured():",Kc()));const n=document.getElementById("resort-ai");n?(localStorage.getItem("DEBUG_AI")==="true"&&console.log("AI button found, adding click handler"),n.removeAttribute("onclick"),n.addEventListener("click",function(o){o.preventDefault(),o.stopPropagation(),console.log("AI button clicked, isAIChatOpen:",Fi),Fi?Tr():Oy()})):console.error("AI button not found!");const e=document.getElementById("ai-chat-popup");e&&e.addEventListener("click",function(o){o.stopPropagation()}),document.addEventListener("click",function(o){Fi&&e&&!e.contains(o.target)&&!n.contains(o.target)&&Tr()});const t=document.getElementById("ai-chat-messages");if(t&&e){let o=0,i=!1;const s=c=>{c.button===1&&(c.preventDefault(),i=!0,o=c.clientY)},r=c=>{if(i&&c.buttons===4){c.preventDefault();const d=o-c.clientY;t.scrollTop+=d*2,o=c.clientY}},l=c=>{c.button===1&&(i=!1)};t.addEventListener("mousedown",s),e.addEventListener("mousedown",s),document.addEventListener("mousemove",r),document.addEventListener("mouseup",l)}}async function s2(){if(!Kc()){console.log("API not configured, skipping test");return}try{console.log("Testing API connection...");const n=await fetch(at.API_ENDPOINT,{method:"POST",headers:{Authorization:`Bearer ${at.API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:at.MODEL,messages:[{role:"system",content:at.SYSTEM_PROMPT},{role:"user",content:"Hello, this is a test."}]})});if(console.log("Test response status:",n.status),n.ok){const e=await n.json();console.log("✅ API connection successful!",e)}else{const e=await n.text();console.log("❌ API connection failed:",n.status,e)}}catch(n){console.log("❌ API connection error:",n.message)}}document.addEventListener("DOMContentLoaded",$y);setTimeout($y,100);setTimeout(s2,500);function r2(){console.log("Minimizing AI chat..."),Tr()}window.openAIChat=Oy;window.closeAIChat=Tr;window.minimizeAIChat=r2;window.handleAIChatKeypress=JA;window.sendAIMessage=Yc;let Ll=null,xo=null;const a2={"/":og,"/packages":gA,"/my-bookings":CA,"/dashboard":EA,"/admin":IA,"/auth":xy,"/register":Ry,"/forgot-password":Py,"/weather":qA,"/checkout":HA,"/about":jA,"/terms":zA};async function l2(){return new Promise(async n=>{if(window.kinaAuth&&window.kinaAuth.isLoggedIn()){n();return}const{auth:e}=await H(async()=>{const{auth:s}=await Promise.resolve().then(()=>jt);return{auth:s}},void 0),t=setTimeout(()=>{console.warn("Auth initialization timeout - proceeding anyway"),n()},3e3);if(!e||e._error){clearTimeout(t),n();return}const{onAuthStateChanged:o}=await H(async()=>{const{onAuthStateChanged:s}=await Promise.resolve().then(()=>XE);return{onAuthStateChanged:s}},void 0),i=o(e,s=>{clearTimeout(t),i(),setTimeout(()=>{n()},150)})})}async function c2(){try{const{auth:n}=await H(async()=>{const{auth:g}=await Promise.resolve().then(()=>jt);return{auth:g}},void 0),e=n.currentUser;if(!e)return;const t=window.kinaAuth?.getCurrentUser();if(t){const g=t.userType==="admin"||t.role==="admin",v=(location.hash.replace("#","")||"/").split("?")[0];if(g&&v!=="/admin"&&!v.startsWith("/auth")){location.hash="#/admin",await new Promise(E=>setTimeout(E,50));return}}const{getDoc:o,doc:i}=await H(async()=>{const{getDoc:g,doc:m}=await Promise.resolve().then(()=>co);return{getDoc:g,doc:m}},void 0),{db:s}=await H(async()=>{const{db:g}=await Promise.resolve().then(()=>jt);return{db:g}},void 0),r=await o(i(s,"users",e.uid));if(!r.exists())return;const l=r.data(),c=l?.userType==="admin"||l?.role==="admin",u=(location.hash.replace("#","")||"/").split("?")[0];if(c&&u!=="/admin"&&!u.startsWith("/auth")){location.hash="#/admin",await new Promise(g=>setTimeout(g,50));return}if(!c&&u==="/admin"){location.hash="#/packages",await new Promise(g=>setTimeout(g,50));return}}catch(n){console.error("Error handling initial auth redirect:",n)}}function d2(){const n=window.kinaAuth?.getCurrentUser(),e=n?.userType==="admin"||n?.role==="admin";document.querySelectorAll(".admin-only").forEach(i=>{i.style.display=e?"block":"none",i.hidden=!e}),document.querySelectorAll("[data-admin-only]").forEach(i=>{i.style.display=e?"block":"none"})}async function Qh(){const e=(location.hash.replace("#","")||"/").split("?")[0];if(window.scrollTo({top:0,behavior:"smooth"}),xo&&(Ly(xo),xo=null),e==="/auth"){const r=await xy(),l=document.createElement("div");l.innerHTML=r;const c=l.firstElementChild;document.body.appendChild(c);return}if(e==="/register"){const r=await Ry(),l=document.createElement("div");l.innerHTML=r;const c=l.firstElementChild;document.body.appendChild(c);return}if(e==="/forgot-password"){const r=await Py(),l=document.createElement("div");l.innerHTML=r;const c=l.firstElementChild;document.body.appendChild(c);return}if(["/admin","/dashboard","/my-bookings"].includes(e)){await new Promise(g=>setTimeout(g,50));const{auth:r}=await H(async()=>{const{auth:g}=await Promise.resolve().then(()=>jt);return{auth:g}},void 0),l=r.currentUser,c=window.kinaAuth?.getCurrentUser();if(!(l!==null||c!==null)){W("Please log in to access this page","info"),location.hash=`#/auth?return=${encodeURIComponent(e)}`;return}const u=c||l;if(e==="/admin")try{const{getDoc:g,doc:m}=await H(async()=>{const{getDoc:O,doc:B}=await Promise.resolve().then(()=>co);return{getDoc:O,doc:B}},void 0),{db:v}=await H(async()=>{const{db:O}=await Promise.resolve().then(()=>jt);return{db:O}},void 0),E=u?.uid||l?.uid;if(!E){W("User profile not found","error"),location.hash="#/packages";return}const k=await g(m(v,"users",E));if(!k.exists()){W("User profile not found","error"),location.hash="#/packages";return}const x=k.data();if(!(x?.userType==="admin"||x?.role==="admin")){W("Access denied. Admin privileges required.","error"),location.hash="#/packages";return}}catch(g){console.error("Error checking admin status:",g),W("Error verifying access. Please try again.","error"),location.hash="#/packages";return}}const i=a2[e]||(()=>{const r=document.createElement("section");return r.className="container",r.innerHTML="<h2>Not Found</h2>",r}),s=document.getElementById("main");zd(!0);try{const r=await i();typeof r=="string"?s.innerHTML=r:r instanceof Node?(s.innerHTML="",s.appendChild(r)):s.innerHTML="",(e==="/"||e==="")&&setTimeout(()=>{xo=QA()},100),e==="/packages"&&setTimeout(()=>{fA()},100),e==="/weather"&&setTimeout(()=>{window.initCalendarPage&&window.initCalendarPage()},100)}catch(r){console.error(r),W("Something went wrong loading this page.","error"),s.innerHTML='<section class="container"><h2>Error</h2><p>Please try again.</p></section>'}finally{zd(!1),d2(),window.kinaAuth&&(window.kinaAuth.isLoggedIn()?window.kinaAuth.updateHeaderForLoggedInUser():window.kinaAuth.updateHeaderForLoggedOut()),setTimeout(()=>{document.querySelector(".nav")&&window.detectBackgroundColor&&window.detectBackgroundColor()},100)}}function Xh(){XA(),hv();const n=document.getElementById("site-header"),e=document.querySelector(".nav");function t(){if(!e)return;if((location.hash.replace("#","")||"/").split("?")[0]==="/admin"){e.classList.remove("on-white-background");return}const l=window.pageYOffset||window.scrollTop;if(l<10){e.classList.remove("on-white-background");return}const c=document.querySelector("#section-promo-hero, .promo-hero-section, .hero"),d=c?c.offsetHeight:0,u=l>d*.7,g=["#section-weather-video","#section-gallery","#section-pool","#section-cta",".white-section"];let m=!1;g.forEach(v=>{const E=document.querySelector(v);if(E){const k=E.getBoundingClientRect(),x=e.getBoundingClientRect().bottom;k.top<=x+50&&k.bottom>=0&&(m=!0)}}),m||u?e.classList.add("on-white-background"):e.classList.remove("on-white-background")}window.addEventListener("scroll",()=>{window.pageYOffset>50?n?.classList.add("scrolled"):n?.classList.remove("scrolled"),t()},{passive:!0}),t(),window.getAuthState=Ir,window.showToast=W,Ll=GA(),document.querySelector(".nav-toggle")?.addEventListener("click",()=>{const i=document.getElementById("primary-menu"),s=document.querySelector(".nav-toggle"),r=i.classList.toggle("open");s.setAttribute("aria-expanded",String(r)),r?s.textContent="×":s.textContent="☰"}),document.addEventListener("click",i=>{const s=document.getElementById("primary-menu"),r=document.querySelector(".nav-toggle");s&&r&&!r.contains(i.target)&&!s.contains(i.target)&&(s.classList.remove("open"),r.setAttribute("aria-expanded","false"),r.textContent="☰")}),document.getElementById("primary-menu")?.addEventListener("click",i=>{if(i.target.tagName==="A"){const s=document.getElementById("primary-menu"),r=document.querySelector(".nav-toggle");s.classList.remove("open"),r.setAttribute("aria-expanded","false"),r.textContent="☰"}}),document.addEventListener("click",i=>{i.target.tagName==="A"&&i.target.getAttribute("href")?.startsWith("#")&&setTimeout(()=>{window.scrollTo({top:0,behavior:"smooth"})},50)}),l2().then(async()=>{await c2(),window.addEventListener("hashchange",Qh),Qh()});const o=document.getElementById("back-to-top");if(o){const i=()=>{const s=window.scrollY||document.documentElement.scrollTop;o.hidden=s<320};window.addEventListener("scroll",i,{passive:!0}),i()}o&&o.addEventListener("click",()=>{Ll?YA():window.scrollTo({top:0,behavior:"smooth"})}),h2(),u2()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Xh):Xh();window.addEventListener("beforeunload",()=>{Ll&&WA(),xo&&Ly(xo)});function u2(){const n=Array.from(document.querySelectorAll("main > section")),e=new IntersectionObserver((t,o)=>{t.forEach(i=>{i.isIntersecting&&(i.target.classList.add("is-visible"),o.unobserve(i.target))})},{rootMargin:"0px 0px -5% 0px",threshold:.1});n.forEach(t=>{t.classList.add("lazy-in"),e.observe(t)})}function h2(){let n,e=!1;function t(){const l=document.getElementById("ai-notification");l&&!e&&(l.style.display="block",e=!0,setTimeout(()=>{o()},5e3))}function o(){const l=document.getElementById("ai-notification");l&&(l.style.display="none",e=!1)}window.closeAINotification=o;function i(){n=setInterval(()=>{t()},6e4)}setTimeout(()=>{t(),i()},2e3);let s;function r(){clearTimeout(s),s=setTimeout(()=>{n&&(clearInterval(n),i())},3e4)}["mousedown","mousemove","keypress","scroll","touchstart"].forEach(l=>{document.addEventListener(l,r,!0)})}export{H as _,yo as a,WC as b,Yr as c,Ve as d,f2 as e,tt as f,Ec as g,Yi as h,co as i,AI as j,jt as k,Rm as o,kc as q,W as s,Tc as u};
//# sourceMappingURL=index-B37-VSpT.js.map
