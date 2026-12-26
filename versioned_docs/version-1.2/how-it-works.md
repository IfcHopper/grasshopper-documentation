---
sidebar_position: 4
title: How it works
sidebar_label: How it works
---

The rules IfcHopper follows, for when you want to know why a model came out the way it did. The full technical description is in the [code repository](https://github.com/IfcHopper/grasshopper-code/blob/main/docs/DEVELOPMENT.md#data-flow).

## Compact component parameters

New creation, Modify and Deconstruct components with secondary metadata start compact. The bottom arrow shows all advanced parameters; the top arrow collapses unused inputs and outputs, including rows revealed individually with a plus button. Plus reveals the next hidden row at that gap, and minus hides an unused row.

A side (inputs or outputs) does not collapse when it has four parameters or fewer, or when collapsing would hide only one or two rows. **Material**, **Modify Material**, **Deconstruct Model**, **Deconstruct Units**, **Deconstruct Context**, **Deconstruct Classification**, **Deconstruct Pset** and **Deconstruct Material** therefore keep their standard layout, as does the output of **Georeference**.

Connected parameters and inputs with persistent values remain visible. Hiding an unused input or output clears its flatten/graft, reverse and simplify settings. Connected parameters keep their settings; undo restores hidden rows and cleared controls. Setting a tree control alone does not keep an unused input visible.

The saved definition retains the layout choices. Older definitions without these options open expanded. Samples show advanced parameters for discoverability. Buttons and capsule borders remain visible over high-zoom detail panels, including Sunglasses rich capsules.

## The model

IfcHopper has its own model of an IFC file: a project with a tree of sites, facilities (building, bridge, road, railway, marine facility, generic facility), storeys, facility parts, spaces and elements. Components build or edit this model; the file is only written by **Write IFC**.

The tree follows the IFC rules on what may contain what (e.g. a project holds sites or facilities, a building holds storeys, a road holds road parts or generic facility parts). A child its parent does not accept gives an error. Spatial children are written with `IfcRelAggregates`, elements in a spatial object with `IfcRelContainedInSpatialStructure`, and an element's parts with `IfcRelAggregates`.

## Units

- Inputs and outputs are in the **Rhino document units**.
- Files are written in the project **Units** (Units component); by default the Rhino length unit with m², m³ and radians.
- Files in other units are converted when read. Read IFC shows a remark when the file units differ from Rhino's and can match the Rhino units to the file.
- Property and quantity values that are lengths, areas or volumes follow the document units; other measures are in SI units (e.g. weights in kg).

## Placements

Sites, facilities, parts, spaces, objects and openings take an optional world **Placement** plane; empty means the placement of the parent. IfcHopper writes IFC local placements relative to the parent and gives world planes back when reading. Storeys are placed at their **Elevation**.

Objects placed on a grid, or along a curve with transitions other than clothoids and polynomial curves, have no placement in the model. **Read IFC** warns about them, and a file with them cannot be moved or converted to another IFC version.

## GlobalIds

Every object has a GlobalId. Create components take one, or derive a stable one from the component and the data, so writing again keeps the same ids. Objects read from a file keep theirs; edits are matched to the file by GlobalId. A GlobalId used twice in a model is an error.

## Reading

Files are read lazily: the project first, then every object the first time a component asks for it. Entities IfcHopper does not model are kept in the file when it is written back.

**Read IFC** warns when products are omitted from the IfcHopper model, listing each IFC class and its count. Unsupported classes and products outside the supported project hierarchy are unavailable for preview, search and export to another schema. Invalid instances of abstract product classes, such as `IfcStructuralMember`, receive a separate warning: correct their classification to an appropriate concrete class in the authoring application and re-export. These warnings do not repair or fully validate the file. Structural analysis object import is planned for a later release.

## Editing in place

Modify components output edited copies (same GlobalId); **Apply Edits** puts them back into a read model. Writing a read model applies only the differences to a fresh copy of the source file:

- changed names, descriptions, types, placements, elevations, geometry, colours, property sets, materials, types and classifications are updated;
- new children are created;
- children left out of a connected list are deleted, with everything under them;
- lists that were never read stay as they are.

Not supported in place: changing units or contexts, changing an object's class, moving an object to another parent.

## Schemas

**Write IFC** writes IFC4X3_ADD2 (default), IFC4 or IFC2X3. What a schema cannot hold is downgraded and listed as a warning on the component, for example:

- IFC 4.3 facilities and facility parts become `IfcBuilding` and `IfcBuildingStorey` in IFC4 and IFC2X3, with the original class in ObjectType;
- element classes the schema lacks become `IfcBuildingElementProxy`;
- IFC2X3 gets faceted Breps for meshes, the georeference as property sets, and no material descriptions or categories; solids it lacks (tapered solids, advanced Breps, fixed reference sweeps) are written as the nearest equivalent or faceted.

## Geometry

The body of an object is a list of items: meshes, IfcHopper solids and Breps, which can be mixed.

- **Solids** come from the components of the **Geometry** panel. A Profile (any IFC profile type, or your own curves) is extruded, revolved or swept along a curve or an alignment. Swept disks, CSG primitives (block, pyramid, cone, cylinder, sphere), booleans and half-space clippings complete the set. Each component gives the IfcHopper Solid, written as the IFC solid, and its Rhino Brep for everything else. Lengths are in document units.
- **Breps**, extrusions and surfaces from Rhino are written as advanced Breps (`IfcAdvancedBrep`; open ones as surface models). Meshes are written as `IfcPolygonalFaceSet`; SubDs are faceted.
- **Read** back as they were written: solids with their profile and values, advanced Breps as Rhino Breps, face sets and faceted Breps as meshes. Deconstruct Solid gives the values of any solid. What cannot be read is reported as skipped.
- **Axis and Footprint** curves on Object are written as the Axis and FootPrint representations, and every object with a body gets a bounding **Box**.
- **Meshes Only** on Write IFC writes every body faceted, for viewers that read solids badly.
- Each item can have a **colour** (with transparency); items without one show the colour of the element's material.
- Openings are subtracted from their host for preview, bake and Deconstruct Object, which gives the cut body; the file keeps the body uncut, as IFC does.
- Definitions saved with 1.1 keep their Object, Opening, Element Type and Deconstruct components, which still facet everything into meshes. Grasshopper's **Upgrade Components...** replaces them with the 1.2 versions.

## Types and blocks

An **Element Type** holds geometry, a material and property sets shared by its objects, like a Rhino block definition. An object without its own geometry is an instance of its type; a Rhino block instance used as geometry makes the object an instance of the block's type. Instances bake back as block instances. Editing a type in place changes it for every object of that type.

## Property sets, materials and classifications

- **Property and quantity sets** are on every object; an object shows the sets of its type unless it has its own with the same name. The **Pset** and **Qto** components take value types from the standard IFC 4.3 sets and warn about properties the standard set does not have.
- **Materials** are single materials, layer sets or constituent sets, with colours and property sets; an object without its own material shows its type's.
- **Classifications** are references (system, edition, code, name) on objects and types.

## Alignments

In IFC4X3 files, alignments are part of the project, next to the spatial tree, and not elements. Each one has a horizontal, a vertical and a cant layout of segments, and referents for its stations. Objects placed along an alignment keep a link to it (`IfcLinearPlacement`): they move with it when it is edited or moved. IFC4 and IFC2X3 have no alignments; there, objects along one are written at a fixed position. See [Work with alignments](getting-started/alignments).

## What is not supported yet

The list of IFC 4.3 concepts IfcHopper does not cover yet (e.g. groups and systems, presentation layers) and the plan for them are in the [code repository](https://github.com/IfcHopper/grasshopper-code#ifc-43-coverage).
