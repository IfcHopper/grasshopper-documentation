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

The file is written by applying only the differences to it. Compared with the [original](create-new-model#9-quantity-set), only the highlighted lines change. The object's shape is written again with the new colour (`#88` to `#131`, the same mesh), and the old shape and colour are removed; every other entity keeps its number:

```
ISO-10303-21;
HEADER;
FILE_DESCRIPTION ((''), '2;1');
FILE_NAME ('Getting started - edited.ifc', '2026-12-07T10:22:08', (''), (''), 'xbim Toolkit v6.1.605.0', 'IfcHopper', '');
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
#24=IFCBUILDINGELEMENTPROXY('255RADWpPT$g1gbFu_KFGZ',$,'Hopper Object (edited)',$,$,#25,#131,$,$);
// highlight-end
#25=IFCLOCALPLACEMENT(#21,#26);
#26=IFCAXIS2PLACEMENT3D(#27,$,$);
#27=IFCCARTESIANPOINT((0.,0.,0.));
// highlight-start
#72=IFCPROPERTYSET('0nOTTILMTNvgrodYlSzw0Q',$,'Hopper Pset',$,(#73,#87));
// highlight-end
#73=IFCPROPERTYSINGLEVALUE('Prop 1',$,IFCLABEL('Hello'),$);
#75=IFCRELDEFINESBYPROPERTIES('00bcaDAHHHiOAxVvrIM14g',$,$,$,(#24),#72);
#76=IFCELEMENTQUANTITY('1KP9a$pv1HJAVFUJv_XhFh',$,'Hopper Qto',$,$,(#77));
#77=IFCQUANTITYAREA('Surface',$,$,24.,$);
#78=IFCRELDEFINESBYPROPERTIES('3SDzSmRLbUbfBMsIhNoHz8',$,$,$,(#24),#76);
#79=IFCRELCONTAINEDINSPATIALSTRUCTURE('3GdkXYTvDU7BJ6pFFfieqA',$,$,$,(#24),#20);
// highlight-start
#80=IFCBUILDINGSTOREY('1U2qSELcjV09gM8XzBUklx',$,'Roof',$,$,#81,$,$,.ELEMENT.,3.);
// highlight-end
#81=IFCLOCALPLACEMENT(#17,#82);
#82=IFCAXIS2PLACEMENT3D(#83,$,$);
#83=IFCCARTESIANPOINT((0.,0.,3.));
#84=IFCRELAGGREGATES('2VIqU8HCPT9AOmPTwZbAAE',$,$,$,#16,(#20,#80));
#85=IFCRELAGGREGATES('33llqy1MfNqeXvOaX8ifl0',$,$,$,#12,(#16));
#86=IFCRELAGGREGATES('1SfrLntfHI8ASl1cvQ0QFD',$,$,$,#1,(#12));
// highlight-start
#87=IFCPROPERTYSINGLEVALUE('Prop 2',$,IFCLABEL('IfcHopper'),$);
#88=IFCCARTESIANPOINTLIST3D(((1.,1.,1.),(1.,1.,0.),[...],(-1.,-1.,-1.)),$);
#89=IFCPOLYGONALFACESET(#88,.T.,(#90,#91,[...],#125),$);
#90=IFCINDEXEDPOLYGONALFACE((2,3,10));
[...]
#125=IFCINDEXEDPOLYGONALFACE((6,4,11));
#126=IFCSTYLEDITEM(#89,(#129),$);
#127=IFCSURFACESTYLESHADING(#128,$);
#128=IFCCOLOURRGB($,0.1803921568627451,0.4588235294117647,0.7137254901960784);
#129=IFCSURFACESTYLE('RGB(46, 117, 182)',.BOTH.,(#127));
#130=IFCSHAPEREPRESENTATION(#10,'Body','Tessellation',(#89));
#131=IFCPRODUCTDEFINITIONSHAPE($,$,(#130));
// highlight-end
ENDSEC;
END-ISO-10303-21;
```

The GlobalIds are those of the original file, and `Prop 1`, which did not change, is still entity `#73`. Everything IfcHopper did not touch, including entities it does not model (e.g. alignments or tasks), stays in the file unchanged.

## What else you can edit

- Names, descriptions, predefined types, placements and storey elevations.
- Geometry (replaced) and colours; moving an object moves its geometry and openings.
- Property and quantity sets: a set with the same name replaces the existing one, a set without properties deletes it.
- Materials, types and classifications; editing a type or material changes it for everything that uses it.
- Children: connecting a list of children replaces them; children left out are **deleted** with everything under them (see [Delete from a model](delete-from-model)).

Some changes are not supported in place and give a clear error: changing the units or contexts, changing an object's class or moving an object to another parent.

## Writing another schema

**Write IFC** writes a read model in its own schema. If you choose another **Schema**, the model is rebuilt as a new file from what IfcHopper reads, with a warning that data IfcHopper does not model is not carried over.
