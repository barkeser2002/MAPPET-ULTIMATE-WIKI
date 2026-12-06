# Rehber: Menüde eşya ve morph önizleme

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Menüye eşya ikonu ya da canlı morph önizlemesi koymak için iki bileşen var.

Eşya ikonu:

```javascript
var st = p.getInventory().getStack(0);
var ikon = ui.item(st).id("i0");

ikon.rx(0.5, -80).ry(0.5, -40).wh(18, 18);
ikon.enabled(false);   // tıklanınca eşya seçici açılmasın
```

`ui.item` normalde tıklanınca eşya seçici açan bir giriş bileşenidir. Yalnızca göstermek için `enabled(false)` yap; tıklamayı algılamak istiyorsan üstüne aynı boyutta `ui.click()` koy, bkz. [envanter arayüzü](../envanter/envanter-arayuzu.md).

Morph önizlemesi:

```javascript
var m = hedef.getMorph() || mappet.createMorph(
    '{Skin:"' + hedef.getName() + '",Name:"blockbuster.player"}');
var onizleme = ui.morph(m).id("onizleme");

onizleme.rx(0.5, -150).ry(0.5, -60).wh(120, 150);
onizleme.position(0, 1.0, 0).rotation(-6, 22).distance(2.0).fov(40);
onizleme.enabled(false);
```

- `position(x, y, z)` kameranın baktığı nokta; `1.0` yaklaşık göğüs hizası.
- `rotation(pitch, yaw)`, `distance(blok)`, `fov(derece)` kamerayı ayarlar.
- `enabled(false)` morph düzenleyicisinin açılmasını engeller; oyuncu yine de fareyle çevirebilir.
- `ui.morph(m, true)` oyuncunun morph seçip düzenlemesine izin verir; `NPCPolat.js` NPC görünümünü böyle seçtirir. Seçilen morph `ctx.getData()` içinde bileşenin kimliğiyle NBT olarak gelir.

Seçim değişince önizlemeyi güncelleme:

```javascript
ctx.get("onizleme").morph(yeniMorph);
```

`codemanmorph.js` karakter seçme ekranında listeden her seçimde bunu çağırır. Kullanılan kalıplar: mağazada ürün önizleme (`athenastore.js`), kılık değiştirme menüsünde hedefin görünümü (`amasyalielleme.js`).

Kaynak scriptler: `EnventerCalByPolat.js`, `athenastore.js`, `codemanmorph.js`, `amasyalimentalhistory.js`, `amasyalielleme.js`
