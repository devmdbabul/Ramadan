const tableBody = document.getElementById("ramadan-table");

// 🔧 কনফিগারেশন
const totalDays = 30;

// প্রথম দিনের সময়
let sehriHour = 5;
let sehriMin  = 20;
let iftarHour = 18;
let iftarMin  = 2;

// 🌙 শুরুর তারিখ: 20 February 2026
// (মনে রাখবে: Month index = 0 থেকে শুরু → Feb = 1)
let startDate = new Date(2026, 1, 20);

// বাংলা সংখ্যা কনভার্ট
const bnNum = n =>
    n.toString().replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);

// সময় ফরম্যাট
const formatTime = (h, m) => {
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${ampm}`;
};

for (let i = 1; i <= totalDays; i++) {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${bnNum(i)}</td>
        <td class="sehri">${formatTime(sehriHour, sehriMin)}</td>
        <td class="iftar">${formatTime(iftarHour, iftarMin)}</td>
        <td>
            ${bnNum(startDate.getDate())}
            ${startDate.toLocaleString("bn-BD", { month: "long" })}
        </td>
    `;

    tableBody.appendChild(row);

    // ⏱️ সময় পরিবর্তন
    sehriMin--;
    if (sehriMin < 0) {
        sehriMin = 59;
        sehriHour--;
    }

    iftarMin++;
    if (iftarMin > 59) {
        iftarMin = 0;
        iftarHour++;
    }

    // 📅 পরের দিন (Feb → March auto হবে)
    startDate.setDate(startDate.getDate() + 1);
}

