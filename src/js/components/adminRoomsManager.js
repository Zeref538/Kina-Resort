// Admin Rooms Management Component

import { showToast } from './toast.js';

// Helper functions
const formatPrice = (price) => {
  return `₱${(price || 0).toLocaleString()}`;
};

const getStatusColor = (available) => {
  return available ? '#10b981' : '#ef4444';
};

export async function AdminRoomsManager() {
  let rooms = [];
  let loading = true;
  
  try {
    // Get all rooms (including unavailable) for admin
    const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    const roomsSnapshot = await getDocs(
      query(collection(db, 'rooms'), orderBy('createdAt', 'desc'))
    );
    rooms = roomsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    loading = false;
  } catch (error) {
    console.error('Error fetching rooms:', error);
    showToast('Failed to load rooms', 'error');
    loading = false;
  }
  
  // Show add room modal
  window.adminShowAddRoomModal = () => {
    const modal = document.createElement('div');
    modal.className = 'admin-modal-overlay';
    modal.innerHTML = `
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
    `;
    document.body.appendChild(modal);
    
    // Enable mouse wheel scrolling in modal body
    const modalBody = modal.querySelector('.admin-modal-body');
    if (modalBody) {
      modalBody.addEventListener('wheel', (e) => {
        e.stopPropagation();
        const { scrollTop, scrollHeight, clientHeight } = modalBody;
        const isScrollingUp = e.deltaY < 0;
        const isScrollingDown = e.deltaY > 0;
        const isAtTop = scrollTop === 0;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
        
        if ((isScrollingUp && isAtTop) || (isScrollingDown && isAtBottom)) {
          return;
        }
        
        modalBody.scrollTop += e.deltaY;
        e.preventDefault();
      }, { passive: false });
    }
    
    // Image preview handler
    const imageInput = modal.querySelector('#room-image');
    const previewDiv = modal.querySelector('#room-image-preview');
    const previewImg = modal.querySelector('#room-image-preview-img');
    
    // Improve file input accessibility
    if (imageInput) {
      imageInput.setAttribute('tabindex', '0');
      imageInput.style.position = 'absolute';
      imageInput.style.width = '1px';
      imageInput.style.height = '1px';
      imageInput.style.opacity = '0';
      imageInput.style.overflow = 'hidden';
    }
    
    imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          previewImg.src = event.target.result;
          previewDiv.style.display = 'block';
        };
        reader.readAsDataURL(file);
      } else {
        previewDiv.style.display = 'none';
      }
    });
    
    modal.querySelector('.form-input').focus();
  };

  // Upload image to Firebase Storage
  async function uploadRoomImage(file, roomId) {
    try {
      const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
      const { storage } = await import('../lib/firebaseClient.js');
      
      if (!storage || storage._error) {
        throw new Error('Storage not available');
      }
      
      // Create a unique filename
      const timestamp = Date.now();
      const filename = `rooms/${roomId || 'temp'}_${timestamp}_${file.name}`;
      const storageRef = ref(storage, filename);
      
      // Upload file
      await uploadBytes(storageRef, file);
      
      // Get download URL
      const downloadURL = await getDownloadURL(storageRef);
      return downloadURL;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  }

  // Add room handler
  window.adminAddRoom = async (e) => {
    e.preventDefault();
    const form = e.target;
    const modal = form.closest('.admin-modal-overlay');
    
    const name = form.querySelector('#room-name').value.trim();
    const type = form.querySelector('#room-type').value.trim();
    const price = parseFloat(form.querySelector('#room-price').value);
    const capacity = parseInt(form.querySelector('#room-capacity').value);
    const description = form.querySelector('#room-description').value.trim();
    const available = form.querySelector('#room-available').checked;
    const imageFile = form.querySelector('#room-image').files[0];
    
    if (!name || !type || isNaN(price) || price <= 0 || isNaN(capacity) || capacity <= 0) {
      showToast('Please fill in all required fields correctly', 'error');
      return;
    }
    
    try {
      const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
      const { db } = await import('../lib/firebaseClient.js');
      
      // Create room document first to get ID
      const roomRef = await addDoc(collection(db, 'rooms'), {
        name,
        type,
        price,
        capacity,
        available,
        description: description || '',
        amenities: [],
        images: [],
        imageUrl: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Upload image if provided
      let imageUrl = '';
      if (imageFile) {
        try {
          // Validate file before upload
          if (!imageFile.type.startsWith('image/')) {
            showToast('Please select a valid image file', 'error');
            return;
          }
          
          if (imageFile.size > 5 * 1024 * 1024) {
            showToast('Image size must be less than 5MB', 'error');
            return;
          }
          
          showToast('Uploading image...', 'info');
          imageUrl = await uploadRoomImage(imageFile, roomRef.id);
          
          // Update room with image URL
          const { doc, updateDoc } = await import('firebase/firestore');
          await updateDoc(doc(db, 'rooms', roomRef.id), {
            images: [imageUrl],
            imageUrl: imageUrl,
            updatedAt: serverTimestamp()
          });
          showToast('Image uploaded successfully', 'success');
        } catch (imageError) {
          console.error('Error uploading image:', imageError);
          showToast('Room added but image upload failed: ' + (imageError.message || 'Unknown error'), 'warning');
        }
      }
      
      showToast('Room added successfully', 'success');
      modal.remove();
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error adding room:', error);
      showToast('Failed to add room: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  // Show edit room modal
  window.adminShowEditRoomModal = (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) {
      showToast('Room not found', 'error');
      return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'admin-modal-overlay';
    modal.innerHTML = `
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
          <form id="edit-room-form" onsubmit="adminUpdateRoom(event, '${roomId}')">
            <div class="form-group">
              <input type="text" id="edit-room-name" name="name" class="form-input" placeholder=" " value="${room.name || ''}" required>
              <label for="edit-room-name">Room Name *</label>
            </div>
            <div class="form-group">
              <input type="text" id="edit-room-type" name="type" class="form-input" placeholder=" " value="${room.type || ''}" required>
              <label for="edit-room-type">Room Type *</label>
            </div>
            <div class="form-group">
              <input type="number" id="edit-room-price" name="price" class="form-input" placeholder=" " min="0" step="0.01" value="${room.price || 0}" required>
              <label for="edit-room-price">Price per Night (₱) *</label>
            </div>
            <div class="form-group">
              <input type="number" id="edit-room-capacity" name="capacity" class="form-input" placeholder=" " min="1" value="${room.capacity || 1}" required>
              <label for="edit-room-capacity">Capacity (guests) *</label>
            </div>
            <div class="form-group">
              <textarea id="edit-room-description" name="description" class="form-input" placeholder=" " rows="3">${room.description || ''}</textarea>
              <label for="edit-room-description">Description</label>
            </div>
            <div class="form-group">
              <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="checkbox" id="edit-room-available" name="available" ${room.available ? 'checked' : ''} style="width: auto;">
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
              ${room.imageUrl ? `
                <div class="current-image-container">
                  <div class="current-image-wrapper">
                    <img src="${room.imageUrl}" alt="Current image" class="current-image">
                    <span class="current-image-badge">Current Image</span>
                  </div>
                  <p class="current-image-label">This image will be replaced if you upload a new one</p>
                </div>
              ` : `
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
                  <span>${room.imageUrl ? 'Replace Image' : 'Choose Image'}</span>
                </label>
                <small class="image-upload-hint">${room.imageUrl ? 'Upload a new image to replace the current one' : 'Upload an image for this room'}</small>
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
    `;
    document.body.appendChild(modal);
    
    // Enable mouse wheel scrolling in modal body
    const modalBody = modal.querySelector('.admin-modal-body');
    if (modalBody) {
      modalBody.addEventListener('wheel', (e) => {
        e.stopPropagation();
        const { scrollTop, scrollHeight, clientHeight } = modalBody;
        const isScrollingUp = e.deltaY < 0;
        const isScrollingDown = e.deltaY > 0;
        const isAtTop = scrollTop === 0;
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
        
        if ((isScrollingUp && isAtTop) || (isScrollingDown && isAtBottom)) {
          // Prevent scrolling when at boundaries
          return;
        }
        
        // Allow normal scrolling
        modalBody.scrollTop += e.deltaY;
        e.preventDefault();
      }, { passive: false });
    }
    
    // Image preview handler
    const imageInput = modal.querySelector('#edit-room-image');
    const previewDiv = modal.querySelector('#edit-room-image-preview');
    const previewImg = modal.querySelector('#edit-room-image-preview-img');
    
    // Improve file input accessibility
    if (imageInput) {
      imageInput.setAttribute('tabindex', '0');
      imageInput.style.position = 'absolute';
      imageInput.style.width = '1px';
      imageInput.style.height = '1px';
      imageInput.style.opacity = '0';
      imageInput.style.overflow = 'hidden';
    }
    
    imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
          showToast('Please select a valid image file', 'error');
          e.target.value = '';
          return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          showToast('Image size must be less than 5MB', 'error');
          e.target.value = '';
          return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
          previewImg.src = event.target.result;
          previewDiv.style.display = 'block';
        };
        reader.onerror = () => {
          showToast('Error reading image file', 'error');
          e.target.value = '';
        };
        reader.readAsDataURL(file);
      } else {
        previewDiv.style.display = 'none';
      }
    });
    
    modal.querySelector('.form-input').focus();
  };

  // Update room handler
  window.adminUpdateRoom = async (e, roomId) => {
    e.preventDefault();
    const form = e.target;
    const modal = form.closest('.admin-modal-overlay');
    
    const name = form.querySelector('#edit-room-name').value.trim();
    const type = form.querySelector('#edit-room-type').value.trim();
    const price = parseFloat(form.querySelector('#edit-room-price').value);
    const capacity = parseInt(form.querySelector('#edit-room-capacity').value);
    const description = form.querySelector('#edit-room-description').value.trim();
    const available = form.querySelector('#edit-room-available').checked;
    const imageFile = form.querySelector('#edit-room-image').files[0];
    
    if (!name || !type || isNaN(price) || price < 0 || isNaN(capacity) || capacity <= 0) {
      showToast('Please fill in all required fields correctly', 'error');
      return;
    }
    
    try {
      const { doc, updateDoc, serverTimestamp, getDoc } = await import('firebase/firestore');
      const { db } = await import('../lib/firebaseClient.js');
      
      const updateData = {
        name,
        type,
        price,
        capacity,
        available,
        description: description || '',
        updatedAt: serverTimestamp()
      };
      
      // Upload new image if provided
      if (imageFile) {
        try {
          // Validate file before upload
          if (!imageFile.type.startsWith('image/')) {
            showToast('Please select a valid image file', 'error');
            return;
          }
          
          if (imageFile.size > 5 * 1024 * 1024) {
            showToast('Image size must be less than 5MB', 'error');
            return;
          }
          
          showToast('Uploading image...', 'info');
          const imageUrl = await uploadRoomImage(imageFile, roomId);
          updateData.images = [imageUrl];
          updateData.imageUrl = imageUrl;
          showToast('Image uploaded successfully', 'success');
        } catch (imageError) {
          console.error('Error uploading image:', imageError);
          showToast('Room updated but image upload failed: ' + (imageError.message || 'Unknown error'), 'warning');
          // Continue with update even if image upload fails
        }
      }
      
      // Update room data (with or without new image)
      await updateDoc(doc(db, 'rooms', roomId), updateData);
      
      showToast('Room updated successfully', 'success');
      modal.remove();
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error updating room:', error);
      showToast('Failed to update room: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  // Delete room handler
  window.adminDeleteRoom = async (roomId) => {
    if (!confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
      return;
    }
    
    try {
      const { doc, deleteDoc } = await import('firebase/firestore');
      const { db } = await import('../lib/firebaseClient.js');
      
      await deleteDoc(doc(db, 'rooms', roomId));
      showToast('Room deleted successfully', 'success');
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error deleting room:', error);
      showToast('Failed to delete room: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  // Search and filter handlers
  window.adminSearchRooms = (searchValue) => {
    const cards = document.querySelectorAll('.admin-room-card');
    const lowerSearch = searchValue.toLowerCase();
    
    cards.forEach(card => {
      const name = card.dataset.name?.toLowerCase() || '';
      const type = card.dataset.type?.toLowerCase() || '';
      const matches = !lowerSearch || name.includes(lowerSearch) || type.includes(lowerSearch);
      card.style.display = matches ? '' : 'none';
    });
    
    updateRoomsCount();
  };

  window.adminFilterRooms = (filter) => {
    const cards = document.querySelectorAll('.admin-room-card');
    const searchValue = document.getElementById('rooms-search-input')?.value?.toLowerCase() || '';
    
    cards.forEach(card => {
      const matchesFilter = filter === 'all' || 
        (filter === 'available' && card.dataset.available === 'true') ||
        (filter === 'unavailable' && card.dataset.available === 'false');
      
      const name = card.dataset.name?.toLowerCase() || '';
      const type = card.dataset.type?.toLowerCase() || '';
      const matchesSearch = !searchValue || name.includes(searchValue) || type.includes(searchValue);
      
      if (matchesFilter && matchesSearch) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
    
    document.querySelectorAll('.rooms-filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`)?.classList.add('active');
    
    updateRoomsCount();
  };

  function updateRoomsCount() {
    const visible = document.querySelectorAll('.admin-room-card:not([style*="display: none"])').length;
    const total = document.querySelectorAll('.admin-room-card').length;
    const countEl = document.getElementById('rooms-count');
    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${total} rooms`;
    }
  }

  if (loading) {
    return '<div class="admin-loading">Loading rooms...</div>';
  }

  if (rooms.length === 0) {
    return `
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
    `;
  }
  
  return `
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
          All <span class="filter-count">(${rooms.length})</span>
        </button>
        <button class="rooms-filter-btn filter-btn" data-filter="available" onclick="adminFilterRooms('available')">
          Available <span class="filter-count">(${rooms.filter(r => r.available).length})</span>
        </button>
        <button class="rooms-filter-btn filter-btn" data-filter="unavailable" onclick="adminFilterRooms('unavailable')">
          Unavailable <span class="filter-count">(${rooms.filter(r => !r.available).length})</span>
        </button>
      </div>
    </div>
    
    <div id="rooms-count" style="margin: 16px 0; color: var(--color-muted); font-size: 14px;">
      Showing ${rooms.length} of ${rooms.length} rooms
    </div>
    
    <div class="admin-rooms-grid">
      ${rooms.map(room => `
        <div class="admin-room-card" data-name="${(room.name || '').toLowerCase()}" data-type="${(room.type || '').toLowerCase()}" data-available="${room.available}">
          <div class="room-card-header">
            <h3>${room.name || room.type || 'Room'}</h3>
            <span class="room-status ${room.available ? 'available' : 'unavailable'}" style="background: ${getStatusColor(room.available)}15; color: ${getStatusColor(room.available)}; border: 1px solid ${getStatusColor(room.available)}40;">
              ${room.available ? 'Available' : 'Unavailable'}
            </span>
          </div>
          <div class="room-card-body">
            ${room.imageUrl ? `
              <div style="margin-bottom: 12px;">
                <img src="${room.imageUrl}" alt="${room.name || room.type}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; border: 2px solid var(--border);">
              </div>
            ` : ''}
            <p><strong>Type:</strong> ${room.type || 'N/A'}</p>
            <p><strong>Price:</strong> ${formatPrice(room.price)}/night</p>
            <p><strong>Capacity:</strong> ${room.capacity || 'N/A'} guest${(room.capacity || 1) !== 1 ? 's' : ''}</p>
            ${room.description ? `<p style="margin-top: 8px; color: var(--color-muted); font-size: 14px;">${room.description.length > 100 ? room.description.substring(0, 100) + '...' : room.description}</p>` : ''}
          </div>
          <div class="room-card-actions">
            <button class="btn btn-sm btn-primary" onclick="adminShowEditRoomModal('${room.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              Edit
            </button>
            <button class="btn btn-sm btn-danger" onclick="adminDeleteRoom('${room.id}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              Delete
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

