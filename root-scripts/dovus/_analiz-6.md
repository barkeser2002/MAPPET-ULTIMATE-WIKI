# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 6/10 · [önceki](_analiz-5.md) · [sonraki](_analiz-7.md)

## Oyuncu state'leri
- `dv_aktif` (0/1): oyuncu bir dövüşte mi. [main()](main.md) başlamadan önce iki taraf için de bakar.
- `dv_tok`: sahnenin jetonu. Döngü her adımda karşılaştırır; [iptal()](iptal.md) sıfırlayınca sahne biter.

## İksirler
- `resistance` (amplifier 4): sahne boyunca iki oyuncuya, süre `TE + faint + 140` tick.
- `blindness` (100 tick) ve `slowness` (amplifier 6): K.O. sonrası hedefe.
- Bitişte üçü de kaldırılır ([iksirKaldir()](iksirKaldir.md)).

## Sunucu komutları
[runCmd()](runCmd.md) → `c.executeCommand`:
- `tellraw @a[x=,y=,z=,r=40] {json}`: replikler ([mesajHerkes()](mesajHerkes.md))
- `title <oyuncu> actionbar | times | subtitle | title`: [actionbar()](actionbar.md), [baslik()](baslik.md)

## Java erişimi
- `Java.type("net.minecraft.nbt.NBTTagCompound")`: yalnızca [morphMetni()](morphMetni.md) içinde, `m.toNBT()` sonuç vermezse.
- `java.lang.System.currentTimeMillis()`: [nowMs()](nowMs.md) içinde, `Date.now()` yedeğiyle.
- Güvenlik yaması açısından: [guvenlik](../../guvenlik/index.md).
