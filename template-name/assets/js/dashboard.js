/*
 * CoHub - Premium Co-Working Space & Business Incubator Template
 * Dashboard Controller Script
 * Author: Antigravity AI (Senior Frontend Engineer)
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('dashboard-wrapper')) return;

  initDashboardRoles();
  initDashboardSidebar();
  initDashboardCharts();
  initInteractiveBookings();
  initInteractiveInvoices();
  initInteractiveNotifications();
});

/* --- MOCK DATABASE STATE --- */
const MOCK_STATE = {
  bookings: [
    { id: 'BK-8902', space: 'Private Office A', date: '2026-06-01', time: '09:00 - 17:00', status: 'Confirmed' },
    { id: 'BK-5612', space: 'Zen Meeting Room Space', date: '2026-06-04', time: '14:00 - 16:00', status: 'Confirmed' },
    { id: 'BK-3392', space: 'Hot Desk - Floor 2', date: '2026-06-10', time: '08:00 - 18:00', status: 'Pending' }
  ],
  invoices: [
    { id: 'INV-2026-004', space: 'Unlimited Dedicated Desk (May 2026)', amount: '$350.00', date: '2026-05-25', status: 'Paid' },
    { id: 'INV-2026-003', space: 'Meeting Room Add-ons (April 2026)', amount: '$85.00', date: '2026-04-25', status: 'Paid' },
    { id: 'INV-2026-002', space: 'Incubator Base Pack (April 2026)', amount: '$350.00', date: '2026-04-25', status: 'Paid' },
    { id: 'INV-2026-001', space: 'Setup & Card Fee (March 2026)', amount: '$50.00', date: '2026-03-10', status: 'Paid' }
  ],
  notifications: [
    { id: 1, text: 'Your desk reservation for June 1st has been confirmed.', time: '2 hours ago', read: false },
    { id: 2, text: 'Startup Pitch Night is starting tomorrow at 6 PM.', time: '1 day ago', read: false },
    { id: 3, text: 'Invoice INV-2026-004 has been successfully paid.', time: '3 days ago', read: true }
  ]
};

/* --- 1. USER & ADMIN ROLE TOGGLE --- */
function initDashboardRoles() {
  const roleSelector = document.getElementById('dashboard-role-select');
  const adminSections = document.querySelectorAll('.dashboard-admin-view');
  const userSections = document.querySelectorAll('.dashboard-user-view');

  if (roleSelector) {
    // Parse URL parameter and set selector
    const urlParams = new URLSearchParams(window.location.search);
    const urlRole = urlParams.get('role');
    if (urlRole === 'admin' || urlRole === 'user') {
      roleSelector.value = urlRole;
      const roleLabel = document.getElementById('sidebar-role-label');
      if (roleLabel) {
        roleLabel.innerText = urlRole === 'admin' ? 'Administrator' : 'Member';
      }
    }

    roleSelector.addEventListener('change', (e) => {
      const selectedRole = e.target.value;
      switchRole(selectedRole);
      const roleLabel = document.getElementById('sidebar-role-label');
      if (roleLabel) {
        roleLabel.innerText = selectedRole === 'admin' ? 'Administrator' : 'Member';
      }
    });
    
    // Initial trigger
    switchRole(roleSelector.value);
  }

  function switchRole(role) {
    if (role === 'admin') {
      adminSections.forEach(el => el.style.display = 'block');
      userSections.forEach(el => el.style.display = 'none');
      // Set active sidebar link to overview for admin
      const sidebarLinks = document.querySelectorAll('.sidebar-link');
      sidebarLinks.forEach(link => {
        if (link.getAttribute('data-dash-panel') === 'admin-overview') {
          link.click();
        }
      });
    } else {
      adminSections.forEach(el => el.style.display = 'none');
      userSections.forEach(el => el.style.display = 'block');
      // Set active sidebar link to overview for user
      const sidebarLinks = document.querySelectorAll('.sidebar-link');
      sidebarLinks.forEach(link => {
        if (link.getAttribute('data-dash-panel') === 'user-overview') {
          link.click();
        }
      });
    }
    // Re-draw charts when container display updates
    setTimeout(initDashboardCharts, 100);
  }
}

