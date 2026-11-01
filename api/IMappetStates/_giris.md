# IMappetStates — giriş

[← IMappetStates](index.md) · [← Master](../../wiki.md)

mchorse.mappet.api.scripts.user.mappet

Interface IMappetStates

public interface IMappetStates

This interface represents Mappet states. Server (IScriptServer), players (IScriptPlayer) and NPCs (IScriptNpc) can
have states.

 function main(c)
 {
 var states = c.getServer().getStates();

 // Do something with global states...
 }


Method Summary
All Methods Instance Methods Abstract Methods

Modifier and Type Method and Description
