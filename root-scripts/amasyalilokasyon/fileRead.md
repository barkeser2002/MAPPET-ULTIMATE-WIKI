# amasyalilokasyon.js — fileRead() (satır 63)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function fileRead(path)
{
    try
    {
        var Files = Java.type("java.nio.file.Files");
        var Paths = Java.type("java.nio.file.Paths");
        var Str = Java.type("java.lang.String");
        var p = Paths.get(path);

        if (!Files.exists(p)) return null;

        return String(new Str(Files.readAllBytes(p), "UTF-8"));
    }
    catch (e) { return null; }
}
```
