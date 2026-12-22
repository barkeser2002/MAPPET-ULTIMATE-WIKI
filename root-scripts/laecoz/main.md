# laecoz.js — main() (satır 1)

[← laecoz.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    // Paralysis etkisini kaldır
    c.executeCommand("/effect @a[tag=donmus] ebwizardry:paralysis 0");

    // Çözülme anında parıltı
    c.executeCommand("/execute @a[tag=donmus] ~ ~ ~ particle instantSpell ~ ~1 ~ 0.5 0.5 0.5 0 20");

    // Etiketi sil
    c.executeCommand("/scoreboard players tag @a[tag=donmus] remove donmus");
}
```
