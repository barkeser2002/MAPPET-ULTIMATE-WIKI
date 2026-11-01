# Test (2).js — üst seviye kod

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
// Lal1.sk -> Mappet 1.12.2 / Nashorn conversion
// Main entry: main
// Useful direct entries: start, kur, kaldir, yok, allbreak, cek, degistir, coz
//
// Notes:
// - Original Skript commands are converted to callable Mappet functions + UI.
// - The continuous Skript "every tick" sections are handled by lalLoop().
// - Morph hooks are preserved through "mp event trigger <player> Lal2/Lal1".

var OWNER = "Si0n";
var TRAP_RANGE = 5.0;
var ANNOUNCE_RANGE = 10.0;
var STATE_KEY = "lal_mappet_state_v1";
var RUN_KEY = "lal_mappet_run_v1";
```
