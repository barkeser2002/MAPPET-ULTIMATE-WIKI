# Örnek: Sohbet kanalları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sohbet-kanallari-2.md)

## Ayarlar

- `KANALLAR`: her komutun menzili ve yazı biçimi. Menzil -1 ise mesaj bütün boyutlara gider.
- Yazıdaki `{ad}` ve `{m}` yerine oyuncunun adı ve mesajı konur. Boş anahtar (`""`) komutsuz yazılan normal konuşmadır.

## Nasıl çalışır

- Script özgün mesajı her zaman iptal eder, sonra kendi biçimiyle duyacak kişilere tek tek gönderir. İptal zinciri de durdurur: script üste konsaydı altındaki komutların hiçbiri çalışmazdı.
- Buraya kadar gelen ve tanınmayan `!` komutu kimseye gösterilmez, yazana "Bilinmeyen komut" denir. Böylece yanlış yazılan bir komut sohbete düşmez.
- İptal edilen mesaj sunucu konsoluna düşmez. Script bu yüzden her mesajı günlüğe kendisi yazar.

## Geliştirme fikirleri

- `!t` telsiz kanalı ekle: menzil yerine `rp_meslek` değeri aynı olanlara gönder.
- Fısıltıda uzaktakilere mesajın yalnız birkaç harfini göster.

## İlgili sayfalar

- [Sohbeti değiştirme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md)
- [Susturma ve uyarı](susturma-uyari.md)
- [Sohbet filtresi](sohbet-filtresi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
