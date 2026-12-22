# Örnek: Rapor sistemi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](rapor-sistemi-2.md)

Oyuncu `!rapor <oyuncu> <sebep>` yazar, çevrimiçi yetkililer sesli bir bildirim alır. Yetkili `!raporlar` ile listeyi açar, raporun ayrıntısını okur, olay yerine ışınlanır ya da raporu kapatır. Raporlar sunucu state'inde durduğu için o an yetkili yoksa da kaybolmaz.

## Kurulum

1. Mappet panelinde `rapor-sistemi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `rapor-sistemi`, fonksiyon `main`.
3. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

`handler` fonksiyonunu bir tetikleyiciye bağlama, menü onu kendisi çağırır. Denemek için ikinci bir hesapla `!rapor <oyuncu> deneme raporu` yaz, sonra yetkili hesapla `!raporlar` ekranını aç.

## Kod

İndir: [rapor-sistemi.js](../../raw/ornekler/sunucu-rp/rapor-sistemi.js)

```javascript
// rapor-sistemi.js: oyuncudan yetkiliye rapor, yetkiliye liste ekranı
// Tetikleyici: player_chat -> main   Komutlar: !rapor <oyuncu> <sebep>, !raporlar

var KAYIT = "rp_raporlar";
var ARA_MS = 60000, EN_COK = 100;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (komut !== "!rapor" && komut !== "!raporlar") return;

    c.cancel();

    if (komut === "!rapor") raporla(c, p, ek[1], ek.slice(2).join(" "));
    else if (yetkili(p)) menuAc(c, p, "§7Bir rapor seç.");
    else p.send("§cBu komut için yetkin yok.");
}

function yetkili(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "[]"); }
    catch (e) { return []; }
}
```
