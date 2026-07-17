const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? '×' : '☰';
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.classList.remove('open'); menuButton.textContent = '☰'; menuButton.setAttribute('aria-expanded', 'false');
}));

document.querySelector('[data-scroll="how"]').addEventListener('click', () => document.querySelector('#how').scrollIntoView());

let board = 'all';
const classFilter = document.querySelector('#classFilter');
const cards = [...document.querySelectorAll('.chapter-card')];
const emptyState = document.querySelector('.empty-state');
function filterCards() {
  let visible = 0;
  cards.forEach(card => {
    const boardMatch = board === 'all' || card.dataset.board.split(' ').includes(board);
    const classMatch = classFilter.value === 'all' || card.dataset.class === classFilter.value;
    card.hidden = !(boardMatch && classMatch);
    if (!card.hidden) visible++;
  });
  emptyState.hidden = visible > 0;
}
document.querySelectorAll('[data-filter="board"] button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter="board"] button').forEach(b => b.classList.remove('active'));
  button.classList.add('active'); board = button.dataset.value; filterCards();
}));
classFilter.addEventListener('change', filterCards);

const modal = document.querySelector('#quizModal');
const quizTitle = document.querySelector('#quizTitle');
const feedback = document.querySelector('.feedback');
const answerButtons = [...document.querySelectorAll('.answers button')];
function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
document.querySelectorAll('.quiz-button').forEach(button => button.addEventListener('click', () => {
  quizTitle.textContent = button.dataset.chapter;
  feedback.textContent = '';
  answerButtons.forEach(b => b.classList.remove('correct', 'wrong'));
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close').focus();
}));
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
answerButtons.forEach(button => button.addEventListener('click', () => {
  answerButtons.forEach(b => b.classList.remove('correct', 'wrong'));
  if (button.dataset.correct) { button.classList.add('correct'); feedback.textContent = 'Excellent! You’ve got the idea. 🎉'; }
  else { button.classList.add('wrong'); feedback.textContent = 'Good try! Have another look at the summary.'; }
}));
