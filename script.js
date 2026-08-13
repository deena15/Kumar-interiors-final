/* ============================================================
   SPEC SHEETS / COLLECTION DATA
============================================================ */
const specSheets = [
  {
    src: 'image/Makup Table/4.png',
    cap: 'Vanity Console Kit — Full Spec Sheet'
  },
  {
    src: 'image/Study Table/1.jpg',
    cap: 'Vanity Storage Kit — Full Spec Sheet'
  },
  {
    src: 'image/Shoes Rack/4.png',
    cap: 'Shoe Rack — Full Spec Sheet'
  },
  {
    src: 'image/Rack/3.png',
    cap: 'Wall Shelf Kit — Full Spec Sheet'
  },
  {
    src: 'image/Washing Machine/5.png',
    cap: 'Washing Machine Storage Shelf — Full Spec Sheet'
  },
  {
    src: 'image/2 seater Sofa/2.png',
    cap: 'Foldable Sofa — Full Spec Sheet'
  }
];

/* ============================================================
   LIGHTBOX ELEMENTS
============================================================ */
const lightbox =
  document.getElementById('lightbox');
const lbImg =
  document.getElementById('lbImg');
const lbCap =
  document.getElementById('lbCap');
const lbClose =
  document.getElementById('lbClose');
const lbPrev =
  document.getElementById('lbPrev');
const lbNext =
  document.getElementById('lbNext');

/* ============================================================
   NAV SCROLL STATE
============================================================ */
const header =
  document.getElementById('siteHeader');
if (header) {
  const onScroll = () => {
    header.classList.toggle(
      'scrolled',
      window.scrollY > 40
    );
  };
  document.addEventListener(
    'scroll',
    onScroll,
    { passive: true }
  );
  onScroll();
}

/* ============================================================
   MOBILE MENU
============================================================ */
const burger =
  document.getElementById('burger');
const mobileMenu =
  document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener(
    'click',
    () => {
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    }
  );
  mobileMenu
    .querySelectorAll('a')
    .forEach(a => {
      a.addEventListener(
        'click',
        () => {
          burger.classList.remove('open');
          mobileMenu.classList.remove('open');
        }
      );
    });
}

/* ============================================================
   REVEAL ON SCROLL
============================================================ */
const revealEls =
  document.querySelectorAll(
    '.reveal, .reveal-stagger'
  );
if (
  revealEls.length &&
  'IntersectionObserver' in window
) {
  const io =
    new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (
            entry.isIntersecting
          ) {
            entry.target.classList.add('in');
            io.unobserve(
              entry.target
            );
          }
        });
      },
      {
        threshold: 0.15
      }
    );
  revealEls.forEach(
    el => io.observe(el)
  );
}

/* ============================================================
   ANIMATED COUNTERS
============================================================ */
const counters =
  document.querySelectorAll(
    '.counter'
  );
if (
  counters.length &&
  'IntersectionObserver' in window
) {
  const counterIO =
    new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (
            !entry.isIntersecting
          ) {
            return;
          }
          const el =
            entry.target;
          const target =
            parseInt(
              el.dataset.target,
              10
            ) || 0;
          const suffix =
            el.dataset.suffix || '';
          const duration = 1400;
          const start =
            performance.now();
          function tick(now) {
            const progress =
              Math.min(
                1,
                (now - start) /
                duration
              );
            const eased =
              1 -
              Math.pow(
                1 - progress,
                3
              );
            el.textContent =
              Math.round(
                eased * target
              ) + suffix;
            if (
              progress < 1
            ) {
              requestAnimationFrame(
                tick
              );
            }
          }
          requestAnimationFrame(
            tick
          );
          counterIO.unobserve(
            el
          );
        });
      },
      {
        threshold: 0.6
      }
    );
  counters.forEach(
    counter =>
      counterIO.observe(counter)
  );
}

/* ============================================================
   COLLECTION FILTER
============================================================ */
const filterRow =
  document.getElementById(
    'filterRow'
  );
