/* ==========================================================================
   BARBER STUDIO PREMIUM — script.js
   Projeto demonstrativo desenvolvido pela MI Rede Digital
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header sólido ao rolar ---------- */
  const header = document.getElementById('siteHeader');
  const onScrollHeader = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Menu mobile ---------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Parallax leve no hero ---------- */
  const heroLines = document.querySelector('.hero-lines');
  const heroInner = document.querySelector('.hero-inner');
  if (heroLines && heroInner) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroLines.style.transform = `translateY(${y * 0.15}px)`;
        heroInner.style.transform = `translateY(${y * 0.06}px)`;
        heroInner.style.opacity = String(Math.max(1 - y / 700, 0));
      }
    }, { passive: true });
  }

  /* ---------- Data mínima = hoje no campo de data ---------- */
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ---------- Pré-seleção vinda dos cards de Serviço / Equipe ---------- */
  const bookSection = document.getElementById('agendamento');
  const serviceSelect = document.getElementById('bookServico');
  const barberSelect = document.getElementById('bookBarbeiro');

  document.querySelectorAll('[data-preselect-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const value = btn.getAttribute('data-preselect-service');
      if (serviceSelect) serviceSelect.value = value;
      bookSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-preselect-barber]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const value = btn.getAttribute('data-preselect-barber');
      if (barberSelect) barberSelect.value = value;
      bookSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ---------- Envio do agendamento via WhatsApp ---------- */
  const form = document.getElementById('bookingForm');
  const successBox = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('bookNome').value.trim();
      const telefone = document.getElementById('bookTelefone').value.trim();
      const barbeiro = document.getElementById('bookBarbeiro').value;
      const servico = document.getElementById('bookServico').value;
      const data = document.getElementById('bookDate').value;
      const horario = document.getElementById('bookHorario').value;
      const observacoes = document.getElementById('bookObs').value.trim();

      if (!nome || !telefone || !barbeiro || !servico || !data || !horario) {
        alert('Por favor, preencha todos os campos obrigatórios antes de confirmar.');
        return;
      }

      // Formata a data para dd/mm/aaaa
      const [ano, mes, dia] = data.split('-');
      const dataFormatada = `${dia}/${mes}/${ano}`;

      const mensagem =
`Olá! Gostaria de agendar um horário.

👤 Nome:
${nome}

📞 Telefone:
${telefone}

💈 Barbeiro:
${barbeiro}

✂️ Serviço:
${servico}

📅 Data:
${dataFormatada}

🕒 Horário:
${horario}

📝 Observações:
${observacoes || 'Nenhuma'}

Aguardo a confirmação. Obrigado!`;

      const mensagemCodificada = encodeURIComponent(mensagem);
      const linkWhatsApp = `https://wa.me/message/HJKLAT6L4NEAG1?text=${mensagemCodificada}`;

      if (successBox) {
        successBox.classList.add('show');
        successBox.textContent = 'Agendamento montado! Abrindo o WhatsApp para você confirmar...';
      }

      window.open(linkWhatsApp, '_blank');
    });
  }

});
