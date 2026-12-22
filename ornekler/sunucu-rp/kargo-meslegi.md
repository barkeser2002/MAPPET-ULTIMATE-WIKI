# Örnek: Kargo mesleği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](kargo-meslegi-2.md)

Depodaki bloğa ya da NPC'ye tıklayan oyuncuya rastgele bir teslimat adresi verir. Envanter çubuğunun üstünde yön, uzaklık ve kalan süre görünür. Oyuncu adrese varınca `!teslim` yazar ve mesafeye göre ücret alır. Vazgeçmek için `!kargo-birak` yazar.

## Kurulum

1. `kargo-meslegi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `ADRESLER` tablosuna kendi haritandaki yerleri yaz. Örnekteki koordinatlar uydurmadır.
3. Depodaki tetik bloğunun sağ tık alanına ya da NPC'nin etkileşim tetikleyicisine script bloğu ekle: script `kargo-meslegi`, fonksiyon `main`.
4. `player_chat` tetikleyicisine aynı scripti `teslim` fonksiyonuyla ekle.

Denemek için depoya sağ tıkla (yaratıcı modda eğilerek), adrese git ve `!teslim` yaz.

## Kod

İndir: [kargo-meslegi.js](../../raw/ornekler/sunucu-rp/kargo-meslegi.js)

```javascript
// kargo-meslegi.js: depodan paket al, adrese süresinde götür, mesafeye göre kazan
// Tetikleyiciler: tetik bloğu ya da NPC (depo) -> main, player_chat -> teslim (!teslim, !kargo-birak)

var PARA = "rp_para";
var METRE_UCRETI = 0.8;            // blok başına TL
var HIZ = 4;                       // süre hesabı: saniyede kaç blok gidilebilir
var EK_SURE_SN = 30, YARICAP = 6;

var ADRESLER = [
    { ad: "Liman Ambarı",    x: 420,  y: 64, z: -80 },
    { ad: "Dağ Köyü",        x: -350, y: 92, z: 610 },
    { ad: "Belediye Binası", x: 35,   y: 70, z: 210 }
];

function uzaklik(p, a)
{
    var pos = p.getPosition(), dx = a.x - pos.x, dz = a.z - pos.z;

    return Math.sqrt(dx * dx + dz * dz);
}

function isOku(p)
{
    try { return JSON.parse(String(p.getStates().getString("rp_kargo")) || "null"); }
    catch (e) { return null; }
}
```
