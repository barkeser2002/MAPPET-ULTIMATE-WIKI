# Örnek: Ölüm noktasına dönüş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](olum-noktasi-2.md)

## Nasıl çalışır

- Yer ölüm anında kaydedilir ama mesaj `player_respawn` içinde yazılır. Ölüm ekranı açıkken oyuncu sohbete `!geri` yazamaz.
- Mappet, oyuncunun state'lerini ölümden sonra yeni oyuncu nesnesine kopyalar. Bu yüzden `rp_olum` doğumdan sonra da okunur.
- Ücret kesilmeden önce bütün engeller denetlenir: süre, boşlukta ölüm, dönülemeyen boyut, bakiye. Hiçbirinde para gitmez.
- Lavda ölen oyuncu yine lavın içine döner. Direnç 5 saniye korur, çıkması için o kadar vakti vardır.

## Geliştirme fikirleri

- Başka oyuncunun öldürdüğü oyuncuya dönüş verme: `main` içinde `c.getObject()` oyuncuysa kayıt yazma.
- `doktor` mesleğindekilere ücretsiz dönüş ver.
- Uzaklığa göre ücret al.

## İlgili sayfalar

- [Ölüm ve yeniden doğma](../../rehberler/hasar/olum-ve-dogma.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Bayılma](bayilma.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