const productGrid =
  document.getElementById(
    'productGrid'
  );
if (
  filterRow &&
  productGrid
) {
  const productCards =
    productGrid.querySelectorAll(
      '.p-card'
    );
  filterRow.addEventListener(
    'click',
    (e) => {
      const btn =
        e.target.closest('.chip');
      if (!btn) {
        return;
      }
      filterRow
        .querySelectorAll('.chip')
        .forEach(chip => {
          chip.classList.remove(
            'active'
          );
        });
      btn.classList.add(
        'active'
      );
      const filter =
        btn.dataset.filter;
      productCards.forEach(
        card => {
          card.classList.toggle(
            'hide',
            filter !== 'all' &&
            card.dataset.cat !== filter
          );
        }
      );
    }
  );
}

/* ============================================================
   GALLERY
   FILTER
   MOUSE DRAG
   TOUCH SWIPE
   SEE ALL / SHOW LESS
============================================================ */
const filterRowGallery =
  document.getElementById('filterRowGallery');
const masonryGrid =
  document.getElementById('masonryGrid');
const gallerySeeAll =
  document.getElementById('gallerySeeAll');
if (
  filterRowGallery &&
  masonryGrid
) {
  /* ==========================================================
     ORIGINAL GALLERY ITEMS
  ========================================================== */
  const originalGalleryItems =
    Array.from(
      masonryGrid.querySelectorAll('.m-item')
    );

  /* ==========================================================
     ACTIVE FILTER
  ========================================================== */
  masonryGrid.dataset.activeFilter = 'all';

  /* ==========================================================
     MOUSE DRAG
  ========================================================== */
  let isGalleryDragging = false;
  let mouseStartX = 0;
  let mouseStartScrollLeft = 0;
  let hasDragged = false;
  masonryGrid.addEventListener(
    'mousedown',
    function (e) {
      if (e.button !== 0) {
        return;
      }
      /* Don't drag in See All grid mode */
      if (
        masonryGrid.classList.contains(
          'show-all-gallery'
        )
      ) {
        return;
      }
      isGalleryDragging = true;
      hasDragged = false;
      mouseStartX =
        e.pageX;
      mouseStartScrollLeft =
        masonryGrid.scrollLeft;
      masonryGrid.classList.add(
        'is-dragging'
      );
      e.preventDefault();
    }
  );

  masonryGrid.addEventListener(
    'mousemove',
    (e) => {
      if (!isGalleryDragging) {
        return;
      }
      const distance =
        e.pageX - mouseStartX;
      if (Math.abs(distance) > 3) {
        hasDragged = true;
      }
      masonryGrid.scrollLeft =
        mouseStartScrollLeft -
        (distance * 1.6);
    }
  );

  function stopGalleryDrag() {
    if (!isGalleryDragging) {
      return;
    }
    isGalleryDragging = false;
    masonryGrid.classList.remove(
      'is-dragging'
    );
  }

  masonryGrid.addEventListener(
    'mouseup',
    stopGalleryDrag
  );
  masonryGrid.addEventListener(
    'mouseleave',
    stopGalleryDrag
  );

  /* ==========================================================
     PREVENT IMAGE DRAGGING
  ========================================================== */
  masonryGrid
    .querySelectorAll('img')
    .forEach(img => {
      img.addEventListener(
        'dragstart',
        e => e.preventDefault()
      );
    });

  /* ==========================================================
     TOUCH SWIPE
  ========================================================== */
  let touchStartX = 0;
  let touchStartScrollLeft = 0;
  let isTouchDragging = false;
  masonryGrid.addEventListener(
    'touchstart',
    function (e) {
      if (
        !e.touches.length ||
        masonryGrid.classList.contains(
          'show-all-gallery'
        )
      ) {
        return;
      }
      isTouchDragging = true;
      touchStartX =
        e.touches[0].pageX;
      touchStartScrollLeft =
        masonryGrid.scrollLeft;
    },
    {
      passive: true
    }
  );

  masonryGrid.addEventListener(
    'touchmove',
    function (e) {
      if (
        !isTouchDragging ||
        !e.touches.length
      ) {
        return;
      }
      const distance =
        e.touches[0].pageX -
        touchStartX;
      masonryGrid.scrollLeft =
        touchStartScrollLeft -
        distance;
    },
    {
      passive: true
    }
  );

  masonryGrid.addEventListener(
    'touchend',
    function () {
      isTouchDragging = false;
    },
    {
      passive: true
    }
  );

  masonryGrid.addEventListener(
    'touchcancel',
    function () {
      isTouchDragging = false;
    },
    {
      passive: true
    }
  );

  /* ==========================================================
     PREVENT LIGHTBOX AFTER DRAG
  ========================================================== */
  masonryGrid.addEventListener(
    'click',
    function (e) {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        hasDragged = false;
      }
    },
    true
  );

  /* ==========================================================
     GALLERY FILTER
  ========================================================== */
  filterRowGallery.addEventListener(
    'click',
    function (e) {
      const button =
        e.target.closest('.chip');
      if (!button) {
        return;
      }
      filterRowGallery
        .querySelectorAll('.chip')
        .forEach(chip => {
          chip.classList.remove(
            'active'
          );
        });
      button.classList.add(
        'active'
      );
      const selectedCategory =
        button.dataset.gfilter;
      masonryGrid.dataset.activeFilter =
        selectedCategory;
      originalGalleryItems.forEach(
        item => {
          if (
            selectedCategory === 'all' ||
            item.dataset.gcat ===
            selectedCategory
          ) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        }
      );
      masonryGrid.scrollLeft = 0;
    }
  );

  /* ==========================================================
     SEE ALL / SHOW LESS
  ========================================================== */
  if (gallerySeeAll) {
    gallerySeeAll.addEventListener(
      'click',
      function () {
        const isAllMode =
          masonryGrid.classList.contains(
            'show-all-gallery'
          );

        /* ====================================================
           SHOW LESS
        ==================================================== */
        if (isAllMode) {
          masonryGrid.classList.remove(
            'show-all-gallery'
          );
          /* Show only original items */
          originalGalleryItems.forEach(
            item => {
              item.style.display = '';
            }
          );
          masonryGrid.dataset.activeFilter =
            'all';
          /* Reset filter */
          filterRowGallery
            .querySelectorAll('.chip')
            .forEach(chip => {
              chip.classList.remove(
                'active'
              );
              if (
                chip.dataset.gfilter === 'all'
              ) {
                chip.classList.add(
                  'active'
                );
              }
            });
          masonryGrid.scrollLeft = 0;
          gallerySeeAll.textContent =
            'See All';
          return;
        }

        /* ====================================================
           SHOW ALL
        ==================================================== */
        masonryGrid.classList.add(
          'show-all-gallery'
        );
        /* Show every original image */
        originalGalleryItems.forEach(
          item => {
            item.style.display = '';
          }
        );
        masonryGrid.dataset.activeFilter =
          'all';
        /* Reset filter */
        filterRowGallery
          .querySelectorAll('.chip')
          .forEach(chip => {
            chip.classList.remove(
              'active'
            );
            if (
              chip.dataset.gfilter === 'all'
            ) {
              chip.classList.add(
                'active'
              );
            }
          });
        gallerySeeAll.textContent =
          'Show Less';
      }
    );
  }
}

