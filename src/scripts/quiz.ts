// Cuestionario de contacto: une las frases de las opciones elegidas y las pone en la vista previa y en el enlace de WhatsApp.
const quiz = document.querySelector<HTMLElement>('[data-quiz]');
const message = quiz?.querySelector<HTMLElement>('[data-quiz-message]');
const send = quiz?.querySelector<HTMLAnchorElement>('[data-quiz-send]');

if (quiz && message && send) {
  const base = send.href;
  const update = () => {
    const picked = Array.from(quiz.querySelectorAll<HTMLInputElement>('input:checked'), (el) => el.dataset.text);
    const text = [quiz.dataset.greeting, ...picked].filter(Boolean).join(' ');
    message.textContent = text;
    send.href = `${base}?text=${encodeURIComponent(text)}`;
  };
  quiz.addEventListener('change', update);
  update();
}
