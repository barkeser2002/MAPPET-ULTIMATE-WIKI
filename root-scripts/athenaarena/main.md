# athenaarena.js — main() (satır 1378)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- girisler
function main(c)
{
    var p = c.getPlayer();

    if (!p) return;

    sweep(c);

    var X = makeX(c, p);
    var B = liveBattle(X.st, X.uid);

    if (B)
    {
        X.v.pg = "battle";
        X.v.spec = 0;
    }
    else if (X.v.pg === "battle") X.v.pg = "arena";

    setView(X.name, X.v);
    render(c, p);
}
```
