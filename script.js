// Dashboard uchun ma'lumotlar (Bularni keyinchalik API'dan olasiz)
const dashboardData = {
    subscribers: "15,200",
    engagement: "5.8%",
    clicks: "1,240"
};

// Kartalarni yangilash funksiyasi
function updateDashboard() {
    const cards = document.querySelectorAll('.card');
    cards[0].innerText = `Jami obunachilar: ${dashboardData.subscribers}`;
    cards[1].innerText = `Engagement rate: ${dashboardData.engagement}`;
    cards[2].innerText = `Jami kliklar: ${dashboardData.clicks}`;
}

// Sahifa yuklanganda funksiyani ishga tushirish
document.addEventListener('DOMContentLoaded', updateDashboard);