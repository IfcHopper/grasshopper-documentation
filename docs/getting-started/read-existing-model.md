---
sidebar_position: 3
title: Read an existing model
sidebar_label: Read an existing model
---

This guide reads an IFC file, shows its geometry with the colours of the file and finds objects in it. The model shown is the Schependomlaan apartment building, an IFC2X3 file exported from ArchiCAD, available [here](https://github.com/jakob-beetz/DataSetSchependomlaan/). Samples **02 Read and explore** and **15 Find and summarise** on the [samples](../samples) page do the same on the file written by sample 01.

## 1. Read the file

- **Read IFC Header** takes a **Path** and gives the file header without reading the model: schema, author, organisation, the application that wrote it.
- **Read IFC** takes the same **Path** and outputs the **Model**. IFC2X3, IFC4 and IFC4X3 files are supported.
- **Model Info** gives an overview of the model: schema, units, the number of objects per class and the spatial tree as text.

A relative path is taken from the folder of the saved definition.

![Read IFC Header, Read IFC and Model Info](/img/getting-started/read-1-model.png)

Reading is lazy: only the project is read at first, and every object is read the first time a component asks for it. Large files open quickly, and you only wait for what you explore. When the file changes on disk, it is read again.

Read IFC reports what it cannot bring into the model. Here a warning says that 14 `IfcVirtualElement` products were left out, because their class or place in the project hierarchy is not supported.

:::tip[Units]
IfcHopper converts the file units to the Rhino document units. When they differ, Read IFC shows a remark (here the file is in millimetres and Rhino in metres); its context menu offers **Match Rhino units to file**.
:::

## 2. Show the geometry

**Find Objects** searches the model. With **Classes** `IfcBuiltElement` it finds every built element (walls, slabs, roofs, windows…) and leaves out spaces and openings. **Deconstruct Object** gives the **Geometry** of each element (meshes in world coordinates, with openings cut) and its **Colour**. Connect both to a **Custom Preview** to see the model with the colours of the file.

![Find Objects and Deconstruct Object to Custom Preview](/img/getting-started/read-2-geometry.png)

:::note
Element outputs preview their geometry in the default Grasshopper colour. Hide the preview of Find Objects and Deconstruct Object (right-click > **Preview**, darker on the canvas) so that only Custom Preview shows.
:::

:::tip Colour Preview

To only look at the model in its colours, connect **Find Objects** Elements (or **Deconstruct Model** Project) to **Colour Preview** (Utilities, since 1.0.2) and hide the other previews. It needs no Deconstruct Object and copies no geometry.
:::

![The built elements with the colours of the file](/img/getting-started/read-2-geometry-view.png)

Instead of naming the classes to include, you can name the ones to leave out with `!`, e.g. `!IfcOpeningElement` and `!IfcSpace`.

An element that its openings remove entirely gives no geometry. This model has many: small walls modelled in the window holes, each voided by the opening of its window. Deconstruct Object warns when an opening cannot be cut: that mesh is shown uncut.

## 3. Only some classes

Change **Classes** to `IfcWall`. Subclasses count too, so the 934 walls found include the `IfcWallStandardCase` ones; set **Exact Class** to true to find only `IfcWall`.

![Find Objects with Classes IfcWall](/img/getting-started/read-3-walls.png)

![The walls only](/img/getting-started/read-3-walls-view.png)

Element parameters also bake their geometry: a Brep for each solid and one mesh of the other geometry, grouped per element (or one block instance per element of a type), named after the element, with its IFC class and GlobalId as user text. **Bake as meshes** in the parameter menu bakes one mesh per element instead.

## 4. Walk the spatial tree

Deconstruct the model step by step:

- **Deconstruct Model** → the **Project** (plus the header author, organisation and the source file).
- **Deconstruct Project** → **Sites** and **Facilities**, contexts, units, georeference, property sets.
- **Deconstruct Site**, **Deconstruct Facility**, **Deconstruct Storey**, **Deconstruct Facility Part**, **Deconstruct Space** → their children and **Elements**.
- **Deconstruct Object** → class, type, geometry, colour, parts, openings, material, property sets, classifications, element type and placement.

![Deconstruct Model, Project, Site and Facility](/img/getting-started/read-4-tree-rc.1.png)

Here the project `10 Appartementen Schependomlaan` has one site, with GlobalId `20FpTZCqJy2vhVJYtjuIce`, and one building with six storeys.

## 5. Find objects

You don't have to walk the tree by hand. **Find Objects** searches the model, or below any object connected to **Model**, by:

- **Classes**: IFC classes to include, or to exclude with `!`. Subclasses count unless **Exact Class** is true.
- **Name**: a case-insensitive regular expression. `wall` matches anywhere in the name, `^Wall` only at the start; use `.*` where you would write `*`.
- **GlobalIds**: one or more GlobalIds.
- **Properties**: filters that must all match, such as `Pset_WallCommon.IsExternal = true` or `Qto_WallBaseQuantities.Length > 5` (lengths in document units).

It outputs the **Objects** found, the **Elements** among them, their **Parents**, their **Paths** in the tree and their **Classes**.

![Find Objects by GlobalId, and by class and property](/img/getting-started/read-5-find.png)

The GlobalId finds the site; its path is the project. The class and property filters find the 647 external walls.

## Next steps

Everything you read can be edited and written back to the same file: [Edit an existing model](edit-existing-model).
