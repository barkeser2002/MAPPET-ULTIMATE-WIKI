# DeicideLookS.js

[← Master](../../wiki.md) · Ham kod: [DeicideLookS.js](../../raw/SUNUCU-SKR%C4%B0PTLER/DeicideLookS.js)

function calculateLookRotation(from, to) { var dx = to.x - from.x; var dy = to.y - from.y; var dz = to.z - from.z; var flat = Math.sqrt(dx * dx + dz * dz); return { yaw: Math.atan2(-dx, dz) * 180 / Math.PI, pitch: -Math.atan2(dy, flat) * 18

Mappet API: 

## Parçalar
- [calculateLookRotation()](calculateLookRotation.md)
- [main()](main.md)
