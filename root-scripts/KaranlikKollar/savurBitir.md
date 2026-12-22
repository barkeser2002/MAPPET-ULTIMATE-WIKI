# KaranlikKollar.js — savurBitir() (satır 704)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Savurma bitti: kilit süresini başlat, (HASAR_ANI "son" ise) ek hasarı uygula
function savurBitir(c, p, s, durum, tick)
{
    delete durum.uctayor[s.uuid];

    if (HASAR_ANI !== "bas" && !s.hasar)
    {
        s.hasar = true;

        try { hasarUygula(c, p, s.uuid, durum); }
        catch (err) { mappet.getLogger().error("kara_kollar hasar hatasi: " + err); }
    }

    // Hasar da dahil: bu varlıktan gelen can düşüşleri bir süre "yeni vuruş" sayılmaz
    durum.engel[s.uuid] = tick + SAVURMA_KILIT;
}
```
