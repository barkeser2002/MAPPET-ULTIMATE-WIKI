# Rehber: Resim ve ikon çizme

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](resim-ve-ikon.md)

Rulet ve kasa açma menülerinde (`ceo_rulet_tek.js`, `ceo_poster.js`) kartlar her tick kaydırılarak yeniden çizilir. Resim her seferinde yeniden indirilmez; aynı adres istemcide önbellekte kalır. Yine de kayan kartlarda çizim sayısını düşük tut: kart başına bir zemin, bir resim, bir yazı.

Üç boyutlu model ya da karakter göstermek için resim yerine morph bileşeni kullanılır, bkz. [önizleme](../arayuz/onizleme.md). Dünyada havada duran resim için bkz. [dönen resim](../morph/donen-resim.md).

Kaynak scriptler: `athenastore.js`, `ceo_poster.js`, `ceo_rulet_tek.js`, `athenaarena2.js`
