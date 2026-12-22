# eldrixkilik.js — resolvePreviewMorph() (satır 384)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolvePreviewMorph(c, selectedName) {
    if (selectedName !== null && selectedName !== undefined && selectedName !== "") {
        try {
            var server = c.getServer();
            if (server !== null && server !== undefined) {
                var target = server.getPlayer(selectedName);
                if (target !== null && target !== undefined) {
                    var morph = target.getMorph();
                    if (morph !== null && morph !== undefined) {
                        var morphCopy = morph;
                        try {
                            if (typeof morph.copy === "function") {
                                morphCopy = morph.copy();
                            }
                        } catch (copyEx) {
                            morphCopy = morph;
                        }
                        return { morph: morphCopy, found: true };
                    }
                }
            }
        } catch (ex) {
        }
    }
    return { morph: mappet.createMorph(CFG.PLACEHOLDER_MORPH_NBT), found: false };
}
```
