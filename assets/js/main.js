/* ==========================================================================
   LokaJatim Outbound - Main JavaScript
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  // 1. Navbar scroll state & Back-to-Top visibility
  const navbar = document.querySelector(".lj-navbar");
  const backToTopBtn = document.getElementById("backToTopBtn");

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 260);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Package filter tabs (on paket.html)
  const packageFilterBtns = document.querySelectorAll("[data-package-filter]");
  const packageCards = document.querySelectorAll("[data-package-category]");

  if (packageFilterBtns.length && packageCards.length) {
    packageFilterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = this.getAttribute("data-package-filter");
        packageFilterBtns.forEach((b) => {
          b.classList.remove("btn-forest");
          b.classList.add("btn-outline-forest");
        });
        this.classList.remove("btn-outline-forest");
        this.classList.add("btn-forest");

        packageCards.forEach(function (card) {
          const cat = card.getAttribute("data-package-category");
          if (filter === "all" || cat === filter) {
            card.classList.remove("d-none");
          } else {
            card.classList.add("d-none");
          }
        });
      });
    });

    // Support URL hash or query ?kategori=
    const urlParams = new URLSearchParams(window.location.search);
    const initialCat = urlParams.get("kategori");
    if (initialCat) {
      const targetBtn = document.querySelector('[data-package-filter="' + initialCat + '"]');
      if (targetBtn) targetBtn.click();
    }
  }

  // 3. Blog live search (on blog.html - search bar replaces category tabs)
  const blogSearchInput = document.getElementById("blogSearchInput");
  const blogSearchClear = document.getElementById("blogSearchClear");
  const blogCards = document.querySelectorAll("[data-blog-item]");
  const blogEmptyState = document.getElementById("blogEmptyState");
  const blogResetBtn = document.getElementById("blogResetBtn");
  const blogResultCount = document.getElementById("blogResultCount");

  function filterBlogArticles() {
    if (!blogSearchInput || !blogCards.length) return;
    const query = blogSearchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    blogCards.forEach(function (card) {
      const searchText = (
        card.getAttribute("data-blog-keywords") +
        " " +
        card.textContent
      ).toLowerCase();
      const matched = query === "" || searchText.includes(query);
      card.classList.toggle("d-none", !matched);
      if (matched) visibleCount++;
    });

    if (blogSearchClear) {
      blogSearchClear.classList.toggle("d-none", query === "");
    }
    if (blogEmptyState) {
      blogEmptyState.classList.toggle("d-none", visibleCount > 0);
    }
    if (blogResultCount) {
      blogResultCount.textContent =
        query === ""
          ? "Menampilkan " + visibleCount + " artikel pilihan"
          : 'Ditemukan ' + visibleCount + ' artikel untuk "' + blogSearchInput.value.trim() + '"';
    }
  }

  if (blogSearchInput) {
    blogSearchInput.addEventListener("input", filterBlogArticles);
  }
  if (blogSearchClear) {
    blogSearchClear.addEventListener("click", function () {
      blogSearchInput.value = "";
      filterBlogArticles();
      blogSearchInput.focus();
    });
  }
  if (blogResetBtn) {
    blogResetBtn.addEventListener("click", function () {
      blogSearchInput.value = "";
      filterBlogArticles();
      blogSearchInput.focus();
    });
  }

  // 4. Gallery Lightbox Modal (on galeri.html)
  const galleryItems = document.querySelectorAll("[data-gallery-src]");
  const galleryModalEl = document.getElementById("galleryModal");
  if (galleryItems.length && galleryModalEl && typeof bootstrap !== "undefined") {
    const galleryModal = new bootstrap.Modal(galleryModalEl);
    const modalImg = document.getElementById("galleryModalImg");
    const modalTitle = document.getElementById("galleryModalTitle");
    const modalLoc = document.getElementById("galleryModalLoc");

    galleryItems.forEach(function (item) {
      item.addEventListener("click", function () {
        if (modalImg) modalImg.src = this.getAttribute("data-gallery-src");
        if (modalImg) modalImg.alt = this.getAttribute("data-gallery-title");
        if (modalTitle) modalTitle.textContent = this.getAttribute("data-gallery-title");
        if (modalLoc) modalLoc.textContent = this.getAttribute("data-gallery-loc");
        galleryModal.show();
      });
    });
  }

  // 5. Blog Detail Table of Contents active highlight on scroll
  const tocLinks = document.querySelectorAll(".lj-toc-list a");
  if (tocLinks.length) {
    const headings = Array.from(tocLinks)
      .map((link) => {
        const id = link.getAttribute("href").replace("#", "");
        return document.getElementById(id);
      })
      .filter(Boolean);

    function updateActiveToc() {
      const scrollPos = window.scrollY + 135;
      let currentId = headings.length ? headings[0].id : "";

      headings.forEach((heading) => {
        if (heading.offsetTop <= scrollPos) {
          currentId = heading.id;
        }
      });

      tocLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
      });
    }

    window.addEventListener("scroll", updateActiveToc, { passive: true });
    updateActiveToc();
  }
});
