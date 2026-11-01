# bariskeser_skills.js — head() (satır 403)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function head(scale) {
    var k = Math.round(scale * 10) / 10;
    if (k < 0.1) k = 0.1;
    var key = "" + k;
    if (!_heads[key]) {
        var s = k.toFixed(2);
        _heads[key] = mappet.createMorph(
            '{RemoveParentSpace:1b,FacingMode:"lookat_xyz",Pose:{S:[' + s + 'f,' + s + 'f,' + s + 'f]},'
            + 'Billboard:1b,Texture:"' + FACE_URL + '",Name:"blockbuster.image",ForcedSettings:0b}'
        );
    }
    return _heads[key];
}
```
