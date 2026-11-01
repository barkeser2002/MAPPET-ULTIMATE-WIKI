# HologramMenu.js — üst seviye kod

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ENS.js - Merged with Kalkan Fix
var CONFIG = {
    yetkili: ["Ezoic", "jasb", "Player2"],
    
    // Bölge koordinatları — kutunun iki köşesi
    kalkan_min: { x: -158, y: 69,  z: -330 },
    kalkan_max: { x: -84,  y: 157, z: -296 },
    
    // Sınıra bu kadar yaklaşınca it (blok)
    kalkan_sinir_mesafe: 2.0,
    
    // İtme gücü
    kalkan_itme_gucu: 25.0,
    
    // Kontrol aralığı (tick)
    kalkan_kontrol_interval: 1,
    
    kalkan_state: "ens_kalkan_aktif",
    kalkan_runid: "ens_kalkan_runid"
};
```
