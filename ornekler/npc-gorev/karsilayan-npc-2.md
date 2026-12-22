# Örnek: Karşılayan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](karsilayan-npc.md)

## Kod (devamı)

```javascript
function selam(dunya)
{
    var saat = (Math.floor(dunya.getTime() / 1000) + 6) % 24;      // 0 tick = sabah 06.00

    if (saat >= 5 && saat < 11) return "Günaydın";
    if (saat >= 11 && saat < 18) return "İyi günler";
    if (saat >= 18 && saat < 22) return "İyi akşamlar";

    return "Bu saatte ayakta mısın";
}
```

## Ayarlar

- `AD`: sohbette görünen ad.
- `UZUN_ARA_GUN`: kaç gün gelmeyene özel söz söyleneceği.
- `selam()`: saat aralıkları. Oyun saati 0 tikte sabah 06.00'dır.

## Nasıl çalışır, nelere dikkat

- Kaçıncı geliş olduğu oyuncunun `tanisma.<NPC kimliği>.sayi` state'inde durur; aynı script birçok NPC'ye bağlanabilir, her biri ayrı sayar.

## Geliştirme fikirleri

- Yağmurda (`world.isRaining()`) başka bir söz söylet.
- Beşinci gelişte küçük bir hediye ver.

## İlgili sayfalar

[state temelleri](../../rehberler/veri-saklama/state-temelleri.md) · [NPC davranışı](../../rehberler/npc/npc-davranis.md) · [state kopya kâğıdı](../../kopya-kagidi/state.md)
