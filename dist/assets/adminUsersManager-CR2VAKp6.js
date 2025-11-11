const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-B37-VSpT.js","assets/index-_yckDV5v.css"])))=>i.map(i=>d[i]);
import{g as A,q as C,c as N,d as w,o as S,s as o,_ as x,u as E,a as U,b as L}from"./index-B37-VSpT.js";const $=a=>{if(!a)return"N/A";try{return new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}catch{return"N/A"}},g=a=>{const n=a.firstName||"",y=a.lastName||"",i=a.displayName||"";return n||y?`${n} ${y}`.trim()||i||"N/A":i||a.email?.split("@")[0]||"N/A"},h=a=>({admin:"#ef4444",staff:"#f59e0b",customer:"#10b981",guest:"#6b7280"})[a]||"#6b7280",u=a=>(a.userType||a.role||"customer")==="admin"?"admin":"customer";async function _(){let a=[],n=!0;try{a=(await A(C(N(w,"users"),S("createdAt","desc")))).docs.map(t=>({id:t.id,...t.data(),createdAt:t.data().createdAt?.toDate?.()?.toISOString()||t.data().createdAt})),n=!1}catch(e){console.error("Error fetching users:",e),o("Failed to load users","error"),n=!1}window.adminSearchUsers=e=>{const t=document.querySelectorAll(".admin-user-row"),s=e.toLowerCase();t.forEach(r=>{const l=r.dataset.name?.toLowerCase()||"",d=r.dataset.email?.toLowerCase()||"",c=!s||l.includes(s)||d.includes(s);r.style.display=c?"":"none"}),y()},window.adminFilterUsers=e=>{const t=document.querySelectorAll(".admin-user-row"),s=document.getElementById("users-search-input")?.value?.toLowerCase()||"";t.forEach(r=>{const l=e==="all"||r.dataset.role===e,d=r.dataset.name?.toLowerCase()||"",c=r.dataset.email?.toLowerCase()||"",b=!s||d.includes(s)||c.includes(s);l&&b?r.style.display="":r.style.display="none"}),document.querySelectorAll(".users-filter-btn").forEach(r=>{r.classList.remove("active")}),document.querySelector(`[data-filter="${e}"]`)?.classList.add("active"),y()};function y(){const e=document.querySelectorAll('.admin-user-row:not([style*="display: none"])').length,t=document.querySelectorAll(".admin-user-row").length,s=document.getElementById("users-count");s&&(s.textContent=`Showing ${e} of ${t} users`)}if(window.adminViewUserDetails=e=>{const t=a.find(r=>r.id===e);if(!t){o("User not found","error");return}const s=document.createElement("div");s.className="admin-modal-overlay",s.innerHTML=`
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>User Details</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <div style="display: grid; gap: 16px;">
            <div>
              <strong>Name:</strong> ${g(t)}
            </div>
            <div>
              <strong>Email:</strong> ${t.email||"N/A"}
            </div>
            <div>
              <strong>Phone:</strong> ${t.phoneNumber||t.contactNumber||"N/A"}
            </div>
            <div>
              <strong>Role:</strong> <span style="background: ${h(u(t))}15; color: ${h(u(t))}; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; border: 1px solid ${h(u(t))}40;">${u(t).toUpperCase()}</span>
            </div>
            <div>
              <strong>User ID:</strong> <code style="background: var(--border); padding: 4px 8px; border-radius: 4px; font-size: 12px;">${t.id}</code>
            </div>
            <div>
              <strong>Created:</strong> ${$(t.createdAt)}
            </div>
            ${t.lastLogin?`<div><strong>Last Login:</strong> ${$(t.lastLogin)}</div>`:""}
          </div>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-primary" onclick="this.closest('.admin-modal-overlay').remove()">Close</button>
        </div>
      </div>
    `,document.body.appendChild(s)},window.adminUpdateUserRole=async(e,t)=>{try{const s=t==="admin"?"admin":"customer",{serverTimestamp:r}=await x(async()=>{const{serverTimestamp:l}=await import("./index-B37-VSpT.js").then(d=>d.i);return{serverTimestamp:l}},__vite__mapDeps([0,1]));await E(U(w,"users",e),{userType:s,role:s,updatedAt:r()}),o("User role updated successfully","success"),setTimeout(()=>location.reload(),1e3)}catch(s){console.error("Error updating user:",s),o("Failed to update user: "+(s.message||"Unknown error"),"error")}},window.adminDeleteUser=async e=>{const t=a.find(r=>r.id===e),s=g(t||{});if(confirm(`Are you sure you want to delete user "${s}"? This action cannot be undone.`))try{await L(U(w,"users",e)),o("User deleted successfully","success"),setTimeout(()=>location.reload(),1e3)}catch(r){console.error("Error deleting user:",r),o("Failed to delete user: "+(r.message||"Unknown error"),"error")}},window.adminShowAddUserModal=()=>{const e=document.createElement("div");e.className="admin-modal-overlay",e.innerHTML=`
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>Add New User</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <form id="add-user-form" onsubmit="adminAddUser(event)">
            <div class="form-group">
              <input type="text" id="user-first-name" name="firstName" class="form-input" placeholder=" " required>
              <label for="user-first-name">First Name *</label>
            </div>
            <div class="form-group">
              <input type="text" id="user-last-name" name="lastName" class="form-input" placeholder=" " required>
              <label for="user-last-name">Last Name *</label>
            </div>
            <div class="form-group">
              <input type="email" id="user-email" name="email" class="form-input" placeholder=" " required>
              <label for="user-email">Email Address *</label>
            </div>
            <div class="form-group">
              <input type="tel" id="user-phone" name="phone" class="form-input" placeholder=" ">
              <label for="user-phone">Phone Number</label>
            </div>
            <div class="form-group">
              <input type="password" id="user-password" name="password" class="form-input" placeholder=" " required minlength="6">
              <label for="user-password">Password * (min. 6 characters)</label>
            </div>
            <div class="form-group">
              <label for="user-role" style="display: block; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: var(--color-text); font-family: 'Inter', sans-serif;">Role *</label>
              <select id="user-role" name="role" class="form-select" required style="width: 100%; padding: 12px 14px; border: 2px solid var(--border); border-radius: 10px; font-size: 16px; font-family: 'Inter', sans-serif; background: var(--color-surface); color: var(--color-text);">
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </form>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-secondary" onclick="this.closest('.admin-modal-overlay').remove()">Cancel</button>
          <button type="submit" form="add-user-form" class="btn btn-primary">Add User</button>
        </div>
      </div>
    `,document.body.appendChild(e)},window.adminAddUser=async e=>{e.preventDefault();const t=e.target,s=t.querySelector("#user-first-name").value.trim(),r=t.querySelector("#user-last-name").value.trim(),l=t.querySelector("#user-email").value.trim(),d=t.querySelector("#user-phone").value.trim(),c=t.querySelector("#user-password").value,b=t.querySelector("#user-role").value;if(!s||!r||!l||!c){o("Please fill in all required fields","error");return}if(c.length<6){o("Password must be at least 6 characters","error");return}try{o("Creating user...","info");const{httpsCallable:p}=await x(async()=>{const{httpsCallable:v}=await import("./index-B37-VSpT.js").then(f=>f.j);return{httpsCallable:v}},__vite__mapDeps([0,1])),{functions:m}=await x(async()=>{const{functions:v}=await import("./index-B37-VSpT.js").then(f=>f.k);return{functions:v}},__vite__mapDeps([0,1]));if(!m||m._error)throw new Error("Firebase Functions not available");const k=await p(m,"createUser")({email:l,password:c,firstName:s,lastName:r,phone:d,role:b});if(k.data?.success){o("User created successfully","success");const v=t.closest(".admin-modal-overlay");v&&v.remove(),setTimeout(()=>location.reload(),1e3)}else throw new Error(k.data?.message||"Failed to create user")}catch(p){console.error("Error creating user:",p);let m="Failed to create user";p.message?m=p.message:p.code==="functions/not-found"&&(m="Create user function not available. Please deploy Cloud Functions."),o(m,"error")}},n)return'<div class="admin-loading">Loading users...</div>';if(a.length===0)return`
      <div class="admin-section-header">
        <div>
          <h2>Users Management</h2>
          <p>Manage user roles and permissions</p>
        </div>
      </div>
      <div class="admin-empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        <h3>No Users Yet</h3>
        <p>Users will appear here once they register.</p>
      </div>
    `;const i={all:a.length,admin:a.filter(e=>u(e)==="admin").length,customer:a.filter(e=>u(e)==="customer").length};return`
    <div class="admin-section-header">
      <div>
        <h2>Users Management</h2>
        <p>Manage user roles and permissions</p>
      </div>
      <div class="admin-actions">
        <button class="btn btn-primary" onclick="adminShowAddUserModal()" aria-label="Add new user">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right: 8px;">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add User
        </button>
      </div>
    </div>
    
    <!-- Search and Filters -->
    <div class="bookings-controls">
      <div class="bookings-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted);">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input type="text" id="users-search-input" placeholder="Search by name or email..." class="form-input" onkeyup="adminSearchUsers(this.value)">
      </div>
      <div class="admin-filters">
        <button class="users-filter-btn filter-btn active" data-filter="all" onclick="adminFilterUsers('all')">
          All <span class="filter-count">(${i.all})</span>
        </button>
        <button class="users-filter-btn filter-btn" data-filter="admin" onclick="adminFilterUsers('admin')">
          Admin <span class="filter-count">(${i.admin})</span>
        </button>
        <button class="users-filter-btn filter-btn" data-filter="customer" onclick="adminFilterUsers('customer')">
          Customer <span class="filter-count">(${i.customer})</span>
        </button>
      </div>
    </div>
    
    <div id="users-count" style="margin: 16px 0; color: var(--color-muted); font-size: 14px;">
      Showing ${a.length} of ${a.length} users
    </div>
    
    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${a.map(e=>{const t=u(e),s=h(t);return`
            <tr class="admin-user-row" data-name="${g(e).toLowerCase()}" data-email="${(e.email||"").toLowerCase()}" data-role="${t}">
              <td class="booking-guest-cell">
                <div class="guest-email" style="font-weight: 600;">${g(e)}</div>
                ${e.phoneNumber||e.contactNumber?`<div class="guest-phone" style="font-size: 12px; color: var(--color-muted);">${e.phoneNumber||e.contactNumber}</div>`:""}
              </td>
              <td class="booking-guest-cell">
                <div class="guest-email">${e.email||"N/A"}</div>
              </td>
              <td>
                <select class="status-select" onchange="adminUpdateUserRole('${e.id}', this.value)" style="background: ${s}15; border-color: ${s}40; color: ${s};">
                  <option value="customer" ${t==="customer"?"selected":""}>Customer</option>
                  <option value="admin" ${t==="admin"?"selected":""}>Admin</option>
                </select>
              </td>
              <td class="booking-date-cell">${$(e.createdAt)}</td>
              <td class="booking-actions">
                <button class="btn btn-sm btn-primary" onclick="adminViewUserDetails('${e.id}')" title="View Details">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  View
                </button>
                <button class="btn btn-sm btn-danger" onclick="adminDeleteUser('${e.id}')" title="Delete User">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  Delete
                </button>
              </td>
            </tr>
          `}).join("")}
        </tbody>
      </table>
    </div>
    
    <!-- Users Summary -->
    <div class="bookings-summary" style="margin-top: 24px;">
      <div class="bookings-summary-item">
        <span class="summary-label">Total Users:</span>
        <span class="summary-value">${i.all}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Admins:</span>
        <span class="summary-value" style="color: ${h("admin")};">${i.admin}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Customers:</span>
        <span class="summary-value" style="color: ${h("customer")};">${i.customer}</span>
      </div>
    </div>
  `}export{_ as AdminUsersManager};
//# sourceMappingURL=adminUsersManager-CR2VAKp6.js.map
