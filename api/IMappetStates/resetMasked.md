# IMappetStates.resetMasked

[← IMappetStates](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetMasked(String id)
```

`*` içeren kalıba uyan bütün state'leri siler. `"*"` hepsini siler (görev, grup ve diyalog kayıtları dahil).

Kalıptaki nokta herhangi bir karakterle eşleşir: `"para.*"`, `para_banka` state'ini de siler. Kesin nokta için `"para\\.*"` yaz.

## Örnek

```javascript
function main(c)
{
    // dukkan.kilit, dukkan.stok ... hepsini siler
    c.getServer().getStates().resetMasked("dukkan.*");
}
```
