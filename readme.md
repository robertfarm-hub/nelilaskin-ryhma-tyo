# Projekti 3: Toimiva nelilaskin

Ryhmä: Iiris, Bohdan, Roope

Repo: https://github.com/robertfarm-hub/nelilaskin-ryhma-tyo

## Työnjako

| Osa | Tiedosto | Tekijä |
| --- | --- | --- |
| HTML + CSS | `index.html`, `css/style.css` | Iiris |
| JS-moduuli 1: syöttö ja tyhjennys | `js/syotto.js` | Roope |
| JS-moduuli 2: laskenta | `js/laskenta.js` | Bohdan |
| Repo ja yhteinen tila | `js/yhteinen.js` | Roope |

Jokainen muokkaa vain omia tiedostojaan. Ennen työn aloittamista aina Pull, ja pieniä committeja usein.

## Tiedostorakenne

```
index.html
css/style.css
js/yhteinen.js    tila + näytön päivitys (kaikki käyttävät)
js/syotto.js      moduuli 1
js/laskenta.js    moduuli 2
```

Skriptit ladataan headissa `defer`-attribuutilla tässä järjestyksessä. `yhteinen.js` ensin, koska muut käyttävät sen muuttujia. Defer-skriptit ajetaan vasta, kun koko HTML on luettu, ja siinä järjestyksessä kuin ne ovat headissa.

```html
<head>
  ...
  <link rel="stylesheet" href="css/style.css">
  <script src="js/yhteinen.js" defer></script>
  <script src="js/syotto.js" defer></script>
  <script src="js/laskenta.js" defer></script>
</head>
```

## Luokkakartta

Tyyliluokat ovat CSS:lle, toimintoluokat JS:lle. Ulkoasun muutos ei riko JS:ää eikä päinvastoin.

| Elementti | Tyyliluokat (CSS) | Toimintoluokka (JS) | data-arvo |
| --- | --- | --- | --- |
| Näyttö | | `id="naytto"` | |
| Numerot 0–9 | `nappi` | `numero` | `'0'`–`'9'` |
| Nolla (leveä) | `nappi nappi-levea` | `numero` | `'0'` |
| Pilkku | `nappi` | `pilkku` | |
| + − × ÷ | `nappi` | `operaattori` | `'+'` `'-'` `'*'` `'/'` |
| = | `nappi` | `yhtakuin` | |
| AC | `nappi` | `tyhjenna-kaikki` | |
| C | `nappi` | `tyhjenna` | |
| % | `nappi` | `prosentti` | |

Esimerkki:

```html
<output id="naytto">0</output>
<button class="nappi numero" data-arvo="7">7</button>
<button class="nappi operaattori" data-arvo="+">+</button>
<button class="nappi tyhjenna-kaikki">AC</button>
```

Nappien järjestys mallin mukaan: AC C % / | 7 8 9 * | 4 5 6 - | 1 2 3 + | 0 (leveä) , =

## Yhteinen tila (js/yhteinen.js)

```js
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
```

Sovitut säännöt:

- `tila.luku` on aina merkkijono ja desimaalierotin on piste. Pilkku näkyy vain näytöllä.
- Laskiessa luku muutetaan numeroksi `Number(tila.luku)` ja tulos takaisin merkkijonoksi `String(tulos)`.
- Jokainen, joka muuttaa `tila.luku`a, kutsuu sen jälkeen `paivitaNaytto()`.

## Moduulien vastuut

### Moduuli 1: syöttö ja tyhjennys (js/syotto.js) – Roope

- Numeronapit: lisää numero `tila.luku`un. Jos `tila.uusiLuku` on true, aloittaa uuden luvun ja asettaa `uusiLuku = false`. Alussa oleva `'0'` korvataan.
- Pilkku: lisää `'.'`, mutta vain jos luvussa ei vielä ole sitä.
- AC: palauttaa koko tilan alkuarvoihin.
- C: nollaa vain `tila.luku`n, edellinen luku ja operaattori säilyvät.
- %: jakaa nykyisen luvun sadalla.

### Moduuli 2: laskenta (js/laskenta.js) – Bohdan

- Operaattorinapit: tallentaa `tila.luku`n `tila.edellinen`-kenttään ja operaattorin, asettaa `uusiLuku = true`.
- Peräkkäiset laskut: jos operaattori on jo valittu (5 + 3 +), lasketaan välitulos ensin.
- =: laskee `edellinen operaattori luku`, näyttää tuloksen, asettaa `uusiLuku = true`.
- Reunatapaukset: jako nollalla, operaattori painettu kahdesti, liukulukuvirhe (0.1 + 0.2).

## Tarkistettava mallista

Mitä mallin C ja % tekevät täsmälleen. Yllä on oletus, joka korjataan tarvittaessa.