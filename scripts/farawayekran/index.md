# farawayekran.js

[← Master](../../wiki.md) · Ham kod: [farawayekran.js](../../raw/SUNUCU-SKR%C4%B0PTLER/farawayekran.js)

function main(c) { var player = c.getSubject(); var target = player.rayTrace(40); if (target == null) return; if (target.entity == null) return; c.executeCommand("/mp event trigger " + target.entity.getName() + " farawayekran"); }

Mappet API: 

## Parçalar
- [main()](main.md)
