# Örnek: Hediye kodu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](hediye-kodu-2.md) · [sonraki](hediye-kodu-4.md)

## Kod (devam)

```javascript
function yonet(c, p, ek)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    var hepsi = oku(c), kod = String(ek[2] || "");

    if (ek[1] === "OLUSTUR") { olustur(c, p, hepsi, ek); return; }

    if (ek[1] === "SIL")
    {
        if (!hepsi.hasOwnProperty(kod)) { p.send("§cBöyle bir kod yok."); return; }

        delete hepsi[kod];
        yaz(c, hepsi);
        p.send("§7Silindi: " + kod);
        return;
    }

    for (var ad in hepsi)
    {
        var k = hepsi[ad];

        p.send("§e" + ad + " §7" + k.para + " TL, " + k.sayi + "/" + k.sinir + (k.bitis && Date.now() > k.bitis ? " §c(süresi doldu)" : ""));
    }

    if (!Object.keys(hepsi).length) p.send("§7Kod yok.");
}

function olustur(c, p, hepsi, ek)
{
    var kod = String(ek[2] || ""), para = sayi(ek[3], 7), sinir = sayi(ek[4], 4), gun = ek[5] ? sayi(ek[5], 3) : 0;

    if (!/^[A-Z0-9]{4,16}$/.test(kod) || KOMUTLAR.indexOf(kod) >= 0 || !para || !sinir || (ek[5] && !gun))
    {
        p.send("§7Kullanım: §f!kod olustur <kod> <para> <kişi sayısı> [gün]");
        p.send("§7Kod 4-16 harf ya da rakam olmalı.");
        return;
    }

    // Üstüne yazmak kodu kullanmış oyunculara ikinci hak verirdi
    if (hepsi.hasOwnProperty(kod)) { p.send("§cBu kod zaten var. Önce sil: §f!kod sil " + kod); return; }

    hepsi[kod] = { no: Date.now(), para: para, sinir: sinir, sayi: 0, bitis: gun ? Date.now() + gun * 86400000 : 0 };
    yaz(c, hepsi);
    p.send("§aKod hazır: §f" + kod + (gun ? " §7(" + gun + " gün)" : ""));
}
```
