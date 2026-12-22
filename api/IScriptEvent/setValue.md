# IScriptEvent.setValue

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setValue(String key, Object value)
```

Olaya değer ekler ya da var olanı değiştirir. Zamanlanan fonksiyona veri taşımanın yolu budur: değeri `scheduleScript` çağrısından **önce** koy.

## Örnek

```javascript
function main(c)
{
    c.setValue("kalan", 5);
    c.scheduleScript("say", 20);
}

function say(c)
{
    var kalan = c.getValue("kalan");

    c.getSubject().sendActionBar("Kalan: " + kalan);

    if (kalan > 1)
    {
        c.setValue("kalan", kalan - 1);
        c.scheduleScript("say", 20);
    }
}
```
