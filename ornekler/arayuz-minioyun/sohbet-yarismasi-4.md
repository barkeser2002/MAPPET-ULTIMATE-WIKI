# Örnek: Sohbet yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](sohbet-yarismasi-3.md) · [sonraki](sohbet-yarismasi-5.md)

## Kod (devam)

```javascript
function sohbet(c)
{
    var s = oku();                           // soru yokken her mesajda yalnızca bu satır çalışır

    if (!s) return;

    var p = c.getSubject();

    if (sade(c.getValue("message") || "") !== sade(s.cevap)) return;

    mappet.set("sohbet.soru", null);         // önce kapat: aynı anda yazan ikinci oyuncu kazanamaz
    c.cancel();                              // mesaj görünmesin, duyuru onun yerine geçer

    var ad = String(p.getName()), puan = puanEkle(c, ad), sn = Math.round((Date.now() - s.bas) / 100) / 10;

    c.send("§6§lYARIŞMA §a" + ad + " §f" + sn + " saniyede bildi: §e" + s.cevap + " §7(toplam " + puan + " puan)");
    p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.3);

    if (ODUL.adet > 0) p.giveItem(mappet.createItem(ODUL.esya, ODUL.adet));
}

/* ---- Puan tablosu: sunucu durumunda tek JSON, yeniden başlatınca silinmez ---- */

function tablo(c)
{
    var ham = String(c.getServer().getStates().getString("sohbet_puan") || "");

    return ham === "" ? {} : JSON.parse(ham);
}

function puanEkle(c, ad)
{
    var t = tablo(c);

    t[ad] = (t[ad] || 0) + 1;
    c.getServer().getStates().setString("sohbet_puan", JSON.stringify(t));
    return t[ad];
}

function puanlar(c)
{
    var t = tablo(c), s = [], p = c.getSubject();

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return b[1] - a[1]; });
    p.send("§6§lEn çok bilenler");

    for (var i = 0; i < Math.min(5, s.length); i++) p.send("§7" + (i + 1) + ". §f" + s[i][0] + " §e" + s[i][1]);
}
```
