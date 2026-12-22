# Çalışma İ9: Tur yöneticisi (durum makinesi)

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](tur-yoneticisi-2.md)

**Düzey:** ileri · **Süre:** 55 dk · **Önce oku:** [oyun iskeleti](../../rehberler/oyunlar/oyun-iskeleti.md), [nabız kontrolü](../../rehberler/zamanlama/nabiz-kontrolu.md) · **Önceki:** [İ4](tek-dongu.md)

## Görev

"Son kalan kazanır" oyununun yönetimini yaz:

- `katil` ile oyuncu listeye girer. İki kişi olunca 10 saniyelik geri sayım başlar.
- Sayım bitince herkes arenaya ışınlanır, oyun başlar. Ölen ya da çıkan elenir.
- Tek kişi kalınca ya da 3 dakika dolunca tur biter, kazanan duyurulur, 5 saniye sonra yeni kayıt açılır.
- Sayım sırasında kişi sayısı ikinin altına düşerse beklemeye dönülür.

## İpuçları

- Dört aşama var. Her an yalnızca biri geçerlidir; "sayım açık mı", "oyun başladı mı" gibi ayrı bayraklar tutma, tek `asama` değişkeni tut.
- Saniyede bir çalışan tek saat olsun. Saat her turda bulunduğu aşamanın fonksiyonunu çağırsın.
- Aşama değiştiren tek bir `gec` fonksiyonu olsun; aşamaya girerken yapılacak işler orada toplansın.
