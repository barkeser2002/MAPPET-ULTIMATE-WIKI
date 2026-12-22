# Örnek: Kombo dövüşü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](kombo-dovusu-3.md)

## Nasıl çalışıyor

- `AttackEntity` hasardan **önce** çalışır. Aynı anda verilen hız, vuruşun kendi geri tepmesiyle karışır; `sonra` işlevi bir tick bekleyerek son sözü scripte bırakır.
- Kombo durumu dört adımlık bir sayaçtan ibarettir. Hangi adımın ne yaptığı `ADIMLAR` tablosundadır; yeni bir adım eklemek döngüye dokunmayı gerektirmez.
- Hasar alan canlı 10 tick korunur. Kılıcın hasarını yeni almış olan asıl hedefe bitiriş hasarı bu yüzden 11 tick sonra, çevredekilere ise dalgayla birlikte verilir.
- `ICERIDE` bayrağı, dalganın verdiği hasarın kombo vuruşu sayılmasını önler.

## Genişletme fikirleri

- Eğilerek vurulduğunda farklı bir tablo kullan: `p.isSneaking() ? ALCAK : ADIMLAR`.
- Havadaki hedefe vurunca adımı atlamadan havada tut (`hizVer(e, 0, 0.1, 0)`).
- Dördüncü vuruşta kamerayı sars, bkz. ekran sarsıntısı.

## İlgili sayfalar

- [Vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md)
- [dovus.js: tam dövüş sahnesi](../../root-scripts/dovus/index.md)
- [Ekran sarsıntısı](../../teknikler/ekran-sarsintisi.md)
