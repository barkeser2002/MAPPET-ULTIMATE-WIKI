# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](sirket-4.md) · [sonraki](sirket-6.md)

## Kod (devam)

```javascript
function maas(c, p, t)
{
    var s = sirketi(c, p), n = tutarOku(t), alanlar = [], hepsi = c.getServer().getAllPlayers();

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi maaş dağıtabilir."); return; }

    for (var i = 0; i < hepsi.size(); i++)
    {
        var u = hepsi.get(i);

        if (s.uyeler.hasOwnProperty(String(u.getUniqueId())) && !u.isSame(p)) alanlar.push(u);
    }

    if (n < 1 || alanlar.length === 0) { p.send("§7Kullanım: §f!sirket maas <kişi başı tutar> §7(çevrimiçi üye olmalı)"); return; }
    if (s.kasa < n * alanlar.length) { p.send("§cKasada " + n * alanlar.length + " TL olmalı, " + s.kasa + " TL var."); return; }

    s.kasa -= n * alanlar.length;
    yaz(c, s);
    alanlar.forEach(function (u) { u.getStates().setNumber(PARA, u.getStates().getNumber(PARA) + n); });
    duyur(c, s, "Maaşlar ödendi: kişi başı " + n + " TL. Kasa: " + s.kasa + " TL");
}

function bilgi(c, p)
{
    var s = sirketi(c, p);

    if (!s) { p.send("§cBir şirkette değilsin."); return; }

    var adlar = Object.keys(s.uyeler).map(function (k) { return s.uyeler[k] + (k === s.sahip ? " (sahip)" : ""); });

    p.send("§6" + s.ad + " §7- kasa: §a" + s.kasa + " TL");
    p.send("§7Üyeler: §f" + adlar.join(", "));
}

function at(c, p, ad)
{
    var s = sirketi(c, p);

    if (!s || !sahipMi(s, p)) { p.send("§cYalnız şirket sahibi çıkarabilir."); return; }

    for (var k in s.uyeler)
    {
        if (k === s.sahip || s.uyeler[k].toLowerCase() !== String(ad || "").toLowerCase()) continue;

        duyur(c, s, s.uyeler[k] + " işten çıkarıldı.");
        delete s.uyeler[k];
        yaz(c, s);
        return;
    }

    p.send("§cBu adda bir üye yok.");
}
```
