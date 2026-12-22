# Örnek: Sohbet filtresi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](sohbet-filtresi-3.md)

## Ayarlar

- `YASAK`: yasak kelimeler. Yıldızsız yazılan kelime tam eşleşir, sonuna `*` koyarsan o harflerle başlayan bütün kelimeler yakalanır.
- `IZINLI_ADRES`: paylaşılabilen adresler. Alt adresleri de izinlidir.
- `KONUSMA`: hız ve tekrar sınırının uygulanacağı `!` komutları.
- `MUAF`: hiç denetlenmeyen komutlar.
- `ARA_MS` ve `TEKRAR_MS`: iki mesaj arasındaki en az süre ve aynı mesajın bekleme süresi, milisaniye.

## Nasıl çalışır

- Kelimeler ayrı ayrı karşılaştırılır. Boşluklar silinip mesajın bütününde aransaydı "tam alışveriş" yazan oyuncu, içinde yasak "mal" geçtiği için engellenirdi.
- Aynı nedenle kısa kelimelere yıldız koyma: `mal*` "malzeme" yazanı da engeller.
- `sade` Türkçe harfleri ve harf yerine kullanılan rakamları çevirir, yan yana tekrar eden harfleri teke indirir. "İ" küçültülünce `i` ile ayrı bir nokta karakterine dönüştüğü için o nokta da atılır.
- Yasak kelime `!` ile başlayan komutlarda da aranır. Aranmasaydı `!ooc` ya da `!fatura` açıklaması filtreyi atlatırdı.

## Geliştirme fikirleri

- Üç engellenen mesajdan sonra oyuncuyu [susturma](susturma-uyari.md) scriptindeki `rp_sus` state'iyle otomatik sustur.
- `/tell` gibi komutlar sohbet sayılmaz; onlar için [player_command](../../yenilikler/script/player-command.md) tetikleyicisinde aynı denetimi yap.

## İlgili sayfalar

- [Sohbeti değiştirme](../../rehberler/sohbet-ve-komut/sohbeti-degistirme.md)
- [Susturma ve uyarı](susturma-uyari.md)
- [Sohbet kanalları](sohbet-kanallari.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
