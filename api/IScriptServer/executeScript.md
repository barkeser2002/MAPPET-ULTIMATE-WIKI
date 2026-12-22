# IScriptServer.executeScript

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void executeScript(String scriptName)
void executeScript(String scriptName, String function)
void executeScript(String scriptName, String function, Object... args)
```

Başka bir scripti hemen çalıştırır. Fonksiyon verilmezse `main` çalışır. Ek argüman verirsen fonksiyona **yalnızca** o argümanlar gider; `c` kendiliğinden eklenmez, gerekiyorsa ilk argüman olarak sen ver.

Argümansız biçimlerde **özne ve dünya yoktur** (`c.getSubject()` ve `c.getWorld()` `null`). Oyuncuyla çalışan script için `oyuncu.executeScript(...)` kullan. Çağrılan scriptteki hata, çağıran scripti de durdurur; script adı yanlışsa hata çıkmaz, hiçbir şey çalışmaz.

## Örnek

```javascript
// Script "duyuru":  function yaz(c, metin, renk) { c.send(renk + metin); }
function main(c)
{
    c.getServer().executeScript("duyuru", "yaz", c, "Sunucu yeniden başlıyor", "§c");
}
```
