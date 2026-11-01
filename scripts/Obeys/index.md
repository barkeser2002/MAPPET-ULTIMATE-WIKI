# Obeys.js

[← Master](../../wiki.md) · Ham kod: [Obeys.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Obeys.js)

function main(c) { var s = c.getSubject(); var pos = s.getPosition(); var yaw = s.getYaw(); s.lockPosition(pos.x, pos.y, pos.z); s.getStates().setString("obey_pitch", "0"); s.getStates().setString("obey_yaw", "" + yaw);

Mappet API: `executeScript`

## Parçalar
- [main()](main.md)
- [tick()](tick.md)
