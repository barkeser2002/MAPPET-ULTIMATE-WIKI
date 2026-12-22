# Zaman çizelgesi: olaylar ve pencereler

[← Teknikler](index.md) · [← Master](../wiki.md)

Sahnedeki efektleri (ses, parçacık, başlık, hasar) tick'e bağlamak için iki liste tutulur.

- Olay: tek bir tick'te bir kez çalışır.
- Pencere: `a..b` aralığındaki her tick çalışır ve o anki tick'i alır.

```javascript
var EVENTS = [], WINDOWS = [];
function ev(t, f)     { EVENTS.push({ t: t, f: f }); }       // f(S, c)
function pen(a, b, f) { WINDOWS.push({ a: a, b: b, f: f }); } // f(S, c, t)

// döngüde, t0 = şimdiki tick
for (q = 0; q < EVENTS.length; q++)
    if (EVENTS[q].t === t0) { try { EVENTS[q].f(S, ctx); } catch (e) { hata(e); } }
for (q = 0; q < WINDOWS.length; q++)
    if (t0 >= WINDOWS[q].a && t0 <= WINDOWS[q].b) { try { WINDOWS[q].f(S, ctx, t0); } catch (e) { hata(e); } }
```

## Kurallar
- Listeler script yüklenirken bir kez kurulur; fonksiyonlar sahneye özel veriyi `S` parametresinden alır.
- Her çağrı ayrı try/catch içindedir: bir efekt hata verirse sahne durmaz, hata günlüğe yazılır.
- Pencere içinde seyrek iş için `t % n === 0` kullanılır.
- `t` adım sayısıdır. Gerçek tick'e eşit olması için döngü kendini `0` ile zamanlamalı, bkz. [tick döngüsü](tick-dongusu.md).
- Büyüyen efekt pencerenin başına göre hesaplanır: `r = 0.8 + (t - 246) * 0.6`.
- Vuruş anı olaydır (patlama, ses, sarsıntı); öncesi ve sonrası penceredir (hazırlık izi, toz bulutu).

Örnek: dovus.js [olaylariKur()](../root-scripts/dovus/olaylariKur.md) (43 olay), [pencereleriKur()](../root-scripts/dovus/pencereleriKur.md) (26 pencere).
