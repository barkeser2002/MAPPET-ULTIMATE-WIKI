# IMappetUIBuilder — giriş

[← IMappetUIBuilder](index.md) · [← Master](../../wiki.md)

mchorse.mappet.api.scripts.user.mappet

Interface IMappetUIBuilder

public interface IMappetUIBuilder

This is user interface builder interface. You can create GUIs with this thing.

 function main(c)
 {
 var ui = mappet.createUI();

 // Build a UI using ui...

 c.getSubject().openUI(ui);
 }


Method Summary
All Methods Instance Methods Abstract Methods Default Methods

Modifier and Type Method and Description
