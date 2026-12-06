# codemanbilgisayar.js — toast() (satır 4070)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function toast(st, m, tip) {
    st.toast = { m: String(m), ts: nowMs(), tip: tip || "bilgi" };
    if (!st.gecmis) st.gecmis = [];
    st.gecmis.push({ m: String(m), ts: nowMs() });
    while (st.gecmis.length > 8) st.gecmis.shift();
}
```
