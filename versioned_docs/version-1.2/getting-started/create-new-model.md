---
sidebar_position: 2
title: Create a new model
sidebar_label: Create a new model
---

This guide builds a small IFC model one step at a time: a project, a site, a building with two storeys, and one object with a colour, a property set and a quantity set. After each step you write the file and look at what was added.

Download the finished [definition](pathname:///files/getting-started-create.gh) and the [IFC file](pathname:///files/getting-started.ifc) it writes. If IFC is new to you, buildingSMART's [IFC 4.3 documentation](https://standards.buildingsmart.org/IFC/RELEASE/IFC4_3/) explains the concepts used here.

## How a model is built

In IfcHopper you build the model from the bottom up, like the IFC spatial structure:

**objects** → **storey** → **building** → **site** → **project** → **model** → **file**

Each component outputs an IfcHopper object that you connect to the component above it. Nothing is written until **Write IFC** writes the model; until then the components only hold data, so you can change anything and see the result at once.

The guide adds the components from right to left, starting from the file. Inputs you leave empty take defaults: names (`Hopper Project`, `Hopper Site`…), placements (the parent's), units (the Rhino document's) and GlobalIds. The screenshots use a Rhino document in metres.

:::note
Each step shows the whole file written at that step, with the new lines highlighted and the geometry shortened with `[...]`. The `#` step numbers are given again at each write, so they move as you add things. GlobalIds are derived from the component and the data, so writing again keeps the same ids; yours differ from the ones shown here.
:::

## 1. Project, model and file

Place a **Project**, connect it to a **Model** and the model to **Write IFC**. Give Write IFC a file **Name** (`Getting started.ifc`) and set **Write** to true with a Boolean Toggle. **Directory** empty writes to an `IfcHopper` folder in your user folder; the **Path** output gives the full path.

![Project, Model and Write IFC](/img/getting-started/create-1-project.png)

The file holds the project, its units (from the Rhino document) and a 3D `Model` representation context. **Schema** chooses IFC4X3_ADD2 (the default), IFC4 or IFC2X3.

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:29', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
ENDSEC;
END-ISO-10303-21;
```

## 2. Site

Connect a **Site** to the **Sites** input of the project.

![Site connected to the project](/img/getting-started/create-2-site.png)

The site is placed in the project with an `IfcRelAggregates` relationship.

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:29', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#10=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#11,$,$,.ELEMENT.,$,$,$,$,$);
#11=IFCLOCALPLACEMENT($,#12);
#12=IFCAXIS2PLACEMENT3D(#13,$,$);
#13=IFCCARTESIANPOINT((0.,0.,0.));
#14=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#10));
// highlight-end
ENDSEC;
END-ISO-10303-21;
```

:::info
In an IFC file, relationships are entities of their own that point to the related entities, instead of nesting one inside the other as in XML or JSON. They are harder to read, but any entity can be related to any other, and the order of the lines does not matter.
:::

## 3. Context

A project always has a 3D `Model` context, so you only need a **Context** component to choose its subcontexts (or a 2D `Plan` context). Here **Identifiers** `Body` and `Axis` add two subcontexts. Connect the context to the **Contexts** input of the project; the arrow at the bottom of the project shows the inputs it hides.

![Context with Body and Axis subcontexts](/img/getting-started/create-3-context.png)

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:29', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
// highlight-end
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

Without a Context component, the `Body` subcontext is added when the first object with geometry is written.

## 4. Building

Connect a **Building** to the **Facilities** input of the site. Roads, bridges, railways and marine facilities go to the same input.

![Building connected to the site](/img/getting-started/create-4-building.png)

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:29', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
#20=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
// highlight-end
#21=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

## 5. Storeys

Add two **Storey** components and connect both to the **Storeys** input of the building. Name them with Panels, and give the second one an **Elevation** of `3` (in document units).

![Two storeys connected to the building](/img/getting-started/create-5-storeys.png)

Both storeys are aggregated by the building in one relationship.

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:29', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#20=IFCBUILDINGSTOREY('15w8iNwtPV29XiahLVQOVa',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#21=IFCLOCALPLACEMENT(#17,#22);
#22=IFCAXIS2PLACEMENT3D(#23,$,$);
#23=IFCCARTESIANPOINT((0.,0.,0.));
#24=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Hopper Storey 2',$,$,#25,$,$,.ELEMENT.,3.);
#25=IFCLOCALPLACEMENT(#17,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,3.));
#28=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#24));
// highlight-end
#29=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#30=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

A child its parent does not accept in IFC (e.g. a storey directly in a site) gives an error on the component.

## 6. Object

Make some geometry (here a **Center Box**) and connect it to the **Geometry** input of an **Object**. Connect the object to the **Elements** input of the first storey.

![Object in the first storey](/img/getting-started/create-6-object.png)

**Class** is `IfcBuildingElementProxy` when empty. Set any instantiable IFC element class, e.g. `IfcWall` or `IfcSlab`, and its predefined **Type**, e.g. `SOLIDWALL`; an error lists what is wrong when they do not exist. Meshes are written as meshes and Breps, extrusions and surfaces as advanced Breps; SubDs are faceted. For IFC solids such as extrusions, use the components of the Geometry panel.

The box is an `IfcAdvancedBrep`: a closed shell of six faces on planes, each bounded by a loop of edges between vertices (one of each is shown). A second representation, `Box`, gives its bounding box (`IfcBoundingBox`, in a `Box` subcontext added for it), for software that needs only the extent.

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:30', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
#20=IFCBUILDINGSTOREY('15w8iNwtPV29XiahLVQOVa',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#21=IFCLOCALPLACEMENT(#17,#22);
#22=IFCAXIS2PLACEMENT3D(#23,$,$);
#23=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object',$,$,#25,#167,$,$);
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
#28=IFCVERTEXPOINT(#29);
#29=IFCCARTESIANPOINT((1.,1.,-1.));
[...]
#44=IFCEDGECURVE(#28,#30,#45,.T.);
#45=IFCPOLYLINE((#46,#47));
#46=IFCCARTESIANPOINT((1.,1.,-1.));
#47=IFCCARTESIANPOINT((-1.,1.,-1.));
[...]
#92=IFCADVANCEDFACE((#103),#97,.T.);
#93=IFCAXIS2PLACEMENT3D(#94,#95,#96);
#94=IFCCARTESIANPOINT((0.,1.,0.));
#95=IFCDIRECTION((0.,1.,-0.));
#96=IFCDIRECTION((-1.,0.,0.));
#97=IFCPLANE(#93);
#98=IFCEDGELOOP((#99,#100,#101,#102));
#99=IFCORIENTEDEDGE(*,*,#44,.T.);
#100=IFCORIENTEDEDGE(*,*,#48,.T.);
#101=IFCORIENTEDEDGE(*,*,#52,.F.);
#102=IFCORIENTEDEDGE(*,*,#56,.F.);
#103=IFCFACEOUTERBOUND(#98,.T.);
[...]
#160=IFCADVANCEDBREP(#161);
#161=IFCCLOSEDSHELL((#92,#104,#116,#128,#140,#150));
#162=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#160));
#163=IFCBOUNDINGBOX(#164,2.,2.,2.);
#164=IFCCARTESIANPOINT((-1.,-1.,-1.));
#165=IFCSHAPEREPRESENTATION(#166,'Box','BoundingBox',(#163));
#166=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#167=IFCPRODUCTDEFINITIONSHAPE($,$,(#162,#165));
#168=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
// highlight-end
#169=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Hopper Storey 2',$,$,#170,$,$,.ELEMENT.,3.);
#170=IFCLOCALPLACEMENT(#17,#171);
#171=IFCAXIS2PLACEMENT3D(#172,$,$);
#172=IFCCARTESIANPOINT((0.,0.,3.));
#173=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#169));
#174=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#175=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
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
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:30', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
#20=IFCBUILDINGSTOREY('15w8iNwtPV29XiahLVQOVa',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#21=IFCLOCALPLACEMENT(#17,#22);
#22=IFCAXIS2PLACEMENT3D(#23,$,$);
#23=IFCCARTESIANPOINT((0.,0.,0.));
#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object',$,$,#25,#171,$,$);
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
#28=IFCVERTEXPOINT(#29);
#29=IFCCARTESIANPOINT((1.,1.,-1.));
[...]
#44=IFCEDGECURVE(#28,#30,#45,.T.);
#45=IFCPOLYLINE((#46,#47));
#46=IFCCARTESIANPOINT((1.,1.,-1.));
#47=IFCCARTESIANPOINT((-1.,1.,-1.));
[...]
#92=IFCADVANCEDFACE((#103),#97,.T.);
#93=IFCAXIS2PLACEMENT3D(#94,#95,#96);
#94=IFCCARTESIANPOINT((0.,1.,0.));
#95=IFCDIRECTION((0.,1.,-0.));
#96=IFCDIRECTION((-1.,0.,0.));
#97=IFCPLANE(#93);
#98=IFCEDGELOOP((#99,#100,#101,#102));
#99=IFCORIENTEDEDGE(*,*,#44,.T.);
#100=IFCORIENTEDEDGE(*,*,#48,.T.);
#101=IFCORIENTEDEDGE(*,*,#52,.F.);
#102=IFCORIENTEDEDGE(*,*,#56,.F.);
#103=IFCFACEOUTERBOUND(#98,.T.);
[...]
#160=IFCADVANCEDBREP(#161);
#161=IFCCLOSEDSHELL((#92,#104,#116,#128,#140,#150));
// highlight-start
#162=IFCSTYLEDITEM(#160,(#165),$);
#163=IFCSURFACESTYLESHADING(#164,$);
#164=IFCCOLOURRGB($,0.49019607843137253,0.788235294117647,0.18823529411764706);
#165=IFCSURFACESTYLE('RGB(125, 201, 48)',.BOTH.,(#163));
// highlight-end
#166=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#160));
#167=IFCBOUNDINGBOX(#168,2.,2.,2.);
#168=IFCCARTESIANPOINT((-1.,-1.,-1.));
#169=IFCSHAPEREPRESENTATION(#170,'Box','BoundingBox',(#167));
#170=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#171=IFCPRODUCTDEFINITIONSHAPE($,$,(#166,#169));
#172=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
#173=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Hopper Storey 2',$,$,#174,$,$,.ELEMENT.,3.);
#174=IFCLOCALPLACEMENT(#17,#175);
#175=IFCAXIS2PLACEMENT3D(#176,$,$);
#176=IFCCARTESIANPOINT((0.,0.,3.));
#177=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#173));
#178=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#179=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

## 8. Property set

A property set (Pset) is a named list of properties: name and value pairs. Give a **Pset** component a **Name**, the property **Names** and one **Value** per name, and connect it to the **Property Sets** input of the object.

![Property set on the object](/img/getting-started/create-8-pset.png)

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:30', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
#20=IFCBUILDINGSTOREY('15w8iNwtPV29XiahLVQOVa',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#21=IFCLOCALPLACEMENT(#17,#22);
#22=IFCAXIS2PLACEMENT3D(#23,$,$);
#23=IFCCARTESIANPOINT((0.,0.,0.));
#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object',$,$,#25,#171,$,$);
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
#28=IFCVERTEXPOINT(#29);
#29=IFCCARTESIANPOINT((1.,1.,-1.));
[...]
#44=IFCEDGECURVE(#28,#30,#45,.T.);
#45=IFCPOLYLINE((#46,#47));
#46=IFCCARTESIANPOINT((1.,1.,-1.));
#47=IFCCARTESIANPOINT((-1.,1.,-1.));
[...]
#92=IFCADVANCEDFACE((#103),#97,.T.);
#93=IFCAXIS2PLACEMENT3D(#94,#95,#96);
#94=IFCCARTESIANPOINT((0.,1.,0.));
#95=IFCDIRECTION((0.,1.,-0.));
#96=IFCDIRECTION((-1.,0.,0.));
#97=IFCPLANE(#93);
#98=IFCEDGELOOP((#99,#100,#101,#102));
#99=IFCORIENTEDEDGE(*,*,#44,.T.);
#100=IFCORIENTEDEDGE(*,*,#48,.T.);
#101=IFCORIENTEDEDGE(*,*,#52,.F.);
#102=IFCORIENTEDEDGE(*,*,#56,.F.);
#103=IFCFACEOUTERBOUND(#98,.T.);
[...]
#160=IFCADVANCEDBREP(#161);
#161=IFCCLOSEDSHELL((#92,#104,#116,#128,#140,#150));
#162=IFCSTYLEDITEM(#160,(#165),$);
#163=IFCSURFACESTYLESHADING(#164,$);
#164=IFCCOLOURRGB($,0.49019607843137253,0.788235294117647,0.18823529411764706);
#165=IFCSURFACESTYLE('RGB(125, 201, 48)',.BOTH.,(#163));
#166=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#160));
#167=IFCBOUNDINGBOX(#168,2.,2.,2.);
#168=IFCCARTESIANPOINT((-1.,-1.,-1.));
#169=IFCSHAPEREPRESENTATION(#170,'Box','BoundingBox',(#167));
#170=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#171=IFCPRODUCTDEFINITIONSHAPE($,$,(#166,#169));
// highlight-start
#172=IFCPROPERTYSET('30yGdy8U9U$Q8xc9uyYjjM',$,'Hopper Pset',$,(#173,#174));
#173=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
#174=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('Hopper'),$);
#175=IFCRELDEFINESBYPROPERTIES('06GqvoF$jNPOmcgMLSwuhM',$,$,$,(#24),#172);
// highlight-end
#176=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
#177=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Hopper Storey 2',$,$,#178,$,$,.ELEMENT.,3.);
#178=IFCLOCALPLACEMENT(#17,#179);
#179=IFCAXIS2PLACEMENT3D(#180,$,$);
#180=IFCCARTESIANPOINT((0.,0.,3.));
#181=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#177));
#182=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#183=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

For standard sets such as `Pset_WallCommon`, the value types come from the IFC specification. For your own sets they follow the value (`IfcBoolean`, `IfcInteger`, `IfcReal` or `IfcLabel`) unless you set **Types**, e.g. `IfcLengthMeasure`.

## 9. Quantity set

A quantity set (Qto) is a list of measured quantities. Here the **Area** component measures the box, and **Kinds** `Area` writes the value as an area. Connect the **Qto** to the same **Property Sets** input.

![Quantity set on the object](/img/getting-started/create-9-qto.png)

Lengths, areas and volumes are given in document units and written in the file units.

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started.ifc', '2026-12-23T10:59:30', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
FILE_SCHEMA (('IFC4X3_ADD2'));
ENDSEC;
DATA;
#1=IFCPROJECT('3TefHq1xfQYBZFKFX_MCmo',$,'Hopper Project',$,$,$,$,(#7),#2);
#2=IFCUNITASSIGNMENT((#3,#4,#5,#6));
#3=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
#4=IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.);
#5=IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.);
#6=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#7=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#8,$);
#8=IFCAXIS2PLACEMENT3D(#9,$,$);
#9=IFCCARTESIANPOINT((0.,0.,0.));
#10=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#11=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Axis','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#12=IFCSITE('3ekU8UiozSgx3SFwfPuhqw',$,'Hopper Site',$,$,#13,$,$,.ELEMENT.,$,$,$,$,$);
#13=IFCLOCALPLACEMENT($,#14);
#14=IFCAXIS2PLACEMENT3D(#15,$,$);
#15=IFCCARTESIANPOINT((0.,0.,0.));
#16=IFCBUILDING('0suQY4KULIYBw$Alw3DzPf',$,'Hopper Building',$,$,#17,$,$,.ELEMENT.,$,$,$);
#17=IFCLOCALPLACEMENT(#13,#18);
#18=IFCAXIS2PLACEMENT3D(#19,$,$);
#19=IFCCARTESIANPOINT((0.,0.,0.));
#20=IFCBUILDINGSTOREY('15w8iNwtPV29XiahLVQOVa',$,'Hopper Storey 1',$,$,#21,$,$,.ELEMENT.,0.);
#21=IFCLOCALPLACEMENT(#17,#22);
#22=IFCAXIS2PLACEMENT3D(#23,$,$);
#23=IFCCARTESIANPOINT((0.,0.,0.));
#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object',$,$,#25,#171,$,$);
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
#28=IFCVERTEXPOINT(#29);
#29=IFCCARTESIANPOINT((1.,1.,-1.));
[...]
#44=IFCEDGECURVE(#28,#30,#45,.T.);
#45=IFCPOLYLINE((#46,#47));
#46=IFCCARTESIANPOINT((1.,1.,-1.));
#47=IFCCARTESIANPOINT((-1.,1.,-1.));
[...]
#92=IFCADVANCEDFACE((#103),#97,.T.);
#93=IFCAXIS2PLACEMENT3D(#94,#95,#96);
#94=IFCCARTESIANPOINT((0.,1.,0.));
#95=IFCDIRECTION((0.,1.,-0.));
#96=IFCDIRECTION((-1.,0.,0.));
#97=IFCPLANE(#93);
#98=IFCEDGELOOP((#99,#100,#101,#102));
#99=IFCORIENTEDEDGE(*,*,#44,.T.);
#100=IFCORIENTEDEDGE(*,*,#48,.T.);
#101=IFCORIENTEDEDGE(*,*,#52,.F.);
#102=IFCORIENTEDEDGE(*,*,#56,.F.);
#103=IFCFACEOUTERBOUND(#98,.T.);
[...]
#160=IFCADVANCEDBREP(#161);
#161=IFCCLOSEDSHELL((#92,#104,#116,#128,#140,#150));
#162=IFCSTYLEDITEM(#160,(#165),$);
#163=IFCSURFACESTYLESHADING(#164,$);
#164=IFCCOLOURRGB($,0.49019607843137253,0.788235294117647,0.18823529411764706);
#165=IFCSURFACESTYLE('RGB(125, 201, 48)',.BOTH.,(#163));
#166=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#160));
#167=IFCBOUNDINGBOX(#168,2.,2.,2.);
#168=IFCCARTESIANPOINT((-1.,-1.,-1.));
#169=IFCSHAPEREPRESENTATION(#170,'Box','BoundingBox',(#167));
#170=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
#171=IFCPRODUCTDEFINITIONSHAPE($,$,(#166,#169));
#172=IFCPROPERTYSET('30yGdy8U9U$Q8xc9uyYjjM',$,'Hopper Pset',$,(#173,#174));
#173=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
#174=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('Hopper'),$);
#175=IFCRELDEFINESBYPROPERTIES('06GqvoF$jNPOmcgMLSwuhM',$,$,$,(#24),#172);
// highlight-start
#176=IFCELEMENTQUANTITY('2yY6y87SXVXf1Cfm42VhM4',$,'Hopper Qto',$,$,(#177));
#177=IFCQUANTITYAREA('Surface',$,$,24.,$);
#178=IFCRELDEFINESBYPROPERTIES('3LLAuEtVDL2P6FvGrHiulk',$,$,$,(#24),#176);
// highlight-end
#179=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
#180=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Hopper Storey 2',$,$,#181,$,$,.ELEMENT.,3.);
#181=IFCLOCALPLACEMENT(#17,#182);
#182=IFCAXIS2PLACEMENT3D(#183,$,$);
#183=IFCCARTESIANPOINT((0.,0.,3.));
#184=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#180));
#185=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#186=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
ENDSEC;
END-ISO-10303-21;
```

Open the file in any IFC viewer to see the result, or in a text editor to read it line by line.

## Next steps

- Add materials with **Material**, classifications with **Classification**: samples 08 to 10 on the [samples](../samples) page.
- Use types and Rhino blocks for repeated objects: sample 07.
- Build infrastructure with **Road**, **Bridge**, **Railway** and their parts: sample 04.
- [Read an existing model](read-existing-model).
