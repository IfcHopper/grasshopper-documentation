---
sidebar_position: 5
title: Samples
sidebar_label: Samples
---

Grasshopper definitions, one per workflow, with the IFC files they write.

**[Download the samples (zip)](pathname:///files/ifchopper-samples-1.1.0.zip)**

Unzip them anywhere and open the definitions in Rhino 8 or 9 with IfcHopper installed. Each one explains its steps in groups on the canvas. Geometry is built in Grasshopper and sizes are in metres: the Rhino document units are respected, but the samples are easiest to follow in a metre document.

| Sample | Shows |
| --- | --- |
| 01 First building | The minimum model: objects in a storey, a building, a site and a project, written to an IFC file. |
| 02 Read and explore | Read IFC Header, Read IFC, then the Deconstruct components down to the objects; preview and bake. |
| 03 Units, contexts and georeference | A millimetre file with subcontexts, true north and a map conversion, read back. |
| 04 Infrastructure | Road, bridge, railway and marine facility with typed facility parts (nested) and their elements. |
| 05 Spaces | Spaces in a storey and on the site, a partial space, furniture in a space, Pset_SpaceCommon. |
| 06 Geometry and colour | Brep, mesh and extrusion geometry, colours with transparency, an element assembly, Colour Preview. |
| 07 Types and blocks | Element types from Grasshopper geometry and from a Rhino block, placed by objects. Open `07 Types and blocks.3dm` first. |
| 08 Materials | Materials with a property set, a layer set and a constituent set; an object showing its type's material. |
| 09 Property and quantity sets | Standard and custom property sets, a quantity set, deconstructing them, replacing and deleting sets on Modify Object. |
| 10 Classification | Classification references on an object and its type, inheritance, and replacing or removing them by system. |
| 11 Openings | A wall with a door opening, a window opening and a recess, filled by a door and a window; the wall shows cut. |
| 12 Tags and attributes | Tags and class attributes of doors, windows and a window type. |
| 13 Edit in place | Read sample 01's file, find a wall and the storey, modify them, apply the edits and write: only the edits change. |
| 14 Schema export | One model written as IFC4X3_ADD2, IFC4 and IFC2X3, with the downgrade warnings. |
| 15 Find and summarise | Model Info (classes, counts, tree) and Find Objects by class inclusion/exclusion, name regex, openings and property filters. |
| 16 Move model near origin | Translate a survey model in X/Y while preserving projected map positions through its georeference. |
| 17 Class colours | Native Custom Preview with stable class colours, exact overrides and a wildcard fallback. |
| 18 Alignment | A railway alignment from lists (clothoids, parabola, cant, stations every 100 m) with sleepers and signals placed along it, its plan, profile and 3D views, and a road alignment from Rhino curves. |
| 19 Alignment from Vertices | A road set out in the order a designer works: straights between vertices with a radius and clothoids at each, the plan draped over a terrain mesh for the existing ground, then gradients between vertical vertices with a parabola at each; the long section over the ground. |
| 20 Parametric geometry | A pavilion built from IFC solids: extruded columns, I-section beams and a roof slab, a back wall cut by a cylinder and a garden wall clipped by a half space, a revolved planter, a bench swept along an arc, a handrail as a swept disk and a kerb along an alignment; walls with an Axis and the roof with a Footprint. Written twice, with solids and with Meshes Only. Not in the 1.1.0 download. |

Samples that write a file write it to the `ifc` folder next to the definition. The **Write** toggle is saved off: set it to true to write. The `ifc` folder already holds the files the samples write, so samples 02, 13 and 15 have a file to read.
