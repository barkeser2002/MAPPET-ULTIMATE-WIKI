# NPCPolat.js — sifreDogruMu() (satır 324)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreDogruMu(girilen)
{
    return sifreOzeti(String(girilen).trim()) === SIFRE_HASH;
}
```