/* --- 2. SIDEBAR TAB CONTROLLERS --- */
function initDashboardSidebar() {
  const sidebarLinks = document.querySelectorAll('.sidebar-link[data-dash-panel]');
  const panels = document.querySelectorAll('.dashboard-panel');

  // ── Mobile off-canvas sidebar toggle ──
  const sidebarEl    = document.getElementById('dashboard-sidebar');
  const toggleBtn    = document.getElementById('dash-sidebar-btn');
  const overlayEl    = document.getElementById('dash-sidebar-overlay');

  function openSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.add('open');
    overlayEl && overlayEl.classList.add('open');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.querySelector('i').className = 'fas fa-xmark';
    }
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeSidebar() {
    if (!sidebarEl) return;
    sidebarEl.classList.remove('open');
    overlayEl && overlayEl.classList.remove('open');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.querySelector('i').className = 'fas fa-bars';
    }
    document.body.style.overflow = '';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = sidebarEl && sidebarEl.classList.contains('open');
      isOpen ? closeSidebar() : openSidebar();
    });
  }

  if (overlayEl) {
    overlayEl.addEventListener('click', closeSidebar);
  }

  // Close sidebar on resize to desktop (>= 1025px)
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1025) closeSidebar();
  });

  // ── Panel tab switching ──
  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetPanelId = link.getAttribute('data-dash-panel');

      // Update active link status
      sidebarLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Update active panel status
      panels.forEach(p => {
        if (p.id === targetPanelId) {
          p.classList.add('active-tab');
          p.style.display = 'block';
        } else {
          p.classList.remove('active-tab');
          p.style.display = 'none';
        }
      });

      // Close sidebar on mobile after navigation
      if (window.innerWidth < 1025) {
        closeSidebar();
      }

      // Canvas chart renders after container changes state
      if (targetPanelId === 'admin-overview') {
        setTimeout(initDashboardCharts, 50);
      }
    });
  });
}

/* --- 3. HTML5 CANVAS GRAPH DRAWER --- */
function initDashboardCharts() {
  const revenueCanvas = document.getElementById('revenueChart');
  const occupancyCanvas = document.getElementById('occupancyChart');

  if (revenueCanvas) drawRevenueChart(revenueCanvas);
  if (occupancyCanvas) drawOccupancyChart(occupancyCanvas);
}

