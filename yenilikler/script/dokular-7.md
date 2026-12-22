# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](dokular-6.md)

- `loadTexture` istek hemen hazır olmaz. Script'in tek seferde `loadTexture` çağırıp hemen kullanması boş/eksik resim gösterir. Her tick ya da bir zamanlayıcıdan `isTextureReady` yokla.
- Başarısız istek sessizce düşmez: adres döner ama hazır olmaz. Sebep sunucu log'unda. Aynı adres bir dakika sonra yeniden denenir.
- İndirilen dokular disk sınırı dolunca silinir (en uzun süredir istenmeyen). Script yeniden ister, yeniden indirilir. `mappet/textures` klasöründeki dosyalar hiç silinmez.
- Aynı id farklı adresle `loadTexture` edilirse eskisinin yerine geçer.
- `getTextureInfo` bir kopya döner. Sonradan değişen doku için tekrar çağır.
- Büyük harf id'de küçültülür, ama boşluk ve Türkçe karakter (ç, ğ, ı, ö, ş, ü) geçersizdir. Bu tür bir dosya adı ya da id `mp.tex:invalid.png` döner.
- Sunucu sahibi `max_*` ayarlarını değiştirirse etkisi sunucu yeniden başlatılınca görünür.
