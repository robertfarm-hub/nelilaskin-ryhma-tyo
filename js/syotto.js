// Moduuli 1: syöttö ja tyhjennys (Roope)

// Lisää painetun numeron näytöllä olevaan lukuun.
function lisaaNumero(merkki) {
  if (tila.uusiLuku || tila.luku === '0') {
    tila.luku = merkki;
    tila.uusiLuku = false;
  } else {
    tila.luku = tila.luku + merkki;
  }
  paivitaNaytto();
}

const numeroPainikkeet = document.querySelectorAll('.numero');

numeroPainikkeet.forEach(painike => {
  painike.addEventListener('click', () => lisaaNumero(painike.dataset.arvo));
});

// Lisää desimaalipisteen, jos luvussa ei vielä ole sitä.
function lisaaPilkku() {
  if (tila.uusiLuku) {
    tila.luku = '0';
    tila.uusiLuku = false;
  }
  if (!tila.luku.includes('.')) {
    tila.luku = tila.luku + '.';
  }
  paivitaNaytto();
}

const pilkkuPainike = document.querySelector('.pilkku');

pilkkuPainike.addEventListener('click', lisaaPilkku);