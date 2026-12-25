# Rehber: Oyuncunun ekranında video oynat

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](ekranda-video.md) · [sonraki](ekranda-video-3.md)

## Alanlar

| Alan | Varsayılan | Anlamı |
| --- | --- | --- |
| `Url` | `""` | Site ya da video dosyası linki. En çok 2048 karakter. |
| `Title` | `""` | Başlık. En çok 120 karakter. Oyuncunun ekranına yazılmaz. |
| `Fullscreen` | `true` | Bütün ekran. Oran tutmazsa kenarlar siyah kalır. |
| `X` | `0.5` | Videonun ortası; 0 sol, 1 sağ. |
| `Y` | `0.5` | Videonun ortası; 0 üst, 1 alt. |
| `Width` | `0.4` | Ekran genişliğine oranı, en az 0.1. Yükseklik 16:9'dan gelir. |
| `Volume` | `1` | Ses düzeyi, 0 ile 1 arası. |
| `Loop` | `false` | Bitince başa döner. |
| `Hide` | `false` | F1 ile arayüz gizlenince video da gizlenir. |
| `Global` | `false` | Herkese ve sonradan girenlere gösterir. |

`X`, `Y` ve `Width` yalnız `Fullscreen: false` iken işe yarar. Sınırı aşan sayı 0 ile 1 arasına çekilir. Video ekrandan taşmaz: `X: 1` yazsan bile sağ kenara dayanır.

Link `http`, `https`, `rtmp` ya da `rtmps` olabilir. Ev ağı gibi özel adresler kabul edilmez.

`set` videonun tamamını yeniden yazar. Vermediğin alan varsayılana döner, yanlış yazılan alan adı hata verir. Aynı içerik ikinci kez yazılınca `false` döner. Video o sırada birinin panelinde açıksa `set` hata verir. Öteki yöntemler (`get`, `has`, `delete` gibi) bütün kayıtlı içeriklerde ortaktır: [IMappetContent](../../api/IMappetContent/index.md).

## Komutlar

| Komut | İş |
| --- | --- |
| `/mp video show <hedef> <ad>` | Kayıtlı videoyu hedefteki oyuncularda oynatır. |
| `/mp video close <hedef>` | Ekranlarında ne oynuyorsa kapatır. |
| `/mp video close <hedef> <ad>` | Yalnız o video oynuyorsa kapatır. |

Hedef oyuncu adı ya da `@a` gibi bir [seçici](../../kopya-kagidi/komutlar-3.md) olur.
