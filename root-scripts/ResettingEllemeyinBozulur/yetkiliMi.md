# ResettingEllemeyinBozulur.js — yetkiliMi() (satır 49)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YETKİ: sadece SAHIP (ve SAHIP_UUID doluysa o UUID)
// ---------------------------------------------------
function yetkiliMi(p)
{
    try
    {
        if (!p || !p.isPlayer()) return false;                       // NPC / oyuncu olmayan varlıklar asla

        var sahip = String(SAHIP).trim().toLowerCase();

        if (sahip === "") return false;                              // sahip tanımlı değilse kimse açamaz

        if (String(p.getName()).toLowerCase() !== sahip) return false;

        var uuid = String(SAHIP_UUID).trim().toLowerCase();

        if (uuid !== "" && String(p.getUniqueId()).toLowerCase() !== uuid) return false;   // isim taklidi

        return true;
    }
    catch (err)
    {
        return false;
    }
}
```
