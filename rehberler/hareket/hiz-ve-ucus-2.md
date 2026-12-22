# Rehber: Hız, uçuş ve oyun modu

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hiz-ve-ucus.md)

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

- Hız çarpanını sınırla. Yürüme hızında 5 katın üstü oyuncunun kontrolünü zorlaştırır ve hareket denetimine takılabilir.
- Uçuşu kapatırken oyuncu havadaysa düşer; `setFallDistance(0)` yalnızca o ana kadarki mesafeyi siler. Yere inene kadar korumak için yukarıdaki döngüyü kullan.
- Bu ayarlar kalıcı değildir; oyuncu yeniden girdiğinde ya da öldüğünde oyun bazılarını sıfırlar. Açık kalması gereken özellikleri state'te tut ve girişte yeniden uygula.
- Varlıkların (oyuncu olmayan) hızı için `varlik.setSpeed(deger)` ya da NPC'de `npc.setNpcSpeed(deger)` kullanılır.

Kaynak scriptler: `amasyalihile.js`, `HologramByPolat.js`, `benzzhl.js`, `VoidMultitoolPolat.js`, `maeve1.js`, `lsloospine.js`
