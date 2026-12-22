# Örnek: Oyuncudan oyuncuya fatura

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](fatura-2.md)

Tamirci, doktor ya da taksici yaptığı işin ücretini `!fatura <oyuncu> <tutar> <açıklama>` ile ister. Müşterinin sohbetinde tıklanabilir ÖDE ve REDDET düğmeleri çıkar. Müşteri onaylamadan cüzdanından para çekilmez.

## Kurulum

1. `fatura` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `fatura`, fonksiyon `main`.
3. [Cüzdan](cuzdan.md) scripti kurulu olsun.

Denemek için iki hesapla yan yana dur, birinden `!fatura <diğeri> 50 tamir` yaz, diğerinde düğmeye tıkla. Düğme yerine `!ode` ve `!odeme-red` de yazılabilir.

## Kod

İndir: [fatura.js](../../raw/ornekler/sunucu-rp/fatura.js)

```javascript
// fatura.js: oyuncudan oyuncuya fatura; karşı taraf onaylamadan para çekilmez
// Tetikleyici: player_chat -> main   Komutlar: !fatura <oyuncu> <tutar> <açıklama>, !ode, !odeme-red

var PARA = "rp_para";
var SURE_MS = 60000;               // fatura bir dakika geçerli
var UZAKLIK = 8;                   // yüz yüze ticaret: en çok bu kadar uzakta

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), parca = m.split(/\s+/), komut = parca[0].toLowerCase();

    if (komut === "!fatura") { c.cancel(); kes(c, p, parca[1], parca[2], parca.slice(3).join(" ")); }
    else if (komut === "!ode") { c.cancel(); ode(c, p); }
    else if (komut === "!odeme-red") { c.cancel(); reddet(c, p); }
}
```
