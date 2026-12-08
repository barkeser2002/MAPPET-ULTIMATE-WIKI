# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](dokular.md) · [sonraki](dokular-3.md)

URL'den yapılan id: `mappet.loadTexture(url)` id'yi `url/` + SHA-256 özetinin ilk 12 bayt hex'i + `.png` olarak üretir (`TextureIds.forUrl`). Aynı adres her zaman aynı id'yi verir. Örnek: `mp.tex:url/3f2a9c....png`.

## Script API

### `texture(String id)` — `IScriptFactory` (global `mappet`)

- Parametre: `id`, id ya da zaten `mp.tex:` adresi olabilir.
- Dönüş: `String`, adres (örn. `mp.tex:doom/maske.png`).
- Kütüphanede olmayan id için adres yine döner; tarama bitmişse sunucu log'una uyarı yazılır. Geçersiz id'de `mp.tex:invalid.png` döner.
- Kod: `ServerTextures.address` (`textures/server/ServerTextures.java`).

```js
function main(c) {
    var ui = mappet.createUI().background();
    ui.graphics().rx(0.5, -64).ry(0.5, -64).wh(128, 128)
        .image(mappet.texture("doom/maske.png"), 0, 0, 128, 128);
    c.getSubject().openUI(ui);
}
```

### `loadTexture(String id, String url)` — `IScriptFactory`

- Parametreler: `id` (örn. `doom/portal.png`), `url` (yalnız http/https, PNG, JPEG ya da GIF).
- Dönüş: `String`, adres. İstek reddedilse de adres döner; sebep sunucu log'una yazılır.
- Sunucu indirir, gerçekten PNG/JPEG/GIF olup olmadığını ve boyut sınırlarını denetler, PNG'ye çevirir. Oyuncular adresi kendi indirmez.
- Aynı id + aynı adres: yalnız "hâlâ kullanılıyor" notu düşülür.
- Aynı id + farklı adres: resmi değiştirir.
- Klasördeki (`mappet/textures`) aynı id'li dosya, adresten önce gelir (kazanır).
- Başarısız adres bir dakika sonrasına kadar tekrar denenmez.
- Yerel ve özel ağ adresleri reddedilir (`integrations.allow_lan_sound_urls` açık değilse). `audio.allowed_hosts` doluysa yalnız o alan adları kabul edilir.
- Kod: `ServerTextures.load(String, String)`.
