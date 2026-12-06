# codemanmorph.js — skinMorph() (satır 105)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function skinMorph(url, cinsiyet) {
    var pose = "Pose:{Body:[0.0d,16.0d,0.0d,1.0d,1.0d,1.0d,0.0d,180.0d,0.0d]}";
    var skin = skinURLGecerli(url) ? ',Skin:"' + temizle(url) + '"' : "";
    return mappet.createMorph('{Name:"' + modelAdi(cinsiyet) + '"' + skin + ',ForcedSettings:0b,' + pose + '}');
}
```
