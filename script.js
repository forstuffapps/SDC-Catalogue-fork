// Add each matching original photo to assets and set its path in the `original` field.
const pairs = [
  {name:'Olive & Rust', poster:'assets/poster-1-1.jpg', original:null},
  {name:'Mustard & Pink', poster:'assets/poster-1-2.jpg', original:null},
  {name:'Orange & Magenta', poster:'assets/poster-1-3.jpg', original:null},
  {name:'Navy & Gold', poster:'assets/poster-2-1.jpg', original:null},
  {name:'Red & Pink', poster:'assets/poster-2-2.jpg', original:null},
  {name:'Teal', poster:'assets/poster-2-3.jpg', original:null},
  {name:'Plum & Gold', poster:'assets/poster-3-1.jpg', original:null},
  {name:'Blue & Silver', poster:'assets/poster-3-2.jpg', original:null},
  {name:'Mustard & Rose', poster:'assets/poster-3-3.jpg', original:null}
];
const gallery = document.querySelector('#gallery');
const viewer = document.querySelector('.viewer');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');
const photos = [];
let current = 0;
function show(index) {
  current = (index + photos.length) % photos.length;
  image.src = photos[current].src; image.alt = photos[current].alt;
  caption.textContent = `${photos[current].alt} · ${current + 1} / ${photos.length}`;
}
function imageButton(src, alt) {
  const index = photos.push({src, alt}) - 1;
  const button = document.createElement('button'); button.className = 'photo'; button.type = 'button'; button.setAttribute('aria-label', `View ${alt}`);
  const img = document.createElement('img'); img.src = src; img.alt = alt; img.loading = 'lazy'; button.append(img);
  button.addEventListener('click', () => { show(index); viewer.showModal(); });
  return button;
}
pairs.forEach(pair => {
  const item = document.createElement('article'); item.className = 'pair';
  const heading = document.createElement('h3'); heading.textContent = pair.name; item.append(heading);
  const row = document.createElement('div'); row.className = 'pair-row';
  [['Poster', pair.poster], ['Original photo', pair.original]].forEach(([label, src]) => {
    const column = document.createElement('div'); column.className = 'pair-column';
    const title = document.createElement('p'); title.className = 'photo-label'; title.textContent = label; column.append(title);
    if (src) column.append(imageButton(src, `${pair.name} — ${label}`));
    else { const placeholder = document.createElement('div'); placeholder.className = 'photo-placeholder'; placeholder.textContent = 'Original photo to be added'; column.append(placeholder); }
    row.append(column);
  });
  item.append(row); gallery.append(item);
});
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.querySelector('.previous').addEventListener('click', () => show(current - 1));
viewer.querySelector('.next').addEventListener('click', () => show(current + 1));
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
document.addEventListener('keydown', event => { if (!viewer.open) return; if (event.key === 'ArrowLeft') show(current - 1); if (event.key === 'ArrowRight') show(current + 1); });
