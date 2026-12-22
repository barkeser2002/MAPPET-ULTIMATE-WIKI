# Örnek: Blok günlüğü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](blok-gunlugu-3.md)

## Nasıl çalışır

- Her bloğun kaydı ayrı bir sunucu state'idir, adı `blokg.0.5_64_-3` gibi boyut ve koordinattan oluşur. Çift sandık ve kapı iki blok olduğu için `topla` komşu yarının kaydını da ekler.
- `resetMasked` maskeyi düzenli ifadeye çevirir: `*` "her şey", nokta ise "herhangi bir karakter" demektir. `blokg.*` maskesi `blokgun` adlı başka bir state'i de silerdi, `blokg\\.*` yalnız `blokg.` ile başlayanları siler.
- Aynı kişinin bir dakika içindeki tekrarları yazılmaz. Yine de çok sandıklı bir sunucuda kayıt büyür, ara sıra `!kayit temizle` yaz.
- Patlama ve piston kaydedilmez, çünkü ikisi de oyuncu olayı değildir.

## Geliştirme fikirleri

- Günde bir kez `keys()` ile gezip süresi dolmuş kayıtları sil: [büyük veri](../../rehberler/sistemler/buyuk-veri.md).
- `player_chat` yerine bir inceleme çubuğu yap: elinde çubuk olan yetkili bloğa tıklayınca kayıtlar gelsin.

## İlgili sayfalar

- [Bakılan blok](../../rehberler/hedefleme/bakilan-blok.md)
- [Liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [Bölge koruması](bolge-koruma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