function drawRevenueChart(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Handle high-density screens
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;

  // Theme settings colors
  const isDarkMode = document.body.classList.contains('dark-mode');
  const gridColor = isDarkMode ? '#334155' : '#E2E8F0';
  const textColor = isDarkMode ? '#94A3B8' : '#64748B';
  const primaryColor = '#0F172A';

  const data = [1200, 1900, 3000, 5000, 4200, 6800, 8500];
  const labels = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];

  // Draw chart grids
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.fillStyle = textColor;
  ctx.font = '10px Inter';

  const paddingLeft = 40;
  const paddingBottom = 30;
  const chartHeight = height - paddingBottom - 10;
  const chartWidth = width - paddingLeft - 20;

  // Grid Lines & Y labels
  const gridLines = 4;
  for (let i = 0; i <= gridLines; i++) {
    const y = 10 + (chartHeight / gridLines) * i;
    const value = Math.round(10000 - (10000 / gridLines) * i);
    ctx.fillText('$' + value, 5, y + 3);

    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();
  }

  // Draw data line & markers
  const points = [];
  ctx.beginPath();
  for (let i = 0; i < data.length; i++) {
    const x = paddingLeft + (chartWidth / (data.length - 1)) * i;
    const valRatio = data[i] / 10000;
    const y = height - paddingBottom - (chartHeight * valRatio);
    points.push({ x, y });

    // Draw X labels
    ctx.fillText(labels[i], x - 10, height - 10);
  }

  // Line fill gradient
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Create gradient fill underneath
  const gradient = ctx.createLinearGradient(0, 0, 0, height - paddingBottom);
  gradient.addColorStop(0, 'rgba(79, 70, 229, 0.3)');
  gradient.addColorStop(1, 'rgba(79, 70, 229, 0.0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(points[0].x, height - paddingBottom);
  for (let i = 0; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.lineTo(points[points.length - 1].x, height - paddingBottom);
  ctx.closePath();
  ctx.fill();

  // Draw points
  ctx.fillStyle = primaryColor;
  for (let i = 0; i < points.length; i++) {
    ctx.beginPath();
    ctx.arc(points[i].x, points[i].y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(points[i].x, points[i].y, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = primaryColor;
  }
}

function drawOccupancyChart(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2.5;

  const data = [0.65, 0.25, 0.10]; // Desks occupied, Meeting Rooms occupied, Virtual offices
  const colors = ['#0F172A', '#8B5CF6', '#E2E8F0'];

  ctx.clearRect(0, 0, width, height);

  let startAngle = -Math.PI / 2;
  for (let i = 0; i < data.length; i++) {
    const sliceAngle = data[i] * 2 * Math.PI;

    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fill();

    startAngle += sliceAngle;
  }

  // Draw inner circle for donut chart
  const isDarkMode = document.body.classList.contains('dark-mode');
  ctx.fillStyle = isDarkMode ? '#1E293B' : '#FFFFFF';
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
  ctx.fill();

  // Draw middle text label
  ctx.fillStyle = isDarkMode ? '#F8FAFC' : '#0F172A';
  ctx.font = 'bold 16px Poppins';
  ctx.textAlign = 'center';
  ctx.fillText('82%', centerX, centerY - 2);
  ctx.fillStyle = isDarkMode ? '#94A3B8' : '#64748B';
  ctx.font = '10px Inter';
  ctx.fillText('Occupied', centerX, centerY + 12);
}

/* --- 4. BOOKINGS DATABASE MANAGEMENT --- */
function initInteractiveBookings() {
  const bookingList = document.getElementById('user-bookings-list');
  const totalBookingsCount = document.getElementById('user-total-bookings');
  const quickBookForm = document.getElementById('dashboard-quick-book');

  function renderBookings() {
    if (!bookingList) return;
    bookingList.innerHTML = '';
    
    if (MOCK_STATE.bookings.length === 0) {
      bookingList.innerHTML = `<tr><td colspan="5" style="text-align:center;" class="text-muted">No reservations found.</td></tr>`;
      if (totalBookingsCount) totalBookingsCount.innerText = '0';
      return;
    }

    if (totalBookingsCount) totalBookingsCount.innerText = MOCK_STATE.bookings.length;

    MOCK_STATE.bookings.forEach((booking) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="Booking ID"><strong>${booking.id}</strong></td>
        <td data-label="Category">${booking.space}</td>
        <td data-label="Date">${booking.date}</td>
        <td data-label="Timeslot">${booking.time}</td>
        <td data-label="Status"><span class="badge ${booking.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}">${booking.status}</span></td>
        <td data-label="Options">
          <button class="btn btn-sm btn-outline cancel-booking-btn" data-id="${booking.id}" style="color:var(--danger); border-color:rgba(239, 68, 68, 0.2)">
            Cancel
          </button>
        </td>
      `;
      bookingList.appendChild(tr);
    });

    // Add event listeners to newly generated Cancel Buttons
    document.querySelectorAll('.cancel-booking-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.getAttribute('data-id');
        if (confirm(`Are you sure you want to cancel booking ${id}?`)) {
          MOCK_STATE.bookings = MOCK_STATE.bookings.filter(b => b.id !== id);
          addNotification(`Booking ${id} was cancelled successfully.`, 'now');
          renderBookings();
        }
      });
    });
  }

  // Handle dynamic form submits inside dashboard
  if (quickBookForm) {
    quickBookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const space = document.getElementById('qb-space').value;
      const date = document.getElementById('qb-date').value;
      const time = document.getElementById('qb-time').value;

      if (!space || !date || !time) return;

      const randomId = 'BK-' + Math.floor(1000 + Math.random() * 9000);
      const newBooking = {
        id: randomId,
        space: space,
        date: date,
        time: time,
        status: 'Confirmed'
      };

      MOCK_STATE.bookings.unshift(newBooking);
      addNotification(`New reservation ${randomId} registered for ${space}.`, 'Just now');
      renderBookings();
      quickBookForm.reset();
      
      // Flash success message
      const alertDiv = document.createElement('div');
      alertDiv.className = 'badge badge-success';
      alertDiv.style.marginTop = '10px';
      alertDiv.style.width = '100%';
      alertDiv.style.padding = '8px';
      alertDiv.style.textAlign = 'center';
      alertDiv.innerText = 'Workspace Booked Successfully!';
      quickBookForm.appendChild(alertDiv);
      setTimeout(() => alertDiv.remove(), 3000);
    });
  }

  renderBookings();
}

/* --- 5. INVOICES DATABASE MANAGEMENT --- */
function initInteractiveInvoices() {
  const invoiceList = document.getElementById('user-invoices-list');

  function renderInvoices() {
    if (!invoiceList) return;
    invoiceList.innerHTML = '';

    MOCK_STATE.invoices.forEach((invoice) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="Invoice ID"><strong>${invoice.id}</strong></td>
        <td data-label="Description">${invoice.space}</td>
        <td data-label="Amount">${invoice.amount}</td>
        <td data-label="Date">${invoice.date}</td>
        <td data-label="Status"><span class="badge ${invoice.status === 'Paid' ? 'badge-success' : 'badge-danger'}">${invoice.status}</span></td>
        <td data-label="Action">
          <button class="btn btn-sm btn-outline download-invoice-btn" data-id="${invoice.id}">
            <i class="fas fa-download"></i> PDF
          </button>
        </td>
      `;
      invoiceList.appendChild(tr);
    });

    document.querySelectorAll('.download-invoice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        alert(`Downloading receipt for invoice ${id}... (Mock File Download)`);
      });
    });
  }

  renderInvoices();
}

