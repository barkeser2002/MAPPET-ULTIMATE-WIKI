# Rehber: Süreli illüzyon: kendini kopyalayan NPC

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](illuzyon.md)

- Oyuncuyu aynı anda başka yere al: kısa süreli görünmezlik ([iksir etkileri](../efektler/iksir-etkileri.md)) ya da ileri atılma ([atılma ve fırlatma](../hareket/atilma-ve-firlatma.md)).
- İllüzyon vurulunca parçacıkla dağılsın: şablonun "hasar aldı" tetikleyicisine `n.remove()` ve duman parçacığı çıkaran bir script bağla.

Birden çok kopya için üretimi döngüye al ve her kopyayı oyuncunun çevresinde bir daireye yerleştir:

```javascript
for (var i = 0; i < 4; i++)
{
    var a = i / 4 * Math.PI * 2;

    c.getWorld().spawnNpc("illusion", "default", pos.x + Math.cos(a) * 2, pos.y, pos.z + Math.sin(a) * 2);
}
```

Dikkat edilecekler:

- `"illusion"` şablonu panoda önceden oluşturulmuş olmalı. Scriptin başına bunu not olarak yaz.
- Morph'u olmayan oyuncuda kopya şablonun kendi görünüşüyle çıkar. Oyuncu modelini skin'iyle üretmek için bkz. [başkasının morph'u](../morph/baskasinin-morphu.md).
- Güce bekleme süresi koy; her kullanım kalıcı bir varlık üretir, bkz. [bekleme süresi](../zamanlama/bekleme-suresi.md).

Kaynak scriptler: `lokiiluzyon.js`, `lokiiluzyontick.js`, `raxxaniluzyon.js`