/* ============================================================
   LIGHTBOX DATA
============================================================ */
let lightboxItems = [];
let lightboxIndex = 0;

/* ============================================================
   OPEN LIGHTBOX
============================================================ */
function openImageLightbox(
  items,
  index
) {
  if (
    !lightbox ||
    !lbImg ||
    !items ||
    !items.length
  ) {
    return;
  }
  lightboxItems =
    items;
  lightboxIndex =
    index;
  showLightboxImage();
  lightbox.classList.add(
    'open'
  );
  document.body.style.overflow =
    'hidden';
}

/* ============================================================
   SHOW LIGHTBOX IMAGE
============================================================ */
function showLightboxImage() {
  if (
    !lightboxItems.length
  ) {
    return;
  }
  const item =
    lightboxItems[
      lightboxIndex
    ];
  if (!item) {
    return;
  }
  lbImg.src =
    item.src;
  lbImg.alt =
    item.cap || 'Image';
  if (lbCap) {
    lbCap.textContent =
      item.cap || '';
  }
}

/* ============================================================
   CLOSE LIGHTBOX
============================================================ */
function closeImageLightbox() {
  if (!lightbox) {
    return;
  }
  lightbox.classList.remove(
    'open'
  );
  document.body.style.overflow =
    '';
  if (lbImg) {
    setTimeout(
      () => {
        if (
          !lightbox.classList.contains(
            'open'
          )
        ) {
          lbImg.src = '';
        }
      },
      300
    );
  }
}

