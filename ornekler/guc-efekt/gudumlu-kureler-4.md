# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](gudumlu-kureler-3.md)

## Nasıl çalışıyor

- Güdümün tamamı `yonel` işlevidir: şimdiki yön ile hedefe giden yön karıştırılır. `donus` küçükken küre geniş kavis çizer, büyükken hedefe kilitlenir.
- Üç küre için üç ayrı döngü yerine tek döngü bir diziyi gezer; hem daha hafiftir hem de kürelerin adımı kaymaz.
- Küreler birlikte değil 11 tick arayla kalkar. Minecraft hasar alan canlıyı 10 tick korur; üçü aynı anda çarpsaydı tek hedefe yalnızca bir kürenin hasarı işlerdi.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Şifa sürümü: `hedefMi` yerine oyuncuları seç, çarpınca `setHp` ile can ver.
- Canı en az olan hedefe öncelik ver: sıralamayı `getHp()` değerine göre yap.
- Vuruş sonrası küreyi bitirme, en yakın ikinci hedefe yönelt ([zincir şimşek](zincir-simsek.md) mantığı).

## İlgili sayfalar

- [Bakış konisi](../../rehberler/hedefleme/bakis-konisi.md)
- [Yön hesapları](../../rehberler/hedefleme/yon-hesaplama.md)
- [Büyü mermisi](buyu-mermisi.md)
