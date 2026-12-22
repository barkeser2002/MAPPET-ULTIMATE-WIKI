// sohbet-filtresi.js: yasak kelime, bağlantı, tekrar ve büyük harf denetimi
// Tetikleyici: player_chat -> main (sohbet zincirinde susturmadan hemen sonra)

// Kelimenin tamamı eşleşir. Sonuna * koyarsan ekli hâlleri de yakalar: "kotukelime*" -> "kötükelimeler"
var YASAK = ["kotukelime*", "digerkelime"];
var IZINLI_ADRES = ["example.com"];
var KONUSMA = ["!b", "!f", "!me", "!do", "!ooc"];    // hız ve tekrar sınırı bu komutlara da uygulanır
var MUAF = ["!rapor"];             // raporda kötü söz alıntılanabilir
var ARA_MS = 700;                  // iki mesaj arası en az süre
var TEKRAR_MS = 15000;             // aynı mesaj bu süre içinde tekrar yazılamaz

var ADRES = /([a-z0-9-]+\.)+(com|net|org|gg|io|xyz|me|tr)\b|\b\d{1,3}(\.\d{1,3}){3}\b/g;
var HARF = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u", "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };

function tekle(s)
{
    return s.replace(/(.)\1+/g, "$1");
}

// "KÖÖÖTÜ" ve "k0tu" aynı yazıma iner. "İ" küçültülünce i ve ayrı bir nokta (\u0307) olur, noktayı at
function sade(s)
{
    return tekle(s.toLowerCase().replace(/\u0307/g, "").replace(/[çğıöşüâîû013457@$]/g, function (h) { return HARF[h]; }));
}

// "selam,kotu" iki kelimedir; "k.o.t.u" ve "k ö t ü" tek kelime sayılır
function kelimeler(m)
{
    var duz = sade(m), sonuc = duz.split(/[^a-z]+/), tek = "";

    sonuc.concat("").forEach(function (s)
    {
        if (s.length === 1) { tek += s; return; }

        // "!b k ö t ü" için "bkotu" yetmez: her harften başlayan hâlini de ekle
        for (; tek.length > 1; tek = tek.slice(1)) sonuc.push(tekle(tek));

        tek = "";
    });

    duz.split(/\s+/).forEach(function (s) { sonuc.push(tekle(s.replace(/[^a-z]/g, ""))); });

    return sonuc;
}

function kotuMu(m)
{
    var hepsi = kelimeler(m);

    return YASAK.some(function (y)
    {
        var kok = sade(y.replace("*", "")), ekli = y.slice(-1) === "*";

        return hepsi.some(function (k) { return ekli ? k.indexOf(kok) === 0 : k === kok; });
    });
}

function adresVar(m)
{
    return (m.toLowerCase().match(ADRES) || []).some(function (a)
    {
        return !IZINLI_ADRES.some(function (z) { return a === z || a.slice(-z.length - 1) === "." + z; });
    });
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber("rp_yetkili") === 1) return;

    var m = String(c.getValue("message") || "").trim(), ilk = m.split(/\s+/)[0].toLowerCase();

    if (MUAF.indexOf(ilk) >= 0) return;

    // Kelime ve adres komutlarda da aranır: "!fatura" ya da "!ooc" ile de başkasına yazı gider
    var konusma = ilk.charAt(0) !== "!" || KONUSMA.indexOf(ilk) >= 0;
    var sebep = kotuMu(m) ? "Uygunsuz kelime." : adresVar(m) ? "Bağlantı paylaşmak yasak." : konusma ? hizBak(p, m.toLowerCase()) : null;

    if (sebep) { c.cancel(); p.send("§c" + sebep); return; }

    // Uzun ve tamamı büyük harf: silmek yerine uyar
    if (konusma && m === m.toUpperCase() && m.replace(/[^A-ZÇĞİÖŞÜ]/g, "").length > 10) p.sendActionBar("§eBüyük harfle yazmamaya çalış.");
}

// Engellenen mesaj süreyi yenilemez
function hizBak(p, kucuk)
{
    var id = p.getUniqueId(), gecen = Date.now() - Number(mappet.get("filtre.an." + id) || 0);

    if (gecen < ARA_MS) return "Çok hızlı yazıyorsun.";
    if (gecen < TEKRAR_MS && mappet.get("filtre.son." + id) === kucuk) return "Aynı mesajı tekrarlama.";

    mappet.set("filtre.an." + id, Date.now());
    mappet.set("filtre.son." + id, kucuk);

    return null;
}
