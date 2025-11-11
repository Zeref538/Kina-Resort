// Admin Reports Component

import { showToast } from './toast.js';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../lib/firebaseClient.js';

// Only initialize functions if available
let getOccupancyReportFn = null;
let getRevenueReportFn = null;

if (functions && !functions._error) {
  try {
    getOccupancyReportFn = httpsCallable(functions, 'getOccupancyReport');
    getRevenueReportFn = httpsCallable(functions, 'getRevenueReport');
  } catch (error) {
    console.warn('Failed to initialize report functions:', error);
  }
}

// Helper functions
const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return 'N/A';
  }
};

const getDatePresets = () => {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const startOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const endOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
  const startOfYear = new Date(today.getFullYear(), 0, 1);
  
  return {
    today: {
      start: startOfToday.toISOString().split('T')[0],
      end: today.toISOString().split('T')[0],
      label: 'Today'
    },
    thisWeek: {
      start: startOfWeek.toISOString().split('T')[0],
      end: today.toISOString().split('T')[0],
      label: 'This Week'
    },
    thisMonth: {
      start: startOfMonth.toISOString().split('T')[0],
      end: today.toISOString().split('T')[0],
      label: 'This Month'
    },
    lastMonth: {
      start: startOfLastMonth.toISOString().split('T')[0],
      end: endOfLastMonth.toISOString().split('T')[0],
      label: 'Last Month'
    },
    thisYear: {
      start: startOfYear.toISOString().split('T')[0],
      end: today.toISOString().split('T')[0],
      label: 'This Year'
    }
  };
};

