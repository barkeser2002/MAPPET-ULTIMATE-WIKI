# Rehber: Izgara oyunu: tahta, hücreler, vurgu

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](izgara-oyunu.md) · [sonraki](izgara-oyunu-3.md)

```javascript
var once = s.g.slice();

// ... kuralı uygula ...

var oynadi = false;

for (var q = 0; q < 16; q++) if (once[q] !== s.g[q]) { oynadi = true; break; }

if (!oynadi) return false;

s.pg = once;          // geri alma için
s.ps = s.sc;
```

Geri alma bu kopyadan bedavaya gelir: önceki tahta ve önceki puan durum nesnesinde durur; "geri al" tuşu ikisini yerine koyar ve kopyayı siler (tek adım geri alınabilir).

Boş hücreye rastgele parça koyma:

```javascript
function parcaKoy(s, deger)
{
    var bos = [];

    for (var i = 0; i < 16; i++) if (s.g[i] === 0) bos.push(i);

    if (bos.length === 0) return -1;

    var idx = bos[Math.floor(Math.random() * bos.length)];

    s.g[idx] = deger;
    s.nw = idx;           // yeni hücre: vurgulanacak

    return idx;
}
```

Süreli vurgu: yeni gelen ya da değişen hücre kısa süre çerçeveyle gösterilir, sonra çerçeve kalkar. Vurgu ayrı bir katmandadır; kaldırmak için yalnızca o katman yeniden çizilir.

```javascript
// işleyicide, çizimden sonra
if (s.nw >= 0)
{
    c.setValue("oyunAd", ad);
    c.scheduleScript("vurguSil", 7);
}

function vurguSil(c)
{
    var p = c.getSubject();

    if (!p) { var a = c.getValue("oyunAd"); if (a) p = c.getServer().getPlayer(a); }
    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var s = yukle(String(p.getName()));

    if (!s) return;

    s.nw = -1;
    kaydet(String(p.getName()), s);
    vurguCiz(ctx.get("fx"), s);
    ctx.sendToPlayer();
}
```
