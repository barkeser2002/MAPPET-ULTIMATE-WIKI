# Örnek: Süreli teslimat

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](teslimat-gorevi-3.md)

## Kod (devamı)

```javascript
function soyle(p, ad, metin)
{
    p.send("§6[" + ad + "] §f" + metin);
}
```

## Ayarlar

- `SURE_SN`, `BEKLEME_SN`.
- `ODUL`: `az` son anda, `cok` hemen teslim edilirse verilen miktar.
- `GONDEREN`, `ALICI`: sohbette görünen adlar.

## Nasıl çalışır, nelere dikkat

- Mektuba rastgele bir kod yazılır ve aynı kod oyuncunun state'inde durur. Örste adı değiştirilmiş kâğıt ya da eski mektup kabul edilmez.
- Süre gerçek saatle ölçülür; oyundan çıkmak süreyi durdurmaz.

## Geliştirme fikirleri

- Yolda mektubu çalmaya gelen haydut çağır.
- Alıcıyı üç NPC arasından rastgele seç.

## İlgili sayfalar

[eşya oluşturma](../../rehberler/envanter/esya-olusturma.md) · [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md) · [envanter okuma](../../rehberler/envanter/envanter-okuma.md)
