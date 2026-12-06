# Savunmacı API çağrıları

[← Teknikler](index.md) · [← Master](../wiki.md)

Script beklenmedik durumlarda (oyuncu çıktı, morph yok, yöntem yok) çökmesin diye çağrılar sarmalanır.

## Kalıplar
- Küçük sarmalayıcılar: her API çağrısı kendi try/catch'i olan tek satırlık yardımcıda durur, ana kod sade kalır.
```javascript
function pName(p) { try { return String(p.getName()); } catch (e) { return ""; } }
function gn(s, k) { try { var v = Number(s.getNumber(k)); return isNaN(v) ? 0 : v; } catch (e) { return 0; } }
```
- Java değerleri JS'e çevrilir: `String(...)`, `Number(...)`. `===` karşılaştırması ancak böyle güvenilir olur.
- Yöntem var mı diye bakılır: `if (typeof pl.setVelocity === "function") ...`
- Yedek zinciri: `try { pl.setRotations(p, y, y); } catch (e) { try { pl.setRotation(y, p); } catch (e2) {} }`
- Boş sonuç denetimi: `getParticleType`, `getPotion`, `getMorph`, `getPlayer` sonuçları kullanılmadan önce sınanır.
- Hata yutulur ama kaydedilir: döngüdeki efekt hataları `mappet.getLogger().error(...)` ile günlüğe gider.

## Dikkat
`typeof` denetimi ve boş `catch`, yanlış yazılmış yöntem adını da sessizce gizler. dovus.js'teki `setVelocity` ve `setRotation` wikideki Javadoc'ta yok; bu dallar hiçbir şey yapmaz. Yeni script yazarken adı önce [API listesinden](../wiki.md#mappet-api-sınıfları) doğrula.

Örnek: dovus.js [pName()](../root-scripts/dovus/pName.md), [gn()](../root-scripts/dovus/gn.md), [runCmd()](../root-scripts/dovus/runCmd.md), [hata()](../root-scripts/dovus/hata.md), [iksir()](../root-scripts/dovus/iksir.md). API: [`IScriptFactory.getLogger`](../api/IScriptFactory/getLogger.md), [`IMappetLogger.error`](../api/IMappetLogger/error.md).
