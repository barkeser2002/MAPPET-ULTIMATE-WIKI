# Rehber: Blok alma ve başka yere koyma

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](blok-tasima.md)

Taşınan bloğu göstermek: blok elde görünmez. Oyuncuya ne taşıdığını aksiyon çubuğunda yaz ya da bloğu oyuncunun önünde düşen blok olarak göster:

```javascript
var e = world.summonFallingBlock(x, y, z, "minecraft:stone", 0);
```

Düşen blok bir varlıktır; yere değince gerçek bloğa dönüşür. Havada asılı tutmak için her tick hızını sıfırlaman ya da yeniden üretmen gerekir.

Dikkat edilecekler:

- İçi olan blokları (sandık, tabela, kafa) taşıma dışı bırak: `world.hasTileEntity(x, y, z)`.
- Durum state'te durduğu için oyuncu bloğu alıp çıkarsa blok kaybolmaz; yeniden girdiğinde hâlâ "elinde"dir. İstemiyorsan çıkışta bloğu alındığı yere geri koy; bunun için alındığı konumu da sakla.
- Değerli blokların (elmas bloğu, işaret feneri) çoğaltılmasına dikkat: iki adımın arasında hata çıkarsa sonuç sıraya bağlıdır. Önce kaydedip sonra silersen (yukarıdaki gibi) blok kaybolmaz ama çoğalabilir; önce silip sonra kaydedersen çoğalmaz ama kaybolabilir. Değerli blokta ikincisini seç.

Kaynak scriptler: `sentry_madde.js`
