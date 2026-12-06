# phaseherobrinewhitegoku.js — analiz

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_analiz-2.md)

## Dikkat
- Jeton sayesinde kip kapatılıp açılınca eski döngü kendiliğinden durur; iki döngü birlikte çalışmaz.
- Sunucu yeniden başlarsa bellek silinir ama state kalır. [main()](main.md) bunu yakalar: state açık, jeton yoksa önce kipi kapatır.
- Yüklenmemiş alana, dünya sınırının dışına ve 0 ile 256 yükseklik dışına geçiş yapılmaz.
- Menü açıkken ya da oyuncu bir bineğin üstündeyken geçiş çalışmaz.

## İlgili rehberler
- [Java.type](../../rehberler/java/java-type.md)
