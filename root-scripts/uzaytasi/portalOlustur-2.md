# uzaytasi.js — portalOlustur() (satır 1878)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](portalOlustur.md)

```javascript
    if (bekleyen !== null)
    {
        yazi(B, "§e1. nokta hazır: §7" + dimAdi(bekleyen.d) + " " + Math.round(bekleyen.x) + ", " + Math.round(bekleyen.z) + (ay.b === "bekle" ? "\n§7İkinci noktaya gidip 'Tamamla'ya bas." : "\n§8(B seçildi; bekleyen nokta yok sayılır)"), CX + 190, 194, 160, 30);
        dugme(B, "Bekleyeni İptal Et", "a_pbek_iptal", CX + 190, 224, 160, 16, 0x7a2a30);
    }
    else
    {
        yazi(B, "§8Bir portal en fazla " + AYAR.maxPortal + " tane açık kalabilir. Kapılara girenler karşıya geçer.", CX + 190, 194, 160, 40);
    }
}
```
