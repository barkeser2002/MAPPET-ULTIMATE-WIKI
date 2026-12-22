# lokipaket.js — analiz

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yerinde dururken hiçbir şey değiştirmez. Yürürken eller arkada, koşarken koşu pozu, uçarken öne yatık poz uygulanır. Ek parçalar, ölçek ve animasyon bloğu korunur.

## Giriş noktaları
- [main()](main.md): paketi açar ya da kapatır.
- [animTest()](animTest.md): pozları tek tek denemek içindir.

## Ayarlar
Dosyada açıklamalı 36 ayar var; ilk 14 tanesi:
- `SAHIP` (`""`): bos = herkes. Isim yazarsan sadece o oyuncu kullanabilir
- `ADIM_TICK` (`1`): Guncelleme sikligi (tick). 1 = en akici. Sunucu laglanirsa 2 yap
- `GECIS_TICK` (`4`): Bir animasyondan digerine gecis suresi (tick)
- `ANIM_ZORLA` (`false`): true: asagidaki degerleri tum pozlarda yaz (karakterinkini ezer)
- `ANIM_INTERP` (`10`): ANIM_ZORLA acikken: Animation.Interp
- `ANIM_FN` (`""`): ANIM_ZORLA acikken: Animation.Fn (bos = yazilmaz)
- `HIZLI_KOLLAR` (`"kanat"`): Ucusta kollar: "kanat" (elytra gibi acik) veya "ileri" (supermen)
- `HOVER_ANIM` (`true`): true: havada duragan icin ozel suzulme animasyonu. false: karakterin kendi pozu
- `HOVER_ESIK` (`0.05`): Ucarken bu yatay hizin alti (ve dikey hiz da dusukse) = havada duragan
- `HOVER_DIKEY` (`0.10`): Ucarken bu dikey hizin alti sayilir "duragan"
- `YAVAS_ESIK` (`0.20`): Ucarken bu yatay hizin alti (hover ustu) = YAVAS UCUS animasyonu
- `KOSU_ESIK` (`0.25`): Yerde bu hizin ustu = kosu (Sprint basiliysa zaten kosu)
- `HIZLI_ESIK` (`0.62`): Ucarken bu hizda elytra pozu tam yatay'a ulasir
- `SGN_GOVDE` (`1`): +1: govde / ucus egimi ONE dogru

## Dikkat
- Kapatınca morph birebir eski haline döner.

## İlgili rehberler
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
