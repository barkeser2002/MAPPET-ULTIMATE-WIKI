# Özel alan: Eşyaya, bloğa ve sunucu ayarına koyma

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](esyaya-koyma.md)

## Gereken izinler

Scriptler iznine ek olarak, scripti koyduğun yeri düzenleme iznin de olmalıdır:

| Yer | Ek izin |
| --- | --- |
| Eşya | Scriptli eşyalar |
| Tetikleyici bloğu | Tetikleyici ve blok düzenleyicileri, ayrıca yaratıcı kip |
| Bölge bloğu | Bölgeler, ayrıca yaratıcı kip |
| NPC | NPC'ler |
| Sunucu ayarı | Sunucu ayarları |

## Kim için çalışır

Script, eşyayı kullanan ya da tetikleyiciyi başlatan kişi için çalışır: `c.getSubject()` o kişidir. Süre ise scriptin sahibinin [işlem hakkından](sinirlar.md) gider.

Eşyayı başkasına verirsen o da çalıştırabilir. Bunu istemiyorsan [Script ayarları](olaylar-ve-tuslar.md) penceresinde **Başkaları için de çalışır (eşya, blok, NPC, server)** anahtarını kapat. Kapalıyken:

- Scripti yalnız sen, paylaştığın ve kabul etmiş kişiler ve kurucular çalıştırabilir.
- Başkasının denemesi senin konsoluna yazılır: **Başkası çalıştırmak istedi ama script'in ayarlarında bu kapalı.**
- Sunucu açılışı gibi arkasında oyuncu olmayan tetikleyicilerde script çalışmaz.

## Kod eşyada durmaz

Eşyada ve ayarda scriptin kodu yoktur. Yalnız scriptin kimliği, adı, sahibinin adı ve bir imza durur. Bunun sonuçları:

- Scripti alanında değiştirince bütün eşyalarda yeni hali çalışır.
- Scripti silersen eşya durur ama script çalışmaz.
- Kimlik elle değiştirilirse script çalışmaz.
- Başkası kalem düğmesine (**Özel alanda aç**) bassa da kodu göremez. Kodu yalnız sen, kodunu görebilecek düzeyde paylaştıkların ve kurucular açabilir.

Scriptler iznin alınırsa eşyalardaki özel scriptlerin de durur.
