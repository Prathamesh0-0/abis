/* AB Infotech Solutions — Shared External JavaScript (CSP-strict, no inline handlers) */
(function () {
  'use strict';

  /* 1. 404 page missing path display & Go Back button */
  var pathWrap = document.getElementById('missing-path-wrap');
  var pathEl = document.getElementById('missing-path');
  if (
    pathWrap &&
    pathEl &&
    window.location.protocol !== 'file:' &&
    window.location.pathname &&
    window.location.pathname !== '/404.html' &&
    window.location.pathname !== '/abis/404.html'
  ) {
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

  /* 3. Mobile navigation drawer + Escape close */
  var menuToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.toggle('hidden');
      menuToggle.setAttribute('aria-expanded', String(!isHidden));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  /* 4. Subtle scroll reveal (respects prefers-reduced-motion) */
  var revealTargets = document.querySelectorAll('main section:not(:first-child) > div');
  var reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealTargets.length > 0 && !reduced && 'IntersectionObserver' in window) {
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });
    var io = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  }

  /* 5. Shared accessible tab filter helper */
  function syncVortexTone() {
    document
      .querySelectorAll('.filter-tab, .service-tab, .track-tab, .purpose-tab')
      .forEach(function (t) {
        var isWhite =
          t.classList.contains('bg-dark-primary') ||
          t.classList.contains('bg-light-surface') ||
          t.classList.contains('bg-light-surface-container-low');
        t.classList.toggle('btn-on-white', isWhite);
      });
  }

  function setupTabs(selector, tabAttr, rowSelector, rowAttr, activeCls, inactiveCls) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(selector));
    if (tabs.length === 0) return;
    var rows = document.querySelectorAll(rowSelector);

    function activate(tab, shouldFocus) {
      var filter = tab.getAttribute(tabAttr);
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', String(active));
        activeCls.forEach(function (c) {
          t.classList.toggle(c, active);
        });
        inactiveCls.forEach(function (c) {
          t.classList.toggle(c, !active);
        });
      });
      rows.forEach(function (row) {
        var cat = row.getAttribute(rowAttr);
        row.classList.toggle('hidden', !(filter === 'all' || cat === filter));
      });
      syncVortexTone();
      if (shouldFocus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(i === 0));
      tab.addEventListener('click', function () {
        activate(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activate(tabs[(i + 1) % tabs.length], true);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activate(tabs[(i - 1 + tabs.length) % tabs.length], true);
        }
      });
    });
  }

  setupTabs(
    '.filter-tab',
    'data-filter',
    '.track-row',
    'data-category',
    ['bg-dark-primary', 'text-dark-on-primary', 'border-dark-primary'],
    ['bg-dark-surface', 'text-dark-on-surface-variant', 'border-dark-outline-variant']
  );

  setupTabs(
    '.service-tab',
    'data-filter',
    '.service-row',
    'data-practice',
    ['bg-light-primary', 'text-light-on-primary', 'border-light-primary'],
    ['bg-light-surface', 'text-light-on-surface-variant', 'border-light-outline-variant']
  );

  setupTabs(
    '.track-tab',
    'data-track-filter',
    '.track-row',
    'data-track-cat',
    ['bg-light-primary', 'text-light-on-primary', 'border-light-primary'],
    ['bg-light-surface', 'text-light-on-surface-variant', 'border-light-outline-variant']
  );

  /* 6. Internships track selector */
  var trackSelect = document.getElementById('student-track');
  document.querySelectorAll('.apply-track-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-select-track');
      if (trackSelect && chosen) {
        trackSelect.value = chosen;
      }
      var applySection = document.getElementById('apply');
      if (applySection) {
        applySection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });

  /* 7. Contact purpose switcher */
  var purposeTabs = Array.prototype.slice.call(document.querySelectorAll('.purpose-tab'));
  if (purposeTabs.length > 0) {
    var purposeInput = document.getElementById('inquiry-purpose-input');
    var orgLabel = document.getElementById('org-label');
    var orgInput = document.getElementById('org-input');
    var domainLabel = document.getElementById('domain-label');
    var detailsInput = document.getElementById('details-input');

    var copyMap = {
      'Client Project': {
        orgLabel: 'Company Name',
        orgPlaceholder: 'Your organization',
        domainLabel: 'Service Required',
        detailsPlaceholder: 'Share your project scope, expected timeline, or requirements...',
      },
      'Student Internship': {
        orgLabel: 'College / University',
        orgPlaceholder: 'Your institution & degree',
        domainLabel: 'Preferred Internship Track',
        detailsPlaceholder: 'Share your graduation year, core skills, and preferred cohort...',
      },
      'College MOU': {
        orgLabel: 'Institution Name',
        orgPlaceholder: 'College or university name',
        domainLabel: 'Primary Collaboration Domain',
        detailsPlaceholder: 'Share student batch size, department, and placement cell contact...',
      },
    };

    function activatePurpose(tab, shouldFocus) {
      var purpose = tab.getAttribute('data-purpose');
      purposeTabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.classList.toggle('bg-light-primary', active);
        t.classList.toggle('text-light-on-primary', active);
        t.classList.toggle('border-light-primary', active);
        t.classList.toggle('bg-light-surface-container-low', !active);
        t.classList.toggle('text-light-on-surface-variant', !active);
        t.classList.toggle('border-light-outline-variant', !active);
      });
      if (purposeInput) purposeInput.value = purpose;
      var cfg = copyMap[purpose];
      if (cfg) {
        if (orgLabel) orgLabel.textContent = cfg.orgLabel;
        if (orgInput) orgInput.placeholder = cfg.orgPlaceholder;
        if (domainLabel) domainLabel.textContent = cfg.domainLabel;
        if (detailsInput) detailsInput.placeholder = cfg.detailsPlaceholder;
      }
      syncVortexTone();
      if (shouldFocus) tab.focus();
    }

    purposeTabs.forEach(function (tab, i) {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(i === 0));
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
  }

  /* 8. Form validation + honeypot + safe URL check */
  var formBindings = [
    { formId: 'inquiry-form', statusId: 'form-status' },
    { formId: 'internship-application-form', statusId: 'application-status', urlFieldId: 'student-portfolio' },
    { formId: 'mou-request-form', statusId: 'mou-status' },
    { formId: 'contact-form', statusId: 'contact-status' },
  ];

  formBindings.forEach(function (cfg) {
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

  /* 9. Apply glide-over + vortex-blur animation classes to all buttons */
  document
    .querySelectorAll('button, a.bg-dark-primary, a.bg-light-primary, a.bg-white')
    .forEach(function (el) {
      if (
        el.id === 'mobile-menu-toggle' ||
        el.id === 'go-back-btn' ||
        el.classList.contains('apply-track-btn')
      ) {
        return;
      }
      el.classList.add('btn-motion');
      var cls = el.className || '';
      if (cls.indexOf('bg-dark-primary') !== -1 || cls.indexOf('bg-white') !== -1) {
        el.classList.add('btn-on-white');
      }
    });
  syncVortexTone();
})();
