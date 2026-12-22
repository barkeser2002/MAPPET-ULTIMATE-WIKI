# IScriptPlayer.hasAthenaUI

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasAthenaUI()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Oyuncunun istemcisinde Athena UI (1.6.0 ve üstü) var mı, söyler. Tuval açmadan önce denetle.

Tek oyunculu dünyada her zaman `false` döner; Athena UI yalnızca adanmış sunucuda çalışır.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send(p.hasAthenaUI() ? "Athena UI var." : "Athena UI yok, normal menü açılacak.");
}
```

Ayrıca bak: [Yedek menü](../../rehberler/athena-arayuz/yedek-menu.md)
