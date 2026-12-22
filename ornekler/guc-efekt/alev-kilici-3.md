# Örnek: Alev kılıcı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](alev-kilici-2.md)

## Nasıl çalışıyor

- `AttackEntity` tetikleyicisinde `getSubject()` vurulan, `getObject()` vurandır.
- `damageAs` hasarı vurana yazar. Eşya hâlâ elde olduğu için bu hasar da `AttackEntity` tetikleyicisini çalıştırır; `ICERIDE` bayrağı olmasa patlama kendini yeniden sayardı.
- Kılıç savrulunca yandaki moblar da vurulur ve script her biri için ayrı çalışır. `ara` olmasa üç mobun yanında tek savurma üç vuruş sayılırdı.
- Sayaç bellekte (`SAYAC`) durur, sunucu kapanınca silinmesi sorun değildir. Bunun için ayar dosyasında `Unique: 1b` gerekir.

## Genişletme fikirleri

- `setBurning` yerine `applyPotion` ile zehir ya da yavaşlık vererek başka element kılıçları yap.
- `yakma` ve `hasar` değerlerini `CustomData` ile gönder; tek script birkaç kılıca yetsin.
- Kurban sudaysa (`isInWater()`) yakma, onun yerine buhar (`cloud`) çıkar.

## İlgili sayfalar

- [Vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md)
- [CustomData ile ayar gönderme](../../rehberler/esya-tetikleyici/scripti-baglama.md)
- [Kombo dövüşü](kombo-dovusu.md)
