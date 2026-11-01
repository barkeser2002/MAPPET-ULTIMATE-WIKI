# ezoicportal.js

[← Master](../../wiki.md) · Ham kod: [ezoicportal.js](../../raw/SUNUCU-SKR%C4%B0PTLER/ezoicportal.js)

function main(c) { var subject = c.getSubject(); if (!subject) { c.getServer().sendTitleToAll("", "Subject bulunamadi!", 10, 40, 10); return; } var hitX, hitY, hitZ; var rayTrace = subject.rayTrace(32); Eğer oyuncu havaya bakıyorsa veya ray

Mappet API: `playSound`, `getParticleType`, `spawnParticles`

## Parçalar
- [main()](main.md) (3 parça)
- [drawPortal()](drawPortal.md)
