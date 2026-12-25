# Rehber: Oyuncunun ekranında video oynat

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ekranda-video-2.md) · [sonraki](ekranda-video-4.md)

## Script yöntemleri

| Yöntem | İş |
| --- | --- |
| [`playVideo(ad)`](../../api/IScriptPlayer/playVideo.md) | Videoyu başlatır. Kayıt yoksa ya da linki oynatılamaz türdense `false` döner. |
| [`closeVideo()`](../../api/IScriptPlayer/closeVideo.md) | Oynayan videoyu kapatır. `closeVideo(ad)` yalnız o video oynuyorsa kapatır. |
| [`getVideo()`](../../api/IScriptPlayer/getVideo.md) | Oynayan videonun adını verir, yoksa boş yazı `""`. |

`playVideo` için `true`, videonun başlatıldığını söyler; oyuncunun linki açabildiğini söylemez.

Bu örnek aynı eşya ya da tuşla videoyu açıp kapatır:

```javascript
function main(c)
{
    var oyuncu = c.getPlayer();

    if (oyuncu.getVideo() === "tanitim")
    {
        oyuncu.closeVideo("tanitim");
        return;
    }

    if (!oyuncu.playVideo("tanitim"))
    {
        oyuncu.send("tanitim adında oynatılabilir bir video yok.");
    }
}
```

## Aynı anda kaç video

Bir oyuncu ekranında aynı anda tek video görür. Yeni video öncekinin yerine geçer.

Herkesin aynı saniyeyi izlemesini istiyorsan `playVideo`'yu oyuncu oyuncu çağırma: her çağrı ayrı bir saat başlatır. Hepsini tek komutla başlat:

```javascript
function main(c)
{
    c.executeCommand("/mp video show @a tanitim");
}
```

## Global açıkken

- Hedef olarak kimi yazarsan yaz, video çevrimiçi herkeste başlar ve izledikleri videonun yerine geçer.
- Oynarken oyuna girenler de kalan yerden izler.
- Kapatma yalnız yazdığın hedefte geçerlidir. Tek kişide kapattığın video, o kişi çıkıp yeniden girince geri gelir.
- `/mp video close @a` o anda oyunda olan herkeste kapatır. Video sürerken oyundan çıkan olduysa sonradan girenlerde yine görünebilir.
