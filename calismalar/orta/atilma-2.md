# Çalışma O1: Atılma yeteneği

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](atilma.md) · [sonraki](atilma-3.md)

```javascript
function iz(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= IZ_TICK) return;

    var pos = p.getPosition();

    p.setFallDistance(0);
    c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true,
        pos.x, pos.y + 0.2, pos.z, 4, 0.2, 0.1, 0.2, 0.01);

    c.scheduleScript(0, function (ctx) { iz(ctx, ad, tick + 1); });      // içeriden 0 + 1: her tick
}
```

## Neden böyle

- Hız blok/tick cinsindendir. 1.8 birkaç blokluk güçlü bir atılmadır; 4 ve üstü oyuncuyu ekranın dışına fırlatır.
- Dikey bileşen `bakis.y * HIZ * 0.3 + 0.25`: bakışın dikeyi kısılır (yukarı bakıp göğe fırlamasın), sabit 0.25 oyuncuyu yerden keser.
- `spawnParticles` değerleri sırayla: tür, uzaktan görünsün mü, konum (üç sayı), adet, yayılım (üç sayı), hız.
- İz döngüsü oyuncuyu her tick adıyla yeniden bulur ve konumunu yeniden okur; iz bu yüzden oyuncuyu takip eder.
- `setFallDistance(0)` yalnızca o ana kadar biriken düşme mesafesini siler. İz bittikten sonra hâlâ havadaysa oyuncu yine hasar alabilir.

## Bağlama

Bir eşyanın sağ tık tetikleyicilerine script bloğu olarak ekle, bkz. [sağ tıkın üç tetikleyicisi](../../rehberler/esya-tetikleyici/sag-tik.md).

## Kendini sına

1. Eğilerek kullanılırsa (`p.isSneaking()`) geriye atılsın.
2. Atılma yolundaki ilk canlıya hasar ver: iz döngüsünde oyuncunun 1.5 blok çevresini tara ([B8](../baslangic/yakindakileri-say.md)) ve her hedefe yalnızca bir kez vur.
3. Üç şarj biriktiren sürüm yaz: her şarj 3 saniyede dolsun, şarj varken beklemeden atılsın. İpucu: sayaç tutma, geçen süreden hesapla, bkz. [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md).
