# Rehber: Eşya oluşturma ve verme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](esya-olusturma.md)

Kendi verini eşyaya yazma: eşyanın etiket verisi `getData` ile okunur, `setData` ile yazılır. Bu, "bu eşya benim scriptimin eşyası mı" sorusunu ada bakmadan yanıtlamanın yoludur.

```javascript
var veri = esya.getData();

veri.setString("guc", "atilma");
esya.setData(veri);
```

Ele ve zırha doğrudan koyma:

```javascript
p.setMainItem(kilic);
p.setOffItem(mappet.createItem("minecraft:shield"));
p.setHelmet(mappet.createItem("minecraft:golden_helmet"));
```

Boş eşya için `mappet.createItem("minecraft:air")` kullanılır; bir yuvayı boşaltmanın yolu budur.

Dikkat edilecekler:

- Var olmayan kimlik ya da bozuk NBT metni çoğu zaman hata vermez, boş eşya döner. Sonucu `isEmpty()` ile sına.
- Adedi yığın sınırının üstünde verme (`getMaxCount()` çoğu eşyada 64, kılıçta 1). Fazlasını birden çok yığına böl.
- Aynı eşya nesnesini iki oyuncuya verme; ikincisine `esya.copy()` ver.
- Ad içindeki renk kodları (`§6`) karşılaştırmayı bozar. Eşyayı adıyla tanıyacaksan renk kodlarını temizle: `ad.replace(/§./g, "")`.

Kaynak scriptler: `deneme.js`, `DwayneItem.js`, [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md), `itemcal.js`
