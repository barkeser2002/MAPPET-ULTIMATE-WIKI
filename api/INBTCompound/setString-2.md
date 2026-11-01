# INBTCompound.setString

[← INBTCompound](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](setString.md)

Get float (32-bit floating point number) value by given key.

setFloat

void setFloat(java.lang.String key,
 float value)

Set float (32-bit floating point number) value by given key.

getDouble

double getDouble(java.lang.String key)

Get double (64-bit floating point number) value by given key.

setDouble



void setDouble(java.lang.String key,
 double value)

Set double (64-bit floating point number) value by given key.

getString

java.lang.String getString(java.lang.String key)

Get string value by given key.

setString

void setString(java.lang.String key,
 java.lang.String value)

Set string value by given key.

getBoolean

boolean getBoolean(java.lang.String key)

Get boolean (true or false) value by given key.

setBoolean

void setBoolean(java.lang.String key,
 boolean value)

Set boolean (true or false) value by given key.

getCompound

INBTCompound getCompound(java.lang.String key)

Get NBT compound by given key.

setCompound

void setCompound(java.lang.String key,
 INBTCompound value)

Set NBT compound by given key.

getList

INBTList getList(java.lang.String key)

Get NBT list by given key.

setList

void setList(java.lang.String key,
 INBTList value)

Set NBT list by given key.

setNBT

boolean setNBT(java.lang.String key,
 java.lang.String nbt)

Set arbitrary NBT.

 var compound = mappet.createCompound();

 compound.setNBT("stack", '{id:"minecraft:diamond",Count:64b}');

 // {stack:{id:"minecraft:diamond",Count:64b}}
