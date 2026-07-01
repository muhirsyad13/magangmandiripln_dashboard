const notif = document.getElementById("notif");
const overlay = document.getElementById("overlay");
const notifText = document.getElementById("notifText");

function showNotif(action) {
    notif.classList.add("active");
    overlay.style.display = "block";

    notifText.innerHTML = `Layanan <b>${action}</b> sedang diproses`;
}

function closeNotif() {
    notif.classList.remove("active");
    overlay.style.display = "none";
}

const loginBtn = document.querySelector(".login-btn");
const loginModal = document.getElementById("loginModal");
const loginOverlay = document.getElementById("loginOverlay");
const loginContent = document.getElementById("loginContent");

function openLogin() {
    loginModal.classList.add("active");
    loginOverlay.classList.add("active");
}

function closeLogin() {
    loginModal.classList.remove("active");
    loginOverlay.classList.remove("active");
}

function loginSuccess() {
    loginContent.innerHTML = `

        <div class="success-box">

            <div class="success-icon">
                ⚡
            </div>

            <h3>Berhasil Masuk</h3>

            <p>
                Selamat datang di Program
                Magang Mandiri PLN UP3 Surakarta.
            </p>

            <button onclick="finishLogin()">
                OK
            </button>

        </div>

    `;
}

function finishLogin() {
    closeLogin();

    loginBtn.innerHTML = "Keluar";

    loginBtn.style.background = "#ff6b6b";
    loginBtn.style.color = "white";
}

loginOverlay.addEventListener("click", closeLogin);

document.addEventListener("DOMContentLoaded", function () {

    const divisionCards =
        document.querySelectorAll(".division-card");

    divisionCards.forEach(card => {

        const btn =
            card.querySelector(".division-btn");

        btn.addEventListener("click", function () {

            card.classList.toggle("active");

            const content =
                card.querySelector(".division-content");

            if (card.classList.contains("active")) {
                content.style.maxHeight =
                    content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }

        });

    });

});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll() {

    reveals.forEach((item) => {

        const windowHeight = window.innerHeight;

        const revealTop = item.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            item.classList.add("show");

        }

    });

}

revealOnScroll();
