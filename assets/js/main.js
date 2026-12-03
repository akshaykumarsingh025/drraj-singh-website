// ============================================
// Dr. Raj Kumar Singh - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {

  // --- Mobile Navigation Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      nav.classList.toggle('open');
      this.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
      if (nav.classList.contains('open')) window.lockPageScroll(); else window.unlockPageScroll();
    });

    // Close nav on link click
    nav.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        window.unlockPageScroll();
      });
    });
  }

  // --- Header scroll effect ---
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Scroll Animation (Intersection Observer) ---
  const animateElements = document.querySelectorAll('.fade-in');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animateElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    animateElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // --- Counter Animation ---
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length > 0 && 'IntersectionObserver' in window) {
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      counterObserver.observe(statsSection);
    }
  }

  function animateCounters() {
    counters.forEach(function(counter) {
      const target = parseInt(counter.getAttribute('data-target'));
      if (isNaN(target)) return;
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      let step = 0;

      function updateCounter() {
        step++;
        current = Math.min(current + increment, target);
        counter.textContent = Math.round(current);
        if (step < steps) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      }
      updateCounter();
    });
  }

  // --- BMI Calculator ---
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    let bmiUnit = 'metric';

    document.querySelectorAll('.unit-toggle button').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.unit-toggle button').forEach(function(b) {
          b.classList.remove('active');
        });
        this.classList.add('active');
        bmiUnit = this.getAttribute('data-unit');
        document.getElementById('bmi-metric-fields').style.display = bmiUnit === 'metric' ? 'block' : 'none';
        document.getElementById('bmi-imperial-fields').style.display = bmiUnit === 'imperial' ? 'block' : 'none';
        document.getElementById('bmi-result').classList.remove('show');
      });
    });

    bmiForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let bmi = 0;
      let weight, height, heightIn;

      if (bmiUnit === 'metric') {
        weight = parseFloat(document.getElementById('bmi-weight').value);
        height = parseFloat(document.getElementById('bmi-height').value) / 100;
        if (weight > 0 && height > 0) {
          bmi = weight / (height * height);
        }
      } else {
        weight = parseFloat(document.getElementById('bmi-weight-lbs').value);
        height = parseFloat(document.getElementById('bmi-height-ft').value) * 12 + parseFloat(document.getElementById('bmi-height-in').value);
        if (weight > 0 && height > 0) {
          bmi = (weight / (height * height)) * 703;
        }
      }

      if (bmi > 0 && bmi < 60) {
        showBmiResult(bmi);
      } else {
        alert('Please enter valid height and weight values.');
      }
    });
  }

  function showBmiResult(bmi) {
    const result = document.getElementById('bmi-result');
    const value = document.getElementById('bmi-value');
    const label = document.getElementById('bmi-label');
    const bar = document.getElementById('bmi-bar-fill');
    const category = document.getElementById('bmi-category');

    value.textContent = bmi.toFixed(1);

    let categoryText, color, widthPercent;

    if (bmi < 18.5) {
      categoryText = 'Underweight';
      color = '#3B82F6';
      widthPercent = 10;
    } else if (bmi < 25) {
      categoryText = 'Normal Weight';
      color = '#10B981';
      widthPercent = 30;
    } else if (bmi < 30) {
      categoryText = 'Overweight';
      color = '#F59E0B';
      widthPercent = 50;
    } else if (bmi < 35) {
      categoryText = 'Obesity Class I';
      color = '#F97316';
      widthPercent = 65;
    } else if (bmi < 40) {
      categoryText = 'Obesity Class II';
      color = '#EF4444';
      widthPercent = 80;
    } else {
      categoryText = 'Obesity Class III';
      color = '#DC2626';
      widthPercent = 95;
    }

    label.textContent = 'Your BMI indicates:';
    category.textContent = categoryText;
    category.style.background = color + '20';
    category.style.color = color;
    bar.style.width = widthPercent + '%';
    bar.style.background = color;
    result.classList.add('show');

    // Scroll to result
    setTimeout(function() {
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Form validation feedback ---
  document.querySelectorAll('.needs-validation').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    });
  });
});

