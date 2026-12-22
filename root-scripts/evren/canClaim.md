# evren.js — canClaim() (satır 640)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function canClaim(c, f, idx, map)
{
    if (!isLand(idx)) return res(false, "Denize bölge kurulamaz.");
    if (map[idx]) return res(false, "Bu b\u00f6lge sahipli.");

    var n = provCount(f, map);

    if (n === 0) return res(true, "Ba\u015fkent olarak kurulur (\u00fccretsiz).");

    var adj = neighbors(idx), near = false, i;

    for (i = 0; i < adj.length; i++) if (map[adj[i]] && map[adj[i]].o === f.id) near = true;

    if (!near) return res(false, "Sadece kendi s\u0131n\u0131r\u0131na biti\u015fik b\u00f6lge toplanabilir.");

    var wait = f.cl + CFG.CLAIM_COOLDOWN_MIN * 60000 - now();

    if (wait > 0) return res(false, Math.ceil(wait / 60000) + " dk bekle.");
    if (f.gp < CFG.CLAIM_COST) return res(false, "Hazine yetersiz (" + CFG.CLAIM_COST + " GP).");

    return res(true, CFG.CLAIM_COST + " GP");
}
```
