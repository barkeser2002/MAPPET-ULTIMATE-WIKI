# HologramByPolat.js — analiz

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Normal kullanımda kayıtlı ayarlarla tek seferlik bir `displayMorph` çağrısı yapılır. SHIFT basılıyken çalıştırınca süre, menzil, yükseklik, ileri mesafe gibi değerlerin değiştirildiği ayar ekranı açılır; ayarlar oyuncuya özeldir.

## Giriş noktaları
- [main()](main.md): hologramı bırakır; SHIFT ile ayar ekranını açar.
- [gm3Bitir()](gm3Bitir.md): süre dolunca eski oyun moduna döndürür.
- [ayarHandler()](ayarHandler.md): ayar ekranını işler.

## Ayarlar
- `VARSAYILAN_SURE` (`15`): saniye
- `VARSAYILAN_Y` (`0`): hologramın oyuncunun ne kadar üstünde olacağı (blok)
- `VARSAYILAN_ILERI` (`0`): baktığın yöne doğru kaç blok önde (negatif = arkada)
- `VARSAYILAN_MENZIL` (`64`): kaç blok uzaktaki oyunculara gösterilsin
- `VARSAYILAN_SADECE_BEN` (`false`): true: hologramı sadece sen görürsün
- `VARSAYILAN_KENDI_SKIN` (`false`): true: morph yerine hesap skinini kullan
- `VARSAYILAN_KAFA` (`true`): true: kafa yönünü, false: gövde yönünü kullan
- `VARSAYILAN_GM3` (`true`): true: hologram boyunca GM3 olursun, sonra eski moduna dönersin
- `K_ESKI_MOD` (`"holo_eski_mod"`): GM3 öncesi oyun modu
- `K_GM3_AKTIF` (`"holo_gm3_aktif"`): 1: GM3 sayacı çalışıyor
- `K_GM3_TOK` (`"holo_gm3_tok"`): sayaç kimliği (yeniden oluşturulursa eskisi iptal olur)

## Dikkat
- Döngü kurmadığı için hafiftir; hologram süre dolunca kendiliğinden kaybolur.

## İlgili rehberler
- [Bileşenler ve değerlerini okuma](../../rehberler/arayuz/bilesenler.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Hologram: dünyada geçici morph gösterme](../../rehberler/morph/hologram.md)
