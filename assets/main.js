const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

const items = document.querySelectorAll('.accordion-item');

items.forEach(item => {
  const header = item.querySelector('.accordion-header');
  const content = item.querySelector('.accordion-content');
  const iconImg = item.querySelector('.icon img');

  // default ochiq
  if (item.classList.contains('active')) {
    content.style.height = content.scrollHeight + 'px';
    iconImg.src = '../assets/images/minus.png';
  }

  header.addEventListener('click', () => {
    const isOpen = item.classList.contains('active');

    items.forEach(i => {
      i.classList.remove('active');
      i.querySelector('.accordion-content').style.height = 0;
      i.querySelector('.icon img').src = '../assets/images/plus.png';
    });

    if (!isOpen) {
      item.classList.add('active');
      content.style.height = content.scrollHeight + 'px';
      iconImg.src = '../assets/images/minus.png';
    }
  });
});

const select = document.getElementById('customSelect');
const header1 = select.querySelector('.select-header');
const items1 = select.querySelectorAll('.select-item');
const current = select.querySelector('.select-current');

// open / close
header1.addEventListener('click', (e) => {
  e.stopPropagation();
  select.classList.toggle('active');
});

// select item
items1.forEach(item => {
  item.addEventListener('click', () => {
    current.textContent = item.textContent;
    select.classList.remove('active');
  });
});

// outside click close
document.addEventListener('click', (e) => {
  if (!select.contains(e.target)) {
    select.classList.remove('active');
  }
});




document.addEventListener("DOMContentLoaded", function () {

  const modal1 = document.getElementById("modal1");
  const modal2 = document.getElementById("modal2");

  const goBtns = document.querySelectorAll(".go_btn"); // modal2
  const g1Btns = document.querySelectorAll(".g1"); // modal1

  const blur = document.querySelector(".body-blur");
  const wrapper = document.querySelector(".wrapp");

  // 🔥 MODAL OCHISH FUNKSIYA
  function openModal(modal) {
    modal.style.top = "100px"; // 🔥 MUHIM
    modal.classList.add("active");
    blur.classList.add("active");
    wrapper.classList.add("no-scroll");
  }

  // MODAL 2
  goBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      openModal(modal2);
    });
  });

  // MODAL 1
  g1Btns.forEach(btn => {
    btn.addEventListener("click", function () {
      openModal(modal1);
    });
  });

  // ❌ YOPISH
  function closeAll() {
    modal1.classList.remove("active");
    modal2.classList.remove("active");
    blur.classList.remove("active");
    wrapper.classList.remove("no-scroll");

    setTimeout(() => {
      modal1.style.top = "-1200px";
      modal2.style.top = "-1200px";
    }, 600);
  }

  // X va btn
  document.querySelectorAll(".x_icon, .btn_orange").forEach(el => {
    el.addEventListener("click", closeAll);
  });

  blur.addEventListener("click", closeAll);

});

const swiper = new Swiper('.rightt', {
  direction: 'horizontal',
  loop: false,
  speed: 400,      
  spaceBetween: 20,   // typo to‘g‘rilandi
  clickable: true,    // typo to‘g‘rilandi
  // autoplay: {
  //   delay: 3000,         // har bir slayd 3 soniya turadi
  //   disableOnInteraction: false, // foydalanuvchi aralashsa ham autoplay davom etadi
  // },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
});

document.addEventListener('DOMContentLoaded', () => {

  const menu = document.getElementById('menu');
  const humburger = document.querySelector('.humburger');
  const closeBtn = document.querySelector('#menu .x_icon');

  const orangeBtns = document.querySelectorAll('.orange_btn');
  const grayBtns = document.querySelectorAll('.gray_btn');

  function openMenu() {
    menu.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  function closeMenu() {
    menu.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }

  humburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  // 🔥 HAMMASIGA event beramiz
  orangeBtns.forEach(btn => {
    btn.addEventListener('click', closeMenu);
  });

  grayBtns.forEach(btn => {
    btn.addEventListener('click', closeMenu);
  });

});


const input = document.getElementById('input');
const placeholder = document.getElementById('ph');

function togglePlaceholder() {
  if (input.value.trim() !== "") {
    placeholder.classList.add('hide');
  } else {
    placeholder.classList.remove('hide');
  }
}

// yozilganda
// input.addEventListener('input', togglePlaceholder);
// // sahifa yuklanganda (default)
// togglePlaceholder();