# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](ses-calma-4.md)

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
