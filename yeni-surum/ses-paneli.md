# Yeni sürüm: Ses paneli ve sunucu senkronu

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](ses-paneli-2.md)

Ses paneli artık kendi çubuğuna ve 200 piksel genişliğinde bir liste sütununa sahip. Üç sekme var: **Dosya sesleri** (sunucudaki ses dosyaları), **URL sesleri** (dış adres) ve **Yüklemeler** (senin bilgisayarından gelen dosyalar). Sağ üstte, dosyalar sunucudan indiği sırada ilerleme çubuğu görünür.

```text
+--------------------------------------------------------------+
| [Dosya sesleri] [URL sesleri] [Yüklemeler]     Senkron 3 / 8 |
+--------------------+-----------------------------------------+
| kapi_sesi          | Kimlik: kapi_sesi                       |
| boss_muzigi        | Dosya:  kapi.mp3                        |
| kilic_vurus        | [Dosya seç...] [Yükle] [Dinle] [Durdur] |
+--------------------+-----------------------------------------+
```

Maket: Yüklemeler sekmesi, Dosya seç düğmesi ve sağ üstte senkron ilerlemesi. Liste sekmeye göre değişir.

- **Dosya seç...** dosya seçiciyi açar. Dosyayı seçince kimliğini yaz ve **Yükle**'ye bas; dosya kendiliğinden yüklenmez. Seçici görünmüyorsa oyun penceresinin arkasında kalmış olabilir.
- Kimlik: a-z, 0-9, `_`, `.` ve `-` (en fazla 64 karakter, `.` ile başlayamaz).
