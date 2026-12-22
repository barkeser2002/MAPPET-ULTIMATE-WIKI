# Örnek: Yönetici paneli

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](yonetici-paneli-4.md) · [sonraki](yonetici-paneli-6.md)

## Kod (devam)

```javascript
function tasi(kim, kime)
{
    var pos = kime.getPosition(), boyut = kime.getDimension();

    if (kim.getDimension() !== boyut)
    {
        if (Math.abs(boyut) > 1) return false;                    // setDimension yalnız -1, 0 ve 1 kabul eder

        kim.setDimension(boyut);
    }

    kim.dismount();                    // binekteyken oyun oyuncuyu bineğe geri çeker
    kim.setPosition(pos.x, pos.y, pos.z);
    kim.setFallDistance(0);

    // Dondurulmuş oyuncu eski kilit noktasına geri çekilir: kilidi yeni yere taşı
    if (kim.isPositionLocked()) kim.lockPosition(pos.x, pos.y, pos.z);

    return true;
}
```

## Ayarlar

- `ISLER`: düğmelerin kimliği ve yazısı. Yeni bir iş eklersen `uygula` içine aynı kimlikle bir dal yaz.
- "Sunucudan at" düğmesinin nedeni `uygula` içindeki sabit metindir. Oraya oyuncunun yazdığı bir metni koyma, komuttaki `${...}` değerlendirilir.

## Nasıl çalışır

- Yetki `handler` içinde her basışta yeniden sınanır. `main` içindeki denetim yalnız ekran açılırken çalışır; yetkisi ekran açıkken alınan kişi düğmelere basmaya devam edebilirdi. İstemciden gelen düğme adına ve tutara da güvenilmez, ikisi de sunucuda kontrol edilir.
- Listede kimse seçili değilken de `oyuncular.index` 0 gelir. Seçili metin boşsa işlem yapılmaz, yoksa "Sunucudan at" alfabede ilk oyuncuyu atardı.
- Ölüm ekranındaki oyuncunun canı doldurulmaz. Canı sıfırdan büyük olan oyuncunun yeniden doğma isteğini sunucu yok sayar ve oyuncu ekranda takılı kalır.
- Dondurma konum kilididir ve oyuncu çıkıp girince de sürer. [Bayılma](bayilma.md) scripti de aynı kilidi kullanır, baygın oyuncuda bu düğme kilidi çözer.
