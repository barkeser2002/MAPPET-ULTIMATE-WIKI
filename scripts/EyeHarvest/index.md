# EyeHarvest.js

[← Master](../../wiki.md) · Ham kod: [EyeHarvest.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EyeHarvest.js)

function main(c) { var s = c.getSubject(); var morph = s.getMorph(); if (!morph) return; var nbt = mappet.toNBT(morph); var settings = nbt.getCompound("Settings"); var mevcutHP = settings.getInt("HP"); if (mevcutHP >= 2000) return;

Mappet API: `toNBT`, `createMorph`

## Parçalar
- [main()](main.md)
