# zumrutpazariv2amasyali.js — getView() (satır 540)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- oyuncu ekran durumu
function getView(name)
{
    var v = {tab: "buy", page: 0, search: "", sort: "new", cat: "all", slot: -1, sig: "",
             qty: 1, price: 10, confirm: 0, fc: 0, msg: "", mok: 1,
             hf: "all", hp: 0, hc: 0};
    var raw = mappet.get("mk.v." + name);

    if (raw !== null && raw !== undefined)
    {
        try
        {
            var o = JSON.parse(String(raw));

            for (var k in o) v[k] = o[k];
        }
        catch (e) {}
    }

    return v;
}
```
