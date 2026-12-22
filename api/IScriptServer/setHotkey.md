# IScriptServer.setHotkey

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setHotkey(int keycode, String script, String function, boolean toggle)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Tuşa script tetikleyicisi atar; ayar panelini açmadan tuş kurmanın yoludur. Aynı tuştaki eski atamanın yerini alır. Tuş kodu geçersizse ya da script adı boşsa `false` döner.

- `keycode`: LWJGL tuş kodu (örneğin 34 = G)
- `script`, `function`: çalışacak script ve fonksiyon
- `toggle`: `true` ise bırakma anında da tetiklenir; basınca `c.getValue("down")` 1, bırakınca 0 olur

Her tick çağırma; bir kez kurmak yeterlidir.

## Örnek

```javascript
function main(c)
{
    if (c.getServer().setHotkey(34, c.getScript(), "gTusu", false)) c.getSubject().send("G tuşu kuruldu.");
}

function gTusu(c)
{
    c.getSubject().send("G'ye bastın.");
}
```

Ayrıca bak: [Örnek kullanım: tusKur()](../../root-scripts/doom/tusKur.md)