export async function AdminReports() {
  let occupancyReport = null;
  let revenueReport = null;
  let loading = true;
  let currentStartDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
  let currentEndDate = new Date().toISOString().split('T')[0];
  
  // Fetch reports on initial load
  if (getOccupancyReportFn && getRevenueReportFn) {
    try {
      const [occupancyResult, revenueResult] = await Promise.all([
        getOccupancyReportFn({ startDate: currentStartDate, endDate: currentEndDate }),
        getRevenueReportFn({ startDate: currentStartDate, endDate: currentEndDate })
      ]);
      
      // Handle response format: data.data or data
      occupancyReport = occupancyResult.data?.data || occupancyResult.data;
      revenueReport = revenueResult.data?.data || revenueResult.data;
      loading = false;
    } catch (error) {
      console.error('Error fetching reports:', error);
      showToast('Failed to load reports: ' + (error.message || 'Unknown error'), 'error');
      loading = false;
    }
  } else {
    console.warn('Report functions not available');
    loading = false;
  }
  
  // Set date preset
  window.adminSetDatePreset = (preset) => {
    const presets = getDatePresets();
    const presetData = presets[preset];
    if (presetData) {
      const startInput = document.getElementById('report-start-date');
      const endInput = document.getElementById('report-end-date');
      if (startInput) startInput.value = presetData.start;
      if (endInput) endInput.value = presetData.end;
      
      // Update active preset button
      document.querySelectorAll('.date-preset-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      document.querySelector(`[data-preset="${preset}"]`)?.classList.add('active');
    }
  };

  // Generate both reports
  window.adminGenerateAllReports = async () => {
    const startDate = document.getElementById('report-start-date')?.value;
    const endDate = document.getElementById('report-end-date')?.value;
    
    if (!startDate || !endDate) {
      showToast('Please select both start and end dates', 'error');
      return;
    }
    
    if (new Date(startDate) > new Date(endDate)) {
      showToast('Start date must be before end date', 'error');
      return;
    }
    
    if (!getOccupancyReportFn || !getRevenueReportFn) {
      showToast('Report functions not available', 'error');
      return;
    }
    
    const loadingEl = document.getElementById('reports-loading');
    if (loadingEl) loadingEl.style.display = 'flex';
    
    try {
      const [occupancyResult, revenueResult] = await Promise.all([
        getOccupancyReportFn({ startDate, endDate }),
        getRevenueReportFn({ startDate, endDate })
      ]);
      
      // Handle response format: data.data or data
      occupancyReport = occupancyResult.data?.data || occupancyResult.data;
      revenueReport = revenueResult.data?.data || revenueResult.data;
      currentStartDate = startDate;
      currentEndDate = endDate;
      
      // Update the UI
      updateReportsDisplay();
      
      showToast('Reports generated successfully', 'success');
    } catch (error) {
      console.error('Error generating reports:', error);
      showToast('Failed to generate reports: ' + (error.message || 'Unknown error'), 'error');
    } finally {
      if (loadingEl) loadingEl.style.display = 'none';
    }
  };

  // Generate single report
  window.adminGenerateReport = async (type) => {
    const startDate = document.getElementById('report-start-date')?.value;
    const endDate = document.getElementById('report-end-date')?.value;
    
    if (!startDate || !endDate) {
      showToast('Please select both start and end dates', 'error');
      return;
    }
    
    if (!getOccupancyReportFn || !getRevenueReportFn) {
      showToast('Report functions not available', 'error');
      return;
    }
    
    const loadingEl = document.getElementById('reports-loading');
    if (loadingEl) loadingEl.style.display = 'flex';
    
    try {
      if (type === 'occupancy') {
        const result = await getOccupancyReportFn({ startDate, endDate });
        occupancyReport = result.data?.data || result.data;
        showToast('Occupancy report generated', 'success');
      } else if (type === 'revenue') {
        const result = await getRevenueReportFn({ startDate, endDate });
        revenueReport = result.data?.data || result.data;
        showToast('Revenue report generated', 'success');
      }
      
      currentStartDate = startDate;
      currentEndDate = endDate;
      updateReportsDisplay();
    } catch (error) {
      console.error('Error generating report:', error);
      showToast('Failed to generate report: ' + (error.message || 'Unknown error'), 'error');
    } finally {
      if (loadingEl) loadingEl.style.display = 'none';
    }
  };

  // Update reports display without reloading
  function updateReportsDisplay() {
    const occupancyCard = document.getElementById('occupancy-report-card');
    const revenueCard = document.getElementById('revenue-report-card');
    
    if (occupancyCard && occupancyReport) {
      occupancyCard.innerHTML = `
        <div class="report-card-header">
          <h3>Occupancy Report</h3>
          <span class="report-date-range">${formatDate(currentStartDate)} - ${formatDate(currentEndDate)}</span>
        </div>
        <div class="report-stats">
          <div class="report-stat highlight">
            <span class="stat-label">Occupancy Rate</span>
            <span class="stat-value large">${Math.round(parseFloat(occupancyReport.occupancyRate || 0))}%</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Bookings</span>
            <span class="stat-value">${occupancyReport.totalBookings || 0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Rooms</span>
            <span class="stat-value">${occupancyReport.totalRooms || 0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Booked Nights</span>
            <span class="stat-value">${occupancyReport.bookedNights || 0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Room Nights</span>
            <span class="stat-value">${occupancyReport.totalRoomNights || 0}</span>
          </div>
        </div>
      `;
    }
    
    if (revenueCard && revenueReport) {
      revenueCard.innerHTML = `
        <div class="report-card-header">
          <h3>Revenue Report</h3>
          <span class="report-date-range">${formatDate(currentStartDate)} - ${formatDate(currentEndDate)}</span>
        </div>
        <div class="report-stats">
          <div class="report-stat highlight">
            <span class="stat-label">Total Revenue</span>
            <span class="stat-value large">₱${(revenueReport.totalRevenue || 0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Confirmed Revenue</span>
            <span class="stat-value">₱${(revenueReport.confirmedRevenue || 0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Pending Revenue</span>
            <span class="stat-value">₱${(revenueReport.pendingRevenue || 0).toLocaleString()}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Total Bookings</span>
            <span class="stat-value">${revenueReport.totalBookings || 0}</span>
          </div>
          <div class="report-stat">
            <span class="stat-label">Average Booking</span>
            <span class="stat-value">₱${(revenueReport.averageBooking || 0).toLocaleString()}</span>
          </div>
        </div>
      `;
    }
  }
  
  if (loading) {
    return '<div class="admin-loading">Loading reports...</div>';
  }

  const presets = getDatePresets();
  
  return `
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
          <input type="date" id="report-start-date" class="form-input" value="${currentStartDate}" aria-label="Report start date">
        </div>
        <div class="form-group">
          <label for="report-end-date">End Date</label>
          <input type="date" id="report-end-date" class="form-input" value="${currentEndDate}" aria-label="Report end date">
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
          ${occupancyReport ? `<span class="report-date-range">${formatDate(currentStartDate)} - ${formatDate(currentEndDate)}</span>` : ''}
        </div>
        ${occupancyReport ? `
          <div class="report-stats">
            <div class="report-stat highlight">
              <span class="stat-label">Occupancy Rate</span>
              <span class="stat-value large">${Math.round(parseFloat(occupancyReport.occupancyRate || 0))}%</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Bookings</span>
              <span class="stat-value">${occupancyReport.totalBookings || 0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Rooms</span>
              <span class="stat-value">${occupancyReport.totalRooms || 0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Booked Nights</span>
              <span class="stat-value">${occupancyReport.bookedNights || 0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Room Nights</span>
              <span class="stat-value">${occupancyReport.totalRoomNights || 0}</span>
            </div>
          </div>
        ` : `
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
          ${revenueReport ? `<span class="report-date-range">${formatDate(currentStartDate)} - ${formatDate(currentEndDate)}</span>` : ''}
        </div>
        ${revenueReport ? `
          <div class="report-stats">
            <div class="report-stat highlight">
              <span class="stat-label">Total Revenue</span>
              <span class="stat-value large">₱${(revenueReport.totalRevenue || 0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Confirmed Revenue</span>
              <span class="stat-value">₱${(revenueReport.confirmedRevenue || 0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Pending Revenue</span>
              <span class="stat-value">₱${(revenueReport.pendingRevenue || 0).toLocaleString()}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Total Bookings</span>
              <span class="stat-value">${revenueReport.totalBookings || 0}</span>
            </div>
            <div class="report-stat">
              <span class="stat-label">Average Booking</span>
              <span class="stat-value">₱${(revenueReport.averageBooking || 0).toLocaleString()}</span>
            </div>
          </div>
        ` : `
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
  `;
}

