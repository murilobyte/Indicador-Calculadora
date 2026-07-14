document.addEventListener("DOMContentLoaded", function () {

  /* ===================== SEÇÃO 1 — SCROLL SUAVE DO HERO ===================== */
  const btn = document.getElementById("btnCalcular");
  const destino = document.getElementById("calculadora");
  if (btn && destino) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* ===================== SEÇÃO 2 — CALCULADORA =====================
     Lógica preservada exatamente do componente existente (Calculadora/). */
  (function () {
    const PRODUCTS = [
      { name: 'Certifica SST',        adoption: 0.20,  annualValue: 1000.00, recurring: true  },
      { name: 'Certifica Concilia',   adoption: 0.15,  annualValue: 2398.80, recurring: true  },
      { name: 'Certifica GED',        adoption: 0.05,  annualValue: 1800.00, recurring: true  },
      { name: 'Certifica ERP',        adoption: 0.10,  annualValue: 1740.00, recurring: true  },
      { name: 'Certifica Signer',     adoption: 0.025, annualValue: 478.80,  recurring: true  },
      { name: 'Certifica Registro',   adoption: 0.10,  annualValue: 1900.00, recurring: false },
      { name: 'Certifica UP Digital', adoption: 0.10,  annualValue: 797.00,  recurring: false },
      { name: 'Certifica Ponto',      adoption: 0.20,  annualValue: 1788.00, recurring: true  },
      { name: 'Certifica Nota',       adoption: 0.05,  annualValue: 598.80,  recurring: true  }
    ];
    const COMMISSION_RATE = 0.10;      // 10% sobre o valor anual de cada produto
    const CERTIFICATE_COMMISSION = 100; // R$ por Certificado Digital indicado

    const fmtNum = new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    const fmt = (n) => `<span class="currency-prefix">R$</span>${fmtNum.format(n)}`;

    function calculate(clients) {
      let annualPerClient = 0;
      let recurringAnnualPerClient = 0;
      for (const p of PRODUCTS) {
        const commissionPerClient = p.adoption * p.annualValue * COMMISSION_RATE;
        annualPerClient += commissionPerClient;
        if (p.recurring) recurringAnnualPerClient += commissionPerClient;
      }
      const annual      = annualPerClient * clients;
      const monthly     = annual / 12;
      const mrr         = (recurringAnnualPerClient * clients) / 12;
      const certificate = CERTIFICATE_COMMISSION * clients;
      const total       = certificate + annual;
      return { annual, monthly, mrr, certificate, total };
    }

    const wrapper    = document.getElementById('calcWrapper');
    if (!wrapper) return; // calculadora ausente — nada a fazer

    const input      = document.getElementById('clientsInput');
    const calcBtn    = document.getElementById('calcBtn');
    const presetBtns = document.querySelectorAll('.preset-btn');
    const annualEl   = document.getElementById('annualValue');
    const monthlyEl  = document.getElementById('monthlyValue');
    const mrrEl      = document.getElementById('mrrValue');
    const certEl     = document.getElementById('certificateValue');
    const totalEl    = document.getElementById('totalValue');

    function setPresetActive(value) {
      presetBtns.forEach(b => {
        b.classList.toggle('active', Number(b.dataset.value) === Number(value));
      });
    }

    function updateResults() {
      const clients = parseInt(input.value, 10);
      if (!clients || clients < 1) {
        annualEl.innerHTML  = fmt(0);
        monthlyEl.innerHTML = fmt(0);
        mrrEl.innerHTML     = fmt(0);
        certEl.innerHTML    = fmt(0);
        totalEl.innerHTML   = fmt(0);
        return;
      }
      const r = calculate(clients);
      annualEl.innerHTML  = fmt(r.annual);
      monthlyEl.innerHTML = fmt(r.monthly);
      mrrEl.innerHTML     = fmt(r.mrr);
      certEl.innerHTML    = fmt(r.certificate);
      totalEl.innerHTML   = fmt(r.total);
    }

    function reveal() {
      const clients = parseInt(input.value, 10);
      if (!clients || clients < 1) { input.focus(); return; }
      updateResults();
      wrapper.classList.add('show-results');
    }

    presetBtns.forEach(b => {
      b.addEventListener('click', () => {
        input.value = b.dataset.value;
        setPresetActive(b.dataset.value);
        if (wrapper.classList.contains('show-results')) updateResults();
        else reveal();
      });
    });

    input.addEventListener('input', () => {
      setPresetActive(input.value);
      if (wrapper.classList.contains('show-results')) updateResults();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') reveal();
    });

    calcBtn.addEventListener('click', reveal);

    // Animação de entrada quando a calculadora entra na viewport
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            wrapper.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
      io.observe(wrapper);
    } else {
      wrapper.classList.add('is-in');
    }
  })();

  /* ===================== SEÇÕES 3 e 4 — REVELAÇÃO NA VIEWPORT ===================== */
  const revealTargets = [
    document.getElementById('ctaCard'),
    document.getElementById('footer')
  ].filter(Boolean);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-in'));
  }
});