// ============================================
// Media UI: scroll lock, image lightbox, carousels
// ============================================
(function() {
  // --- Scroll lock: keeps the page exactly where it was (no jump to top on iOS/Android) ---
  var lockCount = 0, lockY = 0;
  window.lockPageScroll = function() {
    if (lockCount++ > 0) return;
    lockY = window.pageYOffset || document.documentElement.scrollTop;
    var b = document.body.style;
    b.position = 'fixed'; b.top = (-lockY) + 'px'; b.left = '0'; b.right = '0'; b.width = '100%';
  };
  window.unlockPageScroll = function() {
    if (lockCount === 0) return;
    if (--lockCount > 0) return;
    var b = document.body.style;
    b.position = ''; b.top = ''; b.left = ''; b.right = ''; b.width = '';
    var h = document.documentElement, prev = h.style.scrollBehavior;
    h.style.scrollBehavior = 'auto';          // restore instantly, not with smooth scrolling from the top
    window.scrollTo(0, lockY);
    h.style.scrollBehavior = prev;
  };

  function ready(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function() {
    // ---------- Lightbox with previous / next ----------
    var ITEM_SEL = '[data-lightbox], .result-card, .cred-card, #weightloss-scroll > div';
    var items = Array.prototype.slice.call(document.querySelectorAll(ITEM_SEL)).filter(function(el) {
      return el.querySelector('img');
    });
    var lb = null, lbImg, lbCap, lbCount, group = [], idx = 0, lastFocus = null;

    function captionFor(el) {
      var h = el.querySelector('h4'), p = el.querySelector('p');
      var lab = el.querySelector('.result-label, .cred-label');
      if (h) return h.textContent + (p ? ' — ' + p.textContent : '');
      if (lab) return lab.textContent;
      return el.querySelector('img').alt || '';
    }
    function groupFor(el) {
      var box = el.closest('#weightloss-scroll, .results-grid, .credentials-grid, .gallery-grid, section') || document.body;
      return items.filter(function(i) { return box.contains(i); });
    }
    function build() {
      lb = document.createElement('div');
      lb.className = 'mlb';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', 'Image viewer');
      lb.innerHTML =
        '<button type="button" class="mlb-close" aria-label="Close">&times;</button>' +
        '<button type="button" class="mlb-nav mlb-prev" aria-label="Previous image"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<figure class="mlb-fig"><img alt=""><figcaption><span class="mlb-cap"></span><span class="mlb-count"></span></figcaption></figure>' +
        '<button type="button" class="mlb-nav mlb-next" aria-label="Next image"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>';
      document.body.appendChild(lb);
      lbImg = lb.querySelector('img'); lbCap = lb.querySelector('.mlb-cap'); lbCount = lb.querySelector('.mlb-count');
      lb.querySelector('.mlb-close').addEventListener('click', close);
      lb.querySelector('.mlb-prev').addEventListener('click', function(e) { e.stopPropagation(); go(-1); });
      lb.querySelector('.mlb-next').addEventListener('click', function(e) { e.stopPropagation(); go(1); });
      lb.addEventListener('click', function(e) { if (e.target === lb || e.target.classList.contains('mlb-fig')) close(); });
      var sx = 0, sy = 0;
      lb.addEventListener('touchstart', function(e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      lb.addEventListener('touchend', function(e) {
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      }, { passive: true });
      document.addEventListener('keydown', function(e) {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'ArrowRight') go(1);
      });
    }
    function show() {
      var el = group[idx], img = el.querySelector('img');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = captionFor(el);
      lbCount.textContent = group.length > 1 ? (idx + 1) + ' / ' + group.length : '';
      lb.classList.toggle('single', group.length < 2);
    }
    function go(d) { if (group.length < 2) return; idx = (idx + d + group.length) % group.length; show(); }
    function open(el) {
      if (!lb) build();
      group = groupFor(el); idx = Math.max(0, group.indexOf(el));
      lastFocus = document.activeElement;
      show();
      lb.classList.add('open');
      window.lockPageScroll();
      document.dispatchEvent(new CustomEvent('media:lightbox', { detail: true }));
      lb.querySelector('.mlb-close').focus({ preventScroll: true });
    }
    function close() {
      if (!lb || !lb.classList.contains('open')) return;
      lb.classList.remove('open');
      window.unlockPageScroll();
      document.dispatchEvent(new CustomEvent('media:lightbox', { detail: false }));
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    window.openMediaLightbox = open;
    items.forEach(function(el) {
      el.classList.add('mlb-item');
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.addEventListener('click', function(e) { e.preventDefault(); open(el); });
      el.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); } });
    });

    // ---------- Carousels: auto-scroll + previous / next buttons ----------
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lightboxOpen = false;
    document.addEventListener('media:lightbox', function(e) { lightboxOpen = e.detail; });

    function carousel(scroller, opts) {
      var loop = !!opts.loop;                 // content is duplicated once: wrap at the half way point
      var shell = document.createElement('div');
      shell.className = 'car-shell';
      var host = opts.host || scroller;
      host.parentNode.insertBefore(shell, host);
      shell.appendChild(host);
      var prev = document.createElement('button'), next = document.createElement('button');
      prev.type = next.type = 'button';
      prev.className = 'car-btn car-prev'; next.className = 'car-btn car-next';
      prev.setAttribute('aria-label', 'Scroll left'); next.setAttribute('aria-label', 'Scroll right');
      prev.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
      next.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
      shell.appendChild(prev); shell.appendChild(next);

      var pos = scroller.scrollLeft, hover = false, touchUntil = 0, holdUntil = 0, visible = true;
      var speed = opts.speed || 0.6;
      function half() { return scroller.scrollWidth / 2; }
      function max() { return scroller.scrollWidth - scroller.clientWidth; }
      function step() { return Math.max(200, Math.round(scroller.clientWidth * 0.8)); }
      function updateBtns() {
        if (loop) return;
        prev.disabled = scroller.scrollLeft <= 2;
        next.disabled = scroller.scrollLeft >= max() - 2;
      }
      function nudge(dir) {
        holdUntil = Date.now() + 6000;
        if (loop) {
          var h = half();
          if (dir < 0 && scroller.scrollLeft < step()) { scroller.scrollLeft += h; }
          if (dir > 0 && scroller.scrollLeft > h - step()) { scroller.scrollLeft -= h; }
        }
        scroller.scrollBy({ left: dir * step(), behavior: 'smooth' });
      }
      prev.addEventListener('click', function() { nudge(-1); });
      next.addEventListener('click', function() { nudge(1); });
      scroller.addEventListener('scroll', function() {
        if (Math.abs(scroller.scrollLeft - pos) > 2) pos = scroller.scrollLeft;   // the user (or a button) moved it
        updateBtns();
      }, { passive: true });
      shell.addEventListener('mouseenter', function() { hover = true; });
      shell.addEventListener('mouseleave', function() { hover = false; });
      scroller.addEventListener('touchstart', function() { touchUntil = Infinity; }, { passive: true });
      scroller.addEventListener('touchend', function() { touchUntil = Date.now() + 3000; }, { passive: true });
      scroller.addEventListener('focusin', function() { holdUntil = Date.now() + 6000; });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function(en) { visible = en[0].isIntersecting; }).observe(scroller);
      }
      function tick() {
        var now = Date.now();
        if (!reduce && visible && !hover && !lightboxOpen && !document.hidden && now > touchUntil && now > holdUntil) {
          pos += speed;
          if (loop) { if (pos >= half()) pos -= half(); }
          else if (pos >= max() - 1) pos = 0;
          scroller.scrollLeft = pos;
        }
        requestAnimationFrame(tick);
      }
      updateBtns();
      requestAnimationFrame(tick);
    }

    // radio videos: the designed thumbnail is the play button; native controls appear once playing
    document.querySelectorAll('.onair-video video').forEach(function(v) {
      var fig = v.closest('.onair-video');
      var title = fig.querySelector('figcaption strong');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'onair-play';
      btn.setAttribute('aria-label', 'Play video' + (title ? ': ' + title.textContent : ''));
      v.removeAttribute('controls');
      v.parentNode.insertBefore(btn, v.nextSibling);
      btn.addEventListener('click', function() {
        v.controls = true;
        btn.remove();
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function() {});
      });
    });

    // only one video with controls plays at a time
    document.addEventListener('play', function(e) {
      var v = e.target;
      if (!v.controls || !v.closest) return;
      document.querySelectorAll('video[controls]').forEach(function(o) { if (o !== v && !o.paused) o.pause(); });
    }, true);

    var wl = document.getElementById('weightloss-scroll');
    if (wl) carousel(wl, { speed: 0.7 });
    var vt = document.querySelector('.video-scroll-track');
    if (vt) carousel(vt, { loop: true, speed: 0.5, host: vt.closest('.video-scroll-wrapper') });
  });
})();
