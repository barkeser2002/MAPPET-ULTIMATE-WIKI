# Rehber: Resim ve ikon çizme

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](resim-ve-ikon-2.md)

Tuvale resim dosyası çizmek için `image` kullanılır:

```javascript
var POSTER_URL = "https://ornek.com/poster.png";

g.image(POSTER_URL, 4, 4, 120, 150);                  // x, y, genişlik, yükseklik
g.image(POSTER_URL, 4, 4, 96, 96, 288, 288);          // + dokunun gerçek boyutu
```

- İlk argüman resmin adresidir: internetteki bir PNG ya da oyun içi kaynak yolu (`"minecraft:textures/items/diamond.png"` gibi).
- Altı sayılı biçimde son iki sayı dokunun piksel boyutudur. Resim kare değilse ya da küçültülerek çizilecekse doğru ölçek için ver (`athenaarena2.js` 288x288 görseli küçük kareye sığdırır).
- Resim oyuncunun bilgisayarında indirilip çizilir. Adres kapanırsa menüde boş alan kalır; kalıcı görseller için kaynak paketi yolu daha güvenlidir.

Mağaza kartı örneği (`athenastore.js`): ürün seçilince ayrı bir katman temizlenir ve yeni görsel çizilir.

```javascript
function urunGorseli(ctx, urun)
{
    var gg = ctx.get("gorsel");

    gg.removeAll();
    gg.rect(0, 0, 140, 142, 0xff101018);

    if (urun.url) gg.image(urun.url, 0, 0, 140, 142);
}
```

Hazır ikonlar için `icon` var:

```javascript
g.icon("close", 120, 6, 0xffffffff);
g.icon("gear", 70, 20, 0xffffd600, 0.5, 0.5);   // ortadan hizalı
```

İkon adları Mappet ve McLib ikon setinden gelir; `ui.icon("close")` butonundaki adlarla aynıdır.

Rulet ve kasa açma menülerinde (`ceo_rulet_tek.js`, `ceo_poster.js`) kartlar her tick kaydırılarak yeniden çizilir. Resim her seferinde yeniden indirilmez; aynı adres istemcide önbellekte kalır. Yine de kayan kartlarda çizim sayısını düşük tut: kart başına bir zemin, bir resim, bir yazı.
