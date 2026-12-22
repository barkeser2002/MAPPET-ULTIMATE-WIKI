# Örnek: Zamanlama çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](zamanlama-cubugu.md) · [sonraki](zamanlama-cubugu-3.md)

## Kod

```javascript
// ZAMANLAMA ÇUBUĞU - Gidip gelen imleç yeşildeyken bas. Kilit açma, balık tutma ve demircilik için ortak parça.
// Kurulum: kilit ve balik fonksiyonlarını ayrı bloklara ya da eşyalara bağla. Kendi işini OYUN tablosuna ekle.

// tur: kaç kez tutturmalı, bolge: yeşil alanın yüzdesi, sure: bir gidişin süresi (ms), hak: hata hakkı
var OYUN = {
    kilit: { ad: "Kilit açma", tur: 3, bolge: 14, sure: 1100, hak: 2,
        kazan: function (c, p) { p.send("§aKilit açıldı."); },
        kaybet: function (c, p) { p.send("§cMaymuncuk kırıldı."); } },
    balik: { ad: "Balık tutma", tur: 1, bolge: 20, sure: 800, hak: 0,
        kazan: function (c, p) { p.giveItem(mappet.createItem("minecraft:fish")); p.send("§aBalık yakaladın!"); },
        kaybet: function (c, p) { p.send("§7Balık kaçtı."); } }
};
var W = 240;                                 // çubuk genişliği
var ARALIK = 2;                              // çizim aralığı (tick)

function kilit(c) { basla(c, "kilit"); }

function balik(c) { basla(c, "balik"); }

function oku(ad)
{
    var ham = mappet.get("zaman." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("zaman." + ad, JSON.stringify(s)); }
```
