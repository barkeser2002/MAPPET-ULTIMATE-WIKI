# Örnek: Ev listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](ev-listesi-2.md)

`!evler` yazınca oyuncunun evleri menüde açılır. Oyuncu durduğu yeri ad vererek ekler, evini siler ya da `Git` düğmesiyle eve döner. Dönüşten önce üç saniye kıpırdamadan beklenir, iki dönüş arasında 30 saniye geçmelidir.

## Kurulum

1. `ev-listesi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `ev-listesi`, fonksiyon `main`.

Denemek için `!evler` yaz, kutuya bir ad yazıp `Buraya ekle` düğmesine bas, sonra uzaklaşıp `Git` düğmesini kullan.

## Kod

İndir: [ev-listesi.js](../../raw/ornekler/sunucu-rp/ev-listesi.js)

```javascript
// ev-listesi.js: adlı birden çok ev, menüden gitme, ekleme ve silme
// Tetikleyici: player_chat -> main (!evler)

var KAYIT = "rp_evler";
var EN_COK_EV = 3;
var BEKLE_SN = 3, ARA_MS = 30000;  // ışınlanma öncesi bekleme, iki ışınlanma arası süre

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!evler") return;

    c.cancel();
    menuAc(c, p, "§7En çok " + EN_COK_EV + " ev kaydedebilirsin.");
}

function evler(p)
{
    try { return JSON.parse(String(p.getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}

function kaydet(p, liste)
{
    p.getStates().setString(KAYIT, JSON.stringify(liste));
}
```
