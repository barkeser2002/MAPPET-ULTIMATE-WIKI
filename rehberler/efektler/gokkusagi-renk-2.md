# Rehber: Gökkuşağı ve renk geçişi

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gokkusagi-renk.md)

`bifrost.js` aynı fikri bir sütuna uygular: her katmanın tonu yüksekliğe göre kayar (`taban + katman * 0.03`), böylece renkler sütun boyunca yukarı akar.

İki renk arasında geçiş için ton yerine doğrudan karıştır:

```javascript
function karistir(a, b, t)
{
    return { r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t };
}
```

Dikkat edilecekler:

- Boyama yalnızca `reddust` ve iksir tozları (`mobSpell`, `mobSpellAmbient`) gibi renk alan türlerde çalışır. Diğer türlerde aynı değerler yön olarak okunur.
- Toz kısa ömürlüdür; kalıcı görünen şekil için her 2 ya da 3 tick'te bir yeniden çiz.
- Arayüzde renk üretimi ayrı bir konudur (ARGB tam sayıları), bkz. [renk yardımcıları](../grafik/renk-yardimcilari.md).

Kaynak scriptler: `bifrost.js`, [`rekaell.js`](../../root-scripts/chroma_trail/index.md), `pentagram.js`
