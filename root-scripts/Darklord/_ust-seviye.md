# Darklord.js — üst seviye kod

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// DarkBlood.js
// Chat: !BloodBound_eye, !CrimsonShade_eye, !BloodBearer_eye
// Scripted item right click: opens Dark Blood telepathy menu.

var TAG = "\u00a78[\u00a74\u00a7lDarkBlood\u00a78]\u00a7r ";
var STATE_KEY = "darkblood_eye_registry_v1";
var SELECTED_TARGET_KEY = "darkblood_selected_target_v1";
var UI_MODE_KEY = "darkblood_ui_mode_v1";
var TEXTBOX_LIMIT = 240;
var GENERAL_TARGET_ID = "general";

var TOZ_ACTIVE_PREFIX = "darkblood_toz_active_v1_";
var TOZ_RUN_PREFIX = "darkblood_toz_run_v1_";
var TOZ_LOOP_TICKS = 1;
var TOZ_PACKET_REFRESH = 12;
var TOZ_ORB_RADIUS = 0.45;
var TOZ_ORB_POINTS = 24;
var TOZ_ORB_DISTANCE = 1.02;
var TOZ_ORB_SPEED = 0.31;
var TOZ_TRAIL_POINTS = 7;
var TOZ_TRAIL_DISTANCE = 0.34;
var TOZ_VANISH_COMMAND = "/vanish {player} {state}";

var BLOOD_POOL_PREFIX = "darkblood_pool_v1_";
var BLOOD_POOL_RUN_PREFIX = "darkblood_pool_run_v1_";
var BLOOD_POOL_LIFE_MS = 60000;
var BLOOD_POOL_LOOP_TICKS = 1;
var BLOOD_POOL_RADIUS = 3.1;
var BLOOD_POOL_POINTS = 42;
var BLOOD_SPREAD_MODE_KEY = "darkblood_spread_mode_v1";
var BLOOD_SPREAD_BLOCK_KEY = "darkblood_spread_block_v1";
var BLOOD_SPREAD_RADIUS_KEY = "darkblood_spread_radius_v1";
var BLOOD_SPREAD_DURATION_KEY = "darkblood_spread_duration_v1";
var BLOOD_SPREAD_BATCH = 42;
var BLOOD_RESTORE_BATCH = 48;
var BLOOD_SPREAD_DEFAULT_BLOCK = "minecraft:coal_block";
var BLOOD_SPREAD_SCAN_MULT = 90;
var BLOOD_SPREAD_FRONTIER_LIMIT = 520;
var BLOOD_SPREAD_VISITED_LIMIT = 9000;

var BLOOD_MARK_KEY = "darkblood_mark_v1";
var BLOOD_MARK_RANGE = 28;

var DOMAIN_STATE_KEY = "darkblood_5zeb_domain_v1";
var DOMAIN_RUN_KEY = "darkblood_5zeb_domain_run_v1";
var DOMAIN_OWNER = "5zeb";
```
