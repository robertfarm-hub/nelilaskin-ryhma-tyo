// Moduuli 2: laskenta (Bohdan)

// Suorittaa varsinaisen laskutoimituksen kahden luvun välillä.
function laskeTulos(luku1, luku2, operaattori) {
    if (operaattori === '+') {
        return luku1 + luku2;
    }
    if (operaattori === '-') {
        return luku1 - luku2;
    }
    if (operaattori === '*') {
        return luku1 * luku2;
    }
    if (operaattori === '/') {
        if (luku2 === 0) {
            return 'Virhe';
        }
        return luku1 / luku2;
    }
    return luku2;
}

// Käsittelee operaattorin (+, -, *, /) painalluksen.
function valitseOperaattori(uusiOperaattori) {
    // Jos virheilmoitus on näytöllä, nollataan tila ennen jatkamista.
    if (tila.luku === 'Virhe') {
        tila.luku = '0';
        tila.edellinen = null;
        tila.operaattori = null;
    }

    // Jos käyttäjä vaihtaa operaattoria ennen uuden luvun syöttämistä, päivitetään vain operaattori.
    if (tila.uusiLuku && tila.operaattori !== null) {
        tila.operaattori = uusiOperaattori;
        return;
    }

    // Jos edellinen luku ja operaattori ovat jo olemassa, lasketaan välitulos (ketjulasku).
    if (tila.edellinen !== null && tila.operaattori !== null) {
        const tulos = laskeTulos(Number(tila.edellinen), Number(tila.luku), tila.operaattori);
        if (tulos === 'Virhe') {
            tila.luku = 'Virhe';
            tila.edellinen = null;
            tila.operaattori = null;
            tila.uusiLuku = true;
            paivitaNaytto();
            return;
        }
        tila.luku = String(tulos);
        paivitaNaytto();
    }

    tila.edellinen = tila.luku;
    tila.operaattori = uusiOperaattori;
    tila.uusiLuku = true;
}

const operaattoriPainikkeet = document.querySelectorAll('.operaattori');

operaattoriPainikkeet.forEach(painike => {
    painike.addEventListener('click', () => valitseOperaattori(painike.dataset.arvo));
});

// Laskee lopputuloksen, kun '=' -painiketta painetaan.
function suoritaLasku() {
    if (tila.edellinen === null || tila.operaattori === null) {
        return;
    }

    const tulos = laskeTulos(Number(tila.edellinen), Number(tila.luku), tila.operaattori);

    tila.luku = String(tulos);
    tila.edellinen = null;
    tila.operaattori = null;
    tila.uusiLuku = true;
    paivitaNaytto();
}

const yhtakuinPainike = document.querySelector('.yhtakuin');

yhtakuinPainike.addEventListener('click', suoritaLasku);
