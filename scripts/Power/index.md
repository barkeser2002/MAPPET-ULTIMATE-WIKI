# Power.js

[← Master](../../wiki.md) · Ham kod: [Power.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Power.js)

function main(c) { var p = c.getSubject(); if (p.getName() !== "Sylox") return; var s = p.getStates(); s.setString("cps_active", "1"); s.setString("cps_clicks", "0"); s.setString("cps_time", "10");

Mappet API: `createUI`, `getStates`, `getUIContext`

## Parçalar
- [main()](main.md)
- [tick()](tick.md)
- [handler()](handler.md)
- [updateUI()](updateUI.md)
- [finish()](finish.md)
