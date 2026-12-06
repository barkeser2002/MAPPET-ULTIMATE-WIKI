# Rehber: Kaçınma: vurulunca yana sıçrama

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kacinma.md)

Döngü yolu hasarı engellemez, sonradan geri alır. Tek vuruşta öldüren hasara karşı işe yaramaz ve her tick çalıştığı için daha pahalıdır. Yeni yazılan güçlerde tetikleyici yolunu seç. Alan adlarıyla (`field_70737_aN`) çalışmanın ayrıntısı [Java sınıfları](../java/java-type.md) sayfasında.

İki yolda da ortak noktalar:

- Arka arkaya tetiklenmeyi önle. Script 6 tick bekleme koyar; yoksa tek saldırıda oyuncu birkaç kez sıçrar.
- Sıçrama noktasının boş olduğuna bak, yoksa oyuncu duvarın içine girer, bkz. [ışınlanma](../hareket/isinlanma.md).
- Açma kapama döngüsünde eski döngünün kendini bitirmesi için rastgele bir kimlik sakla, bkz. [aç/kapa](../zamanlama/ac-kapa.md).

Dikkat edilecekler:

- Sınırsız kaçınma oyuncuyu ölümsüz yapar. Bir kaynak tüket (dayanıklılık, şarj sayısı) ya da kaçınma olasılığı koy (`Math.random() < 0.5`).
- Kaçınılan vuruşu saldırana belli et: kısa bir parçacık izi ya da ses, vuruşun neden işlemediğini anlatır.
- Kaynak script yalnızca tek bir oyuncu adında çalışacak şekilde kilitli; genel kullanım için ad kontrolünü state bayrağıyla değiştir.

Kaynak scriptler: `denemeke.js`
