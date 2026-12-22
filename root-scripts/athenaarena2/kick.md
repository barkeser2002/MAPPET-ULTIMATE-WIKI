# athenaarena2.js — kick() (satır 990)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// gecis perdesi baslat
function kick(name)
{
    var L = jget("as.fx." + name);

    if (!L) return;

    L.tr = 5;
    L.tm = 5;
    L.kind = "view";
    jset("as.fx." + name, L);
}
```
