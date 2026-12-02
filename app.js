const RAPID_API_KEY = "8f2c355f1emshff079e1dc9c05e8p105891jsn312648540a67";
const RAPID_API_HOST = "free-cricbuzz-cricket-api.p.rapidapi.com";
const BASE_URL = "https://free-cricbuzz-cricket-api.p.rapidapi.com/cew/v2";

// Navigation Buttons Logic
function showSection(sectionId) {
    const buttons = document.querySelectorAll('.nav-button');
    buttons.forEach(btn => btn.classList.remove('active'));

    if (event && event.target) {
        event.target.classList.add('active');
    }

    const contentArea = document.getElementById('contentArea');

    if (sectionId === 'live') {
        fetchCricbuzzData(contentArea, '/matches', 'live');
    } else if (sectionId === 'ipl') {
        fetchCricbuzzData(contentArea, '/schedule/tournaments', 'IPL');
    } else if (sectionId === 'international') {
        fetchCricbuzzData(contentArea, '/schedule/international', 'International');
    } else if (sectionId === 'tournaments') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header"><span>Tournaments</span></div>
                <div class="match-info">Check International and IPL tabs for active fixtures.</div>
            </div>
        `;
    }
}

async function fetchCricbuzzData(container, endpoint, type) {
    container.innerHTML = `<div class="card"><div class="match-info">Loading Cricbuzz data...</div></div>`;
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
            headers: {
                'X-RapidAPI-Key': RAPID_API_KEY,
                'X-RapidAPI-Host': RAPID_API_HOST
            }
        });
        const result = await response.json();
        
        container.innerHTML = `<div class="card"><div class="match-info">Data received. Check console for details.</div></div>`;
        console.log("Cricbuzz Data:", result);
    } catch (error) {
        console.error("Error fetching Cricbuzz data:", error);
        container.innerHTML = `<div class="card"><div class="match-info">Failed to load data.</div></div>`;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('contentArea');
    if (contentArea) {
        showSection('live');
    }
});

// PWA Install Prompt Logic
let deferredPrompt;
const installBanner = document.getElementById('installBanner');
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBanner) installBanner.style.display = 'block';
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            installBanner.style.display = 'none';
        }
    });
}
