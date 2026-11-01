# IScriptFactory.vector4

[← IScriptFactory](index.md) · [← Master](../../wiki.md)

Parça 7/11 · [önceki](vector4-6.md) · [sonraki](vector4-8.md)

 var label = ui.label("Hello, world!").background(0x88000000);
 var button = ui.button("Push me!").id("button");

 label.rxy(0.5, 0.5).wh(80, 20).anchor(0.5).labelAnchor(0.5);
 label.rx(0.5).ry(0.5, 25).wh(80, 20).anchor(0.5);

 c.getSubject().openUI(ui);
 }

 // handler.js
 function main(c)
 {
 var uiContext = c.getSubject().getUIContext();

 if (uiContext.getLast() === "button")
 {
 // Button was pressed
 }
 }


Parameters:
script - The script which will be used as UI's user input handler.
function - Given script's function that will be used as UI's user input handler.

get

java.lang.Object get(java.lang.String key)

Get a global arbitrary object.

 var number = mappet.get("number");

 if (number === null || number === undefined)
 {
 number = 42;
 mappet.set("number", number);
 }


set

void set(java.lang.String key,
 java.lang.Object object)

Set a global arbitrary object during server's existence (other scripts can access this data too).

 var number = mappet.get("number");

 if (number === null || number === undefined)
 {
 number = 42;
 mappet.set("number", number);
 }


dump

default java.lang.String dump(java.lang.Object object)

Dump the simple representation of given non-JS object into the string (to see what fields and methods are available for use).

 var morph = mappet.createMorph("{Name:\"blockbuster.alex\"}");

 c.send(mappet.dump(morph));


dump

java.lang.String dump(java.lang.Object object,
 boolean simple)

Dump given non-JS object into the string (to see what fields and methods are available for use).

 var morph = mappet.createMorph("{Name:\"blockbuster.alex\"}");

 c.send(mappet.dump(morph, true));





Parameters:
