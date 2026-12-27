const book = document.querySelector('#book');
const openButton = document.querySelector('#open-button');
const actionBar = document.querySelector('#secondary-controls');
const status = document.querySelector('#status');
let isOpen = false;

function setOpen(next) {
  isOpen = next;
  book.classList.toggle('is-open', isOpen);
  book.dataset.page = isOpen ? 'inside' : 'cover';
  openButton.setAttribute('aria-expanded', String(isOpen));
  openButton.querySelector('span:last-child').textContent = isOpen ? 'Close invitation' : 'Open invitation';
  openButton.querySelector('.button-icon').textContent = isOpen ? '↶' : '✧';
  actionBar.hidden = !isOpen;
  status.textContent = '';
}

openButton.addEventListener('click', () => setOpen(!isOpen));
document.querySelector('#back-button').addEventListener('click', () => setOpen(false));

document.querySelector('#maps-button').addEventListener('click', () => {
  // The supplied scan contains a QR code, but the destination is not available as text.
  // This Google Maps search uses the venue name printed on the invitation.
  const venue = 'Thevarmam Auditorium, Thrikkur, Kerala';
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`, '_blank', 'noopener,noreferrer');
});

document.querySelector('#share-button').addEventListener('click', async () => {
  const shareData = {
    title: 'ആര്യ & സാരംഗ് · വിവാഹ ക്ഷണം',
    text: 'With love, we invite you to celebrate our wedding.',
    url: window.location.href,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      status.textContent = 'Invitation shared.';
      return;
    }
  } catch (error) {
    if (error?.name === 'AbortError') return;
  }
  const message = `${shareData.text} ${shareData.url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

document.querySelector('#pdf-button').addEventListener('click', () => {
  status.textContent = 'Choose “Save as PDF” in the print dialog to save both invitation pages.';
  window.print();
});

const fullscreenButton = document.querySelector('#fullscreen-button');
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    status.textContent = 'Fullscreen is not available in this browser.';
  }
});
document.addEventListener('fullscreenchange', () => {
  const active = Boolean(document.fullscreenElement);
  fullscreenButton.title = active ? 'Exit fullscreen' : 'Enter fullscreen';
  fullscreenButton.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Enter fullscreen');
  fullscreenButton.querySelector('small').textContent = active ? 'Exit full screen' : 'Full screen';
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen && !document.fullscreenElement) setOpen(false);
});
