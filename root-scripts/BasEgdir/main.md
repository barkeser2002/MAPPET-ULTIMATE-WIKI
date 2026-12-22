# BasEgdir.js — main() (satır 20)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    if (p.getName() !== IZINLI_OYUNCU)
    {
        p.send("[Bas] Bu komutu kullanma iznin yok.");
        return;
    }

    var d = p.getStates();

    if (d.getNumber("be_aktif") === 1)
    {
        d.setNumber("be_aktif", 0);
        p.send("\u00a77[Bas] Kapat\u0131ld\u0131.");
        return;
    }

    d.setNumber("be_aktif", 1);
    d.setNumber("be_n", 0);
    d.setNumber("be_hata", 0);

    p.send("\u00a75* Herkes ba\u015f e\u011fecek.");

    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}
```
