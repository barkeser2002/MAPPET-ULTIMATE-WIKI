# Örnek: Rastgele ışınlanma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](rastgele-isinlan-2.md)

Oyuncu `!rastgele` yazınca merkezin en çok 3000 blok çevresinde rastgele bir yere ışınlanır ve 100 TL öder. Komut on dakikada bir kullanılabilir ve yalnız ana dünyada çalışır.

## Kurulum

1. [Cüzdan](cuzdan.md) kurulu olsun, ücret `rp_para` state'inden kesilir.
2. `rastgele-isinlan` adlı bir script aç, aşağıdaki kodu yapıştır.
3. `player_chat` tetikleyicisine script bloğu ekle: script `rastgele-isinlan`, fonksiyon `main`.

Denemek için sohbete `!rastgele` yaz.

## Kod

İndir: [rastgele-isinlan.js](../../raw/ornekler/sunucu-rp/rastgele-isinlan.js)

```javascript
// rastgele-isinlan.js: haritada güvenli rastgele bir yere ışınlama
// Tetikleyici: player_chat -> main (!rastgele)

var MERKEZ_X = 0, MERKEZ_Z = 0;
var YARICAP = 3000;                // merkezden en çok bu kadar uzağa
var UCRET = 100, ARA_MS = 10 * 60000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!rastgele") return;

    c.cancel();

    var st = p.getStates(), kalan = st.getNumber("rp_rastgele_an") + ARA_MS - Date.now();

    if (p.getDimension() !== 0) { p.send("§cBu komut yalnız ana dünyada çalışır."); return; }
    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 60000) + " dakika sonra tekrar dene."); return; }
    if (st.getNumber("rp_para") < UCRET) { p.send("§cÜcret " + UCRET + " TL."); return; }

    isinla(c, p, st);
}
```
