# Proje P8: Günlük görevler

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](gunluk-gorev-4.md)

## Denetim listesi

- İki farklı oyuncuyla paneli aç: görevler aynı olmalı.
- Görevi bitirip ödülü al, paneli kapatıp aç: "Alındı" yazmalı.
- Yaratıcı kipte taş kır: ilerleme artmamalı.
- `gunNo` sonuna geçici olarak `+ 1` ekle: görevler değişmeli, ilerleme sıfırlanmalı.

## Geliştirme fikirleri

1. Üçünü de bitirene ek ödül ver ve art arda gün sayısını tut ([O3](../orta/gunluk-odul.md)).
2. "Balık tut", "500 blok yürü" gibi türler ekle. Yürüme hangi tetikleyiciden, hangi sıklıkta sayılır?
3. Sunucuya ortak görev: "bugün hep birlikte 5000 taş". İlerleme nerede durur, ödülü kim alır?
4. Zor görevler için ağırlık ekle ve günün üçlüsünde en çok bir zor görev olsun ([O11](../orta/agirlikli-odul.md)).
