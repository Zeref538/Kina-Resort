// Admin Bookings Management Component

import { showToast } from './toast.js';
import { collection, getDocs, query, orderBy, where, updateDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebaseClient.js';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../lib/firebaseClient.js';

// Initialize cancel booking function only if functions are available
let cancelBookingFn = null;
if (functions && !functions._error) {
  try {
    cancelBookingFn = httpsCallable(functions, 'cancelBooking');
  } catch (error) {
    console.warn('Failed to initialize cancelBooking function:', error);
  }
}

export async function AdminBookingsManager() {
  let bookings = [];
  let loading = true;
  
  // Fetch all bookings
  try {
    const bookingsSnapshot = await getDocs(
      query(collection(db, 'bookings'), orderBy('createdAt', 'desc'))
    );
    
    bookings = bookingsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      checkIn: doc.data().checkIn?.toDate?.()?.toISOString()?.split('T')[0] || doc.data().checkIn,
      checkOut: doc.data().checkOut?.toDate?.()?.toISOString()?.split('T')[0] || doc.data().checkOut,
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    }));
    
    loading = false;
  } catch (error) {
    console.error('Error fetching bookings:', error);
    showToast('Failed to load bookings', 'error');
    loading = false;
  }
  
  // Filter handlers
  window.adminFilterBookings = (status) => {
    const rows = document.querySelectorAll('.admin-booking-row');
    const searchValue = document.getElementById('bookings-search-input')?.value?.toLowerCase() || '';
    
    rows.forEach(row => {
      const matchesStatus = status === 'all' || row.dataset.status === status;
      const matchesSearch = !searchValue || 
        row.dataset.guest.includes(searchValue) ||
        row.dataset.bookingId.includes(searchValue) ||
        row.dataset.type.includes(searchValue);
      
      if (matchesStatus && matchesSearch) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
    
    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${status}"]`)?.classList.add('active');
    
    // Update visible count
    updateVisibleCount();
  };
  
  // Search handler
  window.adminSearchBookings = (searchValue) => {
    const searchLower = searchValue.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const rows = document.querySelectorAll('.admin-booking-row');
    
    rows.forEach(row => {
      const matchesStatus = activeFilter === 'all' || row.dataset.status === activeFilter;
      const matchesSearch = !searchLower || 
        row.dataset.guest.includes(searchLower) ||
        row.dataset.bookingId.includes(searchLower) ||
        row.dataset.type.includes(searchLower);
      
      if (matchesStatus && matchesSearch) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
    
    updateVisibleCount();
  };
  
  // Update visible count
  function updateVisibleCount() {
    const visibleRows = document.querySelectorAll('.admin-booking-row:not([style*="display: none"])').length;
    const totalRows = document.querySelectorAll('.admin-booking-row').length;
    // Could add a counter display here if needed
  }
  
  // View booking details
  window.adminViewBookingDetails = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) {
      showToast('Booking not found', 'error');
      return;
    }
    
    const details = `
Booking ID: ${booking.id}
Guest: ${booking.contactEmail || booking.email || 'N/A'}
Phone: ${booking.contactNumber || 'N/A'}
Type: ${getBookingType(booking)}
Check-In: ${formatDate(booking.checkIn)}${booking.start_time ? ` at ${booking.start_time}` : ''}
Check-Out: ${formatDate(booking.checkOut)}${booking.end_time ? ` at ${booking.end_time}` : ''}
Guests: ${formatGuests(booking.guests)}
Amount: ₱${(booking.totalAmount || 0).toLocaleString()}
Status: ${booking.status}
Payment: ${booking.paymentStatus || 'N/A'}
${booking.specialRequests ? `Special Requests: ${booking.specialRequests}` : ''}
    `.trim();
    
    alert(details);
  };
  
  // Update booking status
  window.adminUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      const { serverTimestamp } = await import('firebase/firestore');
      await updateDoc(doc(db, 'bookings', bookingId), {
        status: newStatus,
        updatedAt: serverTimestamp()
      });
      
      showToast('Booking status updated', 'success');
      // Reload after a short delay to show the toast
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error updating booking:', error);
      showToast('Failed to update booking: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  // Cancel booking
  window.adminCancelBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }
    
    try {
      if (!cancelBookingFn) {
        // Fallback: update directly in Firestore if function not available
        await updateDoc(doc(db, 'bookings', bookingId), {
          status: 'cancelled',
          cancelledAt: new Date(),
          updatedAt: new Date()
        });
        showToast('Booking cancelled successfully', 'success');
        location.reload();
        return;
      }
      
      const result = await cancelBookingFn({ bookingId });
      if (result.data?.success) {
        showToast('Booking cancelled successfully', 'success');
        location.reload();
      } else {
        throw new Error(result.data?.message || 'Failed to cancel booking');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      showToast(error.message || 'Failed to cancel booking', 'error');
    }
  };
  
  // Helper function to format dates
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };
  
  // Helper function to get status badge color
  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      confirmed: '#10b981',
      completed: '#0ea5e9',
      cancelled: '#ef4444',
      waiting_payment: '#8b5cf6'
    };
    return colors[status] || '#64748b';
  };
  
  // Helper function to format guest count
  const formatGuests = (guests) => {
    if (!guests) return 'N/A';
    if (typeof guests === 'object') {
      const adults = guests.adults || 0;
      const children = guests.children || 0;
      if (children > 0) {
        return `${adults} Adult${adults !== 1 ? 's' : ''}, ${children} Child${children !== 1 ? 'ren' : ''}`;
      }
      return `${adults} Guest${adults !== 1 ? 's' : ''}`;
    }
    return `${guests} Guest${guests !== 1 ? 's' : ''}`;
  };
  
  // Helper function to get room/package name
  const getBookingType = (booking) => {
    if (booking.roomId) return booking.roomName || 'Room';
    if (booking.packageId) return booking.packageName || 'Package';
    if (booking.hallId) return booking.hallName || 'Function Hall';
    if (booking.selectedCottages && booking.selectedCottages.length > 0) return 'Cottage';
    return booking.category || 'Booking';
  };
  
  // Export bookings to CSV
  window.adminExportBookings = function() {
    try {
      // Get visible bookings from DOM or use all bookings
      const visibleRows = document.querySelectorAll('.admin-booking-row:not([style*="display: none"])');
      
      if (visibleRows.length === 0) {
        showToast('No bookings to export', 'warning');
        return;
      }
      
      // CSV header
      let csv = 'Booking ID,Guest Email,Contact Number,Check-In,Check-Out,Guests,Amount,Status,Type,Payment Status,Created At\n';
      
      // Process each visible row
      visibleRows.forEach(row => {
        const bookingId = row.dataset.bookingId || '';
        const guest = row.dataset.guest || '';
        const status = row.dataset.status || '';
        const type = row.dataset.type || '';
        
        // Get booking data from the bookings array
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) {
          // Fallback: try to extract from DOM cells
          const cells = row.querySelectorAll('td');
          if (cells.length >= 7) {
            const bookingIdCell = cells[0]?.textContent?.trim() || '';
            const guestCell = cells[1]?.textContent?.trim() || '';
            const checkInCell = cells[2]?.textContent?.trim() || '';
            const checkOutCell = cells[3]?.textContent?.trim() || '';
            const guestsCell = cells[4]?.textContent?.trim() || '';
            const amountCell = cells[5]?.textContent?.trim().replace(/[₱,]/g, '') || '0';
            const statusCell = cells[6]?.querySelector('select')?.value || cells[6]?.textContent?.trim() || '';
            
            // Escape quotes in CSV
            const escapeCSV = (str) => {
              if (!str) return '';
              return String(str).replace(/"/g, '""');
            };
            
            csv += `"${escapeCSV(bookingIdCell)}","${escapeCSV(guestCell)}","","${escapeCSV(checkInCell)}","${escapeCSV(checkOutCell)}","${escapeCSV(guestsCell)}","${escapeCSV(amountCell)}","${escapeCSV(statusCell)}","${escapeCSV(type)}","",""\n`;
          }
          return;
        }
        
        // Use booking data
        const checkIn = formatDate(booking.checkIn) || '';
        const checkOut = formatDate(booking.checkOut) || '';
        const guests = formatGuests(booking.guests) || '';
        const amount = (booking.totalAmount || 0).toString();
        const contactNumber = booking.contactNumber || '';
        const paymentStatus = booking.paymentStatus || '';
        const createdAt = booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : '';
        
        // Escape quotes in CSV
        const escapeCSV = (str) => {
          if (!str) return '';
          return String(str).replace(/"/g, '""');
        };
        
        csv += `"${escapeCSV(bookingId)}","${escapeCSV(guest)}","${escapeCSV(contactNumber)}","${escapeCSV(checkIn)}","${escapeCSV(checkOut)}","${escapeCSV(guests)}","${escapeCSV(amount)}","${escapeCSV(status)}","${escapeCSV(type)}","${escapeCSV(paymentStatus)}","${escapeCSV(createdAt)}"\n`;
      });
      
      // Create and download CSV file
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bookings-' + new Date().toISOString().split('T')[0] + '.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      showToast(`Exported ${visibleRows.length} booking(s) to CSV`, 'success');
    } catch (error) {
      console.error('Error exporting CSV:', error);
      showToast('Failed to export CSV: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  if (loading) {
    return '<div class="admin-loading">Loading bookings...</div>';
  }
  
  if (bookings.length === 0) {
    return `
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
    `;
  }
  
  return `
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
          All <span class="filter-count">(${bookings.length})</span>
        </button>
        <button class="filter-btn" data-filter="pending" onclick="adminFilterBookings('pending')">
          Pending <span class="filter-count">(${bookings.filter(b => b.status === 'pending').length})</span>
        </button>
        <button class="filter-btn" data-filter="confirmed" onclick="adminFilterBookings('confirmed')">
          Confirmed <span class="filter-count">(${bookings.filter(b => b.status === 'confirmed').length})</span>
        </button>
        <button class="filter-btn" data-filter="completed" onclick="adminFilterBookings('completed')">
          Completed <span class="filter-count">(${bookings.filter(b => b.status === 'completed').length})</span>
        </button>
        <button class="filter-btn" data-filter="cancelled" onclick="adminFilterBookings('cancelled')">
          Cancelled <span class="filter-count">(${bookings.filter(b => b.status === 'cancelled').length})</span>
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
          ${bookings.map(booking => {
            const statusColor = getStatusColor(booking.status);
            const guestName = booking.contactEmail || booking.email || 'N/A';
            const bookingType = getBookingType(booking);
            
            return `
            <tr class="admin-booking-row" data-status="${booking.status}" data-booking-id="${booking.id}" data-guest="${guestName.toLowerCase()}" data-type="${bookingType.toLowerCase()}">
              <td>
                <div class="booking-id-cell">
                  <code style="font-size: 12px; color: var(--color-accent);">${booking.id.substring(0, 8)}...</code>
                </div>
              </td>
              <td>
                <div class="booking-guest-cell">
                  <div class="guest-email">${guestName}</div>
                  ${booking.contactNumber ? `<div class="guest-phone" style="font-size: 12px; color: var(--color-muted);">${booking.contactNumber}</div>` : ''}
                </div>
              </td>
              <td>
                <div class="booking-type-badge">${bookingType}</div>
              </td>
              <td>
                <div class="booking-date-cell">
                  <div style="font-weight: 600;">${formatDate(booking.checkIn)}</div>
                  ${booking.start_time ? `<div style="font-size: 12px; color: var(--color-muted);">${booking.start_time}</div>` : ''}
                </div>
              </td>
              <td>
                <div class="booking-date-cell">
                  <div style="font-weight: 600;">${formatDate(booking.checkOut)}</div>
                  ${booking.end_time ? `<div style="font-size: 12px; color: var(--color-muted);">${booking.end_time}</div>` : ''}
                </div>
              </td>
              <td>
                <div class="booking-guests-cell">${formatGuests(booking.guests)}</div>
              </td>
              <td>
                <div class="booking-amount-cell" style="font-weight: 700; color: var(--color-accent);">
                  ₱${(booking.totalAmount || 0).toLocaleString()}
                </div>
              </td>
              <td>
                <select class="status-select" onchange="adminUpdateBookingStatus('${booking.id}', this.value)" style="background: ${statusColor}15; border-color: ${statusColor}40; color: ${statusColor};">
                  <option value="pending" ${booking.status === 'pending' ? 'selected' : ''}>Pending</option>
                  <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                  <option value="completed" ${booking.status === 'completed' ? 'selected' : ''}>Completed</option>
                  <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
              </td>
              <td>
                <div class="booking-actions">
                  <button class="btn btn-sm btn-secondary" onclick="adminViewBookingDetails('${booking.id}')" title="View Details">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  </button>
                  ${booking.status !== 'cancelled' ? `
                    <button class="btn btn-sm btn-danger" onclick="adminCancelBooking('${booking.id}')" title="Cancel Booking">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  ` : ''}
                </div>
              </td>
            </tr>
          `;
          }).join('')}
        </tbody>
      </table>
    </div>
    
    <div class="bookings-summary">
      <div class="bookings-summary-item">
        <span class="summary-label">Total Bookings:</span>
        <span class="summary-value">${bookings.length}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Total Revenue:</span>
        <span class="summary-value">₱${bookings.filter(b => b.status === 'confirmed' || b.status === 'completed').reduce((sum, b) => sum + (b.totalAmount || 0), 0).toLocaleString()}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Pending:</span>
        <span class="summary-value" style="color: #f59e0b;">${bookings.filter(b => b.status === 'pending').length}</span>
      </div>
    </div>
    
    
  `;
}

