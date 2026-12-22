# İlk adım A12: İlk projen: şans kutusu

[← İlk adımlar](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sans-kutusu-2.md)

**Süre:** 40 dk · **Önceki:** [A11](bekletme.md) · **Sonraki:** [başlangıç çalışmaları](../baslangic/index.md)

## Ne yapıyoruz

Elindeki eşyaya sağ tıklayınca kutu "açılıyor": iki kez tık sesi, sonra rastgele bir ödül. Dakikada bir açılabiliyor ve kaç kutu açtığını sayıyor. Kodun her parçası önceki derslerden birinde geçti.

Önce kendin dene. Takılırsan ilgili parçaya bak, hepsini birden kopyalama.

## Parça 1: ayarlar ve ödül tablosu

```javascript
var BEKLEME = 60;                                  // saniye

var ODULLER = [
    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },
    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },
    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },
    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }
];
```

Her ödül bir nesnedir: süslü parantez içinde `ad: değer` çiftleri. `ODULLER[0].adet` ilk ödülün adedini verir ([A8](tekrar-ve-diziler.md)).

## Parça 2: yardımcılar

```javascript
function rastgeleOdul()
{
    return ODULLER[Math.floor(Math.random() * ODULLER.length)];
}

function tik(p)
{
    p.playStaticSound("minecraft:ui.button.click", 0.7, 1.0);
}
```

Küçük fonksiyonlar `main` içini okunur tutar ([A7](kendi-fonksiyonun.md)).
