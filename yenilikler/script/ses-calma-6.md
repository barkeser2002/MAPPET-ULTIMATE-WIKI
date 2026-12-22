# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](ses-calma-5.md)

## Sınırlar ve dikkat edilecekler

- Tutamak bir UUID metnidir. Eski tutamaklar (çalma bittikten sonra) `stopAudio` için `false` döner; hata fırlatmaz.
- Ses seviyesi 0 ile 1, perde 0.5 ile 2 arasına sıkıştırılır (`AudioMix`): seviye 3 yazmak 1 ile aynıdır. Sesi daha uzaktan duyurmak için mesafeyi artırın.
- `playAudio` (dünya) sunucu dünyası değilse (`WorldServer` değil) `null` döner.
- `STATIC` çalma yalnız hedef oyuncu çevrimiçiyken duyulur; oyuncu çıkınca kayıt silinir.
- `LOCATIONAL` ve `ENTITY` döngüleri, dinleyiciler menzile girip çıktıkça yeniden hesaplanır (kontrol aralığı 1 saniye, `AudioPlays.LOOP_CHECK_MILLIS`).
- `ENTITY` döngüsü, varlık yok olduğunda durur; tek seferlik ses son konumunda çalmayı sürdürür.
- Büyük ses dosyaları ilk çalmada gecikebilir. Bunun için `mappet.loadAudio(...)` ile önceden yükleyin.
- Scriptte `null` kontrolü yapın: `if (handle) { ... }`.
- `stopAudio` yalnız tutamağı bilinen ses için `true` döner; aynı tutamakla iki kez çağrı güvenlidir.

## Komutla çalma: `/mp playaudio`

Script yazmadan aynı ses motorunu dener. İkinci seviye yetki (op) ister.

| Komut | Ne yapar |
|---|---|
| `/mp playaudio <ses>` | Sesi komutu verenin durduğu yerde çalar, 48 blok uzağa kadar duyulur |
| `/mp playaudio <ses> <x> <y> <z> <mesafe>` | Verilen noktada, verilen menzille çalar; `mesafe` yazılmazsa 48 |
| `/mp playaudio stop <tutamaç>` | O sesi durdurur; tutamaç, çalma komutunun yanıtında yazar |
| `/mp playaudio stopall` | Mappet'in çaldığı bütün sesleri durdurur |

`<ses>` alanına `playAudio` ile aynı değerler yazılır; Tab tuşu adları tamamlar. Ses çalınamazsa yanıt nedenini söyler, bu yüzden bir adresi scripte koymadan önce denemek için kullanışlıdır.
