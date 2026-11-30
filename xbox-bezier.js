
var platno = document.getElementById("platno");
var ctx = platno.getContext("2d");
var barva = "#107C10";

var original = new Image();
original.src = "img/xbox-original.png";

var zgornji = {
    zacetek: [246, 74],
    krivulje: [
        [390.76, -9.89, 569.24, -9.89, 714.2, 73.66],
        [719, 76, 722, 77, 716, 77],
        [640, 70, 560, 98, 488, 140],
        [483, 143, 477, 143, 472, 140],
        [400, 98, 320, 70, 244, 77],
        [240, 77, 241, 75, 246, 74]
    ]
};

var levi = {
    zacetek: [146, 150],
    krivulje: [
        [156, 140, 166, 138, 180, 142],
        [240, 160, 290, 205, 352, 268],
        [235, 410, 95, 600, 108, 762],
        [108, 766, 104, 766, 101, 761],
        [-34.53, 573.49, -16.22, 314.94, 146.38, 150.37]
    ]
};

var desni = {
    zacetek: [814, 150],
    krivulje: [
        [804, 140, 794, 138, 780, 142],
        [720, 160, 670, 205, 608, 268],
        [725, 410, 865, 600, 852, 762],
        [852, 766, 856, 766, 859, 761],
        [994.53, 573.49, 976.22, 314.94, 813.62, 150.37]
    ]
};

var spodnji = {
    zacetek: [482, 390],
    krivulje: [
        [560, 440, 700, 580, 770, 680],
        [800, 725, 812, 765, 803, 805],
        [800, 818, 792, 826, 785, 834],
        [610.19, 986.9, 349.81, 986.9, 173.87, 835.31],
        [168, 826, 160, 818, 157, 805],
        [148, 765, 160, 725, 190, 680],
        [260, 580, 400, 440, 478, 390],
        [480, 389, 481, 389, 482, 390]
    ]
};

var deli = [zgornji, levi, desni, spodnji];


// Nariše en del znaka; "koliko" pove, koliko krivulj narišemo (za postopno risanje)
function narisiDel(del, koliko) {
    ctx.beginPath();
    ctx.moveTo(del.zacetek[0], del.zacetek[1]);
    for (var i = 0; i < koliko; i++) {
        var k = del.krivulje[i];
        ctx.bezierCurveTo(k[0], k[1], k[2], k[3], k[4], k[5]);
    }
}

function pocisti() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, platno.width, platno.height);
    ctx.scale(0.5, 0.5);
}

function narisiCelo() {
    pocisti();
    ctx.fillStyle = barva;
    for (var i = 0; i < deli.length; i++) {
        narisiDel(deli[i], deli[i].krivulje.length);
        ctx.closePath();
        ctx.fill();
    }
}

function nastaviBarvo(novaBarva) {
    barva = novaBarva;
    narisiCelo();
}

// Rise krivuljo za krivuljo na koncu pobarva
function narisiPostopno() {
    var del = 0;
    var krivulja = 1;

    function korak() {
        pocisti();
        ctx.lineWidth = 6;
        ctx.strokeStyle = barva;
        // ze koncani deli
        for (var i = 0; i < del; i++) {
            narisiDel(deli[i], deli[i].krivulje.length);
            ctx.closePath();
            ctx.stroke();
        }
        // trenutni del
        narisiDel(deli[del], krivulja);
        ctx.stroke();

        krivulja++;
        if (krivulja > deli[del].krivulje.length) {
            del++;
            krivulja = 1;
        }
        if (del < deli.length) {
            setTimeout(korak, 250);
        } else {
            setTimeout(narisiCelo, 400);
        }
    }
    korak();
}

// Pokaze zacetne/koncne točke in kontrolne točke
function prikaziTocke() {
    narisiCelo();
    for (var i = 0; i < deli.length; i++) {
        var d = deli[i];
        var prejsnja = d.zacetek;
        for (var j = 0; j < d.krivulje.length; j++) {
            var k = d.krivulje[j];
            // ročice
            ctx.strokeStyle = "#1e90ff";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(prejsnja[0], prejsnja[1]);
            ctx.lineTo(k[0], k[1]);
            ctx.moveTo(k[4], k[5]);
            ctx.lineTo(k[2], k[3]);
            ctx.stroke();
            // kontrolni točki
            ctx.fillStyle = "#1e90ff";
            ctx.fillRect(k[0] - 6, k[1] - 6, 12, 12);
            ctx.fillRect(k[2] - 6, k[3] - 6, 12, 12);
            // končna točka
            ctx.fillStyle = "#e53935";
            ctx.beginPath();
            ctx.arc(k[4], k[5], 8, 0, 2 * Math.PI);
            ctx.fill();
            prejsnja = [k[4], k[5]];
        }
    }
}

// Originalna slika in obris
function primerjaj() {
    pocisti();
    ctx.drawImage(original, 0, 0, 960, 960);
    ctx.strokeStyle = "#e53935";
    ctx.lineWidth = 4;
    for (var i = 0; i < deli.length; i++) {
        narisiDel(deli[i], deli[i].krivulje.length);
        ctx.closePath();
        ctx.stroke();
    }
}

narisiCelo();
