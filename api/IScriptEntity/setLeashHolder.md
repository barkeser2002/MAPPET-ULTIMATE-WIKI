# IScriptEntity.setLeashHolder

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean setLeashHolder(IScriptEntity leashHolder)
```

Bu varlığı `leashHolder` tutuyormuş gibi tasmaya bağlar. Tasma yeni takıldıysa `true` döner. Varlık zaten bağlıysa tutan kişi değişir ama `false` döner; tasmaya uygun olmayan varlıkta da `false` gelir.

## Örnek

```javascript
function main(c)
{
    var hayvan = c.getSubject().rayTrace(8).getEntity();

    if (hayvan && !hayvan.isPlayer()) hayvan.setLeashHolder(c.getSubject());
}
```
