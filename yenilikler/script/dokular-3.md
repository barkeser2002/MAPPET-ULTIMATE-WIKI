# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](dokular-2.md) · [sonraki](dokular-4.md)

```js
function main(c) {
    var portal = mappet.loadTexture("doom/portal.png", "https://example.com/art/portal.png");
    c.send("Doku adresi: " + portal);
}
```

### `loadTexture(String url)` — `IScriptFactory`

- Parametre: `url` (http/https, PNG, JPEG ya da GIF). Çok uzun adresler reddedilir (`MAX_NAME_LENGTH` sınırı: 2048 karakter).
- Dönüş: `String`, `mp.tex:url/<hash>.png`. Boş ya da çok uzun adreste `mp.tex:invalid.png`.
- Kod: `ServerTextures.load(String)`.

```js
function main(c) {
    var sky = mappet.loadTexture("https://example.com/art/sky.jpg");
    c.send("Gök adresi: " + sky);
}
```

### `isTextureReady(String id)` — `IScriptFactory`

- Parametre: id ya da adres. http(s) adresi de verilebilir (kodda `idOf` ile çözülür; oyunda denenmedi).
- Dönüş: `boolean`. Kütüphanede hazırsa `true`. Sunucu kapalıysa ya da hata olursa `false`.

```js
function main(c) {
    if (mappet.isTextureReady("doom/portal.png")) {
        c.send("Hazır");
    } else {
        mappet.loadTexture("doom/portal.png", "https://example.com/art/portal.png");
        c.send("Hâlâ yükleniyor");
    }
}
```

### `getTextureInfo(String id)` — `IScriptFactory`

- Parametre: id ya da adres.
- Dönüş: `IScriptTextureInfo`, ya da hazır değilse `null`. Her çağrıda kütüphanenin o anki kopyası döner (`ScriptTextureInfo`).
