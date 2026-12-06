# Rehber: Hologram: dünyada geçici morph gösterme

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hologram.md)

Varlığa bağlı gösterim: `varlik.displayMorph` aynı işi bir varlığın üstünde yapar ve morph varlıkla birlikte hareket eder. Koordinatlar varlığa göre kaymadır.

```javascript
// konak oyuncunun üstünde, yalnızca "goren" oyuncusuna görünen morph
konak.displayMorph(morph, 300, 0, 0, 0, 0, 0, true, goren);
```

`eldrixkorku.js` bunu korku sahnesinde kullanır: bir oyuncu, yalnızca hedefin gözünde başka bir şeye dönüşmüş görünür. Sondan önceki değer (`true`) morph'un varlığın bakışıyla birlikte dönmesini sağlar.

Dikkat edilecekler:

- Bu morph'lar yalnızca görüntüdür; vurulamaz, çarpışmaz, kaydedilmez. Etkileşim gerekiyorsa NPC kullan.
- Menzil dışındaki oyuncu sonradan yaklaşırsa çizilmiş morph'u görmez. Uzun süreli sabit hologramlarda birkaç saniyede bir yeniden çiz.
- Açma kapama durumunu ve oyuncunun eski oyun modunu state'te tut, bkz. [hız ve uçuş](../hareket/hiz-ve-ucus.md).
- Morph yerine ekrana sabit görüntü için bkz. [HUD](../arayuz/hud.md).

Kaynak scriptler: `hologram2.js`, `HologramByPolat.js`, `benzzhl.js`, `eldrixkorku.js`, `sez.js`
