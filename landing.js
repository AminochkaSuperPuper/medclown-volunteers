for (const layout of document.querySelectorAll('main > article')) {
  const form = layout.querySelector('form');
  const contactSection = form.closest('section');

  const direction = form.elements.direction;
  const portfolio = form.elements.portfolio;
  function updatePortfolio() {
    portfolio.required = ['Дизайн', 'Фотография', 'Видеосъёмка', 'Монтаж'].includes(direction.value);
    portfolio.previousElementSibling.textContent = 'Ссылка на портфолио' + (portfolio.required ? ' *' : '');
  }
  direction.addEventListener('change', updatePortfolio);
  updatePortfolio();

  layout.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.scroll) {
      const carousel = layout.querySelector('.carousel');
      const cards = [...carousel.querySelectorAll('button')];
      const start = cards[0].offsetLeft;
      const stops = cards.map(card => card.offsetLeft - start);
      const next = Number(button.dataset.scroll) > 0
        ? stops.find(left => left > carousel.scrollLeft + 2)
        : stops.reverse().find(left => left < carousel.scrollLeft - 2);
      carousel.scrollTo({ left: next ?? carousel.scrollLeft, behavior: 'smooth' });
    }
    if (button.dataset.direction) {
      direction.value = button.dataset.direction;
      updatePortfolio();
    }
    if (button.dataset.direction || button.dataset.target === 'apply') {
      contactSection.scrollIntoView();
    }
  });

  const submitButton = form.querySelector('[type="submit"]');
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;
    submitButton.disabled = true;
    status.textContent = 'Отправляем анкету…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      updatePortfolio();
      status.textContent = 'Спасибо! Анкета отправлена.';
    } catch {
      status.textContent = 'Не удалось подтвердить отправку. Проверьте соединение и попробуйте ещё раз.';
    } finally {
      submitButton.disabled = false;
    }
  });
}
