const API_TOKEN = "zZiKi7eWbzf1Wi1524ZBNFFiPyY53MlVpr2BxZYq8xr8GyVJaOK";
const BASE_URL = "https://cricket.sportmonks.com/api/v2.0";
const PROXY_URL = "https://corsproxy.org/?";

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

// Fetch Live Matches from Sportmonks via Proxy
async function fetchLiveScores(container) {
    container.innerHTML = `<div class="card"><div class="match-info">Loading live cricket scores...</div></div>`;
    try {
        const targetUrl = `${BASE_URL}/livescores?api_token=${API_TOKEN}&include=localteam,visitorteam,runs`;
        const response = await fetch(PROXY_URL + encodeURIComponent(targetUrl));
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
                <div class
