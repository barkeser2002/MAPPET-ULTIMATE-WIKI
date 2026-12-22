# Örnek: Çağrı merkezi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](cagri-merkezi-2.md)

Oyuncu `!155`, `!112` ya da `!taksi` yazıp derdini anlatır. Çağrı, o meslekten mesaide olan herkese numarası ve konumuyla gider. Görevlilerden biri `!cevap <no>` yazınca çağrıyı üstlenir ve arayana haber verilir.

## Kurulum

1. [Meslek menüsü](meslek-menusu.md) ve [mesai](mesai-maas.md) scriptlerini kur. Çağrı yalnız `rp_mesai` değeri 1 olanlara gider.
2. `cagri-merkezi` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `cagri-merkezi`, fonksiyon `main`.

Denemek için bir hesabı taksici yap ve `!mesai` yazdır, öteki hesaptan `!taksi meydandayım` yaz.

## Kod

İndir: [cagri-merkezi.js](../../raw/ornekler/sunucu-rp/cagri-merkezi.js)

```javascript
// cagri-merkezi.js: polis, doktor ve taksi çağırma; mesaidekilere yer bildirme
// Tetikleyici: player_chat -> main   Komutlar: !155 <mesaj>, !112 <mesaj>, !taksi <mesaj>, !cevap <no>

var BEKLEME_MS = 60000;            // aynı kişi dakikada bir çağrı açabilir
var OMUR_MS = 10 * 60000;          // cevaplanmayan çağrı silinir

var HATLAR = {
    "!155":   { meslek: "polis",  ad: "§9POLİS" },
    "!112":   { meslek: "doktor", ad: "§cAMBULANS" },
    "!taksi": { meslek: "taksi",  ad: "§eTAKSİ" }
};

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), komut = m.split(/\s+/)[0].toLowerCase();

    if (HATLAR.hasOwnProperty(komut)) { c.cancel(); cagir(c, p, HATLAR[komut], m.substring(komut.length).trim()); }
    else if (komut === "!cevap") { c.cancel(); cevapla(c, p, parseInt(m.split(/\s+/)[1], 10)); }
}
```
