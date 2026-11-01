# BakBana.js

[← Master](../../wiki.md) · Ham kod: [BakBana.js](../../raw/SUNUCU-SKR%C4%B0PTLER/BakBana.js)

function main(c) { var source = c.getSubject(); var result = source.rayTrace(64); if (!result // !result.isEntity()) return; var target = result.getEntity(); if (!target // !target.isPlayer()) return; if (target.isSame(source)) return; var 

Mappet API: 

## Parçalar
- [main()](main.md)
