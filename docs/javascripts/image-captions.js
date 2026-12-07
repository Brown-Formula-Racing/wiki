function enhanceMarkdownImageCaptions() {
  const images = document.querySelectorAll('.md-typeset img:not(.twemoji)');
  images.forEach((img) => {
    const alt = (img.getAttribute('alt') || '').trim();
    if (!alt || img.closest('figure')) return;

    const target = img.parentElement && img.parentElement.tagName === 'A' ? img.parentElement : img;
    const figure = document.createElement('figure');
    figure.className = 'wiki-figure';

    const caption = document.createElement('figcaption');
    caption.className = 'wiki-figcaption';
    caption.textContent = alt;

    target.parentNode.insertBefore(figure, target);
    figure.appendChild(target);
    figure.appendChild(caption);
  });
}

if (typeof document$ !== 'undefined') {
  document$.subscribe(() => enhanceMarkdownImageCaptions());
} else {
  document.addEventListener('DOMContentLoaded', enhanceMarkdownImageCaptions);
}
