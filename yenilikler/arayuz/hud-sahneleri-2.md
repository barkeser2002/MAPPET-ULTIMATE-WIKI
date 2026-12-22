# HUD sahneleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](hud-sahneleri.md) · [sonraki](hud-sahneleri-3.md)

```js
function main(c)
{
    var player = c.getSubject();

    if (!player.setupHUD("ammo_bar"))
    {
        print("HUD sahnesi bulunamadı");
    }
}
```

### `changeHUDMorph(String id, int index, AbstractMorph morph)` — `IScriptPlayer` (oyuncu)

Açık `id` sahnesinde `index` konumundaki (0 ilk morph) morph'u verilen morph ile değiştirir. `morph` `null` ise hiçbir şey yapmaz. Oyuncunun listesinde o sahne ya da o konum yoksa değişiklik yalnız istemciye gönderilir ve listede uygulanmaz.

### `changeHUDMorph(String id, int index, INBTCompound morph)` — `IScriptPlayer` (oyuncu)

Aynısı, morph'u NBT verisiyle verir.

### `closeHUD(String id)` — `IScriptPlayer` (oyuncu)

Kimliği `id` olan sahneyi kapatır. Sahne genelse aynı dünyadaki diğer oyuncularda da kapanır.

### `closeAllHUD()` — `IScriptPlayer` (oyuncu)

Oyuncunun tüm HUD sahnelerini kapatır ve açık HUD listesini boşaltır. Listedeki genel sahneler aynı dünyadaki diğer oyuncularda da kapanır.

### `getDisplayedHUDs()` — `IScriptPlayer` (oyuncu)

Oyuncuya şu an gösterilen tüm HUD sahnelerini (genel olanlar dahil) `INBTCompound` olarak döndürür.

```js
var huds = c.getSubject().getDisplayedHUDs();
print(huds);
```

### `getGlobalDisplayedHUDs()` — `IScriptPlayer` (oyuncu)

Oyuncunun kayıtlı ve hem kendisine hem diğer oyunculara gösterilen genel HUD sahnelerini döndürür.
