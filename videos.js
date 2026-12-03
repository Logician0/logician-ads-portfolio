// Edit these entries to change the portfolio. Use ratio: 'portrait' or 'landscape'.
const videos = [
  {title: 'Anushka Edit', id: 'LkDVvwnNx2s', type: 'Creative edit', ratio: 'portrait'},
  {title: 'Vadilal Ad', id: 'Jixhcs-PO7o', type: 'Advertisement', ratio: 'portrait'},
  {title: 'Sharda University India', id: '_FQ7EBFkYY0', type: 'Social video', ratio: 'portrait'},
  {title: 'New Work', id: '0Ph6MpGKq8I', type: 'Short-form edit', ratio: 'portrait'},
  {title: 'Jr. Hardik Pandya', id: 'Adiz1O8JQig', type: 'Creative edit', ratio: 'portrait'},
  {title: 'Ecosys Diwali Amazon Short', id: '6b2dVBPYFFM', type: 'AI commercial', ratio: 'landscape'},
  {title: 'AI Ecosys Video', id: 'rnsWH6Ca6A8', type: 'AI video', ratio: 'portrait'},
  {title: 'Jaguar Ad Using AI', id: 'fIzQwzJaHjY', type: 'AI advertisement', ratio: 'landscape'},
  {title: 'Short-form video', id: 'qGWHdWI_q8g', type: 'YouTube Short', ratio: 'portrait'},
  {title: 'Ecosys Storm Dance', id: 'Dd5zPipqcxb', type: 'Instagram', ratio: 'landscape', platform: 'instagram', thumbnail: 'images/instagram-dance.jpg'},
  {title: 'Ecosys Laundry Pods', id: 'Del1IlJOmsk', type: 'Instagram', ratio: 'portrait', platform: 'instagram', thumbnail: 'images/instagram-laundry.jpg'}
];
const grid = document.querySelector('#videos');
for (const [ratio, label] of [['landscape', 'Landscape'], ['portrait', 'Portrait']]) {
  const section = document.createElement('section'); section.className = `video-group ${ratio}`;
  const heading = document.createElement('h3'); heading.className = 'group-heading'; heading.textContent = label;
  const cards = document.createElement('div'); cards.className = 'video-grid';
  videos.filter(video => video.ratio === ratio).forEach(video => {
    const card = document.createElement('article'); card.className = 'card';
    if (video.platform === 'instagram') {
      const button = document.createElement('button'); button.className = 'thumbnail'; button.type = 'button'; button.setAttribute('aria-label', `Open ${video.title} on Instagram`);
      const img = document.createElement('img'); img.src = video.thumbnail; img.alt = ''; img.loading = 'lazy'; button.append(img);
      button.addEventListener('click', () => window.open(`https://www.instagram.com/reel/${video.id}/`, '_blank', 'noopener,noreferrer')); card.append(button);
    } else {
      const button = document.createElement('button'); button.className = 'thumbnail'; button.type = 'button'; button.setAttribute('aria-label', `Play ${video.title}`);
      const img = document.createElement('img'); img.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`; img.alt = ''; img.loading = 'lazy';
      const play = document.createElement('span'); play.className = 'play'; play.textContent = '▶';
      button.append(img, play); button.addEventListener('click', () => {const iframe = document.createElement('iframe'); iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`; iframe.title = video.title; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; iframe.allowFullscreen = true; button.replaceWith(iframe);}); card.append(button);
    }
    const info = document.createElement('div'); info.className = 'card-info'; const title = document.createElement('h4'); title.textContent = video.title; const type = document.createElement('p'); type.textContent = video.type; info.append(title, type); card.append(info);
    if (video.platform === 'instagram') {const link = document.createElement('a'); link.className = 'external-link'; link.href = `https://www.instagram.com/reel/${video.id}/`; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Open on Instagram'; card.append(link);}
    cards.append(card);
  });
  section.append(heading, cards); grid.append(section);
}
