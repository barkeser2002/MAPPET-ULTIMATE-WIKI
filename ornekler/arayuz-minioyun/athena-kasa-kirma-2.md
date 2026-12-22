# Örnek: Athena kasa kırma

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](athena-kasa-kirma.md) · [sonraki](athena-kasa-kirma-3.md)

## Kod

```javascript
// ATHENA KASA KIRMA - Dört haneli şifreyi ipuçlarıyla bul (Mastermind). Kapı ya da kasa açar.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+.
// Kurulum: main fonksiyonunu kasa bloğunun tıklama tetikleyicisine bağla.

var HANE = 4;                                // şifredeki rakam sayısı
var RAKAM = 6;                               // 1'den kaça kadar
var HAK = 7;                                 // deneme sayısı
var CEZA_SN = 30;                            // son denemeden sonra yeniden açmak için bekleme
var TEK_SEFER = true;                        // true: her oyuncu kasayı bir kez açabilir

function basarili(c, p)                      // şifre bulununca ne olsun
{
    p.send("§aKasa açıldı!");
    p.giveItem(mappet.createItem("minecraft:gold_ingot", 3));
}

function basarisiz(c, p)                     // hak bitince ne olsun
{
    p.send("§cAlarm çaldı!");
    p.getWorld().playSound("minecraft:block.note.bell", p.getPosition().x, p.getPosition().y, p.getPosition().z, 2, 0.6);
}

function oku(ad)
{
    var ham = mappet.get("kasa." + ad);

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("kasa." + ad, JSON.stringify(s)); }
```
