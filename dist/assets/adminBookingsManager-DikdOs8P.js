const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-B37-VSpT.js","assets/index-_yckDV5v.css"])))=>i.map(i=>d[i]);
import{g as U,q as z,c as M,d as y,o as j,s as l,_ as H,u as C,a as S,f as v,h as W}from"./index-B37-VSpT.js";let k=null;if(v&&!v._error)try{k=W(v,"cancelBooking")}catch(s){console.warn("Failed to initialize cancelBooking function:",s)}async function J(){let s=[],h=!0;try{s=(await U(z(M(y,"bookings"),j("createdAt","desc")))).docs.map(e=>({id:e.id,...e.data(),checkIn:e.data().checkIn?.toDate?.()?.toISOString()?.split("T")[0]||e.data().checkIn,checkOut:e.data().checkOut?.toDate?.()?.toISOString()?.split("T")[0]||e.data().checkOut,createdAt:e.data().createdAt?.toDate?.()?.toISOString()||e.data().createdAt})),h=!1}catch(t){console.error("Error fetching bookings:",t),l("Failed to load bookings","error"),h=!1}window.adminFilterBookings=t=>{const e=document.querySelectorAll(".admin-booking-row"),n=document.getElementById("bookings-search-input")?.value?.toLowerCase()||"";e.forEach(o=>{const a=t==="all"||o.dataset.status===t,r=!n||o.dataset.guest.includes(n)||o.dataset.bookingId.includes(n)||o.dataset.type.includes(n);a&&r?o.style.display="":o.style.display="none"}),document.querySelectorAll(".filter-btn").forEach(o=>{o.classList.remove("active")}),document.querySelector(`[data-filter="${t}"]`)?.classList.add("active"),f()},window.adminSearchBookings=t=>{const e=t.toLowerCase(),n=document.querySelector(".filter-btn.active")?.dataset.filter||"all";document.querySelectorAll(".admin-booking-row").forEach(a=>{const r=n==="all"||a.dataset.status===n,g=!e||a.dataset.guest.includes(e)||a.dataset.bookingId.includes(e)||a.dataset.type.includes(e);r&&g?a.style.display="":a.style.display="none"}),f()};function f(){document.querySelectorAll('.admin-booking-row:not([style*="display: none"])').length,document.querySelectorAll(".admin-booking-row").length}window.adminViewBookingDetails=t=>{const e=s.find(o=>o.id===t);if(!e){l("Booking not found","error");return}const n=`
Booking ID: ${e.id}
Guest: ${e.contactEmail||e.email||"N/A"}
Phone: ${e.contactNumber||"N/A"}
Type: ${b(e)}
Check-In: ${m(e.checkIn)}${e.start_time?` at ${e.start_time}`:""}
Check-Out: ${m(e.checkOut)}${e.end_time?` at ${e.end_time}`:""}
Guests: ${p(e.guests)}
Amount: ₱${(e.totalAmount||0).toLocaleString()}
Status: ${e.status}
Payment: ${e.paymentStatus||"N/A"}
${e.specialRequests?`Special Requests: ${e.specialRequests}`:""}
    `.trim();alert(n)},window.adminUpdateBookingStatus=async(t,e)=>{try{const{serverTimestamp:n}=await H(async()=>{const{serverTimestamp:o}=await import("./index-B37-VSpT.js").then(a=>a.i);return{serverTimestamp:o}},__vite__mapDeps([0,1]));await C(S(y,"bookings",t),{status:e,updatedAt:n()}),l("Booking status updated","success"),setTimeout(()=>location.reload(),1e3)}catch(n){console.error("Error updating booking:",n),l("Failed to update booking: "+(n.message||"Unknown error"),"error")}},window.adminCancelBooking=async t=>{if(confirm("Are you sure you want to cancel this booking?"))try{if(!k){await C(S(y,"bookings",t),{status:"cancelled",cancelledAt:new Date,updatedAt:new Date}),l("Booking cancelled successfully","success"),location.reload();return}const e=await k({bookingId:t});if(e.data?.success)l("Booking cancelled successfully","success"),location.reload();else throw new Error(e.data?.message||"Failed to cancel booking")}catch(e){console.error("Error cancelling booking:",e),l(e.message||"Failed to cancel booking","error")}};const m=t=>{if(!t)return"N/A";try{return new Date(t).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}catch{return t}},x=t=>({pending:"#f59e0b",confirmed:"#10b981",completed:"#0ea5e9",cancelled:"#ef4444",waiting_payment:"#8b5cf6"})[t]||"#64748b",p=t=>{if(!t)return"N/A";if(typeof t=="object"){const e=t.adults||0,n=t.children||0;return n>0?`${e} Adult${e!==1?"s":""}, ${n} Child${n!==1?"ren":""}`:`${e} Guest${e!==1?"s":""}`}return`${t} Guest${t!==1?"s":""}`},b=t=>t.roomId?t.roomName||"Room":t.packageId?t.packageName||"Package":t.hallId?t.hallName||"Function Hall":t.selectedCottages&&t.selectedCottages.length>0?"Cottage":t.category||"Booking";return window.adminExportBookings=function(){try{const t=document.querySelectorAll('.admin-booking-row:not([style*="display: none"])');if(t.length===0){l("No bookings to export","warning");return}let e=`Booking ID,Guest Email,Contact Number,Check-In,Check-Out,Guests,Amount,Status,Type,Payment Status,Created At
`;t.forEach(r=>{const g=r.dataset.bookingId||"",B=r.dataset.guest||"",A=r.dataset.status||"",$=r.dataset.type||"",d=s.find(i=>i.id===g);if(!d){const i=r.querySelectorAll("td");if(i.length>=7){const F=i[0]?.textContent?.trim()||"",q=i[1]?.textContent?.trim()||"",T=i[2]?.textContent?.trim()||"",V=i[3]?.textContent?.trim()||"",R=i[4]?.textContent?.trim()||"",G=i[5]?.textContent?.trim().replace(/[₱,]/g,"")||"0",P=i[6]?.querySelector("select")?.value||i[6]?.textContent?.trim()||"",u=w=>w?String(w).replace(/"/g,'""'):"";e+=`"${u(F)}","${u(q)}","","${u(T)}","${u(V)}","${u(R)}","${u(G)}","${u(P)}","${u($)}","",""
`}return}const I=m(d.checkIn)||"",D=m(d.checkOut)||"",E=p(d.guests)||"",L=(d.totalAmount||0).toString(),N=d.contactNumber||"",O=d.paymentStatus||"",_=d.createdAt?new Date(d.createdAt).toLocaleDateString():"",c=i=>i?String(i).replace(/"/g,'""'):"";e+=`"${c(g)}","${c(B)}","${c(N)}","${c(I)}","${c(D)}","${c(E)}","${c(L)}","${c(A)}","${c($)}","${c(O)}","${c(_)}"
`});const n=new Blob([e],{type:"text/csv;charset=utf-8;"}),o=window.URL.createObjectURL(n),a=document.createElement("a");a.href=o,a.download="bookings-"+new Date().toISOString().split("T")[0]+".csv",document.body.appendChild(a),a.click(),document.body.removeChild(a),window.URL.revokeObjectURL(o),l(`Exported ${t.length} booking(s) to CSV`,"success")}catch(t){console.error("Error exporting CSV:",t),l("Failed to export CSV: "+(t.message||"Unknown error"),"error")}},h?'<div class="admin-loading">Loading bookings...</div>':s.length===0?`
      <div class="admin-section-header">
        <div>
          <h2>Bookings Management</h2>
          <p>View and manage all resort bookings</p>
        </div>
      </div>
      <div class="admin-empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <h3>No Bookings Yet</h3>
        <p>When customers make bookings, they will appear here.</p>
      </div>
    `:`
    <div class="admin-section-header">
      <div>
        <h2>Bookings Management</h2>
        <p>View and manage all resort bookings</p>
      </div>
      <div class="admin-actions">
        <button class="btn btn-secondary" onclick="adminExportBookings()" aria-label="Export bookings to CSV">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Export CSV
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
        <input type="text" id="bookings-search-input" placeholder="Search by email, booking ID, or name..." class="form-input" onkeyup="adminSearchBookings(this.value)">
      </div>
      <div class="admin-filters">
        <button class="filter-btn active" data-filter="all" onclick="adminFilterBookings('all')">
          All <span class="filter-count">(${s.length})</span>
        </button>
        <button class="filter-btn" data-filter="pending" onclick="adminFilterBookings('pending')">
          Pending <span class="filter-count">(${s.filter(t=>t.status==="pending").length})</span>
        </button>
        <button class="filter-btn" data-filter="confirmed" onclick="adminFilterBookings('confirmed')">
          Confirmed <span class="filter-count">(${s.filter(t=>t.status==="confirmed").length})</span>
        </button>
        <button class="filter-btn" data-filter="completed" onclick="adminFilterBookings('completed')">
          Completed <span class="filter-count">(${s.filter(t=>t.status==="completed").length})</span>
        </button>
        <button class="filter-btn" data-filter="cancelled" onclick="adminFilterBookings('cancelled')">
          Cancelled <span class="filter-count">(${s.filter(t=>t.status==="cancelled").length})</span>
        </button>
      </div>
    </div>
    
    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Guest</th>
            <th>Type</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Guests</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${s.map(t=>{const e=x(t.status),n=t.contactEmail||t.email||"N/A",o=b(t);return`
            <tr class="admin-booking-row" data-status="${t.status}" data-booking-id="${t.id}" data-guest="${n.toLowerCase()}" data-type="${o.toLowerCase()}">
              <td>
                <div class="booking-id-cell">
                  <code style="font-size: 12px; color: var(--color-accent);">${t.id.substring(0,8)}...</code>
                </div>
              </td>
              <td>
                <div class="booking-guest-cell">
                  <div class="guest-email">${n}</div>
                  ${t.contactNumber?`<div class="guest-phone" style="font-size: 12px; color: var(--color-muted);">${t.contactNumber}</div>`:""}
                </div>
              </td>
              <td>
                <div class="booking-type-badge">${o}</div>
              </td>
              <td>
                <div class="booking-date-cell">
                  <div style="font-weight: 600;">${m(t.checkIn)}</div>
                  ${t.start_time?`<div style="font-size: 12px; color: var(--color-muted);">${t.start_time}</div>`:""}
                </div>
              </td>
              <td>
                <div class="booking-date-cell">
                  <div style="font-weight: 600;">${m(t.checkOut)}</div>
                  ${t.end_time?`<div style="font-size: 12px; color: var(--color-muted);">${t.end_time}</div>`:""}
                </div>
              </td>
              <td>
                <div class="booking-guests-cell">${p(t.guests)}</div>
              </td>
              <td>
                <div class="booking-amount-cell" style="font-weight: 700; color: var(--color-accent);">
                  ₱${(t.totalAmount||0).toLocaleString()}
                </div>
              </td>
              <td>
                <select class="status-select" onchange="adminUpdateBookingStatus('${t.id}', this.value)" style="background: ${e}15; border-color: ${e}40; color: ${e};">
                  <option value="pending" ${t.status==="pending"?"selected":""}>Pending</option>
                  <option value="confirmed" ${t.status==="confirmed"?"selected":""}>Confirmed</option>
                  <option value="completed" ${t.status==="completed"?"selected":""}>Completed</option>
                  <option value="cancelled" ${t.status==="cancelled"?"selected":""}>Cancelled</option>
                </select>
              </td>
              <td>
                <div class="booking-actions">
                  <button class="btn btn-sm btn-secondary" onclick="adminViewBookingDetails('${t.id}')" title="View Details">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                  ${t.status!=="cancelled"?`
                    <button class="btn btn-sm btn-danger" onclick="adminCancelBooking('${t.id}')" title="Cancel Booking">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  `:""}
                </div>
              </td>
            </tr>
          `}).join("")}
        </tbody>
      </table>
    </div>
    
    <div class="bookings-summary">
      <div class="bookings-summary-item">
        <span class="summary-label">Total Bookings:</span>
        <span class="summary-value">${s.length}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Total Revenue:</span>
        <span class="summary-value">₱${s.filter(t=>t.status==="confirmed"||t.status==="completed").reduce((t,e)=>t+(e.totalAmount||0),0).toLocaleString()}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Pending:</span>
        <span class="summary-value" style="color: #f59e0b;">${s.filter(t=>t.status==="pending").length}</span>
      </div>
    </div>
    
    
  `}export{J as AdminBookingsManager};
//# sourceMappingURL=adminBookingsManager-DikdOs8P.js.map
