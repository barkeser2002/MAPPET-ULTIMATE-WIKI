# Rehber kaynakları: script haritası

[← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](index-5.md)

- `saas.js`: script motorunun ve güvenlik katmanının sınırlarını yoklayan deneme kodu; öğretilecek bir teknik içermiyor, bkz. [güvenlik](../../guvenlik/index.md)
- [`holograaaam.js`](../../scripts/Hologram/index.md): karartılmış (obfuscated) tek satır; okunamadığı için örnek alınmadı
- `konsol.js`: boş iskelet
- `dontasi.js`: Mappet'te olmayan `log` ve `chat` işlevlerini çağırıyor; başka bir modun script biçimi
- `itemkir.js`: Mappet'te olmayan `event` ve `player` genel değişkenlerine dayanıyor; hasarı yakalamanın çalışan yolu [hasarı yakalama](../hasar/hasari-yakalama.md) sayfasında
- `zaman_tick.js`: var olmayan `mappet.getStates()` çağrısına dayanıyor; aynı işin çalışan hali [dondurma](../hareket/dondurma.md) sayfasında
