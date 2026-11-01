# ladyitem.js

[← Master](../../wiki.md) · Ham kod: [ladyitem.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ladyitem.js)

function main(c) { var source = c.getSubject(); var result = source.rayTrace(64); if (!result // !result.isEntity()) return; var target = result.getEntity(); if (!target // !target.isPlayer()) return; if (target.isSame(source)) return; hede

Mappet API: `createUI`, `getUIContext`, `createItemNBT`, `createItem`

## Parçalar
- [main()](main.md) (2 parça)
- [handler()](handler.md) (3 parça)
