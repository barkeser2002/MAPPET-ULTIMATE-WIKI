# Rehber: Minecraft nesnelerine doğrudan erişim

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](minecraft-nesneleri-2.md)

Dikkat edilecekler:

- Karışık adlar oyun sürümüne özeldir (burada 1.12.2). Başka sürüme taşınan script sessizce bozulur.
- Bir adı kullanmadan önce varlığını sına: `typeof mc.func_70606_e === "function"`.

- Yansıma (`getClass()`, `getDeclaredField`) süzgeç tarafından engellenir. Alan adını bulmak için yansıma kullanan scriptler çalışmaz; adı sabit yaz.
- Sunucu nesnesine inmek (`getMinecraftServer()`) ana iş parçacığına iş göndermek için kullanılır, bkz. [Java Timer](../zamanlama/java-timer.md).

Kaynak scriptler: `denemeke.js`, [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md), [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md), `sez2.js`, `NPCPolat.js`
