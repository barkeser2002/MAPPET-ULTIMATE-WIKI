# IScriptNpc.addSteeringOffset

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addSteeringOffset(float x, float y, float z)
```

Yeni bir oturma noktası ekler. Değerler NPC'ye göre kaymadır; birden çok yolcu için birden çok nokta eklenir. Değerler tam bloğa aşağı yuvarlanır; 0.5 gibi ara değer verilemez.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().addSteeringOffset(x, y, z);
```
