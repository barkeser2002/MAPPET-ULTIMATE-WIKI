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

Oyun modu sayıyla verilir: 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici. Geçici olarak izleyici yapıp eski moda dönme (`HologramByPolat.js`):

```javascript
function izleyiciYap(p)
{
    var st = p.getStates();

    st.setNumber("eski_mod", p.getGameMode());
    p.setGameMode(3);
}

function eskiModaDon(p)
{
    var st = p.getStates();

    if (!st.has("eski_mod")) return;

    p.setGameMode(st.getNumber("eski_mod"));
    st.reset("eski_mod");
}
```

Eski modu state'te tutmanın nedeni: script yeniden yüklenirse ya da oyuncu çıkıp girerse bellekteki değişken kaybolur, oyuncu izleyici modunda kalır. Girişte `eski_mod` varsa geri döndür.

Dikkat edilecekler:
