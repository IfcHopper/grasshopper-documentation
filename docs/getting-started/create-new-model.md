---
sidebar_position: 2
title: Create a new model
sidebar_label: Create a new model
---

This guide builds a small IFC model one step at a time: a project, a site, a building with two storeys, and one object with a colour, a property set and a quantity set. After each step you write the file and look at what was added.

Download the finished [definition](pathname:///files/getting-started-create.gh) and the [IFC file](pathname:///files/getting-started.ifc) it writes. If IFC is new to you, the [IFC 4.3 documentation](https://ifc43-docs.standards.buildingsmart.org/) by buildingSMART explains the concepts used here.

## How a model is built

In IfcHopper you build the model from the bottom up, like the IFC spatial structure:

**objects** → **storey** → **building** → **site** → **project** → **model** → **file**

Each component outputs an IfcHopper object that you connect to the component above it. Nothing is written until **Write IFC** writes the model; until then the components only hold data, so you can change anything and see the result at once.

The guide adds the components from right to left, starting from the file. Inputs you leave empty take defaults: names (`Hopper Project`, `Hopper Site`…), placements (the parent's), units (the Rhino document's) and GlobalIds. The screenshots use a Rhino document in metres.

:::note
GlobalIds are derived from the component and the data, so writing again keeps the same ids. Your ids differ from the ones shown here, and so do the `#` step numbers once you add more.
:::

## 1. Project, model and file

Place a **Project**, connect it to a **Model** and the model to **Write IFC**. Give Write IFC a file **Name** (`Getting started.ifc`) and set **Write** to true with a Boolean Toggle. **Directory** empty writes to an `IfcHopper` folder in your user folder; the **Path** output gives the full path.

![Project, Model and Write IFC](/img/getting-started/create-1-project.png)

The file holds the project, its units (from the Rhino document) and a 3D `Model` representation context. **Schema** chooses IFC4X3_ADD2 (the default), IFC4 or IFC2X3.

```
FILE_SCHEMA (('IFC4X3_ADD2'));
...
DATA;
#1=IFCPROJECT('2CGhOYKIfRg9wqvFz$17Wj',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
ENDSEC;
```

## 2. Site

Connect a **Site** to the **Sites** input of the project.

![Site connected to the project](/img/getting-started/create-2-site.png)

The site is placed in the project with an `IfcRelAggregates` relationship.

```
// highlight-start
#10=IFCSITE('2U6ZSh3gvV_fYC4BquCRZX',$,'Hopper Site',$,$,#11,$,$,.ELEMENT.,$,$,$,$,$);
#14=IFCRELAGGREGATES('1iOf6GB6jVnw23HP75GLwz',$,$,$,#1,(#10));
// highlight-end
```

:::info
In an IFC file, relationships are entities of their own that point to the related entities, instead of nesting one inside the other as in XML or JSON. They are harder to read, but any entity can be related to any other, and the order of the lines does not matter.
:::

## 3. Context

A project always has a 3D `Model` context, so you only need a **Context** component to choose its subcontexts (or a 2D `Plan` context). Here **Identifiers** `Body` and `Axis` add two subcontexts. Connect the context to the **Contexts** input of the project; the arrow at the bottom of the project shows the inputs it hides.

![Context with Body and Axis subcontexts](/img/getting-started/create-3-context.png)

```
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
// highlight-start
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
// highlight-end
```

Without a Context component, the `Body` subcontext is added when the first object with geometry is written.

## 4. Building

Connect a **Building** to the **Facilities** input of the site. Roads, bridges, railways and marine facilities go to the same input.

![Building connected to the site](/img/getting-started/create-4-building.png)

```
// highlight-start
#16=IFCBUILDING('3uvIoekL5GOR$YiXIYrNan',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#20=IFCRELAGGREGATES('3Zm7ZnVn1JevBvbRIEBWGa',$,$,$,#12,(#16));
// highlight-end
```

## 5. Storeys

Add two **Storey** components and connect both to the **Storeys** input of the building. Name them with Panels, and give the second one an **Elevation** of `3` (in document units).

![Two storeys connected to the building](/img/getting-started/create-5-storeys.png)

Both storeys are aggregated by the building in one relationship.

```
// highlight-start
#20=IFCBUILDINGSTOREY('2srKAql7rJN81bw7M8pooI',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#24=IFCBUILDINGSTOREY('1hJb$9$gTOjw11oczmnRVg',$,'Hopper Storey 2',$,$,#25,$,$,.ELEMENT.,3.);
#28=IFCRELAGGREGATES('0EqKMznI9NkgSkZjJaxWGB',$,$,$,#16,(#20,#24));
// highlight-end
```

A child its parent does not accept in IFC (e.g. a storey directly in a site) gives an error on the component.

## 6. Object

Make some geometry (here a **Center Box**) and connect it to the **Geometry** input of an **Object**. Connect the object to the **Elements** input of the first storey.

![Object in the first storey](/img/getting-started/create-6-object.png)

**Class** is `IfcBuildingElementProxy` when empty. Set any instantiable IFC element class, e.g. `IfcWall` or `IfcSlab`, and its predefined **Type**, e.g. `SOLIDWALL`; an error lists what is wrong when they do not exist. Geometry is written as meshes: Breps, extrusions, surfaces and SubDs are faceted.

```
// highlight-start
#24=IFCBUILDINGELEMENTPROXY('0B7CrKRl1GuQwS0muD8Ilx',$,'Hopper Object',$,$,#25,#67,$,$);
#28=IFCCARTESIANPOINTLIST3D(((1.,1.,1.),(1.,1.,0.),[...],(-1.,-1.,-1.)),$);
#29=IFCPOLYGONALFACESET(#28,.T.,(#30,#31,[...],#65),$);
#30=IFCINDEXEDPOLYGONALFACE((2,3,10));
[...]
#66=IFCSHAPEREPRESENTATION(#10,'Body','Tessellation',(#29));
#67=IFCPRODUCTDEFINITIONSHAPE($,$,(#66));
#68=IFCRELCONTAINEDINSPATIALSTRUCTURE('15bsTquWDS$PpjmOypLoNJ',$,$,$,(#24),#20);
// highlight-end
```

The object is contained in the storey with `IfcRelContainedInSpatialStructure`, while the storeys, building and site are aggregated with `IfcRelAggregates`, as IFC requires.

:::note
An object does not need geometry: you may want one only to carry property and quantity sets.
:::

## 7. Colour

Connect a Colour Swatch to the **Colour** input of the object. The alpha channel sets transparency.

![Colour on the object](/img/getting-started/create-7-colour.png)

The colour is a surface style assigned to the geometry.

```
// highlight-start
#66=IFCSTYLEDITEM(#29,(#69),$);
#67=IFCSURFACESTYLESHADING(#68,$);
#68=IFCCOLOURRGB($,0.49019607843137253,0.788235294117647,0.18823529411764706);
#69=IFCSURFACESTYLE('RGB(125, 201, 48)',.BOTH.,(#67));
// highlight-end
```

## 8. Property set

A property set (Pset) is a named list of properties: name and value pairs. Give a **Pset** component a **Name**, the property **Names** and one **Value** per name, and connect it to the **Property Sets** input of the object.

![Property set on the object](/img/getting-started/create-8-pset.png)

```
// highlight-start
#72=IFCPROPERTYSET('3rDCukBlTKLe872jxyA9Dr',$,'Hopper Pset',$,(#73,#74));
#73=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
#74=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('Hopper'),$);
#75=IFCRELDEFINESBYPROPERTIES('02M5IzD2nUJvKnJ6LQXAbd',$,$,$,(#24),#72);
// highlight-end
```

For standard sets such as `Pset_WallCommon`, the value types come from the IFC specification. For your own sets they follow the value (`IfcBoolean`, `IfcInteger`, `IfcReal` or `IfcLabel`) unless you set **Types**, e.g. `IfcLengthMeasure`.

## 9. Quantity set

A quantity set (Qto) is a list of measured quantities. Here the **Area** component measures the box, and **Kinds** `Area` writes the value as an area. Connect the **Qto** to the same **Property Sets** input.

![Quantity set on the object](/img/getting-started/create-9-qto.png)

Lengths, areas and volumes are given in document units and written in the file units.

```
// highlight-start
#76=IFCELEMENTQUANTITY('1KP9a$pv1HJAVFUJv_XhFh',$,'Hopper Qto',$,$,(#77));
#77=IFCQUANTITYAREA('Surface',$,$,24.,$);
#78=IFCRELDEFINESBYPROPERTIES('3SDzSmRLbUbfBMsIhNoHz8',$,$,$,(#24),#76);
// highlight-end
```

Open the file in any IFC viewer to see the result, or in a text editor to read it line by line.

## Next steps

- Add materials with **Material**, classifications with **Classification**: samples 08 to 10 on the [samples](../samples) page.
- Use types and Rhino blocks for repeated objects: sample 07.
- Build infrastructure with **Road**, **Bridge**, **Railway** and their parts: sample 04.
- [Read an existing model](read-existing-model).
