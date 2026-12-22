# Örnek: Duvara tırmanma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](duvar-tirmanisi-2.md)

## Nasıl çalışıyor

- Duvar iki yükseklikte sınanır. İkisi doluysa duvar sürüyordur, yalnızca ayak hizası doluysa tepeye gelinmiştir. Bu ayrım tırmanışın sonunu tek başına çözer.
- Yön `getLook()` yerine yalnızca yaw açısından hesaplanır; yukarı bakarken bakış vektörünün yatay kısmı küçülür ve duvarı bulamazdı.
- Hız her tick yazılır. Yazılmayan tick'te yerçekimi işler ve oyuncu titrer.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Yalnızca belirli bloklara tırman: `getBlock(...).getBlockId()` değerini bir listeyle karşılaştır (taş olur, cam olmaz).
- Duvardan zıplama: asılıyken bakış duvardan uzaklaşırsa ters yöne fırlat.
- Tırmanırken açlığı azalt: her 20 tick'te `setHunger(getHunger() - 1)`.

## İlgili sayfalar

- [Bakılan bloğu bulma](../../rehberler/hedefleme/bakilan-blok.md)
- [Hız ve düşme koruması](../../rehberler/hareket/hiz-ve-ucus.md)
- [Çifte zıplama](cifte-ziplama.md)
