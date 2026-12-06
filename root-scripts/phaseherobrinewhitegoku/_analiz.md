# phaseherobrinewhitegoku.js — analiz

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_analiz-2.md)

## Ne yapar
"Phase Mod" açıkken oyuncu bir duvara bakıp eğilme tuşuna basınca duvarın içinden geçer: script bakış yönünde adım adım ilerleyip duvarın arkasındaki ilk boş noktayı bulur ve oraya ışınlar. Kip açıkken oyuncu özel pozlu, çok dar çarpışma kutulu bir morph giyer.

## Giriş noktaları
- [main()](main.md): aç/kapa menüsünü gösterir.
- [onPhaseMenu()](onPhaseMenu.md): menü işleyicisi; [activate()](activate.md) ya da [deactivate()](deactivate.md) çağırır.
- [phaseReset()](phaseReset.md): kipi dışarıdan kapatır (ölüm ya da çıkış tetikleyicisine bağlanabilir).
- [phaseTick()](phaseTick.md): kip açıkken her tick çalışan döngü.

## Ayarlar
- `MAX_DISTANCE` (24): en uzak geçiş mesafesi, blok.
- `STEP` (0.125): arama adımı.
- `WALL_REACH` (1.75): duvar bu mesafeden uzaktaysa geçiş denenmez.
- `ACTIVE_STATE`: kipin açık olduğunu gösteren oyuncu state'i.
- `MORPH_SKIN`, `EYE_TEXTURE`, `PHASE_POSE`: morph'un görünümü.
