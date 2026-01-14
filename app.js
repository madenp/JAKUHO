// ========================================
// Aplikasi Antrian Pemeriksaan Jurnal JAK
// Frontend Application
// 
// Developer: Made Ngurah Purnaman
// Copyright © 2026
// ========================================

// ========================================
// Configuration
// ========================================
const CONFIG = {
    // IMPORTANT: Ganti dengan URL Google Apps Script Web App Anda
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzMWeSfGUc8JpkskNPnby31WrjJtOsFldZKMTOE8hw5ovofRfTrajdRuV93rk_MOm2O/exec',
    SHEET_NAME: 'Antrian'
};

// ========================================
// State Management
// ========================================
let queueData = [];
let loadingTimer = null;
let loadingStartTime = 0;

// ========================================
// DOM Elements
// ========================================
const elements = {
    loadingOverlay: document.getElementById('loadingOverlay'),
    loadingTimer: document.getElementById('loadingTimer'),
    ambilAntrianBaruBtn: document.getElementById('ambilAntrianBaruBtn'),
    ambilAntrianRevisiBtn: document.getElementById('ambilAntrianRevisiBtn'),
    cekStatusBtn: document.getElementById('cekStatusBtn'),
    refreshBtn: document.getElementById('refreshBtn'),
    backToDashboard: document.getElementById('backToDashboard'),
    formModal: document.getElementById('formModal'),
    revisionModal: document.getElementById('revisionModal'),
    successModal: document.getElementById('successModal'),
    closeModal: document.getElementById('closeModal'),
    closeRevisionModal: document.getElementById('closeRevisionModal'),
    cancelBtn: document.getElementById('cancelBtn'),
    closeSuccessBtn: document.getElementById('closeSuccessBtn'),
    antrianForm: document.getElementById('antrianForm'),
    namaInput: document.getElementById('namaInput'),
    submitBtn: document.getElementById('submitBtn'),
    revisionSearchInput: document.getElementById('revisionSearchInput'),
    revisionListSelection: document.getElementById('revisionListSelection'),
    pendingList: document.getElementById('pendingList'),
    revisionList: document.getElementById('revisionList'),
    doneList: document.getElementById('doneList'),
    pendingCount: document.getElementById('pendingCount'),
    revisionCount: document.getElementById('revisionCount'),
    doneCount: document.getElementById('doneCount'),
    totalAntrian: document.getElementById('totalAntrian'),
    belumDiperiksa: document.getElementById('belumDiperiksa'),
    sudahDiperiksa: document.getElementById('sudahDiperiksa'),
    nomorAntrian: document.getElementById('nomorAntrian'),
    dashboardSection: document.getElementById('dashboardSection'),
    statusSection: document.getElementById('statusSection'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    searchResults: document.getElementById('searchResults')
};

// ========================================
// Utility Functions
// ========================================

/**
 * Update loading timer display
 */
function updateLoadingTimer() {
    const elapsed = (Date.now() - loadingStartTime) / 1000;
    const seconds = elapsed.toFixed(1);

    if (elements.loadingTimer) {
        elements.loadingTimer.textContent = `${seconds} detik`;
    }
}

/**
 * Show loading overlay with timer
 */
function showLoading() {
    // Reset and start timer
    loadingStartTime = Date.now();

    // Clear any existing timer
    if (loadingTimer) {
        clearInterval(loadingTimer);
    }

    // Update timer every 100ms for smooth counting
    loadingTimer = setInterval(updateLoadingTimer, 100);

    // Show overlay
    elements.loadingOverlay.classList.remove('hidden');

    // Initial timer update
    updateLoadingTimer();
}

/**
 * Hide loading overlay and stop timer
 */
function hideLoading() {
    // Stop timer
    if (loadingTimer) {
        clearInterval(loadingTimer);
        loadingTimer = null;
    }

    // Calculate final time
    const finalTime = ((Date.now() - loadingStartTime) / 1000).toFixed(1);
    console.log(`⏱️ Loading completed in ${finalTime} seconds`);

    // Hide overlay
    elements.loadingOverlay.classList.add('hidden');
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    // Simple alert for now, can be enhanced with custom notification UI
    alert(message);
}

// ========================================
// API Functions
// ========================================

/**
 * Fetch queue data from Google Sheets
 */
async function fetchQueueData() {
    try {
        console.log('=== FETCH QUEUE DATA START ===');
        console.log('Script URL:', CONFIG.SCRIPT_URL);

        showLoading();

        const url = `${CONFIG.SCRIPT_URL}?action=getQueue`;
        console.log('GET Request URL:', url);
        console.log('Attempting GET request...');

        const response = await fetch(url);

        console.log('Response received!');
        console.log('Response status:', response.status);
        console.log('Response ok:', response.ok);

        if (!response.ok) {
            console.error('❌ Response not OK!');
            console.error('Status:', response.status);
            console.error('Status Text:', response.statusText);
            throw new Error('Gagal mengambil data dari server');
        }

        const data = await response.json();
        console.log('Response JSON:', data);

        if (data.success) {
            console.log('✅ Data fetched successfully');
            console.log('Number of items:', data.data ? data.data.length : 0);
            queueData = data.data || [];
            updateDashboard();
        } else {
            console.error('❌ Server returned error status');
            console.error('Data:', data);
            throw new Error(data.error || 'Gagal memuat data');
        }

    } catch (error) {
        console.error('❌ ERROR in fetchQueueData:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);

        if (error.message.includes('fetch') || error.name === 'TypeError') {
            console.error('🚨 This looks like a CORS or network error!');
        }

        showNotification('Gagal memuat data antrian. Silakan refresh halaman.', 'error');
        // Show empty state
        queueData = [];
        updateDashboard();
    } finally {
        hideLoading();
        console.log('=== FETCH QUEUE DATA END ===');
    }
}

/**
 * Submit new queue entry
 * Menggunakan GET request untuk menghindari CORS issue
 */
async function submitQueue(nama) {
    try {
        console.log('=== SUBMIT QUEUE START ===');
        console.log('1. Nama yang diinput:', nama);

        showLoading();

        // Backend will calculate the next queue number and set default values
        console.log('2. Backend will handle: No (auto), Status (default), Link (empty)');

        // Menggunakan GET request dengan query parameter
        // Ini lebih reliable untuk Apps Script dari localhost
        const url = `${CONFIG.SCRIPT_URL}?action=addQueue&nama=${encodeURIComponent(nama)}`;

        console.log('3. Request URL:', url);
        console.log('4. Attempting GET request...');

        const response = await fetch(url, {
            method: 'GET',
            redirect: 'follow'
        });

        console.log('5. Response received!');
        console.log('6. Response status:', response.status);
        console.log('7. Response ok:', response.ok);

        if (!response.ok) {
            console.error('❌ Response not OK!');
            console.error('Status:', response.status);
            console.error('Status Text:', response.statusText);
            throw new Error('Gagal mengirim data ke server');
        }

        const result = await response.json();
        console.log('8. Response JSON:', result);

        if (result.success) {
            console.log('✅ SUCCESS! Queue added successfully');
            console.log('9. Queue data from server:', result.data);

            // Show success modal with queue number from server
            elements.nomorAntrian.textContent = result.data.no;
            elements.formModal.classList.remove('active');
            elements.successModal.classList.add('active');

            // Refresh data
            console.log('10. Refreshing queue data...');
            await fetchQueueData();

            // Reset form
            elements.antrianForm.reset();
            console.log('11. Form reset complete');
        } else {
            console.error('❌ Server returned error status');
            console.error('Result:', result);
            throw new Error(result.error || result.message || 'Gagal menyimpan data');
        }

    } catch (error) {
        console.error('❌ ERROR in submitQueue:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);
        console.error('Full error object:', error);

        // Check if it's a CORS error
        if (error.message.includes('fetch') || error.name === 'TypeError') {
            console.error('🚨 This looks like a CORS or network error!');
            console.error('Possible causes:');
            console.error('1. Apps Script not deployed correctly');
            console.error('2. Deployment setting "Execute as" is wrong');
            console.error('3. Web App URL is incorrect');
            console.error('4. Network/firewall blocking the request');
        }

        showNotification('Gagal mengambil nomor antrian. Silakan coba lagi.', 'error');
    } finally {
        hideLoading();
        console.log('=== SUBMIT QUEUE END ===');
    }
}

// ========================================
// UI Update Functions
// ========================================

/**
 * Update dashboard with current data
 */
function updateDashboard() {
    updateStats();
    renderQueueList();
}

/**
 * Update statistics cards
 */
function updateStats() {
    const total = queueData.length;
    const belum = queueData.filter(item => item && item.status === 'Belum di Periksa').length;
    const revisi = queueData.filter(item => item && item.status === 'Revisi').length;
    const selesai = queueData.filter(item => item && item.status === 'Selesai').length;

    // Update main stats
    animateValue(elements.totalAntrian, 0, total, 500);
    animateValue(elements.belumDiperiksa, 0, belum, 500);
    animateValue(elements.sudahDiperiksa, 0, revisi + selesai, 500);

    // Update tab counts
    animateValue(elements.pendingCount, 0, belum, 500);
    animateValue(elements.revisionCount, 0, revisi, 500);
    animateValue(elements.doneCount, 0, selesai, 500);
}

/**
 * Animate number counting
 */
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

/**
 * Render queue lists for all tabs
 */
function renderQueueList() {
    renderPendingList();
    renderRevisionList();
    renderDoneList();
}

/**
 * Render pending queue list
 */
function renderPendingList() {
    const pendingData = queueData.filter(item => item && item.status === 'Belum di Periksa');

    if (pendingData.length === 0) {
        elements.pendingList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⏳</div>
                <p class="empty-state-text">Tidak ada antrian yang menunggu</p>
            </div>
        `;
        return;
    }

    const sortedData = [...pendingData].sort((a, b) => a.no - b.no);
    elements.pendingList.innerHTML = renderQueueItems(sortedData);
}

/**
 * Render revision queue list
 */
function renderRevisionList() {
    const revisionData = queueData.filter(item => item && item.status === 'Revisi');

    if (revisionData.length === 0) {
        elements.revisionList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <p class="empty-state-text">Tidak ada antrian revisi</p>
            </div>
        `;
        return;
    }

    const sortedData = [...revisionData].sort((a, b) => a.no - b.no);
    elements.revisionList.innerHTML = renderQueueItems(sortedData);
}

/**
 * Render done queue list
 */
function renderDoneList() {
    const doneData = queueData.filter(item => item && item.status === 'Selesai');

    if (doneData.length === 0) {
        elements.doneList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">✅</div>
                <p class="empty-state-text">Belum ada antrian yang selesai</p>
            </div>
        `;
        return;
    }

    const sortedData = [...doneData].sort((a, b) => b.no - a.no);
    elements.doneList.innerHTML = renderQueueItems(sortedData);
}

/**
 * Render queue items (reusable)
 */
function renderQueueItems(data) {
    return data.map(item => {
        // Determine status class
        let statusClass = 'status-pending';
        if (item.status === 'Selesai') {
            statusClass = 'status-done';
        } else if (item.status === 'Revisi') {
            statusClass = 'status-revision';
        }

        const linkHtml = item.linkArtikel
            ? `<div class="queue-info">
                <span class="queue-info-label">Link:</span>
                <a href="${item.linkArtikel}" target="_blank" class="queue-link">Lihat Artikel</a>
               </div>`
            : '';

        return `
            <div class="queue-item">
                <div class="queue-header">
                    <div class="queue-number">No. ${item.no || '-'}</div>
                    <div class="queue-status ${statusClass}">${item.status || 'Unknown'}</div>
                </div>
                <div class="queue-body">
                    <div class="queue-info">
                        <span class="queue-info-label">Nama:</span>
                        <span class="queue-info-value">${item.nama || '-'}</span>
                    </div>
                    ${linkHtml}
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// View Management
// ========================================

/**
 * Show dashboard section
 */
function showDashboard() {
    elements.dashboardSection.style.display = 'block';
    elements.statusSection.style.display = 'none';
    elements.searchInput.value = '';
    elements.searchResults.innerHTML = '';
}

/**
 * Show status check section
 */
function showStatusCheck() {
    elements.dashboardSection.style.display = 'none';
    elements.statusSection.style.display = 'block';
    setTimeout(() => {
        elements.searchInput.focus();
    }, 100);
}

// ========================================
// Search Functions
// ========================================

/**
 * Search queue by name
 */
function searchByName(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') {
        elements.searchResults.innerHTML = `
            <div class="result-empty">
                <div class="result-empty-icon">🔍</div>
                <p class="result-empty-text">Masukkan nama untuk mencari status antrian</p>
            </div>
        `;
        return;
    }

    const term = searchTerm.toLowerCase().trim();
    const results = queueData.filter(item => {
        // Ensure item.nama exists and is a string
        if (!item.nama || typeof item.nama !== 'string') {
            return false;
        }
        return item.nama.toLowerCase().includes(term);
    });

    if (results.length === 0) {
        elements.searchResults.innerHTML = `
            <div class="result-empty">
                <div class="result-empty-icon">😕</div>
                <p class="result-empty-text">Tidak ditemukan antrian dengan nama "${searchTerm}"</p>
                <p class="result-empty-text" style="margin-top: 0.5rem; font-size: 0.9rem;">Pastikan nama yang dimasukkan sama dengan saat mengambil antrian</p>
            </div>
        `;
        return;
    }

    // Sort by queue number (descending)
    const sortedResults = [...results].sort((a, b) => b.no - a.no);

    elements.searchResults.innerHTML = sortedResults.map(item => {
        // Determine status class
        let statusClass = 'status-pending';
        if (item.status === 'Selesai') {
            statusClass = 'status-done';
        } else if (item.status === 'Revisi') {
            statusClass = 'status-revision';
        }

        const linkHtml = item.linkArtikel
            ? `<div class="queue-info">
                <span class="queue-info-label">Link:</span>
                <a href="${item.linkArtikel}" target="_blank" class="queue-link">Lihat Artikel</a>
               </div>`
            : '';

        return `
            <div class="result-item queue-item">
                <div class="queue-header">
                    <div class="queue-number">No. ${item.no || '-'}</div>
                    <div class="queue-status ${statusClass}">${item.status || 'Unknown'}</div>
                </div>
                <div class="queue-body">
                    <div class="queue-info">
                        <span class="queue-info-label">Nama:</span>
                        <span class="queue-info-value">${item.nama || '-'}</span>
                    </div>
                    ${linkHtml}
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// Revision Functions
// ========================================

/**
 * Show revision modal with list of names with "Revisi" status
 */
function showRevisionModal() {
    const revisionData = queueData.filter(item => item && item.status === 'Revisi');

    if (revisionData.length === 0) {
        elements.revisionListSelection.innerHTML = `
            <div class="revision-empty">
                <div class="revision-empty-icon">📝</div>
                <p class="revision-empty-text">Tidak ada data dengan status "Revisi"</p>
                <p class="revision-empty-text" style="margin-top: 0.5rem; font-size: 0.9rem;">Silakan ambil nomor antrian baru</p>
            </div>
        `;
    } else {
        // Sort by queue number (descending) to show latest first
        const sortedData = [...revisionData].sort((a, b) => b.no - a.no);

        elements.revisionListSelection.innerHTML = sortedData.map(item => {
            const linkDisplay = item.linkArtikel
                ? `<div class="revision-item-link">🔗 ${item.linkArtikel}</div>`
                : '';

            return `
                <div class="revision-selection-item" data-nama="${item.nama}" data-link="${item.linkArtikel || ''}" data-no="${item.no}">
                    <div class="revision-item-name">${item.nama}</div>
                    <div class="revision-item-info">
                        <span>No. Antrian Sebelumnya: ${item.no}</span>
                    </div>
                    ${linkDisplay}
                </div>
            `;
        }).join('');

        // Add click event listeners to revision items
        document.querySelectorAll('.revision-selection-item').forEach(item => {
            item.addEventListener('click', async () => {
                const nama = item.dataset.nama;
                const link = item.dataset.link;
                await submitRevisionQueue(nama, link);
            });
        });
    }

    elements.revisionModal.classList.add('active');
}

/**
 * Submit revision queue entry
 * Creates new entry with "Belum di Periksa" status and copies the link
 */
async function submitRevisionQueue(nama, link) {
    try {
        console.log('=== SUBMIT REVISION QUEUE START ===');
        console.log('1. Nama:', nama);
        console.log('2. Link:', link);

        showLoading();

        // Call backend to add queue with revision data
        const url = `${CONFIG.SCRIPT_URL}?action=addRevisionQueue&nama=${encodeURIComponent(nama)}&link=${encodeURIComponent(link || '')}`;

        console.log('3. Request URL:', url);
        console.log('4. Attempting GET request...');

        const response = await fetch(url, {
            method: 'GET',
            redirect: 'follow'
        });

        console.log('5. Response received!');
        console.log('6. Response status:', response.status);

        if (!response.ok) {
            throw new Error('Gagal mengirim data ke server');
        }

        const result = await response.json();
        console.log('7. Response JSON:', result);

        if (result.success) {
            console.log('✅ SUCCESS! Revision queue added successfully');

            // Show success modal
            elements.nomorAntrian.textContent = result.data.no;
            elements.revisionModal.classList.remove('active');
            elements.successModal.classList.add('active');

            // Refresh data
            await fetchQueueData();
        } else {
            throw new Error(result.error || 'Gagal menyimpan data');
        }

    } catch (error) {
        console.error('❌ ERROR in submitRevisionQueue:', error);
        showNotification('Gagal mengambil nomor antrian revisi. Silakan coba lagi.', 'error');
    } finally {
        hideLoading();
        console.log('=== SUBMIT REVISION QUEUE END ===');
    }
}

// ========================================
// Event Handlers
// ========================================

/**
 * Handle "Ambil Antrian Baru" button click
 */
elements.ambilAntrianBaruBtn.addEventListener('click', () => {
    elements.formModal.classList.add('active');
    setTimeout(() => {
        elements.namaInput.focus();
    }, 100);
});

/**
 * Handle "Ambil Antrian Revisi" button click
 */
elements.ambilAntrianRevisiBtn.addEventListener('click', () => {
    showRevisionModal();
});

/**
 * Handle "Cek Status" button click
 */
elements.cekStatusBtn.addEventListener('click', () => {
    showStatusCheck();
});

/**
 * Handle "Back to Dashboard" button click
 */
elements.backToDashboard.addEventListener('click', () => {
    showDashboard();
});

/**
 * Handle "Refresh" button click
 */
elements.refreshBtn.addEventListener('click', async () => {
    await fetchQueueData();
});

/**
 * Handle tab switching
 */
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;

        // Remove active class from all tabs and panes
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        // Add active class to clicked tab and corresponding pane
        btn.classList.add('active');
        document.getElementById(`${targetTab}Tab`).classList.add('active');
    });
});

/**
 * Handle modal close
 */
elements.closeModal.addEventListener('click', () => {
    elements.formModal.classList.remove('active');
});

elements.closeRevisionModal.addEventListener('click', () => {
    elements.revisionModal.classList.remove('active');
});

elements.cancelBtn.addEventListener('click', () => {
    elements.formModal.classList.remove('active');
});

elements.closeSuccessBtn.addEventListener('click', () => {
    elements.successModal.classList.remove('active');
});

/**
 * Handle form submission
 */
elements.antrianForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nama = elements.namaInput.value.trim();

    if (!nama) {
        showNotification('Nama tidak boleh kosong', 'warning');
        return;
    }

    // Disable submit button
    elements.submitBtn.disabled = true;
    elements.submitBtn.innerHTML = '<span class="btn-text">Mengirim...</span>';

    await submitQueue(nama);

    // Re-enable submit button
    elements.submitBtn.disabled = false;
    elements.submitBtn.innerHTML = '<span class="btn-text">Kirim</span>';
});

/**
 * Close modal when clicking outside
 */
window.addEventListener('click', (e) => {
    if (e.target === elements.formModal) {
        elements.formModal.classList.remove('active');
    }
    if (e.target === elements.revisionModal) {
        elements.revisionModal.classList.remove('active');
    }
    if (e.target === elements.successModal) {
        elements.successModal.classList.remove('active');
    }
});

/**
 * Handle search button click
 */
elements.searchBtn.addEventListener('click', () => {
    const searchTerm = elements.searchInput.value;
    searchByName(searchTerm);
});

/**
 * Handle search on Enter key
 */
elements.searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = elements.searchInput.value;
        searchByName(searchTerm);
    }
});

/**
 * Handle revision search input - live filtering
 */
elements.revisionSearchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value;
    filterRevisionList(searchTerm);
});

/**
 * Filter revision list based on search term
 */
function filterRevisionList(searchTerm) {
    const revisionData = queueData.filter(item => item && item.status === 'Revisi');

    if (!searchTerm || searchTerm.trim() === '') {
        // Show all if search is empty
        const sortedData = [...revisionData].sort((a, b) => b.no - a.no);
        renderRevisionItems(sortedData);
        return;
    }

    const term = searchTerm.toLowerCase().trim();
    const filteredData = revisionData.filter(item => {
        if (!item.nama || typeof item.nama !== 'string') {
            return false;
        }
        return item.nama.toLowerCase().includes(term);
    });

    if (filteredData.length === 0) {
        elements.revisionListSelection.innerHTML = `
            <div class="revision-empty">
                <div class="revision-empty-icon">🔍</div>
                <p class="revision-empty-text">Tidak ditemukan nama "${searchTerm}"</p>
                <p class="revision-empty-text" style="margin-top: 0.5rem; font-size: 0.9rem;">Coba kata kunci lain</p>
            </div>
        `;
    } else {
        const sortedData = [...filteredData].sort((a, b) => b.no - a.no);
        renderRevisionItems(sortedData);
    }
}

/**
 * Render revision items helper function
 */
function renderRevisionItems(data) {
    elements.revisionListSelection.innerHTML = data.map(item => {
        const linkDisplay = item.linkArtikel
            ? `<div class="revision-item-link">🔗 ${item.linkArtikel}</div>`
            : '';

        return `
            <div class="revision-selection-item" data-nama="${item.nama}" data-link="${item.linkArtikel || ''}" data-no="${item.no}">
                <div class="revision-item-name">${item.nama}</div>
                <div class="revision-item-info">
                    <span>No. Antrian Sebelumnya: ${item.no}</span>
                </div>
                ${linkDisplay}
            </div>
        `;
    }).join('');

    // Re-add click event listeners
    document.querySelectorAll('.revision-selection-item').forEach(item => {
        item.addEventListener('click', async () => {
            const nama = item.dataset.nama;
            const link = item.dataset.link;
            await submitRevisionQueue(nama, link);
        });
    });
}

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // ESC to close modals or go back to dashboard
    if (e.key === 'Escape') {
        if (elements.formModal.classList.contains('active')) {
            elements.formModal.classList.remove('active');
        } else if (elements.revisionModal.classList.contains('active')) {
            elements.revisionModal.classList.remove('active');
        } else if (elements.successModal.classList.contains('active')) {
            elements.successModal.classList.remove('active');
        } else if (elements.statusSection.style.display === 'block') {
            showDashboard();
        }
    }
});



// ========================================
// Initialization
// ========================================

/**
 * Initialize app
 */
async function init() {
    console.log('🚀 Initializing Antrian JAK App...');

    // Check if script URL is configured
    if (CONFIG.SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
        hideLoading();
        showNotification(
            'Aplikasi belum dikonfigurasi. Silakan update SCRIPT_URL di file app.js dengan URL Google Apps Script Anda.',
            'warning'
        );
        return;
    }

    // Load initial data
    await fetchQueueData();

    // Show dashboard by default
    showDashboard();

    console.log('✅ App initialized successfully');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