/* ============================================================
   COLLECTION LIGHTBOX
============================================================ */
if (productGrid) {
  productGrid.addEventListener(
    'click',
    function (e) {
      const clickedElement =
        e.target.closest(
          '[data-lightbox]'
        );
      if (!clickedElement) {
        return;
      }
      const index =
        parseInt(
          clickedElement.dataset.lightbox,
          10
        );
      if (
        Number.isNaN(index)
      ) {
        return;
      }
      if (
        !specSheets[index]
      ) {
        return;
      }
      const collectionItems =
        specSheets.slice(
          0,
          6
        );
      openImageLightbox(
        collectionItems,
        index
      );
    }
  );
}

/* ============================================================
   GET CURRENT GALLERY ITEMS
   ORIGINAL ITEMS ONLY
============================================================ */
function getCurrentGalleryItems() {
  if (!masonryGrid) {
    return [];
  }
  const activeFilter =
    masonryGrid.dataset.activeFilter ||
    'all';
  const originalItems =
    Array.from(
      masonryGrid.querySelectorAll(
        '.m-item:not(.gallery-clone)'
      )
    );
  if (
    activeFilter === 'all'
  ) {
    return originalItems;
  }
  return originalItems.filter(
    item => {
      return (
        item.dataset.gcat ===
        activeFilter
      );
    }
  );
}

/* ============================================================
   GALLERY LIGHTBOX
============================================================ */
if (masonryGrid) {
  masonryGrid.addEventListener(
    'click',
    function (e) {
      const clickedItem =
        e.target.closest(
          '.m-item'
        );
      if (!clickedItem) {
        return;
      }
      /* Don't open after drag */
      if (
        typeof hasDragged !== 'undefined' &&
        hasDragged
      ) {
        hasDragged = false;
        return;
      }
      const clickedImg =
        clickedItem.querySelector(
          'img'
        );
      if (!clickedImg) {
        return;
      }
      const clickedSrc =
        clickedImg.getAttribute(
          'src'
        );
      const activeFilter =
        masonryGrid.dataset.activeFilter ||
        'all';
      const originalItems =
        Array.from(
          masonryGrid.querySelectorAll(
            '.m-item:not(.gallery-clone)'
          )
        );
      let originalItem =
        clickedItem;
      /* Find original if clone */
      if (
        clickedItem.classList.contains(
          'gallery-clone'
        )
      ) {
        originalItem =
          originalItems.find(
            item => {
              const itemImg =
                item.querySelector(
                  'img'
                );
              return (
                itemImg &&
                itemImg.getAttribute(
                  'src'
                ) === clickedSrc &&
                (
                  activeFilter === 'all' ||
                  item.dataset.gcat ===
                  activeFilter
                )
              );
            }
          );
      }
      if (!originalItem) {
        return;
      }
      /* Get current category items */
      const currentItems =
        getCurrentGalleryItems();
      let currentIndex =
        currentItems.indexOf(
          originalItem
        );
      /* Fallback */
      if (
        currentIndex === -1
      ) {
        currentIndex =
          currentItems.findIndex(
            item => {
              const img =
                item.querySelector(
                  'img'
                );
              return (
                img &&
                img.getAttribute(
                  'src'
                ) === clickedSrc
              );
            }
          );
      }
      if (
        currentIndex === -1
      ) {
        return;
      }
      /* Convert to lightbox objects */
      const galleryLightboxItems =
        currentItems.map(
          item => {
            const img =
              item.querySelector(
                'img'
              );
            const title =
              item.querySelector(
                '.m-caption .t'
              );
            const category =
              item.querySelector(
                '.m-caption .c'
              );
            let caption =
              'Gallery Image';
            if (title) {
              caption =
                title.textContent.trim();
            }
            if (category) {
              const categoryText =
                category.textContent.trim();
              if (
                categoryText
              ) {
                caption +=
                  ' — ' +
                  categoryText;
              }
            }
            return {
              src:
                img.getAttribute(
                  'src'
                ),
              cap:
                caption
            };
          }
        );
      openImageLightbox(
        galleryLightboxItems,
        currentIndex
      );
    }
  );
}

