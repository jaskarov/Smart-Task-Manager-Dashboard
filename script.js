// Dashboard uchun ma'lumotlar (Bularni keyinchalik API'dan olasiz)
const dashboardData = {
    subscribers: "15,200",
    engagement: "5.8%",
    clicks: "1,240"
};

// Grafik uchun lokal zaxira ma'lumotlar
const fallbackChartData = {
    labels: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"],
    datasets: [
        {
            label: "Kliklar dinamikasi",
            data: [120, 180, 240, 210, 320, 280],
            backgroundColor: ["#2c3e50", "#34495e", "#4f6d7a", "#5d7c8f", "#7a9bb2", "#9cb5c2"],
            borderRadius: 6
        }
    ]
};

let clicksChartInstance = null;

// Kartalarni yangilash funksiyasi
function updateDashboard() {
    const cards = document.querySelectorAll('.card');
    cards[0].innerText = `Jami obunachilar: ${dashboardData.subscribers}`;
    cards[1].innerText = `Engagement rate: ${dashboardData.engagement}`;
    cards[2].innerText = `Jami kliklar: ${dashboardData.clicks}`;
}

// Bar chart yaratish funksiyasi
function renderClicksChart(chartConfig = fallbackChartData) {
    const ctx = document.getElementById('clicksChart');

    if (!ctx || typeof Chart === 'undefined') {
        return;
    }

    if (!clicksChartInstance) {
        clicksChartInstance = new Chart(ctx, {
            type: 'bar',
            data: chartConfig,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1200,
                    easing: 'easeOutQuart'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        backgroundColor: '#1f2937',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        padding: 10,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        }
                    }
                }
            }
        });
    } else {
        clicksChartInstance.data = chartConfig;
        clicksChartInstance.update();
    }
}

// API'dan ma'lumotlarni olib grafikni yangilash
async function loadChartDataFromApi() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=6');

        if (!response.ok) {
            throw new Error('API dan ma\'lumot olishda xatolik');
        }

        const apiData = await response.json();
        const labels = apiData.map((item, index) => `Kun ${index + 1}`);
        const data = apiData.map(item => item.id * 40);

        renderClicksChart({
            labels,
            datasets: [
                {
                    label: 'Kliklar dinamikasi',
                    data,
                    backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'],
                    borderRadius: 6
                }
            ]
        });
    } catch (error) {
        console.warn('API ishlamadi, lokal ma\'lumot ishlatilmoqda:', error);
        renderClicksChart(fallbackChartData);
    }
}

// Sahifa yuklanganda funksiyani ishga tushirish
document.addEventListener('DOMContentLoaded', async () => {
    updateDashboard();
    await loadChartDataFromApi();
});