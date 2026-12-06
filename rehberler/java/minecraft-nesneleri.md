# Rehber: Minecraft nesnelerine doğrudan erişim

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](minecraft-nesneleri-2.md)

Mappet'in sarmalayıcıları oyunun asıl nesnesini de verir: `p.getMinecraftPlayer()`, `varlik.getMinecraftEntity()`, `npc.getMappetNpc()`, `nbt.getNBTTagCompound()`. Bu nesnelerin alanlarına ve yöntemlerine API'de olmayan işler için inilir.

En önemli kural: sunucuda oyunun alan ve yöntem adları karışıktır. Okunur adlar (`hurtTime`, `setHealth`) yalnızca geliştirme ortamında vardır; gerçek sunucuda aynı alanın adı `field_70737_aN` gibidir. Okunur adla yazılan script hata vermez, sessizce çalışmaz: alan `undefined` okunur.

Yüklenen scriptlerde geçen adlar:

- `field_70737_aN`: vurulma sayacı (vurulduktan sonra geri sayar).
- `field_70172_ad`: hasar almama süresi.
- `field_70133_I`: hız değişti bayrağı.
- `field_70159_w`, `field_70181_x`, `field_70179_y`: x, y, z hızı.
- `func_70606_e(can)`: canı yaz. `func_110138_aP()`: en yüksek can.
- `func_70661_as()`: yol bulucu. Onun üstünde `func_75492_a(x, y, z, hiz)` yürü, `func_75499_g()` yolu temizle.
- NBT üzerinde `func_74778_a(ad, metin)` metin yaz, `func_74779_i(ad)` metin oku.

Kullanım (`denemeke.js`): vurulmanın etkisini silme.

```javascript
function etkiyiSil(p)
{
    try
    {
        var mc = p.getMinecraftEntity();

        mc.field_70172_ad = 20;                     // kısa süre hasar almasın
        mc.field_70737_aN = 0;                      // sarsılma animasyonunu kes
        mc.func_70606_e(mc.func_110138_aP());       // canı doldur
    }
    catch (e)
    {
        p.setHp(p.getMaxHp());                      // API ile yedek yol
    }
}
```

Her doğrudan erişimi `try/catch` içine al ve mümkünse API ile bir yedek yol yaz.
