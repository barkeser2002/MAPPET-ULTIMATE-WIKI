# amasyalilokasyon.js — fileWrite() (satır 47)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function fileWrite(path, text)
{
    try
    {
        var Files = Java.type("java.nio.file.Files");
        var Paths = Java.type("java.nio.file.Paths");
        var Str = Java.type("java.lang.String");

        Files.createDirectories(Paths.get(DIR));
        Files.write(Paths.get(path), new Str(text).getBytes("UTF-8"));

        return true;
    }
    catch (e) { return false; }
}
```
