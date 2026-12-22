# ResettingSword1.js — morphUygula() (satır 53)

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kayıtlı metni oyuncunun morph'u yapar. Başarılıysa true.
function morphUygula(p, metin)
{
    try
    {
        if (metin === MORPH_YOK)
        {
            p.setMorph(null);   // morph'u kaldır
        }
        else
        {
            p.setMorph(mappet.createMorph(metin));
        }

        return true;
    }
    catch (err)
    {
        mappet.getLogger().error("morph_geri_al: morph uygulanamadı: " + err);

        return false;
    }
}
```
