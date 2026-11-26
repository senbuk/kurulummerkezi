(function () {
  'use strict';

  const WHATSAPP_NUMBER = '905519412191';

  // 1. Sticky Navbar gölgesi
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 12) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobil Menü
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hasAttribute('hidden');
      if (isOpen) {
        mobileMenu.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.removeAttribute('hidden');
        menuToggle.setAttribute('aria-expanded', 'true');
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Sektörel Çözümler Tabları
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach((b) => b.classList.remove('active'));
        tabPanels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const activePanel = document.getElementById(target);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  }

  // 4. SSS Akordeon
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. İnteraktif Kapsam & Süre Hesaplayıcı
  const sectorChips = document.querySelectorAll('.chip-btn');
  const moduleCheckboxes = document.querySelectorAll('.calc-module');
  const summarySector = document.getElementById('calcSector');
  const summaryDuration = document.getElementById('calcDuration');
  const summaryTier = document.getElementById('calcTier');
  const summaryTags = document.getElementById('calcSelectedTags');
  const calcWhatsappBtn = document.getElementById('calcWhatsappBtn');

  let selectedSector = 'Klinik / Sağlık';

  function updateCalculator() {
    if (!summarySector || !moduleCheckboxes.length) return;

    const selected = [];
    let totalDays = 0;

    moduleCheckboxes.forEach((cb) => {
      if (cb.checked) {
        selected.push(cb.getAttribute('data-label'));
        totalDays += parseInt(cb.getAttribute('data-days') || '2', 10);
      }
    });

    if (selected.length === 0) {
      totalDays = 3;
    }

    const minDays = Math.max(2, totalDays - 1);
    const maxDays = totalDays + 2;

    let tier = 'Başlangıç (Kurumsal Vitrin)';
    if (selected.length >= 4) {
      tier = 'Kurumsal Pro (Tam Otomasyon)';
    } else if (selected.length >= 2) {
      tier = 'Büyüme (Web + AI Asistan)';
    }

    summarySector.textContent = selectedSector;
    summaryDuration.textContent = `${minDays} - ${maxDays} İş Günü`;
    summaryTier.textContent = tier;

    if (summaryTags) {
      summaryTags.innerHTML = '';
      const list = selected.length ? selected : ['Kurumsal Web Sitesi'];
      list.forEach((item) => {
        const span = document.createElement('span');
        span.textContent = item;
        summaryTags.appendChild(span);
      });
    }

    if (calcWhatsappBtn) {
      const modulesText = selected.length ? selected.join(', ') : 'Genel Kurulum Danışmanlığı';
      const msg = [
        'Merhaba Kurulum Merkezi,',
        'Web sitenizdeki kapsam planlayıcıdan yazıyorum.',
        `• Sektör: ${selectedSector}`,
        `• İstenen Modüller: ${modulesText}`,
        `• Önerilen Seviye: ${tier}`,
        'Detaylı teklif ve ön görüşme için bilgi alabilir miyim?'
      ].join('\n');
      calcWhatsappBtn.setAttribute(
        'href',
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
      );
    }
  }

  if (sectorChips.length) {
    sectorChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        sectorChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        selectedSector = chip.getAttribute('data-sector') || chip.textContent.trim();
        updateCalculator();
      });
    });
  }

  moduleCheckboxes.forEach((cb) => {
    cb.addEventListener('change', updateCalculator);
  });

  updateCalculator();

  // 6. Teklif / İletişim Formu -> WhatsApp Gönderimi
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('name')?.value || '').trim();
      const company = (document.getElementById('company')?.value || '').trim();
      const phone = (document.getElementById('phone')?.value || '').trim();
      const service = (document.getElementById('service')?.value || '').trim();
      const details = (document.getElementById('details')?.value || '').trim();

      const lines = [
        'Merhaba Kurulum Merkezi, yeni kurulum talebi:',
        `• Ad Soyad: ${name || '-'}`,
        company ? `• İşletme / Sektör: ${company}` : null,
        phone ? `• Telefon: ${phone}` : null,
        `• Hizmet / Paket: ${service || '-'}`,
        details ? `• Not: ${details}` : null
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // 7. Yıl güncelleme
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
