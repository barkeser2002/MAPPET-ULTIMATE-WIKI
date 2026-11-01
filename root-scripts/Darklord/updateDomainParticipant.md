# Darklord.js — updateDomainParticipant() (satır 2046)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function updateDomainParticipant(c, p, msg, add)
{
    var domain = loadDomain(c);
    if (!domain || !domain.active || domain.closing)
    {
        p.send(TAG + "\u00a78Aktif alan yok.");
        return;
    }

    if (!canControlDomain(p, domain))
    {
        p.send(TAG + "\u00a7cBu alan uzerinde yetkin yok.");
        return;
    }

    var target = resolveDomainTarget(c, p, msg);
    if (!target || !target.getName)
    {
        p.send(TAG + "\u00a78Hedef yok. Oyuncuya bak veya \u00a7f!alan_" + (add ? "ekle" : "cikar") + " isim\u00a78 yaz.");
        return;
    }

    if (getDimensionSafe(target) !== Number(domain.dim))
    {
        p.send(TAG + "\u00a78Hedef alanla ayni boyutta degil.");
        return;
    }

    if (!domain.participants) domain.participants = {};
    var key = lower(target.getName());

    if (add)
    {
        domain.participants[key] = true;
        moveDomainTargetInside(target, domain);
        p.send(TAG + "\u00a7f" + target.getName() + " \u00a78alan icine alindi.");
        try { target.send(TAG + "\u00a78Alan seni iceri kabul etti."); } catch (e1) {}
    }
    else
    {
        delete domain.participants[key];
        moveDomainTargetOutside(target, domain);
        p.send(TAG + "\u00a7f" + target.getName() + " \u00a78alandan cikarildi.");
        try { target.send(TAG + "\u00a78Alan seni disari atti."); } catch (e2) {}
    }

    saveDomain(c, domain);
}
```
