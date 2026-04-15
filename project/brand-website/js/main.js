/* ============================================
   MAIN.JS — 인터랙션 & 슬라이더
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. PROMO BANNER SLIDER
     ========================================== */
  const promoBanner = document.querySelector('.promo-banner');
  if (promoBanner) {
    const track = promoBanner.querySelector('.promo-banner__track');
    const items = promoBanner.querySelectorAll('.promo-banner__item');
    let current = 0;

    if (items.length > 1) {
      setInterval(() => {
        current = (current + 1) % items.length;
        track.style.transform = `translateX(-${current * 100}%)`;
      }, 3000);
    }
  }

  /* ==========================================
     2. STICKY HEADER
     ========================================== */
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ==========================================
     3. MOBILE DRAWER
     ========================================== */
  const hamburger = document.querySelector('.header__hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-drawer__overlay');
  const drawerClose = document.querySelector('.mobile-drawer__close');

  const openDrawer = () => {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburger?.classList.add('active');
  };

  const closeDrawer = () => {
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
    hamburger?.classList.remove('active');
  };

  hamburger?.addEventListener('click', openDrawer);
  overlay?.addEventListener('click', closeDrawer);
  drawerClose?.addEventListener('click', closeDrawer);

  /* ESC 키 닫기 */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ==========================================
     4. HERO SLIDER
     ========================================== */
  const heroSlider = document.querySelector('.hero');
  if (heroSlider) {
    const track = heroSlider.querySelector('.hero__track');
    const slides = heroSlider.querySelectorAll('.hero__slide');
    const prevBtn = heroSlider.querySelector('.hero__arrow--prev');
    const nextBtn = heroSlider.querySelector('.hero__arrow--next');
    const dotsContainer = heroSlider.querySelector('.hero__dots');

    if (slides.length < 2) return;

    let current = 0;
    let autoplayTimer;

    // dot 생성
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `슬라이드 ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer?.appendChild(dot);
    });

    const dots = dotsContainer?.querySelectorAll('.hero__dot') || [];

    const updateDots = () => {
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      updateDots();
    };

    const next = () => goTo(current + 1);
    const prev = () => goTo(current - 1);

    prevBtn?.addEventListener('click', () => { prev(); resetAutoplay(); });
    nextBtn?.addEventListener('click', () => { next(); resetAutoplay(); });

    const startAutoplay = () => {
      autoplayTimer = setInterval(next, 4500);
    };

    const resetAutoplay = () => {
      clearInterval(autoplayTimer);
      startAutoplay();
    };

    startAutoplay();

    // 터치 스와이프
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? next() : prev();
        resetAutoplay();
      }
    }, { passive: true });
  }

  /* ==========================================
     5. PRODUCT SLIDER (공통 함수)
     ========================================== */
  const initProductSlider = (container) => {
    const track = container.querySelector('.product-slider__track');
    const cards = container.querySelectorAll('.product-card');
    const prevBtn = container.querySelector('.slider-arrow--prev');
    const nextBtn = container.querySelector('.slider-arrow--next');
    const dotsContainer = container.querySelector('.slider-dots');

    if (!track || cards.length === 0) return;

    const getVisibleCount = () => {
      if (window.innerWidth <= 480) return 1;
      if (window.innerWidth <= 768) return 2;
      if (window.innerWidth <= 1024) return 3;
      return 4;
    };

    let current = 0;
    let visibleCount = getVisibleCount();
    let maxIndex = Math.max(0, cards.length - visibleCount);

    // dot 생성
    const dotCount = maxIndex + 1;
    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `페이지 ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer?.appendChild(dot);
    }

    const updateDots = () => {
      dotsContainer?.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    };

    const getCardWidth = () => {
      const gap = 20;
      return (track.parentElement.offsetWidth - gap * (visibleCount - 1)) / visibleCount;
    };

    const goTo = (index) => {
      visibleCount = getVisibleCount();
      maxIndex = Math.max(0, cards.length - visibleCount);
      current = Math.min(Math.max(index, 0), maxIndex);

      const cardWidth = getCardWidth();
      track.style.transform = `translateX(-${current * (cardWidth + 20)}px)`;
      updateDots();

      if (prevBtn) prevBtn.style.opacity = current === 0 ? '0.35' : '1';
      if (nextBtn) nextBtn.style.opacity = current >= maxIndex ? '0.35' : '1';
    };

    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));

    // 터치 스와이프
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + 1) : goTo(current - 1);
      }
    }, { passive: true });

    // 리사이즈 대응
    window.addEventListener('resize', () => goTo(current), { passive: true });

    // 초기 상태
    goTo(0);
  };

  document.querySelectorAll('.product-slider').forEach(initProductSlider);

  /* ==========================================
     6. SCROLL REVEAL
     ========================================== */
  const revealEls = document.querySelectorAll(
    '.vip-card, .product-card, .iot-card, .curation__inner > *, .csr-stat'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
      observer.observe(el);
    });
  }

  /* ==========================================
     7. CART BUTTON 클릭 피드백
     ========================================== */
  document.querySelectorAll('.product-card__cart-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const icon = btn.querySelector('svg');
      btn.style.background = 'var(--color-brand)';
      btn.style.color = 'white';
      setTimeout(() => {
        btn.style.background = '';
        btn.style.color = '';
      }, 800);
    });
  });

  /* ==========================================
     8. 제품 검색
     ========================================== */
  const PRODUCTS = [
    { emoji: '🥖', name: '클래식 바게트',    desc: '겉은 바삭, 속은 촉촉한 프랑스식 정통 바게트',         price: '₩4,500',  badge: 'best' },
    { emoji: '🥐', name: '버터 크루아상',    desc: '프랑스산 버터 결층이 살아있는 정통 크루아상',          price: '₩3,900',  badge: 'best' },
    { emoji: '🍞', name: '통밀 식빵',        desc: '국내산 통밀 100% 건강한 하루의 시작',                 price: '₩7,800',  badge: 'best' },
    { emoji: '🫓', name: '사워도우 캄파뉴',  desc: '72시간 저온 발효, 깊고 풍부한 풍미의 원형 빵',        price: '₩14,000', badge: 'best' },
    { emoji: '🍩', name: '시나몬 롤',        desc: '달콤한 시나몬 필링과 크림치즈 글레이즈',              price: '₩5,200',  badge: 'sold' },
    { emoji: '🧆', name: '치아바타',         desc: '올리브유 풍미 가득, 샌드위치에 딱 좋은 이탈리아 빵',  price: '₩4,400',  badge: null  },
    { emoji: '🍓', name: '딸기 크림 파이',   desc: '봄 한정 국내산 딸기와 생크림 레이어드',               price: '₩6,800',  badge: 'new'  },
    { emoji: '🍵', name: '말차 앙금빵',      desc: '일본산 말차와 국산 팥 앙금의 조화',                   price: '₩4,800',  badge: 'new'  },
    { emoji: '🌸', name: '벚꽃 오믈렛빵',   desc: '봄 벚꽃 에디션, 부드러운 생크림 가득',               price: '₩5,900',  badge: 'new'  },
    { emoji: '🧇', name: '오트밀 통밀빵',    desc: '오트밀과 씨앗이 가득, 든든한 건강빵',                 price: '₩9,200',  badge: 'new'  },
    { emoji: '🥯', name: '허니 베이글',      desc: '국내산 꿀을 넣어 구운 쫄깃한 베이글',                 price: '₩4,200',  badge: 'new'  },
    { emoji: '🍋', name: '레몬 파운드케이크', desc: '상큼한 레몬 제스트와 글레이즈, 촉촉한 파운드',       price: '₩13,500', badge: 'new'  },
  ];

  const BADGE_LABELS = { best: '베스트', new: '신상', sold: '품절' };
  const BADGE_CLASSES = { best: 'best', new: 'new', sold: 'sold' };

  const searchOverlay  = document.getElementById('searchOverlay');
  const searchInput    = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchBackdrop = document.getElementById('searchBackdrop');
  const searchTags     = document.getElementById('searchTags');
  const searchResultsGrid = document.getElementById('searchResultsGrid');
  const searchEmpty    = document.getElementById('searchEmpty');
  const searchOpenBtn  = document.getElementById('searchOpenBtn');

  if (searchOverlay) {
    const openSearch = () => {
      searchOverlay.hidden = false;
      requestAnimationFrame(() => {
        searchOverlay.classList.add('search-overlay--open');
      });
      document.body.style.overflow = 'hidden';
      searchInput.focus();
    };

    const closeSearch = () => {
      searchOverlay.classList.remove('search-overlay--open');
      setTimeout(() => {
        searchOverlay.hidden = true;
        searchInput.value = '';
        searchClearBtn.hidden = true;
        renderResults('');
      }, 300);
      document.body.style.overflow = '';
    };

    const renderResults = (query) => {
      const q = query.trim().toLowerCase();

      // 카운트 표시 영역 정리
      const existingCount = searchResultsGrid.previousElementSibling;
      if (existingCount?.classList.contains('search-overlay__count')) {
        existingCount.remove();
      }

      if (!q) {
        searchResultsGrid.innerHTML = '';
        searchEmpty.hidden = true;
        searchTags.style.display = '';
        return;
      }

      searchTags.style.display = 'none';

      const matched = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
      );

      searchEmpty.hidden = matched.length > 0;
      searchResultsGrid.innerHTML = matched.map(p => {
        const badgeHTML = p.badge
          ? `<span class="search-result-card__badge search-result-card__badge--${BADGE_CLASSES[p.badge]}">${BADGE_LABELS[p.badge]}</span>`
          : '';
        return `
          <button class="search-result-card" type="button">
            <div class="search-result-card__emoji">${p.emoji}</div>
            <div class="search-result-card__info">
              ${badgeHTML}
              <div class="search-result-card__name">${p.name}</div>
              <div class="search-result-card__desc">${p.desc}</div>
              <div class="search-result-card__price">${p.price}</div>
            </div>
          </button>`;
      }).join('');

      if (matched.length > 0) {
        const countEl = document.createElement('p');
        countEl.className = 'search-overlay__count';
        countEl.innerHTML = `<strong>${matched.length}개</strong>의 상품을 찾았습니다.`;
        searchResultsGrid.before(countEl);
      }
    };

    searchOpenBtn?.addEventListener('click', openSearch);
    searchCloseBtn.addEventListener('click', closeSearch);
    searchBackdrop.addEventListener('click', closeSearch);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !searchOverlay.hidden) closeSearch();
    });

    searchInput.addEventListener('input', () => {
      const val = searchInput.value;
      searchClearBtn.hidden = val.length === 0;
      renderResults(val);
    });

    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchClearBtn.hidden = true;
      renderResults('');
      searchInput.focus();
    });

    searchTags.querySelectorAll('.search-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        searchInput.value = tag.textContent;
        searchClearBtn.hidden = false;
        renderResults(tag.textContent);
        searchInput.focus();
      });
    });
  }

  /* ==========================================
     9. CSR 카운터 애니메이션
     ========================================== */
  const counters = document.querySelectorAll('.csr-stat__num[data-count]');

  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const duration = 1800;
          const start = performance.now();

          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach((c) => counterObserver.observe(c));
  }

});
