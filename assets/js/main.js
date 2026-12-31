/* AB Infotech Solutions — Shared External JavaScript (Strict CSP, zero inline scripts) */
(function () {
  'use strict';

  var reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Sticky header subtle border on scroll */
  var header = document.querySelector('.site-header');
  function updateHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || 0) > 12);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* 2. Desktop Services mega-menu (hover + click + keyboard Escape) */
  var megaTrigger = document.getElementById('services-menu-trigger');
  var megaPanel = document.getElementById('services-mega-menu');
  var megaCloseTimer = null;

  function setMegaOpen(open) {
    if (!megaTrigger || !megaPanel) return;
    megaTrigger.setAttribute('aria-expanded', String(open));
    megaPanel.classList.toggle('is-open', open);
    megaPanel.setAttribute('aria-hidden', String(!open));
  }

  if (megaTrigger && megaPanel) {
    var cancelClose = function () {
      if (megaCloseTimer) {
        clearTimeout(megaCloseTimer);
        megaCloseTimer = null;
      }
    };
    var scheduleClose = function () {
      cancelClose();
      megaCloseTimer = setTimeout(function () {
        setMegaOpen(false);
      }, 150);
    };

    megaTrigger.addEventListener('click', function (e) {
      e.preventDefault();
      var expanded = megaTrigger.getAttribute('aria-expanded') === 'true';
      setMegaOpen(!expanded);
    });

    megaTrigger.addEventListener('mouseenter', function () {
      if (window.innerWidth >= 1024) {
        cancelClose();
        setMegaOpen(true);
      }
    });
    megaTrigger.addEventListener('mouseleave', function () {
      if (window.innerWidth >= 1024) scheduleClose();
    });
    megaPanel.addEventListener('mouseenter', function () {
      if (window.innerWidth >= 1024) cancelClose();
    });
    megaPanel.addEventListener('mouseleave', function () {
      if (window.innerWidth >= 1024) scheduleClose();
    });

    document.addEventListener('click', function (e) {
      if (header && !header.contains(e.target)) {
        setMegaOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && megaTrigger.getAttribute('aria-expanded') === 'true') {
        setMegaOpen(false);
        megaTrigger.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth < 1024) setMegaOpen(false);
    });
  }

  /* 3. Mobile navigation drawer + Services accordion */
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMobileOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    var bars = menuToggle.querySelector('.icon-bars');
    var closeIcon = menuToggle.querySelector('.icon-close');
    if (bars && closeIcon) {
      bars.classList.toggle('hidden', open);
      closeIcon.classList.toggle('hidden', !open);
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileOpen(!expanded);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileOpen(false);
        menuToggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    });
  }

  var mobileSvcToggle = document.getElementById('mobile-services-toggle');
  var mobileSvcList = document.getElementById('mobile-services-list');
  if (mobileSvcToggle && mobileSvcList) {
    mobileSvcToggle.addEventListener('click', function () {
      var isHidden = mobileSvcList.classList.toggle('hidden');
      mobileSvcToggle.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  /* 4. Subtle scroll reveal */
  var revealTargets = document.querySelectorAll('.reveal');
  if (revealTargets.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var io = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
      );
      revealTargets.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          el.classList.add('is-visible');
        } else {
          io.observe(el);
        }
      });
      window.addEventListener(
        'scroll',
        function () {
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            revealTargets.forEach(function (el) {
              el.classList.add('is-visible');
            });
          }
        },
        { passive: true }
      );
    }
  }

  /* 5. Accessible internship track filter tabs */
  var trackTabs = Array.prototype.slice.call(document.querySelectorAll('[data-track-filter]'));
  if (trackTabs.length > 0) {
    var trackRows = document.querySelectorAll('[data-track-cat]');
    var trackCount = document.getElementById('tracks-count');

    var activateTrackTab = function (tab, focusTab) {
      var filter = tab.getAttribute('data-track-filter');
      trackTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      var visible = 0;
      trackRows.forEach(function (row) {
        var match = filter === 'all' || row.getAttribute('data-track-cat') === filter;
        row.classList.toggle('hidden', !match);
        if (match) visible += 1;
      });
      if (trackCount) {
        trackCount.textContent = 'Showing ' + visible + ' track' + (visible === 1 ? '' : 's');
      }
      if (focusTab) tab.focus();
    };

    trackTabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activateTrackTab(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateTrackTab(trackTabs[(i + 1) % trackTabs.length], true);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateTrackTab(trackTabs[(i - 1 + trackTabs.length) % trackTabs.length], true);
        }
      });
    });
  }

  /* 6. Internship track pre-selection */
  var trackSelect = document.getElementById('student-track');
  document.querySelectorAll('[data-select-track]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-select-track');
      if (trackSelect && chosen) trackSelect.value = chosen;
      var applyEl = document.getElementById('apply');
      if (applyEl) {
        applyEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  if (trackSelect) {
    var trackParam = new URLSearchParams(window.location.search).get('track');
    if (trackParam) {
      var opts = Array.prototype.slice.call(trackSelect.options);
      var matchOpt = opts.find(function (o) {
        return o.value.toLowerCase() === trackParam.toLowerCase();
      });
      if (matchOpt) trackSelect.value = matchOpt.value;
    }
  }

  /* 7. Contact purpose switcher */
  var purposeTabs = Array.prototype.slice.call(document.querySelectorAll('[data-purpose]'));
  if (purposeTabs.length > 0) {
    var purposeInput = document.getElementById('inquiry-purpose-input');
    var orgLabel = document.getElementById('org-label');
    var orgInput = document.getElementById('org-input');
    var domainLabel = document.getElementById('domain-label');
    var domainSelect = document.getElementById('domain-select');
    var detailsInput = document.getElementById('details-input');

    var copyMap = {
      'Client Project': {
        orgLabel: 'Company Name',
        orgPlaceholder: 'Your organization',
        domainLabel: 'Service Required',
        detailsPlaceholder: 'Share your project scope, target timeline, or technical goals...',
        options: [
          'Web & Java Development',
          'Cyber Security & VAPT',
          'Cloud Computing & Migration',
          'Data Analytics & BI Reporting',
          'Custom Software / Integration',
        ],
      },
      'Student Internship': {
        orgLabel: 'College / University',
        orgPlaceholder: 'Your institution & degree',
        domainLabel: 'Preferred Internship Track',
        detailsPlaceholder: 'Share your graduation year, core skills, and preferred cohort...',
        options: [
          'Java & Spring Boot Developer',
          'Full-Stack Web Developer',
          'Cyber Security & Cloud Computing',
          'AI / ML & Data Science',
          'Python, Data & Business Analysis',
          'HR, Finance, Operations, Marketing & Design',
        ],
      },
      'College MOU': {
        orgLabel: 'Institution Name',
        orgPlaceholder: 'College or university name',
        domainLabel: 'Collaboration Focus',
        detailsPlaceholder: 'Share expected batch size, department, and placement cell timeline...',
        options: [
          'BE / B.Tech Engineering Cohort',
          'MCA / BCA Computing Cohort',
          'MBA / BBA Management Cohort',
          'Multi-Department Institutional MOU',
          'Campus Technical Seminars & Reviews',
        ],
      },
    };

    var activatePurpose = function (tab, focusTab) {
      var purpose = tab.getAttribute('data-purpose');
      purposeTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      if (purposeInput) purposeInput.value = purpose;
      var cfg = copyMap[purpose];
      if (cfg) {
        if (orgLabel) orgLabel.textContent = cfg.orgLabel;
        if (orgInput) orgInput.placeholder = cfg.orgPlaceholder;
        if (domainLabel) domainLabel.textContent = cfg.domainLabel;
        if (detailsInput) detailsInput.placeholder = cfg.detailsPlaceholder;
        if (domainSelect) {
          while (domainSelect.firstChild) domainSelect.removeChild(domainSelect.firstChild);
          cfg.options.forEach(function (label) {
            var opt = document.createElement('option');
            opt.value = label;
            opt.textContent = label;
            domainSelect.appendChild(opt);
          });
        }
      }
      if (focusTab) tab.focus();
    };

    purposeTabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activatePurpose(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activatePurpose(purposeTabs[(i + 1) % purposeTabs.length], true);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activatePurpose(purposeTabs[(i - 1 + purposeTabs.length) % purposeTabs.length], true);
        }
      });
    });

    var purposeParam = new URLSearchParams(window.location.search).get('purpose');
    if (purposeParam) {
      var matched = purposeTabs.find(function (t) {
        return t.getAttribute('data-purpose').toLowerCase() === purposeParam.toLowerCase();
      });
      if (matched) activatePurpose(matched, false);
    }
  }

  /* 8. Form validation + honeypot + URL check */
  [
    { formId: 'inquiry-form', statusId: 'form-status' },
    { formId: 'internship-application-form', statusId: 'application-status', urlFieldId: 'student-portfolio' },
    { formId: 'mou-request-form', statusId: 'mou-status' },
    { formId: 'contact-form', statusId: 'contact-status' },
  ].forEach(function (cfg) {
    var form = document.getElementById(cfg.formId);
    var statusEl = document.getElementById(cfg.statusId);
    if (!form || !statusEl) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') return;

      if (cfg.urlFieldId) {
        var urlField = document.getElementById(cfg.urlFieldId);
        if (urlField) {
          var val = urlField.value.trim();
          if (val !== '') {
            try {
              var parsed = new URL(val);
              if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
                urlField.setCustomValidity('Enter an http:// or https:// URL.');
              } else {
                urlField.setCustomValidity('');
              }
            } catch (err) {
              urlField.setCustomValidity('Enter a valid http:// or https:// URL.');
            }
          } else {
            urlField.setCustomValidity('');
          }
        }
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      statusEl.classList.remove('hidden');
      form.reset();
    });
  });

  /* 9. 404 missing path display & Go Back button */
  var pathWrap = document.getElementById('missing-path-wrap');
  var pathEl = document.getElementById('missing-path');
  if (pathWrap && pathEl && window.location.pathname && window.location.pathname !== '/404' && window.location.pathname !== '/404.html') {
    pathEl.textContent = window.location.pathname;
    pathWrap.classList.remove('hidden');
  }
  var backBtn = document.getElementById('go-back-btn');
  if (backBtn && window.history.length > 1) {
    backBtn.classList.remove('hidden');
    backBtn.addEventListener('click', function () {
      window.history.back();
    });
  }
})();
