# codemanbilgisayar.js — haberYayinla() (satır 3770)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberYayinla(c, kategori, baslik, detay, yazar) {
    var arr = haberleriAl();
    var kad = kategoriDuzelt(kategori);
    if (kad) { var kr = kategoriEkle(kad); if (kr.ok) kad = kr.ad; }
    var hb = { id: uid("n"), kategori: kad, baslik: trim(baslik).substring(0, 70), detay: trim(detay) || "Detay girilmedi.",
               yazar: yazar || "Sunucu", ts: nowMs() };
    arr.unshift(hb);
    while (arr.length > CONFIG.maxHaber) arr.pop();
    kaydet("pc_news_global", arr);
    var ps = oyuncuListesi();
    for (var i = 0; i < ps.length; i++) {
        var pl = ps[i];
        try {
            var ay = ayarlarAl(pl);
            if (ay.bildirim) pl.send("§a[Haber] §f" + hb.baslik);
            aksiyonBar(pl, "§aYeni haber: §f" + hb.baslik);
            canliGuncelle(c, pl, "Yeni haber: " + hb.baslik, { ust: 1, app: 1 });
        } catch (e) {}
    }
    return hb.id;
}
```
