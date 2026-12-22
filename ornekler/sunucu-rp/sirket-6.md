# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](sirket-5.md)

## Ayarlar

- `KURMA_BEDELI`: şirket kurma ücreti. Bu para kasaya girmez.
- `EN_COK_UYE`: sahip dahil en çok üye sayısı.
- `YARDIM`: `!sirket` yazınca görünen satırlar.

## Nasıl çalışır

- Her şirket kendi sunucu state'inde JSON olarak durur: `rp_sirket.usta`. Oyuncunun `rp_sirket` state'inde yalnız bu kısa ad vardır.
- Atılan oyuncu o sırada çevrimdışı olabilir ve kendi state'i silinemez. Bu yüzden `sirketi` her komutta üye listesine bakar, listede olmayan oyuncunun kaydını temizler.
- `maas` toplamı önce kasadan düşer, sonra çevrimiçi üyelere dağıtır. Sahibin kendisi maaş almaz.
- Sahip `!sirket ayril` yazarsa kasadaki bütün para ona geçer ve şirket kapanır. Üyelere bunu baştan söyle.

## Geliştirme fikirleri

- Üyelere rütbe ver ve maaşı rütbeye göre dağıt.
- Sahipliği devretme komutu ekle.
- Kasa hareketlerini [listeye](../../rehberler/veri-saklama/liste-ve-gecmis.md) yaz.

## İlgili sayfalar

- [Fatura](fatura.md)
- [JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
