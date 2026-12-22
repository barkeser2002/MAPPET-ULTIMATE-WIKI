# Yeni sürüm: Ses paneli ve sunucu senkronu

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](ses-paneli-2.md)

Ses paneli artık kendi çubuğuna sahip. Dosya sesleri ve URL sesleri sekmelerinde solda 200 piksel genişliğinde bir liste sütunu, Yüklemeler sekmesinde kartlar vardır. Üç sekme var: **Dosya sesleri** (sunucudaki ses dosyaları), **URL sesleri** (dış adres) ve **Yüklemeler** (senin bilgisayarından gelen dosyalar). Modeller ve kısa sesler sunucudan inerken ilerleme çubuğu panelde değil, oyun ekranının sağ üst köşesinde görünür ("Model ve ses dosyaları senkronize ediliyor" ve yüzde).

```text
+--------------------------------------------------------------+
| Sesler       [Dosya sesleri] [URL sesleri] [Yüklemeler]      |
+--------------------------------------------------------------+
| Yüklenen sesler: sınırlar, kullanılan yer, durum satırı      |
+-------------------------+------------------------------------+
| Yükleme klasörü         | [Dosya seç...]                     |
| [Klasörü aç] [Yenile]   | kapi.mp3 (120 KB)                  |
|   kapi.mp3              | Ses kimliği: kapi_sesi             |
| Sunucuda                | [Yükle]                            |
|   boss_muzigi  hazır    |                                    |
+-------------------------+------------------------------------+
```

Maket: Yüklemeler sekmesi. **Sunucuda** listesinden bir ses seçince sağda **Yükle** yerine **Dinle**, **Durdur**, **Sil** ve **Kimliği kopyala** çıkar.

- **Dosya seç...** dosya seçiciyi açar. Dosyayı seçince kimliğini yaz ve **Yükle**'ye bas; dosya kendiliğinden yüklenmez. Seçici görünmüyorsa oyun penceresinin arkasında kalmış olabilir.
- Kimlik: a-z, 0-9, `_`, `.` ve `-` (en fazla 64 karakter, `.` ile başlayamaz).
