# Çalışma O13: İki köşeyle alan doldurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](alan-doldurma-2.md)

**Düzey:** orta · **Süre:** 40 dk · **Önce oku:** [blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md), [bakılan blok](../../rehberler/hedefleme/bakilan-blok.md)

## Görev

Yapı yaparken kullanılacak küçük bir araç yaz:

- `kose1` ve `kose2` fonksiyonları bakılan bloğu köşe olarak saklasın.
- `doldur` aradaki alanı elde tutulan blokla doldursun. 4096 bloktan büyük alan reddedilsin.
- `geri` son doldurmayı geri alsın.

## İpuçları

- Bakılan blok: `p.rayTraceBlock(32)`, sonra `isMissed()` ve `getBlock()`.
- Köşeleri oyuncunun state'ine altı sayı olarak yazabilirsin.
- Geri almak için doldurmadan **önce** alanı oku. Blok durumu nesneleri state'e yazılmaz; bellekte tutmak için `mappet.set` ve `mappet.get` var.
