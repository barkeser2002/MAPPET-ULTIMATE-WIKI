# athenaarena.js — act_ls() (satır 2154)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function act_ls(X, a)
{
    var B = jget(X.st, NS + "b." + a[2], null);

    if (!B) return res(false, "Ma\u00e7 art\u0131k yok.");

    if (a[1] === "watch")
    {
        X.v.bid = B.id;
        X.v.spec = sideOf(B, X.uid) ? 0 : 1;
        X.v.pg = "battle";

        return;
    }

    if (a[1] === "void")
    {
        if (!X.staff) return res(false, "Bu i\u015flem i\u00e7in yetkin yok.");
        if (B.st !== "live") return res(false, "Ma\u00e7 zaten bitti.");

        finish(X.c, B, "", X.name + " ma\u00e7\u0131 iptal etti");

        return res(true, "Ma\u00e7 h\u00fck\u00fcms\u00fcz say\u0131ld\u0131.");
    }
}
```
