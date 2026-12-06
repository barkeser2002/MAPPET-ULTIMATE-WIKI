# IMappetStates.setNumber

[← IMappetStates](index.md) · [← Master](../../wiki.md)

setNumber(java.lang.String id, double value)

void Set numeric value to existing state by ID.

Örnek (Javadoc):

```javascript
var states = c.getServer().getStates();

states.setNumber("total_spending", 1000000001);
c.send("Total spending is now " + states.getNumber("total_spending"));
```

Scriptte kullanım: dovus.js → [dovusBaslat()](../../root-scripts/dovus/dovusBaslat.md) (`dv_aktif`, `dv_tok`), [iptal()](../../root-scripts/dovus/iptal.md)
