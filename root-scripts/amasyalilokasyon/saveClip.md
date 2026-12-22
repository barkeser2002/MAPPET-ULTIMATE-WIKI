# amasyalilokasyon.js — saveClip() (satır 80)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Panoyu (meta + sandik verileri) hem hafizaya hem dosyaya yazar
function saveClip(name, meta)
{
    var json = JSON.stringify(meta);

    mappet.set(metaKey(name), json);
    fileWrite(jsonPath(name), json);
}
```
