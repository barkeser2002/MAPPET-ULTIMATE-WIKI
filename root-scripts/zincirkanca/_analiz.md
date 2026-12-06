# zincirkanca.js — analiz

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncu menzildeki başka bir oyuncuya bakıp kancayı kullanır; hedef en çok 40 tick boyunca kullanıcıya doğru çekilir. Hedef eğilerek zinciri bırakabilir. Araya blok girerse, hedef takılırsa ya da menzilden çıkarsa zincir kopar.

## Giriş noktaları
- [main()](main.md): eşyanın tetikleyicisi. Çekme döngüsü (`pull`) ve bitirme işlevi (`finish`) bu işlevin içinde tanımlıdır.

## Ayarlar
- `HOOK_RANGE` (18): menzil, blok.
- `PULL_TICKS` (40): çekmenin en uzun süresi.
- `COOLDOWN_SECONDS` (8): bekleme süresi.
- `REQUIRED_FACTION`: doluysa kanca yalnızca aynı Mappet grubundaki (faction) oyuncularda çalışır.
- `HOOK_PREFIX`: geçici bellek anahtarlarının öneki.

## Nasıl çalışır
1. `player.rayTrace(18)` bakılan varlığı verir. Hedef oyuncu olmalı, kendisi olmamalı, hayatta olmalı, eğilmiyor ve binekte olmamalıdır.
2. [chainBlocked()](chainBlocked.md) iki oyuncunun göğüs noktaları ([hookPoint()](hookPoint.md)) arasında blok var mı diye bakar.
3. Hedef için bir kilit yazılır: `bitiş zamanı:kullanıcı kimliği`. Aynı hedefi ikinci bir kanca çekemez.
4. `pull` her tick çalışır. Yatay hız mesafeye göre 0.25 ile 0.95 arasındadır; dikey hız yükseklik farkından hesaplanır.
5. Hedef yüksekteki kullanıcıya çekilirken önü kapalıysa önce yukarı kaldırılır (`lift`): yatay hız kısılır, dikey hız 0.66 yapılır.
6. Hız [applyHookMotion()](applyHookMotion.md) ile yazılır, her tick `setFallDistance(0)` çağrılır, üç tick'te bir zincir çizilir ([drawChain()](drawChain.md)).
7. Hedef 1.8 blok yakına gelince çekme biter.
