# Rehber: Bölge tablosu: tek tıklama alanıyla bütün panel

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](bolge-tablosu-2.md)

Ölçüm ilk tıklamayla gelir ve saklanır; oyuncu pencereyi yeniden boyutlandırırsa bir sonraki tıklamada fark edilir ve panel yeniden açılır. Oran sıfıra yakınken bölme yapılmaz, çünkü sonuç anlamsız büyür.

Bu yolun bedeli:

- Metin kutusu, kaydırma çubuğu gibi gerçek giriş bileşenleri yine ayrı kurulur ve tıklama alanının üstünde durur.
- Sunucu fareyi tıklama olmadan göremez. Üzerine gelince parlama `hoverOnly()` ile olur, ama üzerine gelince açılan ipucu için gerçek bileşen gerekir.
- Çizim ile bölge tablosu aynı anda güncellenmezse tıklamalar yanlış yere gider. İkisini hep aynı işlevde üret.

Tıklama alanının kurulumu ve veri biçimi [tıklama alanı](../grafik/tiklama-alani.md) sayfasında.

Kaynak scriptler: [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md), [`test.js`](../../root-scripts/test/index.md)
