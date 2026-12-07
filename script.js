// ==========================================
// МОБИЛЬНОЕ МЕНЮ
// ==========================================

function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

document.querySelectorAll(".nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.getElementById("nav").classList.remove("active");
    });
});


// ==========================================
// ПОИСК ПО ПРАЙСУ
// (скрывает пустые категории и показывает
//  сообщение, если ничего не найдено)
// ==========================================

function searchPrices() {

    const query = document
        .getElementById("priceSearch")
        .value.toLowerCase()
        .trim();

    let totalVisible = 0;

    document.querySelectorAll(".price-category").forEach(function (category) {

        let visibleInCategory = 0;
        const title = category.querySelector(".price-title").innerText.toLowerCase();
        const categoryMatches = title.includes(query);

        category.querySelectorAll(".price-row").forEach(function (row) {

            const match = categoryMatches || row.innerText.toLowerCase().includes(query);

            row.style.display = match ? "flex" : "none";

            if (match) {
                visibleInCategory++;
            }

        });

        category.style.display = visibleInCategory ? "block" : "none";
        totalVisible += visibleInCategory;

    });

    document.getElementById("priceEmpty").hidden = totalVisible > 0;

}


// ==========================================
// ЗАПИСЬ ЧЕРЕЗ WHATSAPP
// ==========================================

const form = document.getElementById("appointmentForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const comment = document.getElementById("comment").value.trim();

    const whatsappNumber = "996700225123";

    const message =
        " НОВАЯ ЗАПИСЬ В Dr.Elaman\n\n" +
        " Имя: " + name + "\n" +
        " Телефон: " + phone + "\n" +
        " Услуга: " + service + "\n" +
        " Комментарий: " + (comment || "Нет комментария") + "\n\n" +
        "Пациент хочет записаться на приём.";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    form.reset();

});


// ==========================================
// СЛАЙДЕР ФОТО В КАРТОЧКЕ ВРАЧА   <-- НОВЫЙ БЛОК
// ==========================================

const gallery = document.getElementById('doctorGallery');
if (gallery) {
  const imgs = gallery.querySelectorAll('img');
  const dots = gallery.querySelector('.doctor-dots');
  let current = 0;

  imgs.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dots.appendChild(dot);
  });
  const dotEls = dots.querySelectorAll('span');

  function show(n) {
    imgs[current].classList.remove('active');
    dotEls[current].classList.remove('active');
    current = (n + imgs.length) % imgs.length;
    imgs[current].classList.add('active');
    dotEls[current].classList.add('active');
  }

  gallery.addEventListener('click', () => show(current + 1));
}
(function () {
  const slider = document.getElementById('certSlider');
  const imgs = [...slider.querySelectorAll('img')];
  const dotsBox = slider.querySelector('.cert-dots');
  let i = 0, startX = 0, moved = false;

  imgs.forEach(() => dotsBox.appendChild(document.createElement('span')));
  const dots = [...dotsBox.children];

  function show(n) {
    i = (n + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('active', k === i));
    dots.forEach((d, k) => d.classList.toggle('active', k === i));
  }
  show(0);

  // свайп пальцем
  slider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; moved = false; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); moved = true; }
  });

  // клик: открыть на весь экран
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('.lightbox__img');
  slider.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    lbImg.src = imgs[i].src;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  });
  function closeLb() { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
  lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  // автолистание (убери, если не нужно)
  setInterval(() => { if (lb.hidden) show(i + 1); }, 5000);
})();