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

The file is written by applying only the differences to it. Compared with the [original](create-new-model#9-quantity-set), only the highlighted lines change. The object's shape is written again with the new colour (`#188` to `#330`: the same Brep, and its Box), and the old shape and colour are removed; every other entity keeps its number:

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started - edited.ifc', '2026-12-23T10:59:30', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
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
#24=IFCBUILDINGELEMENTPROXY('1xkFwVY$LKRQaBUtMuDSzc',$,'Hopper Object (edited)',$,$,#25,#330,$,$);
// highlight-end
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
#170=IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Box','Model',*,*,*,*,#7,$,.MODEL_VIEW.,$);
// highlight-start
#172=IFCPROPERTYSET('30yGdy8U9U$Q8xc9uyYjjM',$,'Hopper Pset',$,(#173,#187));
// highlight-end
#173=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
#175=IFCRELDEFINESBYPROPERTIES('06GqvoF$jNPOmcgMLSwuhM',$,$,$,(#24),#172);
#176=IFCELEMENTQUANTITY('2yY6y87SXVXf1Cfm42VhM4',$,'Hopper Qto',$,$,(#177));
#177=IFCQUANTITYAREA('Surface',$,$,24.,$);
#178=IFCRELDEFINESBYPROPERTIES('3LLAuEtVDL2P6FvGrHiulk',$,$,$,(#24),#176);
#179=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
// highlight-start
#180=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Roof',$,$,#181,$,$,.ELEMENT.,3.);
// highlight-end
#181=IFCLOCALPLACEMENT(#17,#182);
#182=IFCAXIS2PLACEMENT3D(#183,$,$);
#183=IFCCARTESIANPOINT((0.,0.,3.));
#184=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#180));
#185=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#186=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
// highlight-start
#187=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('IfcHopper'),$);
#188=IFCVERTEXPOINT(#189);
#189=IFCCARTESIANPOINT((1.,1.,-1.));
[...]
#204=IFCEDGECURVE(#188,#190,#205,.T.);
#205=IFCPOLYLINE((#206,#207));
#206=IFCCARTESIANPOINT((1.,1.,-1.));
#207=IFCCARTESIANPOINT((-1.,1.,-1.));
[...]
#252=IFCADVANCEDFACE((#263),#257,.T.);
#253=IFCAXIS2PLACEMENT3D(#254,#255,#256);
#254=IFCCARTESIANPOINT((0.,1.,0.));
#255=IFCDIRECTION((0.,1.,-0.));
#256=IFCDIRECTION((-1.,0.,0.));
#257=IFCPLANE(#253);
#258=IFCEDGELOOP((#259,#260,#261,#262));
#259=IFCORIENTEDEDGE(*,*,#204,.T.);
#260=IFCORIENTEDEDGE(*,*,#208,.T.);
#261=IFCORIENTEDEDGE(*,*,#212,.F.);
#262=IFCORIENTEDEDGE(*,*,#216,.F.);
#263=IFCFACEOUTERBOUND(#258,.T.);
[...]
#320=IFCADVANCEDBREP(#321);
#321=IFCCLOSEDSHELL((#252,#264,#276,#288,#300,#310));
#322=IFCSTYLEDITEM(#320,(#325),$);
#323=IFCSURFACESTYLESHADING(#324,$);
#324=IFCCOLOURRGB($,0.1803921568627451,0.4588235294117647,0.7137254901960784);
#325=IFCSURFACESTYLE('RGB(46, 117, 182)',.BOTH.,(#323));
#326=IFCSHAPEREPRESENTATION(#10,'Body','AdvancedBrep',(#320));
#327=IFCBOUNDINGBOX(#328,2.,2.,2.);
#328=IFCCARTESIANPOINT((-1.,-1.,-1.));
#329=IFCSHAPEREPRESENTATION(#170,'Box','BoundingBox',(#327));
#330=IFCPRODUCTDEFINITIONSHAPE($,$,(#326,#329));
// highlight-end
ENDSEC;
END-ISO-10303-21;
```

The GlobalIds are those of the original file, and `Prop 1`, which did not change, is still entity `#173`. Everything IfcHopper did not touch, including entities it does not model (e.g. tasks or grids), stays in the file unchanged.

## What else you can edit

- Names, descriptions, predefined types, placements and storey elevations.
- Geometry (replaced) and colours; moving an object moves its geometry and openings.
- Property and quantity sets: a set with the same name replaces the existing one, a set without properties deletes it.
- Materials, types and classifications; editing a type or material changes it for everything that uses it.
- Children: connecting a list of children replaces them; children left out are **deleted** with everything under them (see [Delete from a model](delete-from-model)).

Some changes are not supported in place and give a clear error: changing the units or contexts, changing an object's class or moving an object to another parent.

## Writing another schema

**Write IFC** writes a read model in its own schema. If you choose another **Schema**, the model is rebuilt as a new file from what IfcHopper reads, with a warning that data IfcHopper does not model is not carried over.
