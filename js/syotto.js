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

// AC: palauttaa koko laskimen alkutilaan.
function nollaaKaikki() {
    tila.luku = '0';
    tila.edellinen = null;
    tila.operaattori = null;
    tila.uusiLuku = false;
    paivitaNaytto();
}

// C: nollaa vain näytöllä olevan luvun. Edellinen luku ja operaattori säilyvät.
function nollaaLuku() {
    tila.luku = '0';
    paivitaNaytto();
}

const acPainike = document.querySelector('.tyhjenna-kaikki');
const cPainike = document.querySelector('.tyhjenna');

acPainike.addEventListener('click', nollaaKaikki);
cPainike.addEventListener('click', nollaaLuku);

// %: jakaa näytöllä olevan luvun sadalla.
function laskeProsentti() {
    const prosenttiArvo = Number(tila.luku) / 100;
    tila.luku = String(prosenttiArvo);
    paivitaNaytto();
}

const prosenttiPainike = document.querySelector('.prosentti');

prosenttiPainike.addEventListener('click', laskeProsentti);