# amasyalimentalhistory.js — main() (satır 2786)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!operatorMu(c, p))
        {
            bilgi(p, "Hafıza Makinesi'ni sadece " + SAHIPLER.join(", ") + " kullanabilir.");

            return;
        }

        PS(p).setString("mh_mod", "m");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
