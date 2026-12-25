# Rehber: Hız, uçuş ve oyun modu

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](hiz-ve-ucus-2.md)

Oyuncunun hareket yetenekleri doğrudan ayarlanır ve istemciye hemen bildirilir.

```javascript
function ucusAc(p, carpan)
{
    p.setFlyingEnabled(true);
    p.setFlySpeed(0.05 * carpan);       // 0.05 varsayılan uçuş hızı
}

function ucusKapat(p)
{
    p.resetFlySpeed();
    p.setFallDistance(0);

    // yaratıcı (1) ve izleyici (3) modunda uçuş zaten doğal, bozma
    if (p.getGameMode() != 1 && p.getGameMode() != 3) p.setFlyingEnabled(false);
}

function hizAyarla(p, carpan)
{
    p.setWalkSpeed(0.1 * carpan);       // 0.1 varsayılan yürüme hızı
}
```

**Adanmış sunucuda:** Mappet 1.3.22'den eski sürümlerde `setWalkSpeed`, `setFlySpeed` ve sıfırlamaları tek oyunculu ve LAN dünyada çalışır, adanmış sunucuda hata verir. 1.3.22 ve üstünde adanmış sunucuda da çalışırlar (kod incelemesi, oyunda denenmedi). Eski sürümde yürüme hızı için [`setModifier`](../../api/IScriptEntity/setModifier.md) kullan: `p.setModifier("generic.movementSpeed", 0.05)`; geri almak için `0` ver.

`resetWalkSpeed()` ve `resetFlySpeed()` varsayılana döndürür. `isFlying()` oyuncunun şu an uçup uçmadığını söyler.

Düşme hasarını engelleme: düşme mesafesi sayacını sıfırla. Tek seferlik yetmez, oyuncu havadayken her tick ya da birkaç tick'te bir yinelenmelidir.

```javascript
function dusmeKorumasi(c)
{
    var p = c.getSubject();

    if (!p || p.getStates().getNumber("dusme_koruma") !== 1) return;

    p.setFallDistance(0);
    c.scheduleScript("dusmeKorumasi", 2);
}
```
