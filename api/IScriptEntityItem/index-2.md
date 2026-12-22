# IScriptEntityItem

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](index.md)

## Sahiplik

- [`getOwner`](getOwner.md): Eşyayı alabilecek tek oyuncunun adını döndürür; herkes alabiliyorsa `null` gelir
- [`setOwner`](setOwner.md): Eşyayı yalnızca verilen addaki oyuncu alabilsin diye işaretler; ömrünün son 10 saniyesinde herkes alabilir
- [`getThrower`](getThrower.md): Eşyayı atan oyuncunun adını döndürür; `world.dropItemStack` ile oluşturulan eşyada `null` gelir
- [`setThrower`](setThrower.md): Eşyayı atan oyuncu adını değiştirir
