# ezoic_radyasyon.js — üst seviye kod

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
var Config = {
    // Sadece bu isme sahip olan oyuncu güçleri kullanabilir
    AllowedPlayer: "Ezoic",
    
    // Klon yetenekleri
    CloneDistance: 10,
    CloneVanishDistance: 4,
    
    // Boyun kırma (Kamera kilitleme)
    CameraLockRadius: 15,
    CameraLockDuration: 200, // 10 saniye (200 tick)
    
    // Lanetli objeler
    CursedObjectDamage: 5,
    
    // Lanetli moblar
    MobStareRadius: 15,
    MobStareDuration: 200, // 10 saniye (200 tick)
    
    // Mermi dondurma
    FreezeRadius: 5
};
```
