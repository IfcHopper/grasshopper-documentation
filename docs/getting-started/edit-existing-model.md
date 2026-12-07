---
sidebar_position: 4
title: Edit an existing model
sidebar_label: Edit an existing model
---

This guide edits the file written in [Create a new model](create-new-model): it renames and recolours the object, changes its property set, renames a storey and writes the result. Everything else in the file stays as it was. Download the [definition](pathname:///files/getting-started-edit.gh); sample **13 Edit in place** on the [samples](../samples) page does the same on the file of sample 01.

![Find, modify, apply the edits and write](/img/getting-started/edit-1-apply-edits.png)

## 1. Read and find

- **Read IFC** reads `Getting started.ifc` (or the [downloaded file](pathname:///files/getting-started.ifc): change the **Path** to its name). The path is relative to the saved definition, so save the definition in the folder of the file, or give the full path.
- **Find Objects** with **Name** `Hopper Object` finds the object.
- A second **Find Objects** with **Classes** `IfcBuildingStorey` and **Name** `Storey 2` finds the second storey.

**Name** is a case-insensitive regular expression that matches anywhere in the name: `Storey 2` finds `Hopper Storey 2`. Use `^` and `$` to match the whole name.

## 2. Edit

**Modify** components never change their input: they output an edited copy that keeps the GlobalId and the link to the file. Inputs you leave unconnected keep their value.

- **Modify Object**: connect the object found to **Object**, set a new **Name** (`Hopper Object (edited)`), a **Colour**, and a **Pset** named `Hopper Pset` with new values to **Property Sets**. A set with the same name replaces the existing one.
- **Modify Storey**: connect the storey found and set a new **Name** (`Roof`).

## 3. Apply the edits and write

- **Apply Edits**: connect the **Model** read and the edited objects to **Edits**. It puts them back into the model by GlobalId.
- **Write IFC**: connect the result and write it, here as `Getting started - edited.ifc` next to the definition (**Directory** `.`), or over the same file.

The file is written by applying only the differences to it. Compared with the original, only these lines change; the object's shape representation is written again to carry the new colour, with the same mesh:

```
// highlight-start
#24=IFCBUILDINGELEMENTPROXY('255RADWpPT$g1gbFu_KFGZ',$,'Hopper Object (edited)',$,$,#25,#131,$,$);
#72=IFCPROPERTYSET('0nOTTILMTNvgrodYlSzw0Q',$,'Hopper Pset',$,(#73,#87));
#80=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Roof',$,$,#81,$,$,.ELEMENT.,3.);
#87=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('IfcHopper'),$);
#128=IFCCOLOURRGB($,0.1803921568627451,0.4588235294117647,0.7137254901960784);
// highlight-end
```

The GlobalIds are those of the original file, and `Prop 1`, which did not change, is still entity `#73`. Everything IfcHopper did not touch, including entities it does not model (e.g. alignments or tasks), stays in the file unchanged.

## What else you can edit

- Names, descriptions, predefined types, placements and storey elevations.
- Geometry (replaced) and colours; moving an object moves its geometry and openings.
- Property and quantity sets: a set with the same name replaces the existing one, a set without properties deletes it.
- Materials, types and classifications; editing a type or material changes it for everything that uses it.
- Children: connecting a list of children replaces them; children left out are **deleted** with everything under them.

Some changes are not supported in place and give a clear error: changing the units or contexts, changing an object's class or moving an object to another parent.

## Writing another schema

**Write IFC** writes a read model in its own schema. If you choose another **Schema**, the model is rebuilt as a new file from what IfcHopper reads, with a warning that data IfcHopper does not model is not carried over.
