# Örnek: Yer değiştirme

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](yer-degistirme-2.md)

## Nasıl çalışıyor

- İki konum taşımadan **önce** okunur. `p` taşındıktan sonra `p.getPosition()` sorulsaydı hedefin yeri dönerdi.
- `rayTrace` duvarın arkasını görmez, bu yüzden ayrıca görüş hattı denetimi gerekmez.
- `dismount` binekteki varlığı indirir; binekteyken verilen konum geri alınabilir.

## Genişletme fikirleri

- Hedef yoksa baktığın bloğun üstüne ışınlan; eşya hiçbir tıklamada boşa gitmesin.
- İki aşamalı yap: ilk tıklama hedefi işaretlesin (`getUniqueId()` ile sakla), ikincisi nerede olursa olsun değiştirsin.
- Etkinlik için: çevredeki bütün oyuncuların yerini karıştır (konum listesini karıştırıp dağıt).

## İlgili sayfalar

- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Bakılan varlığı bulma](../../rehberler/hedefleme/bakilan-varlik.md)
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
