# UIParentComponent.UIParentComponent

[← UIParentComponent](index.md) · [← Master](../../wiki.md)

UIParentComponent()

Method Summary
All Methods Instance Methods Concrete Methods

Modifier and Type Method and Description
void deserializeNBT(NBTTagCompound tag)
java.util.List<UIComponent> getChildComponents()
void serializeNBT(NBTTagCompound tag)

Methods inherited from class mchorse.mappet.api.ui.components.UIComponent



anchor, anchor, anchorX, anchorY, apply, applyKeybinds, applyProperty, change, clearChanges, context, context,
create, createContext, enabled, getChanges, getDefaultUpdateDelay, h, handleChanges, id, isDataReserved,
keybind, keybind, keybind, keybind, margin, marginBottom, marginLeft, marginRight, marginTop, populateData,
resetContext, rh, rh, rw, rw, rwh, rx, rx, rxy, ry, ry, serializeNBT, tooltip, tooltip, updateDelay, visible,
w, wh, x, xy, y

Methods inherited from class java.lang.Object
clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait

Field Detail
children

public java.util.List<UIComponent> children

Constructor Detail
UIParentComponent

public UIParentComponent()

Method Detail
getChildComponents

public java.util.List<UIComponent> getChildComponents()

Overrides:
getChildComponents in class UIComponent

serializeNBT

public void serializeNBT(NBTTagCompound tag)

Overrides:
serializeNBT in class UIComponent

deserializeNBT

public void deserializeNBT(NBTTagCompound tag)

Overrides:
deserializeNBT in class UIComponent
