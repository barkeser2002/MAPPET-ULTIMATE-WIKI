# Örnek: Otomatik duyuru

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](otomatik-duyuru-2.md)

`DUYURULAR` listesindeki yazıları 10 dakikada bir, sırayla bütün oyunculara gönderir. Satıra bağlantı ya da sohbet komutu ekleyebilirsin; oyuncu yazıya tıklayınca bağlantı açılır ya da komut yazılır.

## Kurulum

1. Mappet panelinde `otomatik-duyuru` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `server_tick` tetikleyicisine script bloğu ekle: script `otomatik-duyuru`, fonksiyon `main`, `Frequency` 20.
3. `DUYURULAR` listesini kendi yazılarınla değiştir.

Denemek için `ARA_DK` değerini 1 yap ve bir dakika bekle.

## Kod

İndir: [otomatik-duyuru.js](../../raw/ornekler/sunucu-rp/otomatik-duyuru.js)

```javascript
// otomatik-duyuru.js: sırayla dönen duyurular, bağlantılı satır desteği
// Tetikleyici: server_tick (Frequency 20) -> main

var ARA_DK = 10;
var ONEK = "§6[Duyuru] §f";

// baglanti ya da komut verilirse satır tıklanabilir olur
var DUYURULAR = [
    { yazi: "Haftanın etkinlikleri: §e!etkinlik", komut: "!etkinlik" },
    { yazi: "Discord sunucumuza katıl §b[tıkla]", baglanti: "https://example.com/discord" },
    { yazi: "Günlük ödülünü aldın mı? §e[tıkla]", komut: "!gunluk" }
];

function main(c)
{
    var son = mappet.get("duyuru.an"), simdi = Date.now();

    if (son === null) { mappet.set("duyuru.an", simdi); return; }      // açılıştan hemen sonra yazma
    if (simdi - Number(son) < ARA_DK * 60000) return;

    mappet.set("duyuru.an", simdi);

    var hepsi = c.getServer().getAllPlayers();

    if (hepsi.size() === 0) return;

    var sira = Number(mappet.get("duyuru.sira") || 0) % DUYURULAR.length, d = DUYURULAR[sira];

    mappet.set("duyuru.sira", sira + 1);

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).sendRaw(satir(d));
}
```
