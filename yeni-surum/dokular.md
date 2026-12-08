# Yeni sürüm: Doku kütüphanesi (mp.tex)

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](dokular-2.md)

Texture'lar artık sunucudaki kütüphaneden gelir. Bir dokuya `mp.tex:<kimlik>.png` adresiyle başvurursun. Dokular oyuncuların bilgisayarına önceden indirilir ve önbelleğe alınır, bu yüzden ilk girişte kısa bir bekleme olabilir.

```text
+------------------+---------------------------------------------+
| KÜTÜPHANE        | Adres: mp.tex:zemin/tas_01.png              |
| v zemin          |                          [Adresi kopyala]   |
|     tas_01       | +-------------+  +--------------+           |
|     kum_02       | | tas_01      |  | logo_kirmizi |           |
| v tabela         | | 512 x 512   |  |              |           |
|     logo_kirmizi | +-------------+  +--------------+           |
| [Yükle]          |                                             |
+------------------+---------------------------------------------+
```

Maket: Dokular paneli, kütüphane ağacı, küçük resimler ve adres kutusu. Dokular paneli GÖRSEL grubunda, Sesler'in altındadır.

- Sınırlar: kaynak 8 MB, kenar 4096 px, 8 MP. Desteklenen: PNG, JPG, GIF (GIF hareketli doku olur).
- Oyuncu tarafındaki önbellek en fazla 256 MB.
- Kimlikte a-z, 0-9, `_ . -` ve klasör için `/` olabilir; büyük harf küçülür: `zemin/tas_01` adresi `mp.tex:zemin/tas_01.png` olur.
