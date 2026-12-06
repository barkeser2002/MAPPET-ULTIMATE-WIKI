# Rehber: Oyun salonu: tek menüden çok oyun

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](oyun-salonu-2.md)

Düğmenin kimliği ile kısayolun eylem adı aynı olduğu için girdi işlevi ikisini tek satırda karşılar: `var id = tus.length > 0 ? tus : son;`. Her kartta oyunun rekoru da gösterilir (`p.getStates().getNumber(OYUNLAR[i].hi)`).

Oyunları ayrı tetikleyicilere bağlamak için doğrudan giriş işlevleri de bırakılır: `function tetris(c) { oyunAc(c, c.getSubject(), "tt"); }`.

Hangisini seçmeli:

- Oyunlar bağımsız geliştiriliyorsa ve ortak kodu azsa ayrı scriptler daha kolay yönetilir.
- Ortak çizim yardımcıları, ortak rekor ve tek menü istiyorsan modül yapısı tekrarı önler; bedeli tek dosyanın çok büyümesidir (`arcade.js` dört bin satırı geçer).
- Ortak yardımcıları kütüphane scriptine alıp oyunları ayrı tutmak iki yolun iyi yanlarını birleştirir, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).

Kaynak scriptler: `arcade.js`, `2048.js`, `Tetris.js`, `atari.js`
