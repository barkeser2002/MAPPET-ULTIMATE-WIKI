# IScriptEvent.getStorage

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptStorage getStorage()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bu scripte ait kalıcı depoyu ([IScriptStorage](../IScriptStorage/index.md)) döndürür. Değerler sunucu yeniden başlasa da kalır ve başka scriptler onları göremez.

Yalnızca kayıtlı script dosyasında çalışır; satır içi kodda, REPL'de ve `scheduleScript` ya da `httpGet`'e verilen fonksiyonun kendi `c`'sinde hata verir. Geri çağrıda kullanacaksan depoyu önceden al: `var depo = c.getStorage();`.

## Örnek

```javascript
function main(c)
{
    var depo = c.getStorage();
    var sayi = depo.getNumber("calisma") + 1;

    depo.set("calisma", sayi);
    c.getSubject().send("Bu script " + sayi + " kez çalıştı.");
}
```

Ayrıca bak: [Yeni sürüm: script deposu](../../yenilikler/script/depolama.md)
