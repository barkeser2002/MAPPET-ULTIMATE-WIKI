# Rehber: Tıklama alanı: ui.click

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](tiklama-alani-2.md)

`ui.click()` görünmez bir alandır. Tıklanınca `handler` çağrılır ve veriye beş sayılık bir liste yazılır:

- 0: alanın sol kenarına göre X (piksel).
- 1: alanın üst kenarına göre Y (piksel).
- 2: X oranı (0 sol kenar, 1 sağ kenar).
- 3: Y oranı.
- 4: fare tuşu (0 sol, 1 sağ, 2 orta).

Tahta üstüne tek alan koyup hücreyi hesaplama (`arcade.js` satranç tahtası):

```javascript
var CS = 24;   // hücre boyutu, tahta 8x8

// kurarken, çizim katmanlarından SONRA
ui.click().id("board").rx(0.5, -96).ry(0.5, -96).wh(CS * 8, CS * 8);

// handler içinde
if (String(ctx.getLast()) === "board")
{
    var x = 0, y = 0, tus = 0;

    try
    {
        var list = ctx.getData().getList("board");

        x = list.getFloat(0);
        y = list.getFloat(1);
        tus = Math.floor(list.getFloat(4));
    }
    catch (err) { return; }

    var sutun = Math.floor(x / CS);
    var satir = Math.floor(y / CS);

    if (sutun < 0 || sutun > 7 || satir < 0 || satir > 7) return;

    hucreTiklandi(p, satir, sutun, tus);
}
```

İki kullanım biçimi var:

- Tek büyük alan ve koordinat hesabı. Izgara, harita, serbest çizim için. [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md) bütün ekrana `rx(0).ry(0).rw(1).rh(1)` ile tek alan koyar ve yetenek düğümlerini tıklanan noktaya göre bulur.
- Her öğeye ayrı küçük alan (`id("s" + i)`). Koordinat hesabı gerekmez, `getLast()` hangi öğe olduğunu söyler; ayrıca her alana `tooltip` verilebilir. `EnventerCalByPolat.js` envanter slotlarını böyle kurar.

Notlar:

- Tıklama alanını en son ekle; üstünde başka bileşen kalırsa tıklamayı o alır.
- Sağ tıkla farklı iş yaptırmak için listedeki 4 numaralı değeri (fare tuşu) kullan.