/* ============================================================
   LIGHTBOX PREVIOUS
============================================================ */
if (lbPrev) {
  lbPrev.addEventListener(
    'click',
    function (e) {
      e.stopPropagation();
      if (
        !lightboxItems.length
      ) {
        return;
      }
      lightboxIndex =
        (
          lightboxIndex -
          1 +
          lightboxItems.length
        ) %
        lightboxItems.length;
      showLightboxImage();
    }
  );
}

/* ============================================================
   LIGHTBOX NEXT
============================================================ */
if (lbNext) {
  lbNext.addEventListener(
    'click',
    function (e) {
      e.stopPropagation();
      if (
        !lightboxItems.length
      ) {
        return;
      }
      lightboxIndex =
        (
          lightboxIndex +
          1
        ) %
        lightboxItems.length;
      showLightboxImage();
    }
  );
}

/* ============================================================
   LIGHTBOX CLOSE BUTTON
============================================================ */
if (lbClose) {
  lbClose.addEventListener(
    'click',
    function (e) {
      e.stopPropagation();
      closeImageLightbox();
    }
  );
}

/* ============================================================
   CLICK OUTSIDE LIGHTBOX
============================================================ */
if (lightbox) {
  lightbox.addEventListener(
    'click',
    function (e) {
      if (
        e.target === lightbox
      ) {
        closeImageLightbox();
      }
    }
  );
}

/* ============================================================
   KEYBOARD CONTROLS
============================================================ */
document.addEventListener(
  'keydown',
  function (e) {
    if (
      !lightbox ||
      !lightbox.classList.contains(
        'open'
      )
    ) {
      return;
    }
    if (
      e.key === 'Escape'
    ) {
      closeImageLightbox();
    }
    if (
      e.key === 'ArrowLeft'
    ) {
      if (lbPrev) {
        lbPrev.click();
      }
    }
    if (
      e.key === 'ArrowRight'
    ) {
      if (lbNext) {
        lbNext.click();
      }
    }
  }
);

/* ============================================================
   CONTACT FORM
============================================================ */
const toast =
  document.getElementById(
    'toast'
  );
const toastMsg =
  document.getElementById(
    'toastMsg'
  );
const contactForm =
  document.getElementById(
    'contactForm'
  );
if (contactForm) {
  contactForm.addEventListener(
    'submit',
    function (e) {
      e.preventDefault();
      if (toastMsg) {
        toastMsg.textContent =
          'Thanks! Your message has been noted (demo form).';
      }
      if (toast) {
        toast.classList.add(
          'show'
        );
        setTimeout(
          () => {
            toast.classList.remove(
              'show'
            );
          },
          3200
        );
      }
      this.reset();
    }
  );
}

/* ============================================================
   FOOTER YEAR
============================================================ */
const year =
  document.getElementById(
    'year'
  );
if (year) {
  year.textContent =
    new Date().getFullYear();
}