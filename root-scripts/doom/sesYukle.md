# doom.js — sesYukle() (satır 491)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesYukle()
{
    if (SES_DURUM.yuklendi || SES_DURUM.yok || !CFG.ozelSes) return;

    SES_DURUM.yuklendi = true;

    for (var i = 0; i < SES_DOSYA.length; i++)
    {
        try { mappet.loadAudio(CFG.sesKlasor + SES_DOSYA[i]); }
        catch (err) { SES_DURUM.yok = true; return; }
    }
}
```
