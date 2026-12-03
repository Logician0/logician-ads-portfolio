// Edit the titles or YouTube IDs below to update the portfolio.
const videos = [
  {title: 'Old Work', id: 'wyz9Ok6gDyA', type: 'Short-form edit'},
  {title: 'Vadilal Ad', id: 'Jixhcs-PO7o', type: 'Advertisement'},
  {title: 'Sharda University India', id: '_FQ7EBFkYY0', type: 'Social video'},
  {title: 'New Work', id: '0Ph6MpGKq8I', type: 'Short-form edit'},
  {title: 'Jr. Hardik Pandya', id: 'Adiz1O8JQig', type: 'Creative edit'},
  {title: 'Ecosys Diwali Amazon Short', id: '6b2dVBPYFFM', type: 'AI commercial'},
  {title: 'AI Ecosys Video', id: 'rnsWH6Ca6A8', type: 'AI video'},
  {title: 'Jaguar Ad Using AI', id: 'fIzQwzJaHjY', type: 'AI advertisement'}
];
const grid = document.querySelector('#videos');
videos.forEach(video => {
  const card = document.createElement('article'); card.className = 'card';
  const button = document.createElement('button'); button.className = 'thumbnail'; button.type = 'button'; button.setAttribute('aria-label', `Play ${video.title}`);
  const img = document.createElement('img'); img.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`; img.alt = ''; img.loading = 'lazy';
  const play = document.createElement('span'); play.className = 'play'; play.textContent = '▶';
  button.append(img, play); button.addEventListener('click', () => {const iframe = document.createElement('iframe'); iframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`; iframe.title = video.title; iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; iframe.allowFullscreen = true; button.replaceWith(iframe);});
  const info = document.createElement('div'); info.className = 'card-info'; const title = document.createElement('h3'); title.textContent = video.title; const type = document.createElement('p'); type.textContent = video.type; info.append(title, type); card.append(button, info); grid.append(card);
});
