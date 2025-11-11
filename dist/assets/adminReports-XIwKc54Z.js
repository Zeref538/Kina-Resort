import{s as d,f as h,h as y}from"./index-B37-VSpT.js";let v=null,u=null;if(h&&!h._error)try{v=y(h,"getOccupancyReport"),u=y(h,"getRevenueReport")}catch(t){console.warn("Failed to initialize report functions:",t)}const c=t=>{if(!t)return"N/A";try{return new Date(t).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"})}catch{return"N/A"}},m=()=>{const t=new Date,a=new Date(t.getFullYear(),t.getMonth(),t.getDate()),p=new Date(t);p.setDate(t.getDate()-t.getDay());const l=new Date(t.getFullYear(),t.getMonth(),1),i=new Date(t.getFullYear(),t.getMonth()-1,1),g=new Date(t.getFullYear(),t.getMonth(),0),e=new Date(t.getFullYear(),0,1);return{today:{start:a.toISOString().split("T")[0],end:t.toISOString().split("T")[0],label:"Today"},thisWeek:{start:p.toISOString().split("T")[0],end:t.toISOString().split("T")[0],label:"This Week"},thisMonth:{start:l.toISOString().split("T")[0],end:t.toISOString().split("T")[0],label:"This Month"},lastMonth:{start:i.toISOString().split("T")[0],end:g.toISOString().split("T")[0],label:"Last Month"},thisYear:{start:e.toISOString().split("T")[0],end:t.toISOString().split("T")[0],label:"This Year"}}};async function R(){let t=null,a=null,p=!0,l=new Date(new Date().getFullYear(),new Date().getMonth(),1).toISOString().split("T")[0],i=new Date().toISOString().split("T")[0];if(v&&u)try{const[e,s]=await Promise.all([v({startDate:l,endDate:i}),u({startDate:l,endDate:i})]);t=e.data?.data||e.data,a=s.data?.data||s.data,p=!1}catch(e){console.error("Error fetching reports:",e),d("Failed to load reports: "+(e.message||"Unknown error"),"error"),p=!1}else console.warn("Report functions not available"),p=!1;window.adminSetDatePreset=e=>{const r=m()[e];if(r){const o=document.getElementById("report-start-date"),n=document.getElementById("report-end-date");o&&(o.value=r.start),n&&(n.value=r.end),document.querySelectorAll(".date-preset-btn").forEach(b=>{b.classList.remove("active")}),document.querySelector(`[data-preset="${e}"]`)?.classList.add("active")}},window.adminGenerateAllReports=async()=>{const e=document.getElementById("report-start-date")?.value,s=document.getElementById("report-end-date")?.value;if(!e||!s){d("Please select both start and end dates","error");return}if(new Date(e)>new Date(s)){d("Start date must be before end date","error");return}if(!v||!u){d("Report functions not available","error");return}const r=document.getElementById("reports-loading");r&&(r.style.display="flex");try{const[o,n]=await Promise.all([v({startDate:e,endDate:s}),u({startDate:e,endDate:s})]);t=o.data?.data||o.data,a=n.data?.data||n.data,l=e,i=s,g(),d("Reports generated successfully","success")}catch(o){console.error("Error generating reports:",o),d("Failed to generate reports: "+(o.message||"Unknown error"),"error")}finally{r&&(r.style.display="none")}},window.adminGenerateReport=async e=>{const s=document.getElementById("report-start-date")?.value,r=document.getElementById("report-end-date")?.value;if(!s||!r){d("Please select both start and end dates","error");return}if(!v||!u){d("Report functions not available","error");return}const o=document.getElementById("reports-loading");o&&(o.style.display="flex");try{if(e==="occupancy"){const n=await v({startDate:s,endDate:r});t=n.data?.data||n.data,d("Occupancy report generated","success")}else if(e==="revenue"){const n=await u({startDate:s,endDate:r});a=n.data?.data||n.data,d("Revenue report generated","success")}l=s,i=r,g()}catch(n){console.error("Error generating report:",n),d("Failed to generate report: "+(n.message||"Unknown error"),"error")}finally{o&&(o.style.display="none")}};function g(){const e=document.getElementById("occupancy-report-card"),s=document.getElementById("revenue-report-card");e&&t&&(e.innerHTML=`
        <div class="report-card-header">
          <h3>Occupancy Report</h3>
          <span class="report-date-range">${c(l)} - ${c(i)}</span>
        </div>
        <div class="report-stats">
          <div class="report-stat highlight">
            <span class="stat-label">Occupancy Rate</span>
            <span class="stat-value large">${Math.round(parseFloat(t.occupancyRate||0))}%</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Bookings</span>
            <span class="stat-value">${t.totalBookings||0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Rooms</span>
            <span class="stat-value">${t.totalRooms||0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Booked Nights</span>
            <span class="stat-value">${t.bookedNights||0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Room Nights</span>
            <span class="stat-value">${t.totalRoomNights||0}</span>
          </div>
        </div>
      `),s&&a&&(s.innerHTML=`
        <div class="report-card-header">
          <h3>Revenue Report</h3>
          <span class="report-date-range">${c(l)} - ${c(i)}</span>
        </div>
        <div class="report-stats">
          <div class="report-stat highlight">
            <span class="stat-label">Total Revenue</span>
            <span class="stat-value large">₱${(a.totalRevenue||0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Confirmed Revenue</span>
            <span class="stat-value">₱${(a.confirmedRevenue||0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Pending Revenue</span>
            <span class="stat-value">₱${(a.pendingRevenue||0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Bookings</span>
            <span class="stat-value">${a.totalBookings||0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Average Booking</span>
            <span class="stat-value">₱${(a.averageBooking||0).toLocaleString()}</span>
          </div>
        </div>
      `)}return p?'<div class="admin-loading">Loading reports...</div>':(m(),`
    <div class="admin-section-header">
      <div>
        <h2>Reports & Analytics</h2>
        <p>Generate occupancy and revenue reports for date ranges</p>
      </div>
    </div>
    
    <!-- Date Range Selection -->
    <div class="reports-controls">
      <div class="date-presets">
        <button class="date-preset-btn" data-preset="today" onclick="adminSetDatePreset('today')">Today</button>
        <button class="date-preset-btn" data-preset="thisWeek" onclick="adminSetDatePreset('thisWeek')">This Week</button>
        <button class="date-preset-btn active" data-preset="thisMonth" onclick="adminSetDatePreset('thisMonth')">This Month</button>
        <button class="date-preset-btn" data-preset="lastMonth" onclick="adminSetDatePreset('lastMonth')">Last Month</button>
        <button class="date-preset-btn" data-preset="thisYear" onclick="adminSetDatePreset('thisYear')">This Year</button>
      </div>
      <div class="date-range-inputs">
        <div class="form-group">
          <label for="report-start-date">Start Date</label>
          <input type="date" id="report-start-date" class="form-input" value="${l}" aria-label="Report start date">
        </div>
        <div class="form-group">
          <label for="report-end-date">End Date</label>
          <input type="date" id="report-end-date" class="form-input" value="${i}" aria-label="Report end date">
        </div>
        <button class="btn btn-primary" onclick="adminGenerateAllReports()" aria-label="Generate all reports">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          Generate Reports
        </button>
      </div>
    </div>
    
    <div id="reports-loading" class="admin-loading" style="display: none; margin: 24px 0;">
      <div class="progress-indicator"></div>
      <span>Generating reports...</span>
    </div>
    
    <div class="reports-grid">
      <div class="report-card" id="occupancy-report-card">
        <div class="report-card-header">
          <h3>Occupancy Report</h3>
          ${t?`<span class="report-date-range">${c(l)} - ${c(i)}</span>`:""}
        </div>
        ${t?`
          <div class="report-stats">
            <div class="report-stat highlight">
              <span class="stat-label">Occupancy Rate</span>
              <span class="stat-value large">${Math.round(parseFloat(t.occupancyRate||0))}%</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Bookings</span>
              <span class="stat-value">${t.totalBookings||0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Rooms</span>
              <span class="stat-value">${t.totalRooms||0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Booked Nights</span>
              <span class="stat-value">${t.bookedNights||0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Room Nights</span>
              <span class="stat-value">${t.totalRoomNights||0}</span>
            </div>
          </div>
        `:`
          <div class="admin-empty-state" style="padding: 40px 20px;">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
            <p>No occupancy data available. Generate a report to see statistics.</p>
          </div>
        `}
      </div>
      
      <div class="report-card" id="revenue-report-card">
        <div class="report-card-header">
          <h3>Revenue Report</h3>
          ${a?`<span class="report-date-range">${c(l)} - ${c(i)}</span>`:""}
        </div>
        ${a?`
          <div class="report-stats">
            <div class="report-stat highlight">
              <span class="stat-label">Total Revenue</span>
              <span class="stat-value large">₱${(a.totalRevenue||0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Confirmed Revenue</span>
              <span class="stat-value">₱${(a.confirmedRevenue||0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Pending Revenue</span>
              <span class="stat-value">₱${(a.pendingRevenue||0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Bookings</span>
              <span class="stat-value">${a.totalBookings||0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Average Booking</span>
              <span class="stat-value">₱${(a.averageBooking||0).toLocaleString()}</span>
            </div>
          </div>
        `:`
          <div class="admin-empty-state" style="padding: 40px 20px;">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            <p>No revenue data available. Generate a report to see statistics.</p>
          </div>
        `}
      </div>
    </div>
  `)}export{R as AdminReports};
//# sourceMappingURL=adminReports-XIwKc54Z.js.map
