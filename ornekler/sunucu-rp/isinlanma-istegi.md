# Örnek: Işınlanma isteği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](isinlanma-istegi-2.md)

`!git <oyuncu>` o oyuncunun yanına gitmek, `!cagir <oyuncu>` onu yanına çağırmak için istek yollar. Karşı taraf sohbetteki düğmelere tıklar ya da `!kabul` / `!red` yazar. İstek 30 saniye geçerlidir ve bir oyuncu dakikada bir istek yollayabilir.

## Kurulum

1. `isinlanma-istegi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `isinlanma-istegi`, fonksiyon `main`.

Denemek için iki oyuncu gerekir: biri `!git <oyuncu>` yazsın, öteki `[KABUL ET]` düğmesine tıklasın.

## Kod

İndir: [isinlanma-istegi.js](../../raw/ornekler/sunucu-rp/isinlanma-istegi.js)

```javascript
// isinlanma-istegi.js: oyuncunun yanına gitme isteği; karşı taraf kabul ederse ışınlar
// Tetikleyici: player_chat -> main   Komutlar: !git <oyuncu>, !cagir <oyuncu>, !kabul, !red

var SURE_MS = 30000;               // istek yarım dakika geçerli
var ARA_MS = 60000;                // iki istek arası bekleme

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ek = String(c.getValue("message") || "").trim().split(/\s+/), komut = ek[0].toLowerCase();

    if (["!git", "!cagir", "!kabul", "!red"].indexOf(komut) < 0) return;

    c.cancel();

    if (komut === "!git" || komut === "!cagir") iste(c, p, ek[1], komut === "!cagir");
    else cevap(c, p, komut === "!kabul");
}

// Oyuncunun cevap bekleyen isteği; yoksa ya da süresi geçtiyse null
function istekOku(p)
{
    var ham = String(mappet.get("istek." + p.getUniqueId()) || ""), i = ham ? JSON.parse(ham) : null;

    return i && Date.now() <= i.bitis ? i : null;
}
```
