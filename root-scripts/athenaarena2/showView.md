# athenaarena2.js — showView() (satır 1150)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function showView(ctx, st)
{
    ctx.get("as_grid").visible(st.view === "grid");
    ctx.get("as_detail").visible(st.view === "detail");
}
```
