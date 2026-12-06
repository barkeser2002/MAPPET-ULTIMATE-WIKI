# Rehber: Hız, uçuş ve oyun modu

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hiz-ve-ucus.md)

- Hız çarpanını sınırla. Yürüme hızında 5 katın üstü oyuncunun kontrolünü zorlaştırır ve hareket denetimine takılabilir.
- Uçuşu kapatırken oyuncu havadaysa düşer; `setFallDistance(0)` yalnızca o ana kadarki mesafeyi siler. Yere inene kadar korumak için yukarıdaki döngüyü kullan.
- Bu ayarlar kalıcı değildir; oyuncu yeniden girdiğinde ya da öldüğünde oyun bazılarını sıfırlar. Açık kalması gereken özellikleri state'te tut ve girişte yeniden uygula.
- Varlıkların (oyuncu olmayan) hızı için `varlik.setSpeed(deger)` ya da NPC'de `npc.setNpcSpeed(deger)` kullanılır.

Kaynak scriptler: `amasyalihile.js`, `HologramByPolat.js`, `benzzhl.js`, `VoidMultitoolPolat.js`, `maeve1.js`, `lsloospine.js`
