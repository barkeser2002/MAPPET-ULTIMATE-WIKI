# Rehber: Geçici bellek: mappet.set ve mappet.get

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gecici-bellek.md)

İkisini birlikte kullanan yedekli okuma (`SuperDuyma.js`): yazarken hem state'e hem belleğe yaz, okurken önce state'e bak. State herhangi bir nedenle okunamazsa bellekteki değer devreye girer.

Kaynak scriptler: `2048.js`, `Tetris.js`, `birak.js`, `amasyalielleme.js`, `SuperDuyma.js`
