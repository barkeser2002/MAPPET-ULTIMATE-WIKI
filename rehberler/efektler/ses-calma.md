# Rehber: Ses çalma

[← Efektler: parçacık, ses, iksir](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ses-calma-2.md)

Üç ayrı yol var; farkı sesi kimin duyduğu.

```javascript
// 1. Dünyada: o noktanın yakınındaki herkes duyar
world.playSound("minecraft:entity.lightning.thunder", x, y, z, 1.0, 1.0);

// 2. Tek oyuncuya, bir konumdan geliyormuş gibi
p.playSound("minecraft:entity.enderman.teleport", x, y, z, 0.7, 0.6);

// 3. Tek oyuncuya, konumsuz (arayüz sesi gibi, yürüse de aynı duyulur)
p.playStaticSound("minecraft:block.note.pling", 0.6, 1.6);
```

Son iki sayı ses düzeyi ve perdedir. Düzey 1'in üstü sesi yükseltmez, duyulma mesafesini artırır. Perde 0.5 ile 2 arasıdır: düşük perde kalın ve yavaş, yüksek perde ince ve hızlı.

Aynı sesi farklı perdeyle çalmak ucuz bir çeşitlilik sağlar. `rekaell.js` açarken `1.6`, kapatırken `0.7` perdeyle aynı notayı çalar; oyuncu ekrana bakmadan durumu anlar.

Arayüz sesleri için sarmalayıcı (`codemanbilgisayar.js`):

```javascript
function ses(p, id, duzey, perde)
{
    try
    {
        p.playStaticSound(String(id), duzey === undefined ? 0.35 : duzey, perde === undefined ? 1.0 : perde);
    }
    catch (e) {}
}

ses(p, "minecraft:ui.button.click");
```

Sürekli ortam sesi ve durdurma (`codemanskilltree.js`): menü açılınca ses başlar, kapanınca durdurulur.

```javascript
var ORTAM = "minecraft:block.portal.ambient", KATEGORI = "ambient";

function ortamBaslat(p) { p.playStaticSound(ORTAM, KATEGORI, 0.5, 1.0); }
function ortamDurdur(p) { try { p.stopSound(ORTAM, KATEGORI); } catch (e) {} }
```

Kategori verilen biçimde çalıp aynı kategoriyle durdur; kategori tutmazsa ses kesilmez. Kategoriler oyunun ses ayarlarındaki başlıklardır: `master`, `music`, `record`, `weather`, `block`, `hostile`, `neutral`, `player`, `ambient`, `voice`.

Dikkat edilecekler:
