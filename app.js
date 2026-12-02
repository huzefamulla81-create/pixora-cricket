
const API_TOKEN = "zZiKi7eWbzf1Wi1524ZBNFFiPyY53MlVpr2BxZYq8xr8GyVJaOK";
const BASE_URL = "https://cricket.sportmonks.com/api/v2.0";

// Navigation Buttons Logic
function showSection(sectionId) {
    const buttons = document.querySelectorAll('.nav-button');
    buttons.forEach(btn => btn.classList.remove('active'));

    if (event && event.target) {
        event.target.classList.add('active');
    }

    const contentArea = document.getElementById('contentArea');

    if (sectionId === 'live') {
        fetchLiveScores(contentArea);
    } else if (sectionId === 'ipl') {
        fetchFixtures(contentArea, 'IPL');
    } else if (sectionId === 'international') {
        fetchFixtures(contentArea, 'International');
    } else if (sectionId === 'tournaments') {
        contentArea.innerHTML = `
            <div class="card">
                <div class="match-header">
                    <span>Upcoming Series & Tournaments</span>
                </div>
                <div class="match-info">Live tournament standings and full schedules are synced automatically during active matches.</div>
            </div>
        `;
    }
}

// Fetch Live Matches from Sportmonks
async function fetchLiveScores(container) {
    container.innerHTML = `<div class="card"><div class="match-info">Loading live cricket scores...</div></div>`;
    try {
        const response = await fetch(`${BASE_URL}/livescores?api_token=${API_TOKEN}&include=localteam,visitorteam,runs`);
        const result = await response.json();

        if (result.data && result.data.length > 0) {
            container.innerHTML = result.data.map(match => renderMatchCard(match, true)).join('');
        } else {
            container.innerHTML = `
                <div class="card">
                    <div class="match-header"><span>Live Matches</span></div>
                    <div class="match-info">Abhi koi live match nahi chal raha hai. 'International' ya 'IPL' tab check karein.</div>
                </div>
            `;
        }
    } catch (error) {
        console.error("Error fetching live scores:", error);
        container.innerHTML = `
            <div class="card">
                <div class="match-info">Score load karne mein dikkat aayi. Kripya internet connection check karein ya thodi der baad refresh karein.</div>
            </div>
        `;
    }
}

// Fetch Recent & Upcoming Fixtures
async function fetchFixtures(container, category) {
    container.innerHTML = `<div class="card"><div class="match-info">Loading ${category} matches...</div></div>`;
    try {
        const response = await fetch(`${BASE_URL}/fixtures?api_token=${API_TOKEN}&include=localteam,visitorteam,runs&sort=-starting_at`);
        const result = await response.json();

        if (result.data && result.data.length > 0) {
            const matches = result.data.slice(0, 10);
            container.innerHTML = matches.map(match => renderMatchCard(match, false)).join('');
        } else {
            container.innerHTML = `<div class="card"><div class="match-info">Abhi koi match data uplabdh nahi hai.</div></div>`;
        }
    } catch (error) {
        console.error("Error fetching fixtures:", error);
        container.innerHTML = `<div class="card"><div class="match-info">Matches load nahi ho paaye.</div></div>`;
    }
}

// Render Match Card HTML
function renderMatchCard(match, isLive) {
    const team1 = match.localteam ? match.localteam.name : "Team A";
    const team2 = match.visitorteam ? match.visitorteam.name : "Team B";
    
    let team1Score = "Yet to bat";
    let team2Score = "Yet to bat";

    if (match.runs && match.runs.length > 0) {
        const t1Run = match.runs.find(r => r.team_id === match.localteam_id);
        const t2Run = match.runs.find(r => r.team_id === match.visitorteam_id);
        if (t1Run) team1Score = `${t1Run.score}/${t1Run.wickets} (${t1Run.overs})`;
        if (t2Run) team2Score = `${t2Run.score}/${t2Run.wickets} (${t2Run.overs})`;
    }

    const statusBadge = isLive 
        ? `<span class="status live">● LIVE</span>` 
        : `<span class="status">${match.status || 'SCHEDULED'}</span>`;

    return `
        <div class="card">
            <div class="match-header">
                <span>${match.round || 'Cricket Match'}</span>
                ${statusBadge}
            </div>
            <div class="teams">
                <div class="team-row">
                    <span>${team1}</span>
                    <span class="score">${team1Score}</span>
                </div>
                <div class="team-row">
                    <span>${team2}</span>
                    <span class="score">${team2Score}</span>
                </div>
            </div>
            <div class="match-info">${match.note || 'Match updates live'}</div>
        </div>
    `;
}

// Page load hote hi live scores dikhayein
window.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('contentArea');
    if (contentArea) {
        fetchLiveScores(contentArea);
    }
});

// PWA App Install Prompt Logic
let deferredPrompt;
const installBanner = document.getElementById('installBanner');
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBanner) {
        installBanner.style.display = 'block';
    }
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

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker Registered'))
            .catch(err => console.log('Service Worker Error:', err));
    });
}
