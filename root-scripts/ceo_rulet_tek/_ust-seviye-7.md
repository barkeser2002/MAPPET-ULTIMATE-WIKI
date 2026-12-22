# ceo_rulet_tek.js — üst seviye kod

[← ceo_rulet_tek.js](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](_ust-seviye-6.md)

```javascript
var TITLES = ['Kayan Terlikler','CEO Ruleti','Zar Bakanligi','Yazi mi Tura mi?','Patates Plinko','Terlik Hipodromu','Corap Avcisi','CEO Kasasi','Kader Carki','Tavuk Uzay Ajansi'];
var JOKES = ['Terlikler bagaj bandinda!','CEO yonetim kurulunu ceviriyor.','Zarlar da mesaiye kaldi.','Para degil, sadece animasyon!','Patates yercekimine teslim.','Atlar kahve molasina kosuyor.','Denizden yine tek corap cikti!','Kilit sifresi: patates123','IK departmani kaderini ceviriyor.','Tavuk kalkisa hazir. Oyuncu yerde kalir!'];
// Animation state is independent of reward delivery. No scheduled effect can outlive its UI token.
var GOLD=0xffe4ae39, WHITE=0xffffffff, BLUE=0xff57c9ef, DARK=0xff10131d;
var GAME_SOUNDS=['minecraft:ui.button.click','minecraft:block.note.hat','minecraft:block.note.snare','minecraft:entity.experience_orb.pickup','minecraft:block.note.pling','minecraft:entity.horse.gallop','minecraft:entity.bobber.splash','minecraft:block.chest.locked','minecraft:block.note.xylophone','minecraft:entity.firework.launch'];
var ZOOM=[0.12,0.3,0.55,0.8,1.12,0.92,1.05,0.98,1.0];
```
