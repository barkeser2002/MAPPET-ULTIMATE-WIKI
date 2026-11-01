# gojo_purple.js — downloadFile() (satır 517)

[← gojo_purple.js](index.md) · [← Master](../../wiki.md)

```javascript
function downloadFile(urlStr, destPath) {
    try {
        var url = new java.net.URL(urlStr);
        var conn = url.openConnection();
        conn.setRequestProperty("User-Agent", "Mozilla/5.0");
        var input = conn.getInputStream();
        var out = new java.io.FileOutputStream(destPath);
        var buffer = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 4096);
        var read;
        while ((read = input.read(buffer)) !== -1) {
            out.write(buffer, 0, read);
        }
        out.close();
        input.close();
        return true;
    } catch (e) {
        return false;
    }
}
```
