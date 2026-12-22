# IScriptNpc.getNpcState

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getNpcState()
```

NPC'nin şu anki durum adını döndürür (panelde tanımlanan durumlardan biri). NPC `/mp npc summon` ya da `/mp npc state` ile yerleştirildiyse boş metin dönebilir.

## Örnek (özgün Javadoc)

```javascript
c.send(c.getSubject().getNpcState());
```
