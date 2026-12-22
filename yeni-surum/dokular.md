# Yeni sürüm: Doku kütüphanesi (mp.tex)

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](dokular-2.md)

Texture'lar artık sunucudaki kütüphaneden gelir. Bir dokuya `mp.tex:<kimlik>.png` adresiyle başvurursun. Oyuncu girince önce **Önceden yükle** işaretli dokular, sonra en küçükler iner (toplam 16 MB'a kadar); kalanlar ilk kez görüldüklerinde iner. İnen doku oyuncunun bilgisayarında önbelleğe alınır.

```text
+----------------------------------------------------------------+
| Dokular / zemin / tas_01.png                                   |
|                       [Dosya seç...] [Klasörü aç] [Yenile]     |
+----------------------+-----------------------------------------+
| Bu bilgisayardaki    | Seçim: kimlik, durum, boyut             |
| dosyalar             | Önizleme                                |
|   logo.png           | Doku ayarları                           |
| Sunucuda             |   [ ] Önceden yükle [Ayarları kaydet]   |
|   tabela/logo.png    |   [Adresi kopyala] [Sil]                |
|   zemin/tas_01.png   | Adresten yükle                          |
+----------------------+-----------------------------------------+
```

Maket: Dokular paneli. Solda kendi klasöründeki dosyalar ve sunucudaki dokular, sağda seçilen dokunun kartları. Dokular paneli GÖRSEL grubunda, Sesler'in altındadır.

- Sınırlar: kaynak 8 MB, kenar 4096 px, 8 MP. Desteklenen: PNG, JPG, GIF (GIF hareketli doku olur).
- Oyuncu tarafındaki önbellek en fazla 256 MB.
- Kimlikte a-z, 0-9, `_ . -` ve klasör için `/` olabilir; büyük harf küçülür: `zemin/tas_01` adresi `mp.tex:zemin/tas_01.png` olur.
