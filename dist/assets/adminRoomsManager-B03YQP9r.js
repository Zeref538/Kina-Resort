const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-B37-VSpT.js","assets/index-_yckDV5v.css"])))=>i.map(i=>d[i]);
import{_ as h,s as n}from"./index-B37-VSpT.js";const D=v=>`₱${(v||0).toLocaleString()}`,S=v=>v?"#10b981":"#ef4444";async function C(){let v=[],k=!0;try{const{collection:e,getDocs:t,query:o,orderBy:a}=await h(async()=>{const{collection:l,getDocs:i,query:c,orderBy:m}=await import("./index-B37-VSpT.js").then(d=>d.i);return{collection:l,getDocs:i,query:c,orderBy:m}},__vite__mapDeps([0,1])),{db:s}=await h(async()=>{const{db:l}=await import("./index-B37-VSpT.js").then(i=>i.k);return{db:l}},__vite__mapDeps([0,1]));v=(await t(o(e(s,"rooms"),a("createdAt","desc")))).docs.map(l=>({id:l.id,...l.data()})),k=!1}catch(e){console.error("Error fetching rooms:",e),n("Failed to load rooms","error"),k=!1}window.adminShowAddRoomModal=()=>{const e=document.createElement("div");e.className="admin-modal-overlay",e.innerHTML=`
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>Add New Room</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <form id="add-room-form" onsubmit="adminAddRoom(event)">
            <div class="form-group">
              <input type="text" id="room-name" name="name" class="form-input" placeholder=" " required>
              <label for="room-name">Room Name *</label>
            </div>
            <div class="form-group">
              <input type="text" id="room-type" name="type" class="form-input" placeholder=" " required>
              <label for="room-type">Room Type (e.g., Standard, Deluxe) *</label>
            </div>
            <div class="form-group">
              <input type="number" id="room-price" name="price" class="form-input" placeholder=" " min="0" step="0.01" required>
              <label for="room-price">Price per Night (₱) *</label>
            </div>
            <div class="form-group">
              <input type="number" id="room-capacity" name="capacity" class="form-input" placeholder=" " min="1" required>
              <label for="room-capacity">Capacity (guests) *</label>
            </div>
            <div class="form-group">
              <textarea id="room-description" name="description" class="form-input" placeholder=" " rows="3"></textarea>
              <label for="room-description">Description</label>
            </div>
            <div class="form-group">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="checkbox" id="room-available" name="available" checked style="width: auto;">
                <span>Room is available</span>
              </label>
            </div>
            <div class="form-group">
              <label for="room-image" class="image-upload-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                Room Image
              </label>
              <div class="image-upload-wrapper">
                <input type="file" id="room-image" name="image" accept="image/*" class="image-upload-input">
                <label for="room-image" class="image-upload-button">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span>Choose Image</span>
                </label>
                <small class="image-upload-hint">Upload an image for this room (will be shown on packages page)</small>
              </div>
              <div id="room-image-preview" class="image-preview-container" style="display: none;">
                <div class="image-preview-wrapper">
                  <img id="room-image-preview-img" src="" alt="Preview" class="image-preview">
                  <button type="button" class="image-preview-remove" onclick="document.getElementById('room-image').value=''; document.getElementById('room-image-preview').style.display='none';" aria-label="Remove image">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                <p class="image-preview-label">Preview</p>
              </div>
            </div>
          </form>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-secondary" onclick="this.closest('.admin-modal-overlay').remove()">Cancel</button>
          <button type="submit" form="add-room-form" class="btn btn-primary">Add Room</button>
        </div>
      </div>
    `,document.body.appendChild(e);const t=e.querySelector(".admin-modal-body");t&&t.addEventListener("wheel",r=>{r.stopPropagation();const{scrollTop:l,scrollHeight:i,clientHeight:c}=t,m=r.deltaY<0,d=r.deltaY>0,u=l===0,y=l+c>=i-1;m&&u||d&&y||(t.scrollTop+=r.deltaY,r.preventDefault())},{passive:!1});const o=e.querySelector("#room-image"),a=e.querySelector("#room-image-preview"),s=e.querySelector("#room-image-preview-img");o&&(o.setAttribute("tabindex","0"),o.style.position="absolute",o.style.width="1px",o.style.height="1px",o.style.opacity="0",o.style.overflow="hidden"),o.addEventListener("change",r=>{const l=r.target.files[0];if(l){const i=new FileReader;i.onload=c=>{s.src=c.target.result,a.style.display="block"},i.readAsDataURL(l)}else a.style.display="none"}),e.querySelector(".form-input").focus()};async function E(e,t){try{const{ref:o,uploadBytes:a,getDownloadURL:s}=await h(async()=>{const{ref:d,uploadBytes:u,getDownloadURL:y}=await import("./index-B37-VSpT.js").then(b=>b.e);return{ref:d,uploadBytes:u,getDownloadURL:y}},__vite__mapDeps([0,1])),{storage:r}=await h(async()=>{const{storage:d}=await import("./index-B37-VSpT.js").then(u=>u.k);return{storage:d}},__vite__mapDeps([0,1]));if(!r||r._error)throw new Error("Storage not available");const l=Date.now(),i=`rooms/${t||"temp"}_${l}_${e.name}`,c=o(r,i);return await a(c,e),await s(c)}catch(o){throw console.error("Error uploading image:",o),o}}window.adminAddRoom=async e=>{e.preventDefault();const t=e.target,o=t.closest(".admin-modal-overlay"),a=t.querySelector("#room-name").value.trim(),s=t.querySelector("#room-type").value.trim(),r=parseFloat(t.querySelector("#room-price").value),l=parseInt(t.querySelector("#room-capacity").value),i=t.querySelector("#room-description").value.trim(),c=t.querySelector("#room-available").checked,m=t.querySelector("#room-image").files[0];if(!a||!s||isNaN(r)||r<=0||isNaN(l)||l<=0){n("Please fill in all required fields correctly","error");return}try{const{collection:d,addDoc:u,serverTimestamp:y}=await h(async()=>{const{collection:g,addDoc:p,serverTimestamp:w}=await import("./index-B37-VSpT.js").then(R=>R.i);return{collection:g,addDoc:p,serverTimestamp:w}},__vite__mapDeps([0,1])),{db:b}=await h(async()=>{const{db:g}=await import("./index-B37-VSpT.js").then(p=>p.k);return{db:g}},__vite__mapDeps([0,1])),f=await u(d(b,"rooms"),{name:a,type:s,price:r,capacity:l,available:c,description:i||"",amenities:[],images:[],imageUrl:"",createdAt:y(),updatedAt:y()});let x="";if(m)try{if(!m.type.startsWith("image/")){n("Please select a valid image file","error");return}if(m.size>5*1024*1024){n("Image size must be less than 5MB","error");return}n("Uploading image...","info"),x=await E(m,f.id);const{doc:g,updateDoc:p}=await h(async()=>{const{doc:w,updateDoc:R}=await import("./index-B37-VSpT.js").then(_=>_.i);return{doc:w,updateDoc:R}},__vite__mapDeps([0,1]));await p(g(b,"rooms",f.id),{images:[x],imageUrl:x,updatedAt:y()}),n("Image uploaded successfully","success")}catch(g){console.error("Error uploading image:",g),n("Room added but image upload failed: "+(g.message||"Unknown error"),"warning")}n("Room added successfully","success"),o.remove(),setTimeout(()=>location.reload(),1e3)}catch(d){console.error("Error adding room:",d),n("Failed to add room: "+(d.message||"Unknown error"),"error")}},window.adminShowEditRoomModal=e=>{const t=v.find(i=>i.id===e);if(!t){n("Room not found","error");return}const o=document.createElement("div");o.className="admin-modal-overlay",o.innerHTML=`
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>Edit Room</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <form id="edit-room-form" onsubmit="adminUpdateRoom(event, '${e}')">
            <div class="form-group">
              <input type="text" id="edit-room-name" name="name" class="form-input" placeholder=" " value="${t.name||""}" required>
              <label for="edit-room-name">Room Name *</label>
            </div>
            <div class="form-group">
              <input type="text" id="edit-room-type" name="type" class="form-input" placeholder=" " value="${t.type||""}" required>
              <label for="edit-room-type">Room Type *</label>
            </div>
            <div class="form-group">
              <input type="number" id="edit-room-price" name="price" class="form-input" placeholder=" " min="0" step="0.01" value="${t.price||0}" required>
              <label for="edit-room-price">Price per Night (₱) *</label>
            </div>
            <div class="form-group">
              <input type="number" id="edit-room-capacity" name="capacity" class="form-input" placeholder=" " min="1" value="${t.capacity||1}" required>
              <label for="edit-room-capacity">Capacity (guests) *</label>
            </div>
            <div class="form-group">
              <textarea id="edit-room-description" name="description" class="form-input" placeholder=" " rows="3">${t.description||""}</textarea>
              <label for="edit-room-description">Description</label>
            </div>
            <div class="form-group">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="checkbox" id="edit-room-available" name="available" ${t.available?"checked":""} style="width: auto;">
                <span>Room is available</span>
              </label>
            </div>
            <div class="form-group">
              <label for="edit-room-image" class="image-upload-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 8px;">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                Room Image
              </label>
              ${t.imageUrl?`
                <div class="current-image-container">
                  <div class="current-image-wrapper">
                    <img src="${t.imageUrl}" alt="Current image" class="current-image">
                    <span class="current-image-badge">Current Image</span>
                  </div>
                  <p class="current-image-label">This image will be replaced if you upload a new one</p>
                </div>
              `:`
                <p class="no-image-message">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 6px;">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  No image uploaded yet
                </p>
              `}
              <div class="image-upload-wrapper">
                <input type="file" id="edit-room-image" name="image" accept="image/*" class="image-upload-input">
                <label for="edit-room-image" class="image-upload-button">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span>${t.imageUrl?"Replace Image":"Choose Image"}</span>
                </label>
                <small class="image-upload-hint">${t.imageUrl?"Upload a new image to replace the current one":"Upload an image for this room"}</small>
              </div>
              <div id="edit-room-image-preview" class="image-preview-container" style="display: none;">
                <div class="image-preview-wrapper">
                  <img id="edit-room-image-preview-img" src="" alt="Preview" class="image-preview">
                  <button type="button" class="image-preview-remove" onclick="const input = document.getElementById('edit-room-image'); input.value=''; document.getElementById('edit-room-image-preview').style.display='none';" aria-label="Remove preview">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                <p class="image-preview-label">New Image Preview</p>
              </div>
            </div>
          </form>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-secondary" onclick="this.closest('.admin-modal-overlay').remove()">Cancel</button>
          <button type="submit" form="edit-room-form" class="btn btn-primary">Update Room</button>
        </div>
      </div>
    `,document.body.appendChild(o);const a=o.querySelector(".admin-modal-body");a&&a.addEventListener("wheel",i=>{i.stopPropagation();const{scrollTop:c,scrollHeight:m,clientHeight:d}=a,u=i.deltaY<0,y=i.deltaY>0,b=c===0,f=c+d>=m-1;u&&b||y&&f||(a.scrollTop+=i.deltaY,i.preventDefault())},{passive:!1});const s=o.querySelector("#edit-room-image"),r=o.querySelector("#edit-room-image-preview"),l=o.querySelector("#edit-room-image-preview-img");s&&(s.setAttribute("tabindex","0"),s.style.position="absolute",s.style.width="1px",s.style.height="1px",s.style.opacity="0",s.style.overflow="hidden"),s.addEventListener("change",i=>{const c=i.target.files[0];if(c){if(!c.type.startsWith("image/")){n("Please select a valid image file","error"),i.target.value="";return}if(c.size>5*1024*1024){n("Image size must be less than 5MB","error"),i.target.value="";return}const m=new FileReader;m.onload=d=>{l.src=d.target.result,r.style.display="block"},m.onerror=()=>{n("Error reading image file","error"),i.target.value=""},m.readAsDataURL(c)}else r.style.display="none"}),o.querySelector(".form-input").focus()},window.adminUpdateRoom=async(e,t)=>{e.preventDefault();const o=e.target,a=o.closest(".admin-modal-overlay"),s=o.querySelector("#edit-room-name").value.trim(),r=o.querySelector("#edit-room-type").value.trim(),l=parseFloat(o.querySelector("#edit-room-price").value),i=parseInt(o.querySelector("#edit-room-capacity").value),c=o.querySelector("#edit-room-description").value.trim(),m=o.querySelector("#edit-room-available").checked,d=o.querySelector("#edit-room-image").files[0];if(!s||!r||isNaN(l)||l<0||isNaN(i)||i<=0){n("Please fill in all required fields correctly","error");return}try{const{doc:u,updateDoc:y,serverTimestamp:b,getDoc:f}=await h(async()=>{const{doc:p,updateDoc:w,serverTimestamp:R,getDoc:_}=await import("./index-B37-VSpT.js").then($=>$.i);return{doc:p,updateDoc:w,serverTimestamp:R,getDoc:_}},__vite__mapDeps([0,1])),{db:x}=await h(async()=>{const{db:p}=await import("./index-B37-VSpT.js").then(w=>w.k);return{db:p}},__vite__mapDeps([0,1])),g={name:s,type:r,price:l,capacity:i,available:m,description:c||"",updatedAt:b()};if(d)try{if(!d.type.startsWith("image/")){n("Please select a valid image file","error");return}if(d.size>5*1024*1024){n("Image size must be less than 5MB","error");return}n("Uploading image...","info");const p=await E(d,t);g.images=[p],g.imageUrl=p,n("Image uploaded successfully","success")}catch(p){console.error("Error uploading image:",p),n("Room updated but image upload failed: "+(p.message||"Unknown error"),"warning")}await y(u(x,"rooms",t),g),n("Room updated successfully","success"),a.remove(),setTimeout(()=>location.reload(),1e3)}catch(u){console.error("Error updating room:",u),n("Failed to update room: "+(u.message||"Unknown error"),"error")}},window.adminDeleteRoom=async e=>{if(confirm("Are you sure you want to delete this room? This action cannot be undone."))try{const{doc:t,deleteDoc:o}=await h(async()=>{const{doc:s,deleteDoc:r}=await import("./index-B37-VSpT.js").then(l=>l.i);return{doc:s,deleteDoc:r}},__vite__mapDeps([0,1])),{db:a}=await h(async()=>{const{db:s}=await import("./index-B37-VSpT.js").then(r=>r.k);return{db:s}},__vite__mapDeps([0,1]));await o(t(a,"rooms",e)),n("Room deleted successfully","success"),setTimeout(()=>location.reload(),1e3)}catch(t){console.error("Error deleting room:",t),n("Failed to delete room: "+(t.message||"Unknown error"),"error")}},window.adminSearchRooms=e=>{const t=document.querySelectorAll(".admin-room-card"),o=e.toLowerCase();t.forEach(a=>{const s=a.dataset.name?.toLowerCase()||"",r=a.dataset.type?.toLowerCase()||"",l=!o||s.includes(o)||r.includes(o);a.style.display=l?"":"none"}),A()},window.adminFilterRooms=e=>{const t=document.querySelectorAll(".admin-room-card"),o=document.getElementById("rooms-search-input")?.value?.toLowerCase()||"";t.forEach(a=>{const s=e==="all"||e==="available"&&a.dataset.available==="true"||e==="unavailable"&&a.dataset.available==="false",r=a.dataset.name?.toLowerCase()||"",l=a.dataset.type?.toLowerCase()||"",i=!o||r.includes(o)||l.includes(o);s&&i?a.style.display="":a.style.display="none"}),document.querySelectorAll(".rooms-filter-btn").forEach(a=>{a.classList.remove("active")}),document.querySelector(`[data-filter="${e}"]`)?.classList.add("active"),A()};function A(){const e=document.querySelectorAll('.admin-room-card:not([style*="display: none"])').length,t=document.querySelectorAll(".admin-room-card").length,o=document.getElementById("rooms-count");o&&(o.textContent=`Showing ${e} of ${t} rooms`)}return k?'<div class="admin-loading">Loading rooms...</div>':v.length===0?`
      <div class="admin-section-header">
        <div>
          <h2>Rooms Management</h2>
          <p>Manage room availability and details</p>
        </div>
        <div class="admin-actions">
          <button class="btn btn-primary" onclick="adminShowAddRoomModal()" aria-label="Add new room">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Room
          </button>
        </div>
      </div>
      <div class="admin-empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        <h3>No Rooms Yet</h3>
        <p>Add your first room to get started.</p>
        <button class="btn btn-primary" onclick="adminShowAddRoomModal()" style="margin-top: 16px;">
          Add Your First Room
        </button>
      </div>
    `:`
    <div class="admin-section-header">
      <div>
        <h2>Rooms Management</h2>
        <p>Manage room availability and details</p>
      </div>
      <div class="admin-actions">
        <button class="btn btn-primary" onclick="adminShowAddRoomModal()" aria-label="Add new room">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Room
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
        <input type="text" id="rooms-search-input" placeholder="Search by name or type..." class="form-input" onkeyup="adminSearchRooms(this.value)">
      </div>
      <div class="admin-filters">
        <button class="rooms-filter-btn filter-btn active" data-filter="all" onclick="adminFilterRooms('all')">
          All <span class="filter-count">(${v.length})</span>
        </button>
        <button class="rooms-filter-btn filter-btn" data-filter="available" onclick="adminFilterRooms('available')">
          Available <span class="filter-count">(${v.filter(e=>e.available).length})</span>
        </button>
        <button class="rooms-filter-btn filter-btn" data-filter="unavailable" onclick="adminFilterRooms('unavailable')">
          Unavailable <span class="filter-count">(${v.filter(e=>!e.available).length})</span>
        </button>
      </div>
    </div>
    
    <div id="rooms-count" style="margin: 16px 0; color: var(--color-muted); font-size: 14px;">
      Showing ${v.length} of ${v.length} rooms
    </div>
    
    <div class="admin-rooms-grid">
      ${v.map(e=>`
        <div class="admin-room-card" data-name="${(e.name||"").toLowerCase()}" data-type="${(e.type||"").toLowerCase()}" data-available="${e.available}">
          <div class="room-card-header">
            <h3>${e.name||e.type||"Room"}</h3>
            <span class="room-status ${e.available?"available":"unavailable"}" style="background: ${S(e.available)}15; color: ${S(e.available)}; border: 1px solid ${S(e.available)}40;">
              ${e.available?"Available":"Unavailable"}
            </span>
          </div>
          <div class="room-card-body">
            ${e.imageUrl?`
              <div style="margin-bottom: 12px;">
                <img src="${e.imageUrl}" alt="${e.name||e.type}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; border: 2px solid var(--border);">
              </div>
            `:""}
            <p><strong>Type:</strong> ${e.type||"N/A"}</p>
            <p><strong>Price:</strong> ${D(e.price)}/night</p>
            <p><strong>Capacity:</strong> ${e.capacity||"N/A"} guest${(e.capacity||1)!==1?"s":""}</p>
            ${e.description?`<p style="margin-top: 8px; color: var(--color-muted); font-size: 14px;">${e.description.length>100?e.description.substring(0,100)+"...":e.description}</p>`:""}
          </div>
          <div class="room-card-actions">
            <button class="btn btn-sm btn-primary" onclick="adminShowEditRoomModal('${e.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              Edit
            </button>
            <button class="btn btn-sm btn-danger" onclick="adminDeleteRoom('${e.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              Delete
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `}export{C as AdminRoomsManager};
//# sourceMappingURL=adminRoomsManager-B03YQP9r.js.map
