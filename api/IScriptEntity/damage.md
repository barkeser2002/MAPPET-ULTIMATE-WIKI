# IScriptEntity.damage

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void damage(float health)
```

Kaynağı olmayan hasar verir; zırh ve yaratıcı mod korumaz. Hasarı bir oyuncuya yazdırmak için `damageAs` kullan.

## Örnek

```javascript
function main(c)
{
    c.getSubject().damage(4); // 2 kalp
}
```

Ayrıca bak: [Hasar verme](../../rehberler/hasar/hasar-verme.md)
