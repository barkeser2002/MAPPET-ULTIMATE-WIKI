# Örnek: Aura seçici

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](aura-secici-3.md)

## Nasıl çalışıyor

- `AURALAR` tablosunda işlevlerin kendisi durur. Döngü hangi auranın seçili olduğunu bilmez, yalnızca `aura.ciz(...)` çağırır.
- Seçim döngüye verilmez, her turda state'ten okunur. Bu yüzden aura değişince döngüyü yeniden başlatmak gerekmez.
- `t` ortak saattir; bütün şekiller açısını ondan alır. `kalpAtisi` içindeki sayılar `AYAR.tur` değerinin katı olmalıdır, yoksa o ana hiç denk gelmez.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Kendi auranı ekle: `function benimki(w, pos, t) { ... }` yaz, tabloya bir satır koy.
- Auraları yetkiye ya da seviyeye bağla: tabloya `seviye: 10` alanı ekle, düşük seviyede atla.
- Aura durumuna göre küçük bir etki ver: alev tacı açıkken `fire_resistance`.

## İlgili sayfalar

- [Parçacık şekilleri](../../teknikler/parcacik-sekilleri.md)
- [Parçacık kanat](parcacik-kanat.md)
- [Aç/kapa döngüsü](../../rehberler/zamanlama/ac-kapa.md)
