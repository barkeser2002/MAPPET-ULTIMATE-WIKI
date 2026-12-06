# Rehber: Oyun salonu: tek menüden çok oyun

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](oyun-salonu-2.md)

Birkaç oyunu tek bir salonda toplamanın iki yolu var: her oyun ayrı script olur ve salon onları çağırır, ya da hepsi tek scriptte modül olarak durur.

Ayrı scriptler: salon menüsü seçilen oyunun scriptini çalıştırır, oyun da çıkışta salonu.

```javascript
// salon scriptinde
p.executeScript("Tetris.js");

// oyun scriptinde, "menü" tuşunda
rekoruYaz(p, s);
kaydet(ad, s);
p.executeScript(HUB);          // HUB = salon scriptinin adı
```

Yeni arayüz açmak eskisinin yerini alır; ayrıca kapatmaya gerek yoktur, bkz. [scriptten script çağırma](../sohbet-ve-komut/scriptten-script-cagirma.md).

Tek script, modüller (`arcade.js`): her oyun, kendi değişkenlerini saklayan bir işlevin döndürdüğü nesnedir. Dışarıya yalnızca üç dört işlev verir.

```javascript
var Oyun1 = (function ()
{
    var PW = 340, PH = 262;                    // yalnızca bu oyunun gördüğü ayarlar

    function yukle(ad) { /* ... */ }
    function open(c, p) { /* arayüzü kur ve aç */ }
    function input(c, p, ctx, tus, son) { /* girdiyi uygula */ }
    function tick(c, p, ctx) { /* bir adım ilerlet; sürecekse true döndür */ }

    return { open: open, input: input, tick: tick, period: 2 };
})();
```

Bu sarmalama sayesinde iki oyun aynı adda değişken ve işlev kullanabilir (`PW`, `yukle`, `ciz`) ve birbirine karışmaz.

Kayıt defteri ve giriş noktaları:
