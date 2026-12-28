document.addEventListener("DOMContentLoaded", function () {
  // 1. 통합검색창 열기 / 닫기
  const search = document.querySelector(".search");
  const searchInput = document.querySelector(".search-input");
  const searchBtn = document.querySelector(".search-btn");

  if (search && searchInput && searchBtn) {
    searchBtn.addEventListener("click", function () {
      const isOpen = search.classList.toggle("open");
      if (isOpen) {
        searchInput.focus();
      }
    });

    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        search.classList.remove("open");
      }
    });

    document.addEventListener("click", function (e) {
      if (!search.contains(e.target)) {
        search.classList.remove("open");
      }
    });
  }

  // 2. 스타벅스 프로모션 영역 열기 / 닫기
  const promoBtn = document.querySelector(".promo-btn");
  const promotion = document.querySelector(".promotion");

  if (promoBtn && promotion) {
    promoBtn.addEventListener("click", function () {
      const isOpen = promotion.classList.toggle("open");
      promoBtn.classList.toggle("open", isOpen);
      promoBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }
});
