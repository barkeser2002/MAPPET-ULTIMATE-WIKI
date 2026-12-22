# Rehber: Duruma göre animasyon: yürüme, koşu, uçuş pozları

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](duruma-gore-animasyon.md) · [sonraki](duruma-gore-animasyon-3.md)

```javascript
function tik(c)
{
    var p = c.getSubject();

    if (!p || p.getStates().getNumber("anim_acik") !== 1) return;

    var durum = durumSec(girdi(p), hizlar(p, bellek(p)));
    var st = p.getStates();

    if (st.getString("anim_durum") !== durum)
    {
        st.setString("anim_durum", durum);
        p.setMorph(mappet.createMorph(pozMetni(p, durum)));
    }

    c.scheduleScript("tik", 1);     // içeriden 1 = 2 tick'te bir
}
```

`bellek(p)` oyuncunun kimliğiyle bir tabloda tutulan nesneyi verir (`{px: 0, py: 0, pz: 0}`), bkz. [geçici bellek](../veri-saklama/gecici-bellek.md). `pozMetni` oyuncunun temel morph'una seçilen durumun kemik açılarını yazar. Kemik adları, poz NBT'sinin yapısı ve pozlar arası geçiş [CustomPose animasyon](../../teknikler/custompose-animasyon.md) ve [poz kütüphanesi](../../teknikler/poz-kutuphanesi.md) sayfalarında anlatılıyor.

Tek seferlik hareketler (selam, iniş): bir sayaç tut. Tetiklenince `kalan = 30` yap, her turda azalt; sıfırdan büyükken durum seçimi o hareketi döndürsün. `lokipaket.js` uçuştan yere iniş anını böyle yakalar: bir önceki turda uçuyordu, bu turda yerde ise iniş sayacı başlar.

Dikkat edilecekler:

- Hız `getMotion` ile değil konum farkıyla ölçülür, çünkü oyuncunun hareketini istemci yönetir ve sunucudaki hareket vektörü gerçek hızı göstermeyebilir. Döngü 2 tick'te bir çalışıyorsa eşikleri buna göre ayarla.
- Eşikleri sabit olarak en üste koy ve bir test modu ekle: her durumu sırayla birkaç saniye oynatan bir işlev pozları ayarlarken çok zaman kazandırır.
- Her tick `setMorph` çağırmak ağ yükünü artırır. Poz değişmediyse dokunma.
