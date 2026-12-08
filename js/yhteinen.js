// Laskimen tila. Molemmat moduulit lukevat ja muuttavat tätä.
const tila = {
  luku: '0',          // näytöllä oleva luku merkkijonona, desimaalierotin '.'
  edellinen: null,    // ensimmäinen luku, kun operaattoria on painettu
  operaattori: null,  // '+', '-', '*', '/' tai null
  uusiLuku: false     // true: seuraava numeronappi aloittaa uuden luvun
};

const nayttoKentta = document.querySelector('#naytto');

// Näyttää tila.luvun näytöllä pilkulla, koska JS käyttää pistettä.
function paivitaNaytto() {
  nayttoKentta.textContent = tila.luku.replace('.', ',');
}