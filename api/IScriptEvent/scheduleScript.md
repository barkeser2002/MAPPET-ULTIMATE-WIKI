# IScriptEvent.scheduleScript

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int scheduleScript(int delay)
int scheduleScript(String function, int delay)
int scheduleScript(String script, String function, int delay)
int scheduleScript(int delay, ScriptObjectMirror function)
int scheduleScript(int delay, Consumer<IScriptEvent> consumer)
```

Bir fonksiyonu verilen tick kadar sonra çalıştırır (20 tick = 1 saniye). Fonksiyon adı verilmezse aynı fonksiyon, script adı verilmezse aynı script çalışır.

- `delay`: kaç tick bekleneceği
- `function`: aynı scriptteki fonksiyonun adı ya da doğrudan bir JavaScript fonksiyonu
- `script`: başka bir scriptin adı

Zamanlanan fonksiyon aynı özne, dünya ve `setValue` ile konan değerlerle çalışır. Yeni sürümde dönüş değeri, [`cancelScheduled`](cancelScheduled.md) ile iptal için kullanılan bir sayıdır; eski sürümde dönüş yoktur.

Doğrudan verilen JavaScript fonksiyonunun aldığı `c`'de script adı boştur: `c.getScript()` boş metin döner, `c.getStorage()` hata verir; `c.scheduleScript("ad", 20)` ve `mappet.createUI(c, "handler")` ise sessizce işe yaramaz. Bunlar gerekiyorsa fonksiyonu adıyla zamanla ya da dıştaki `c`'yi kullan.

## Örnek

```javascript
function main(c)
{
    // Adla: 1 saniye sonra ikinci() çalışır
    c.scheduleScript("ikinci", 20);

    // Fonksiyonla: 3 saniye sonra
    c.scheduleScript(60, function (c)
    {
        c.getSubject().send("Üç saniye doldu.");
    });
}

function ikinci(c)
{
    c.getSubject().send("Bir saniye doldu.");
}
```

Ayrıca bak: [Zamanlama ve döngüler](../../rehberler/zamanlama/index.md)
