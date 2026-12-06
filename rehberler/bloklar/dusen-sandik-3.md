# Rehber: Düşen sandık ve içi dolu blok

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](dusen-sandik-2.md)

- Sandığın düştüğü yerde blok varsa (çimen, kar) sandık eşya olarak düşmez (`DropItem:0b`) ve kaybolur. Hedefi düz bir yüzeyin üstündeki boşluk olarak seç.
- Yüklü olmayan bölgeye düşen blok üretilemez. Hedef, bir oyuncunun yakınında olmalı.
- Düşen blok hiç üretilemediyse (komut başarısız) takip ilk turda biter ve konum boş kalır; yukarıdaki `null` kontrolü bunun içindir.
- Eşyaları NBT metniyle yazmak yerine gerçek eşyadan üretmek için bkz. [eşya kaydetme](../envanter/esya-kaydetme.md).

Kaynak scriptler: `sandikbypolat.js`, [`potion_rain.js`](../../root-scripts/potion_rain/index.md)