/* --- 6. DYNAMIC NOTIFICATIONS SYSTEM --- */
function initInteractiveNotifications() {
  const notifContainer = document.getElementById('dashboard-notifications-list');
  const notifBadge = document.getElementById('notification-badge-count');

  window.addNotification = function(text, time) {
    MOCK_STATE.notifications.unshift({
      id: Date.now(),
      text: text,
      time: time || 'Just now',
      read: false
    });
    renderNotifications();
  };

  function renderNotifications() {
    if (!notifContainer) return;
    notifContainer.innerHTML = '';

    const unread = MOCK_STATE.notifications.filter(n => !n.read).length;
    if (notifBadge) {
      if (unread > 0) {
        notifBadge.style.display = 'inline-flex';
        notifBadge.innerText = unread;
      } else {
        notifBadge.style.display = 'none';
      }
    }

    if (MOCK_STATE.notifications.length === 0) {
      notifContainer.innerHTML = `<div class="text-muted" style="text-align:center; padding:10px 0;">No new notifications.</div>`;
      return;
    }

    MOCK_STATE.notifications.forEach(notif => {
      const div = document.createElement('div');
      div.className = `activity-item ${notif.read ? '' : 'unread'}`;
      div.style.padding = '8px';
      if (!notif.read) {
        div.style.borderLeft = '3px solid var(--primary)';
        div.style.backgroundColor = 'var(--primary-light)';
      }
      div.innerHTML = `
        <div class="activity-info">
          <div class="activity-desc">${notif.text}</div>
          <div class="activity-time">${notif.time}</div>
        </div>
        ${notif.read ? '' : `<button class="btn btn-sm btn-outline mark-read-btn" data-id="${notif.id}" style="padding: 2px 6px; font-size: 0.75rem;">Read</button>`}
      `;
      notifContainer.appendChild(div);
    });

    document.querySelectorAll('.mark-read-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'));
        const index = MOCK_STATE.notifications.findIndex(n => n.id === id);
        if (index !== -1) {
          MOCK_STATE.notifications[index].read = true;
          renderNotifications();
        }
      });
    });
  }

  renderNotifications();
}
