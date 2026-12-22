# eldrixkorku.js — ekranHandler() (satır 2363)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sahte ekranlardaki düğmeler (hedef tarafından tıklanır)
function ekranHandler(c)
{
    try
    {
        var p = c.getSubject();
        var ctx = p.getUIContext();

        if (ctx === null || ctx === undefined || ctx.isClosed()) return;

        // Kaçış kilidi açıkken düğmeler hiçbir şey yapmaz
        if (Number(p.getStates().getNumber(K_KILIT)) > simdi()) return;

        var son = String(ctx.getLast());

        if (son === "tamam" || son === "tamam2") sahneSonlandir(p);
    }
    catch (err)
    {
        hataBildir(c, "ekranHandler", err);
    }
}
```
