---
sidebar_position: 5
title: Delete from a model
sidebar_label: Delete from a model
---

This guide deletes the object from the file written in [Create a new model](create-new-model) and writes the result. Like editing, deleting is done in place: everything else in the file stays as it was. Download the [definition](pathname:///files/getting-started-delete.gh).

There is no Delete component. An object belongs to its parent: a storey holds its elements, a building its storeys. To delete something, give its parent a new list of children without it. Children left out of the list are deleted, with everything under them.

![Find what to keep, give it to the storey, apply and write](/img/getting-started/delete-1-keep-list.png)

## 1. Read and find

- **Read IFC** reads `Getting started.ifc` (or the [downloaded file](pathname:///files/getting-started.ifc): change the **Path** to its name). The path is relative to the saved definition.
- **Find Objects** with **Classes** `IfcBuildingStorey` and **Name** `Storey 1` finds the storey that holds the object.

## 2. Find what to keep

A second **Find Objects** takes the storey as its **Model**: it then searches only below that storey. Its **Name** is `^(?!Hopper Object$)`, a regular expression that matches every name except `Hopper Object`. **Elements** gives the storey's elements without the one to delete.

To delete several objects, list them in the expression: `^(?!(Wall 1|Wall 2)$)`. You can also find the objects to keep any other way, as long as the list holds the elements the storey should keep.

Here the object is the only element of `Storey 1`, so the list is empty: Grasshopper draws the wire orange. An empty list is still a list: the storey keeps no elements. An unconnected input instead leaves the elements as they are.

## 3. Replace the children, apply and write

- **Modify Storey**: connect the storey to **Storey** and the elements to keep to **Elements**.
- **Apply Edits**: connect the **Model** read and the edited storey to **Edits**.
- **Write IFC**: write the result, here as `Getting started - deleted.ifc` next to the definition. **Write IFC** remarks what was deleted: `Deleted 1 IfcBuildingElementProxy, with what only they used.`

Here is the [original](create-new-model#9-quantity-set) with the deleted lines marked `-`. No other line changes:

```diff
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
-#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object',$,$,#25,#171,$,$);
-#25=IFCLOCALPLACEMENT(#21,#26);
-#26=IFCAXIS2PLACEMENT3D(#27,$,$);
-#27=IFCCARTESIANPOINT((0.,0.,0.));
-#28=IFCVERTEXPOINT(#29);
-#29=IFCCARTESIANPOINT((1.,1.,-1.));
-[...]
-#44=IFCEDGECURVE(#28,#30,#45,.T.);
-#45=IFCPOLYLINE((#46,#47));
-#46=IFCCARTESIANPOINT((1.,1.,-1.));
-#47=IFCCARTESIANPOINT((-1.,1.,-1.));
-[...]
-#92=IFCADVANCEDFACE((#103),#97,.T.);
-#93=IFCAXIS2PLACEMENT3D(#94,#95,#96);
-#94=IFCCARTESIANPOINT((0.,1.,0.));
-#95=IFCDIRECTION((0.,1.,-0.));
-#96=IFCDIRECTION((-1.,0.,0.));
-#97=IFCPLANE(#93);
-#98=IFCEDGELOOP((#99,#100,#101,#102));
-#99=IFCORIENTEDEDGE(*,*,#44,.T.);
-#100=IFCORIENTEDEDGE(*,*,#48,.T.);
-#101=IFCORIENTEDEDGE(*,*,#52,.F.);
-#102=IFCORIENTEDEDGE(*,*,#56,.F.);
-#103=IFCFACEOUTERBOUND(#98,.T.);
-[...]
-#160=IFCADVANCEDBREP(#161);
-#161=IFCCLOSEDSHELL((#92,#104,#116,#128,#140,#150));
-#162=IFCSTYLEDITEM(#160,(#165),$);
-#163=IFCSURFACESTYLESHADING(#164,$);
-#164=IFCCOLOURRGB($,0.49019607843137253,0.788235294117647,0.18823529411764706);
-#165=IFCSURFACESTYLE('RGB(125, 201, 48)',.BOTH.,(#163));
-#166=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#160));
-#167=IFCBOUNDINGBOX(#168,2.,2.,2.);
-#168=IFCCARTESIANPOINT((-1.,-1.,-1.));
-#169=IFCSHAPEREPRESENTATION(#170,'Box','BoundingBox',(#167));
 #170=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
-#171=IFCPRODUCTDEFINITIONSHAPE($,$,(#166,#169));
-#172=IFCPROPERTYSET('30yGdy8U9U$Q8xc9uyYjjM',$,'Hopper Pset',$,(#173,#174));
-#173=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
-#174=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('Hopper'),$);
-#175=IFCRELDEFINESBYPROPERTIES('06GqvoF$jNPOmcgMLSwuhM',$,$,$,(#24),#172);
-#176=IFCELEMENTQUANTITY('2yY6y87SXVXf1Cfm42VhM4',$,'Hopper Qto',$,$,(#177));
-#177=IFCQUANTITYAREA('Surface',$,$,24.,$);
-#178=IFCRELDEFINESBYPROPERTIES('3LLAuEtVDL2P6FvGrHiulk',$,$,$,(#24),#176);
-#179=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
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

Everything the object used goes with it: its Brep down to the last point, its Box, and its colour, which nothing else used. The containment relationship goes too: the object was the only element it held. The `Box` subcontext stays: like `Body` and `Axis`, it belongs to the project's context.

## What is deleted and what is kept

A deleted object takes with it everything below it (openings, nested and aggregated parts) and the data only it used:

- its placement, shape and colour, when no object left in the file uses them;
- its property and quantity sets, when no object or type left in the file uses them.

Data meant to be shared stays: types, materials, classifications, mapped geometry, and sets, shapes, colours or placements another object still uses.

Relationships lose the deleted objects. A relationship that is no longer valid without them is deleted: a group or a material assignment left with no members, a connection that lost one of its ends, a space boundary of a deleted element. Relationships the deletion did not touch stay as they were, even if they were already empty.

A door or window that fills an opening of a deleted wall is not deleted with it: it is a child of the storey, not of the wall. **Write IFC** keeps it, with a warning that names it; leave it out of the storey's elements too if it should go.

## Deleting other things

The same works on any list of children:

- **Modify Facility** with **Storeys** without one deletes that storey with everything in it;
- **Modify Storey**, **Modify Site** or **Modify Space** with **Spaces** without one deletes that space;
- **Modify Object** with **Parts** or **Openings** without one deletes that part or opening (a deleted opening no longer cuts the wall).
