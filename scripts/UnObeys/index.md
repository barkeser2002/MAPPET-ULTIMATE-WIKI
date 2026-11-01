# UnObeys.js

[← Master](../../wiki.md) · Ham kod: [UnObeys.js](../../raw/SUNUCU-SKR%C4%B0PTLER/UnObeys.js)

function main(c) { var s = c.getSubject(); s.unlockPosition(); s.unlockRotation(); s.getStates().setString("obey_pitch", "0"); c.executeCommand("mp event trigger " + s.getName() + " obeys"); }

Mappet API: 

## Parçalar
- [main()](main.md)
