# IMappetStates.clear

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clear()
```

**Bütün** state'leri siler; geri alınamaz. Başka scriptlerin kayıtlarıyla birlikte Mappet'in kendi kayıtları da gider: tamamlanan görevler (`quests.`), grup puanları (`factions.`) ve okunan diyaloglar (`dialogue.`). Çoğu durumda `resetMasked` daha güvenlidir.

## Örnek (özgün Javadoc)

```javascript
var states = c.getServer().getStates();

// Game over
states.clear();
```
