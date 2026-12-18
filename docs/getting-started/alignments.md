---
sidebar_position: 6
title: Work with alignments
sidebar_label: Work with alignments
---

This guide creates a railway alignment, places objects along it, draws it in plan, profile and 3D, and edits the alignment of an existing file. Alignments are an IFC 4.3 concept: they are read from and written to IFC4X3 files only. Sample **18 Alignment** on the [samples](../samples) page builds everything shown here. The components are in the **6 - Alignment** panel.

## 1. Build the layouts

An alignment is described by up to three layouts, each a list of segments. Lengths, radii and heights are in document units.

- **Horizontal Layout** is the line in plan. Give a Start plane and, per segment, a Type, a Length and the Start and End Radii (positive turning left, negative turning right, 0 when straight). Transitions are clothoid, cubic, Bloss, cosine or sine curves and need different start and end radii. Instead of the lists, a Rhino **Curve** of lines and arcs can be given; Rhino has no clothoids, so any other span is an error that names it.
- **Vertical Layout** gives the heights: a Start Height and, per segment, a Type, a Length measured in plan, gradients as ratios (0.02 for 2 %) and the radius of vertical arcs and parabolas. A distance/height curve in the world XY plane can be given instead.
- **Cant Layout** raises the rails, for railways: per segment the cant of the left and right rail at its start and end, and the Rail Head Distance (1.5 m for standard gauge).

Each segment starts where the one before ends. The components warn when a direction or gradient jumps, or when the heights and cant do not cover the whole horizontal layout.

## 2. Create the alignment

**Alignment** combines the layouts with a Name, a Type such as Railway or Road, and an optional **Start Station**. Its Curve output is the line in 3D, with the height of the track centre where there is cant; **Deconstruct Alignment** also gives its Plan Curve, length, layouts and referents.

**Referent** makes named points at a distance along the alignment, such as stations and landmarks, with an optional Station value. A Station on a referent starts a new stationing from there, which is how jumps in the stationing are written. Connect referents to the **Referents** input of Alignment.

Connect the alignment to the **Alignments** input, the last one, of **Project**. Write the model with **Write IFC** as an IFC4X3 file: IFC4 and IFC2X3 have no alignments, so they are left out there with a warning.

## 3. Place objects along it

**Linear Placement** places an object at a **Distance** along the alignment, measured on the horizontal curve from its start, not as a station value. **Lateral** and **Vertical** offsets move it to the left and up. Objects stay upright unless **Follow Cant** is set, which tilts them with the track, like sleepers.

Connect the result to the **Placement** input of Object, Site, Facility, Facility Part or Space. In an IFC4X3 file the object stays linked to the alignment: it is written as an `IfcLinearPlacement` with its position, and an `IfcRelPositions`. The alignment must be in the same project. In IFC4 and IFC2X3 files the object is written at a fixed position, with a warning.

To place many objects, give a list of distances: each one gives a placement. The **Distances** output of the views below gives the distances of the labelled stations.

## 4. Draw it

Three components draw an alignment in the viewport. They take an **Interval** between labelled stations and a **Text Size**; left empty, both are chosen to give about ten labels.

- **Alignment Plan View**: the line in plan, coloured by segment type (blue straights, red arcs, purple transitions), with station ticks, the type, radii and length of each segment, and the referents.
- **Alignment Profile View**: a long section on a **Plane**: distance along to the right, height up, with gradients, vertical curves with their tangents and PVI, and the referents. **Vertical Scale** exaggerates the heights.
- **Alignment 3D View**: the line with the profile as a transparent surface down to a datum, station posts and the referents.

Stations follow the referents, including jumps: `1+234.5` in metres, `12+34.5` in feet. **Bake** adds the drawing with its text to the Rhino document; each bake adds new objects.

## 5. Read and edit alignments in a file

**Read IFC** and **Deconstruct Project** give the alignments of a file in the last output, Alignments. **Deconstruct Layout** lists the segments of a layout, **Deconstruct Referent** the distance and station of a referent, and **Deconstruct Linear Placement** the alignment, distance and offsets of an object placed along one. All IFC transition curves are read, including Helmert curves and Viennese bends.

**Modify Alignment** changes the name, type, layouts, start station and referents of an alignment of the file. Connect it to **Apply Edits**, as for the other Modify components. When the file is written, the objects along the alignment move with it, with their geometry and parts, and keep their links. An alignment left out of the Alignments input of **Modify Project** is deleted, and the objects along it keep their position, with a warning.

**Move Model** moves files with alignments too: the objects along them stay linked.

## Limits

- Helmert curves, Viennese bends and vertical clothoids are read but cannot be created.
- Child alignments (several profiles on one horizontal layout) are read but cannot be created.
- Linear Placement takes a distance along the alignment, not a station value.
