
function fetchMusicData(term) {
  fetch(`/hw2/public/api/apple-music?term=${encodeURIComponent(term)}`)
    .then(onResponse)
    .then(onJson);
}

function onResponse(response) {
    return response.json();
}
function onJson(data) {
    const results = document.querySelector('#music-results');
    results.innerHTML = '';
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.textContent = 'Searching...';
    results.appendChild(loadingDiv);

  results.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'music-grid';
        const albums = data.results || [];
        for (let i = 0; i < albums.length; i++) {
          const album = albums[i];
          const card = document.createElement('div');
          card.className = 'music-card';
          const img = document.createElement('img');
          img.className = 'music-cover';
          img.src = album.artworkUrl100.replace('100x100','600x600');
          card.appendChild(img);
          const info = document.createElement('div');
          info.className = 'music-info';
          const h3 = document.createElement('h3');
          h3.textContent = album.collectionName;
          info.appendChild(h3);
          const artist = document.createElement('p');
          artist.className = 'artist-name';
          artist.textContent = album.artistName;
          info.appendChild(artist);
          const year = document.createElement('p');
          year.className = 'release-date';
          year.textContent = new Date(album.releaseDate).getFullYear();
          info.appendChild(year);
          
          card.appendChild(info);
          grid.appendChild(card);
        }
        results.appendChild(grid);
}

function search() {
  const val = document.querySelector('#music-search').value;
  fetchMusicData(val);
}

// MODALITÀ DI RICERCA
const searchButton = document.querySelector('#search-button');
searchButton.addEventListener('click', search);