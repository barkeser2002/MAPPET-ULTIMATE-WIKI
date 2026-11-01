# IScriptPlayer.print

[← IScriptPlayer](index.md) · [← Master](../../wiki.md)

print(huds);




getGlobalDisplayedHUDs

INBTCompound getGlobalDisplayedHUDs()

Get all global HUD scenes that are currently saved on player and displayed for him and other players.

 var player = c.getSubject();
 var huds = player.getGlobalDisplayedHUDs();

---

print(huds);


playScene

void playScene(java.lang.String sceneName)

Plays an Aperture scene for this player.

 c.getSubject().playScene("scene_name");


Parameters:
sceneName - Scene's ID.

stopScene

void stopScene()

Plays Aperture scenes for this player.

 c.getSubject().stopScene();
