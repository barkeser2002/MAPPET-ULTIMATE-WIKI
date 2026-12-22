# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](basvuru-formu.md) · [sonraki](basvuru-formu-3.md)

## Kod

```javascript
// BAŞVURU FORMU - Oyuncu formu doldurur, alanlar denetlenir; yetkili onaylar ya da reddeder.
// Kurulum: main  -> oyuncuların açacağı form (tuş, NPC ya da sohbet komutu)
//          incele -> yetkililerin açacağı liste
//          giris  -> player_login tetikleyicisi (sonucu çevrimdışıyken çıkanlara söyler)

var YETKILILER = ["yetkili1", "yetkili2"];           // küçük harfle
var DENEYIM = ["Yeni başladım", "1-6 ay", "6 ay - 2 yıl", "2 yıldan fazla"];
var EN_AZ_YAZI = 20;                                 // "neden" alanının en az harf sayısı
var W = 280, H = 214;

function hepsi(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString("basvurular"))) || []; }
    catch (e) { return []; }
}

function hepsiniYaz(c, liste) { c.getServer().getStates().setString("basvurular", JSON.stringify(liste)); }

function kendi(liste, ad)
{
    for (var i = 0; i < liste.length; i++) if (liste[i].ad === ad) return liste[i];

    return null;
}

function pencere(ui, baslik)
{
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf01b1f2a);
    g.rect(0, 0, W, 20, 0xff27406b);
    g.text("§l" + baslik, 10, 6, 0xffffffff);
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }
```
