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