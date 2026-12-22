# IMappetStates.reset

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void reset(String id)
```

Tek bir state'i siler. State yoksa bir şey olmaz.

## Örnek

```javascript
function main(c)
{
    c.getSubject().getStates().reset("gorev_adimi");
}
```
