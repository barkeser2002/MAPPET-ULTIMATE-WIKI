# Sunucu ve roleplay: ortak kurallar

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ortak-kurallar.md)

## İlk yetkili (devam)

Bu state'i oyuncunun değiştirebileceği bir yere (kitap, tabela, menü) bağlama. Yetkinin neden her menü tıklamasında yeniden sorulduğu [yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md) sayfasında.

## Sohbet scriptlerinin sırası

Bir tetikleyicideki bloklar yukarıdan aşağı çalışır. Bir script `c.cancel()` çağırınca sonrakiler çalışmaz. `player_chat` için doğru sıra:

1. `susturma-uyari` (`main`)
2. `afk-durumu` (`sohbet`)
3. `sohbet-filtresi` (`main`)
4. Komutla çalışan bütün örnekler, kendi aralarında sıra önemsiz
5. `sohbet-yarismasi` (`cevap`)
6. `susturma-uyari` (`son`)
7. `sohbet-kanallari` (`main`)

Kurmadığın scriptleri atla, kalanların sırasını koru.

## Blok ve hasar scriptlerinin sırası

- `block_break`: önce koruyan scriptler (`bolge-koruma`, `arsa-satisi`, `anahtarli-kapi`, `kelepce`), sonra sayan ve ödeyenler (`blok-gunlugu`, `meslek-kazanci`, `oyuncu-istatistik`). Engellenen kırma böylece ne ödenir ne sayılır.
- `block_interact`: aynı düzen, `blok-gunlugu` ve `hazine-sandigi` en sonda.
- `entity_damaged`: `kelepce` önce, `bayilma` en sonda.

## Komut yazımı

Komutlar `/` yerine `!` ile başlar, çünkü `/` ile yazılanı Mappet'in sohbet tetikleyicisi görmez. Her script yalnız kendi komutunu tanır ve mesajı sohbetten siler.
