// Mobile menu
document.documentElement.classList.add('js');
{
  const button = document.querySelector('.menu'), nav = document.getElementById('nav');
  button.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Menu';
  });
}
