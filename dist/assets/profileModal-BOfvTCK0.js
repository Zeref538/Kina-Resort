const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-B37-VSpT.js","assets/index-_yckDV5v.css"])))=>i.map(i=>d[i]);
import{_ as c}from"./index-B37-VSpT.js";async function f(t){try{if(!t||!t.id)return t;const{getDoc:i,doc:a}=await c(async()=>{const{getDoc:s,doc:r}=await import("./index-B37-VSpT.js").then(m=>m.i);return{getDoc:s,doc:r}},__vite__mapDeps([0,1])),{db:e}=await c(async()=>{const{db:s}=await import("./index-B37-VSpT.js").then(r=>r.k);return{db:s}},__vite__mapDeps([0,1]));if(!e||e._error)return console.warn("[ProfileData] Firestore not available, using auth user data only"),t;const l=a(e,"users",t.id),n=await i(l);if(!n.exists())return t;const o=n.data(),d=o.firstName||t.firstName||t.displayName?.split(" ")[0]||"Guest",p=o.lastName||t.lastName||t.displayName?.split(" ").slice(1).join(" ")||"";return{...t,...o,firstName:d,lastName:p,email:o.email||t.email,avatar_url:o.avatar_url||t.photoURL||t.avatar_url,member_since:o.createdAt?.toDate?.()||o.member_since||t.metadata?.creationTime,loyalty_points:o.loyalty_points||o.loyaltyPoints||0,total_bookings:o.total_bookings||o.totalBookings||0,userType:o.userType||t.userType,role:o.role||t.role}}catch(i){return console.error("[ProfileData] Error fetching user profile:",i),t}}async function h(){const t=localStorage.getItem("auth_user");if(!t)return;const i=JSON.parse(t),a=await f(i);try{localStorage.setItem("auth_user",JSON.stringify(a))}catch{}const e=document.createElement("div");e.className="profile-modal-overlay",e.id="profile-modal-overlay",e.innerHTML=`
    <div class="profile-modal">
      <button class="profile-modal-close" onclick="closeProfileModal()">×</button>
      <div class="profile-modal-header">
        <div class="profile-avatar">
          ${a.avatar_url?`<img src="${a.avatar_url}" alt="Avatar" style="width:80px;height:80px;border-radius:50%;object-fit:cover;" />`:`
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>`}
        </div>
        <h2>${a.firstName||"Guest"} ${a.lastName||""}</h2>
        <p class="profile-email">${a.email||""}</p>
        <div class="profile-user-type">
          <span class="user-type-badge ${a.userType==="admin"||a.role==="admin"?"user-type-admin":"user-type-customer"}">
            ${a.userType==="admin"||a.role==="admin"?"👑 Admin":"👤 Customer"}
          </span>
        </div>
      </div>
      
      <div class="profile-modal-body">
        <div class="profile-stats">
          <div class="profile-stat">
            <div class="profile-stat-icon">🏆</div>
            <div class="profile-stat-content">
              <span class="profile-stat-value">${a.loyalty_points||a.loyaltyPoints||0}</span>
              <span class="profile-stat-label">Loyalty Points</span>
            </div>
          </div>
          
          <div class="profile-stat">
            <div class="profile-stat-icon">📅</div>
            <div class="profile-stat-content">
              <span class="profile-stat-value">${a.total_bookings||a.totalBookings||0}</span>
              <span class="profile-stat-label">Total Bookings</span>
            </div>
          </div>
        </div>
        
        <div class="profile-info-section">
          <h3>Account Information</h3>
          <div class="profile-info-item">
            <span class="profile-info-label">Member Since</span>
            <span class="profile-info-value">${v(a.member_since)}</span>
          </div>
        </div>
        
        <div class="profile-action-section">
          ${a.userType==="admin"||a.role==="admin"?`
          <button class="profile-admin-btn" onclick="location.hash='#/admin'; closeProfileModal();">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            Go to Admin Dashboard
          </button>
          `:""}
          <button class="profile-logout-btn" onclick="window.kinaAuth.logout()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(e),e.addEventListener("click",l=>{l.target===e&&closeProfileModal()})}function v(t){return t?new Date(t).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):"N/A"}window.closeProfileModal=function(){const t=document.getElementById("profile-modal-overlay");t&&t.remove()};export{h as openProfileModal};
//# sourceMappingURL=profileModal-BOfvTCK0.js.map
