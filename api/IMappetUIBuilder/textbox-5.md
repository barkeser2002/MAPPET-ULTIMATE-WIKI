# IMappetUIBuilder.textbox

[← IMappetUIBuilder](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](textbox-4.md) · [sonraki](textbox-6.md)

Create and insert an item stack UI component into UI being built by this builder.

Check UIStackComponent for description and examples.

item

UIStackComponent item(IScriptItemStack stack)

Create and insert an item stack UI component into UI, with default item stack picked, being built by this builder.

Check UIStackComponent for description and examples.

morph

default UIMorphComponent morph(AbstractMorph morph)

Create and insert a morph UI component into UI being built by this builder.

Check UIMorphComponent for description and examples.

morph

UIMorphComponent morph(AbstractMorph morph,
 boolean editing)

Create and insert a morph UI component into UI, with a flag whether the player can pick or edit the morph, being built by
this builder.

Check UIMorphComponent for description and examples.

click

UIClickComponent click()

Create and insert a click area UI component into UI being built by this builder.

Check UIClickComponent for description and examples.

layout

IMappetUIBuilder layout()

Create and insert a layout UI component into UI being built by this builder.

Check UILayoutComponent for description and examples.

column

default IMappetUIBuilder column(int margin)

Create and insert a column layout UI component into UI being built by this builder.

Check UILayoutComponent for description and examples.

column

IMappetUIBuilder column(int margin,
 int padding)

Create and insert a column layout UI component into UI being built by this builder.

Check UILayoutComponent for description and examples.

row

default IMappetUIBuilder row(int margin)

Create and insert a row layout UI component into UI being built by this builder.

