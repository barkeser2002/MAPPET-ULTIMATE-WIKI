# UITextComponent — giriş

[← UITextComponent](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_giris-2.md)

mchorse.mappet.api.ui.components

Class UITextComponent
java.lang.Object

mchorse.mappet.api.ui.components.UIComponent
mchorse.mappet.api.ui.components.UILabelBaseComponent

mchorse.mappet.api.ui.components.UITextComponent

public class UITextComponent
extends UILabelBaseComponent

Text UI component.

This component allows you to input lots of text. This text can have multiple lines and Minecraft's formatting using "[" symbol instead of section field. Beside that this text component is
resizable inside of column and row elements so it should work perfectly with layouts.

This component can be created using IMappetUIBuilder.text(String) method.

 function main(c)
 {
 var ui = mappet.createUI().background();
 var scroll = ui.column(5, 10);

 scroll.getCurrent().scroll().rxy(0.5, 0.5).w(200).rh(0.8).anchor(0.5);

 var text = scroll.text("Lorem ipsum dolor sit amet,\n\n" +
 "consectetur adipiscing elit. Nullam sit amet luctus tellus. Sed posuere, orci quis vehicula mattis, orci nulla malesuada nunc, in mattis mi urna a quam. Mauris malesuada tempus molestie. Pellentesque in est quam. Sed iaculis dictum bibendum. Cras eleifend varius ligula, id luctus arcu ultricies a. Nam tincidunt mauris eu ligula sodales faucibus sed ut eros. Phasellus consectetur nec magna quis fermentum. Donec quis mauris tristique neque suscipit placerat. Etiam id laoreet ante. Maecenas finibus nec augue vitae convallis.\n\n" +
