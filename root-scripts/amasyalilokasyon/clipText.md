# amasyalilokasyon.js — clipText() (satır 99)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function clipText(name)
{
    var clip = loadClip(name);

    if (clip == null) return "Pano bo\u015f";
    if (!clip.done) return "Taran\u0131yor... (sand\u0131klar kopyalan\u0131yor)";

    return "Panoda: " + clip.w + " x " + clip.h + " x " + clip.d + " blok, " + clip.tiles.length + " konteyner/tile";
}
```
