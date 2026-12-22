# Örnek: Ev listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](ev-listesi-3.md)

## Ayarlar

- `EN_COK_EV`: oyuncu başına ev sayısı. Menü her ev için 24 piksel uzar, altıdan sonra ekrana sığmayabilir.
- `BEKLE_SN`: ışınlanmadan önceki bekleme.
- `ARA_MS`: iki dönüş arasındaki süre (milisaniye).

## Nasıl çalışır

- Düğme kimliği sıra numarası değil, evin adıdır (`sil_Liman`). Sıra numarası kullanılsaydı hızlı çift tıklama, liste kayınca sıradaki evi de silerdi.
- `handler` listeyi her tıklamada state'ten yeniden okur. İstemci olmayan bir düğmeyi yollasa bile ev bulunamaz ve hiçbir şey olmaz.
- Başka boyuttaki eve gidilmez, bunu `git` baştan söyler.

## Geliştirme fikirleri

- Ev sınırını oyuncuya göre değiştir: `rp_ev_hakki` adlı bir state oku, yoksa `EN_COK_EV` kullan.
- Her dönüşten ücret al: [cüzdan](cuzdan.md).
- Silmeden önce `Emin misin?` adımı ekle.

## İlgili sayfalar

- [İlk menü](../../rehberler/arayuz/ilk-menu.md)
- [Çalışma: ev komutu](../../calismalar/orta/ev-komutu.md)
- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
