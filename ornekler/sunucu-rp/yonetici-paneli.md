# Örnek: Yönetici paneli

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](yonetici-paneli-2.md)

Yetkili `!panel` yazınca çevrimiçi oyuncuların listesi açılır. Seçilen oyuncunun yanına gidilebilir, oyuncu çağrılabilir, iyileştirilebilir, dondurulabilir, para verilebilir ya da sunucudan atılabilir. Her işlem sunucu günlüğüne yazılır.

## Kurulum

1. Mappet panelinde `yonetici-paneli` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `yonetici-paneli`, fonksiyon `main`.
3. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

`handler` fonksiyonunu bir tetikleyiciye bağlama, menü onu kendisi çağırır. Denemek için `!panel` yaz, listeden kendini seç ve "Para ver" düğmesine bas.

## Kod

İndir: [yonetici-paneli.js](../../raw/ornekler/sunucu-rp/yonetici-paneli.js)

```javascript
// yonetici-paneli.js: oyuncu listesi ve sık kullanılan yönetici işleri tek ekranda
// Tetikleyici: player_chat -> main (!panel)

var ISLER = [
    { id: "git",    ad: "Yanına git" },
    { id: "getir",  ad: "Yanıma getir" },
    { id: "iyi",    ad: "İyileştir" },
    { id: "dondur", ad: "Dondur / çöz" },
    { id: "para",   ad: "Para ver" },
    { id: "at",     ad: "§cSunucudan at" }
];

function yetkili(p)
{
    return p && p.isPlayer() && p.getStates().getNumber("rp_yetkili") === 1;
}
```
