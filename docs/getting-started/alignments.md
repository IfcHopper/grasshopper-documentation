---
sidebar_position: 6
title: Work with alignments
sidebar_label: Work with alignments
---

This guide creates a railway alignment with stations and a drainage channel along it, places signals by station, draws it in plan, profile and 3D, and then gives the alignment of the written file other heights. A second part builds a road from a sketched line, with its widths, cross slopes and edges, a footpath beside it and the road facility that runs along it. Alignments are an IFC 4.3 concept: they are read from and written to IFC4X3 files only. Download the [definition](pathname:///files/getting-started-alignment.gh), the [edit definition](pathname:///files/getting-started-alignment-edit.gh) and the [road definition](pathname:///files/getting-started-alignment-road.gh); samples **18 Alignment** and **19 Alignment from Vertices** on the [samples](../samples) page build larger examples. The components are in the **6 - Alignment** panel.

## 1. Build the layouts

An alignment is described by up to three layouts, each a list of segments, one list item per segment. Lengths, radii and heights are in document units.

![Horizontal, vertical and cant layouts from lists](/img/getting-started/alignment-1-layouts.png)

- **Horizontal Layout** is the line in plan. Give a Start plane (empty: world XY) and, per segment, a Type, a Length and the Start and End Radii: positive turning left, negative turning right, 0 when straight. Here: 100 m straight, a 60 m clothoid into a 500 m curve to the left, and back out. Instead of the lists, a Rhino **Curve** of lines and arcs can be given.
- **Vertical Layout** gives the heights by distance along the plan: a Start Height and, per segment, a Type, a Length measured in plan, and the gradients at the start and end as ratios (0.02 for 2 %). Here: 2 % up, a parabolic crest, 2 % down. A distance/height curve in the world XY plane can be given instead.
- **Cant Layout** raises the rails, for railways: per segment the cant of the left and right rail at its start and end, and the Rail Head Distance (1.5 m for standard gauge). Here the outer, right rail rises 100 mm in the curve.

Each segment starts where the one before ends. The components warn when a direction or gradient jumps, or when the heights and cant do not cover the whole horizontal layout.

All segment types of IFC 4.3 can be created:

| Layout | Types |
| --- | --- |
| Horizontal | `LINE`, `CIRCULARARC`, `CLOTHOID`, `CUBIC`, `HELMERTCURVE`, `BLOSSCURVE`, `COSINECURVE`, `SINECURVE`, `VIENNESEBEND` |
| Vertical | `CONSTANTGRADIENT`, `CIRCULARARC`, `PARABOLICARC`, `CLOTHOID` |
| Cant | `CONSTANTCANT`, `LINEARTRANSITION`, `HELMERTCURVE`, `BLOSSCURVE`, `COSINECURVE`, `SINECURVE`, `VIENNESEBEND` |

Transitions need different radii at their start and end. A Viennese bend also needs the height of its gravity centre line above the track (**Gravity Heights** of Horizontal Layout) and a cant layout, since the change of cant turns it. A vertical clothoid takes its radius at the start from **Radii** and at the end from **End Radii** of Vertical Layout; its end gradient follows from them, so leave its End Gradients item empty. Rhino has no clothoids, so a Rhino curve with spans other than lines and arcs (and parabolas in height) is an error that names the span: give transitions by the lists.

### Design from vertices

A designer usually sets out a line in another order: the straights first, then a curve at each corner; the existing ground along it; then the gradients, then the vertical curves. Three components follow that order and give the same layouts, so the rest of this guide applies unchanged. Sample **19 Alignment from Vertices** builds a road this way.

- **Horizontal Layout from Vertices** takes the **Vertices** where the straights meet (the corners of a polyline) and, at each vertex between the first and the last, a **Radius** and the lengths of the **Transitions In** and **Out** (0 for none; by default clothoids). The side of each curve follows from the vertices. It gives the layout and, per vertex, the deflection, the tangent lengths and the distances where the curve starts and ends.
- **Ground Profile** drapes an alignment that has only its plan over the terrain (meshes, surfaces or Breps) and gives the existing ground as heights and as a distance/height curve. Connect that curve to the **Ground** input of **Alignment Profile View**: it is drawn in brown, alone until the alignment has heights. The ground is not written to IFC.
- **Vertical Layout from Vertices** takes the **Stations** and **Heights** where the gradients meet, the first and last at the ends of the plan, and a **Radius** for the parabola (or circular arc) at each vertex in between.

Curves that do not fit are errors naming the vertex: a curve that needs more of a straight than there is, transitions that turn further than the corner, or two curves that overlap. Make the radii or transitions smaller, or move the vertices apart. IFC keeps only the segments: reading the file gives the layouts, not the vertices.

## 2. Create the alignment

![The track with stations and the drainage channel as its child alignment](/img/getting-started/alignment-2-alignment.png)

**Alignment** combines the layouts with a Name, a Type such as Railway or Road, and an optional **Start Station**, here 1000. Its Curve output is the line in 3D, with the height of the track centre where there is cant; **Deconstruct Alignment** also gives its Plan Curve, length, layouts, referents and child alignments.

**Referent** makes named points at a distance along the alignment, such as stations and landmarks, with an optional Station value. A Station on a referent starts a new stationing from there, which is how jumps in the stationing are written. Connect referents to the **Referents** input of Alignment. Here one Referent component makes the four stations from lists.

A **child alignment** gives other heights, and cant, to the plan of its parent: the two rails or edges of a road, or here a drainage channel that falls 0.5 % from 1 m below the track. Make it with an Alignment without a horizontal layout, and connect it to the **Alignments** input of the parent. A child alignment connected directly to Project has no line and is left out of the file with a warning.

Connect the alignment to the **Alignments** input, the last one, of **Project**. Write the model with **Write IFC** as an IFC4X3 file (see the next step): IFC4 and IFC2X3 have no alignments, so they are left out there with a warning.

In the file, the alignment nests its three layouts, which nest their segments. The curves derived from them are its representation: the plan curve (`IfcCompositeCurve`), the gradient curve on it with the heights, and the segmented reference curve with the cant. The stations are referents with `Pset_Stationing`, nested in the order of their distance. The child alignment is aggregated to the track; it nests only its own vertical layout, and its gradient curve uses the plan curve of the track (`#18`):

```
#10=IFCALIGNMENT('2pFwu$cJ5PM9OPxIYop6jV',$,'Track 1',$,'Railway',#11,#232,.USERDEFINED.);
#17=IFCALIGNMENTHORIZONTAL('1cNN9_Z3nUYvxB50jth8xQ',$,$,$,$,#14,$);
#18=IFCCOMPOSITECURVE((#38,#46,#54,#62,#70,#78),.U.);
#21=IFCALIGNMENTHORIZONTALSEGMENT($,$,#22,0.,0.,0.,100.,$,.LINE.);
#23=IFCALIGNMENTHORIZONTALSEGMENT($,$,#24,0.,0.,500.,60.,$,.CLOTHOID.);
#25=IFCALIGNMENTHORIZONTALSEGMENT($,$,#26,0.06,500.,500.,150.,$,.CIRCULARARC.);
...
#39=IFCCLOTHOID(#40,173.20508075688772);
#46=IFCCURVESEGMENT(.CONTSAMEGRADIENTSAMECURVATURE.,#43,IFCLENGTHMEASURE(0.),IFCLENGTHMEASURE(60.),#39);
...
#99=IFCALIGNMENTVERTICAL('1ZtO1JdvDVEhk9h5Gqb84W',$,$,$,$,#14,$);
#100=IFCGRADIENTCURVE((#112,#120,#128,#136),.U.,#18,$);
#102=IFCALIGNMENTVERTICALSEGMENT($,$,0.,200.,0.,0.02,0.02,$,.CONSTANTGRADIENT.);
#103=IFCALIGNMENTVERTICALSEGMENT($,$,200.,100.,4.,0.02,-0.02,-2500.,.PARABOLICARC.);
...
#150=IFCALIGNMENTCANT('0xJaoKTYLOd8SnJ8ytl2zQ',$,$,$,$,#14,$,1.5);
#151=IFCSEGMENTEDREFERENCECURVE((#166,#175,#184,#193,#202,#211),.U.,#100,$);
#154=IFCALIGNMENTCANTSEGMENT($,$,100.,60.,0.,0.,0.,0.1,.LINEARTRANSITION.);
...
#231=IFCRELNESTS('1BIt3fwT1K4QKFo1S7Pn4g',$,$,$,#10,(#17,#99,#150));
#233=IFCSHAPEREPRESENTATION(#82,'Axis','Curve3D',(#151));
#234=IFCSHAPEREPRESENTATION(#82,'FootPrint','Curve2D',(#18));
#246=IFCREFERENT('1G4zJzWG5PbPkeAwNYmZ9Q',$,'km 1+100',$,$,#251,$,.STATION.);
#248=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(100.),$,$,$,#100);
#255=IFCPROPERTYSINGLEVALUE('Station',$,IFCLENGTHMEASURE(1100.),$);
...
#296=IFCRELNESTS('0Fh07nZULLVRFx$lwR_Q0m',$,$,$,#10,(#235,#246,#257,#270,#283));
#297=IFCALIGNMENT('2MLTQCS$PHBu1VW7$is6PO',$,'Track 1 drainage',$,$,#298,#332,$);
#305=IFCGRADIENTCURVE((#315,#323),.U.,#18,$);
#307=IFCALIGNMENTVERTICALSEGMENT($,$,0.,470.,-1.,-0.005,-0.005,$,.CONSTANTGRADIENT.);
#331=IFCRELNESTS('3Ws7gp$TLG2QnlrrA6f$0k',$,$,$,#297,(#304));
#335=IFCRELAGGREGATES('0lq8$9xsjG7gfdoBqipl5Z',$,$,$,#10,(#297));
```

Each layout ends with a segment of length 0, as IFC 4.3 requires.

## 3. Place objects along it

![Signals placed by station, written to an IFC4X3 file](/img/getting-started/alignment-3-placement.png)

**Linear Placement** places an object along the alignment, either at a **Distance**, measured on the horizontal curve from its start, or at a **Station**, a value of the stationing that the referents give. Here the signals stand at stations 1050, 1235 and 1420, which are the distances 50, 235 and 420 m. Where a station occurs twice, after a jump back in the stationing, the first place is used, with a warning; a station in the gap of a jump forward is an error. **Lateral** and **Vertical** offsets move the object to the left and up; here the signals stand 3 m to the right. Objects stay upright unless **Follow Cant** is set, which tilts them with the track, like sleepers.

Connect the result to the **Placement** input of Object, Site, Facility, Facility Part or Space. To place many objects, give a list of distances or stations: each one gives a placement. Graft the output, as here, to make one object per placement. **Deconstruct Linear Placement** gives the alignment, distance, offsets and station of a placement.

In an IFC4X3 file the object stays linked to the alignment: it is written as an `IfcLinearPlacement` on the gradient curve, with its position in `CartesianPosition` for applications that do not evaluate alignments, and the alignment positions it with an `IfcRelPositions`. The alignment must be in the same project. In IFC4 and IFC2X3 files the object is written at a fixed position, with a warning.

```
#340=IFCSIGNAL('1oEJEJ7U5H7Apd2uNw81Z8',$,'Signal',$,$,#345,#1728,$,$);
#341=IFCAXIS2PLACEMENTLINEAR(#342,#343,#344);
#342=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(50.),-3.,$,$,#100);
#343=IFCDIRECTION((0.,0.,1.));
#344=IFCDIRECTION((1.,0.,0.));
#345=IFCLINEARPLACEMENT(#11,#341,#346);
#346=IFCAXIS2PLACEMENT3D(#347,$,$);
#347=IFCCARTESIANPOINT((50.,-3.,1.));
...
#4511=IFCRELPOSITIONS('2osCPCp9zGvP9VqgLXzxRf',$,$,$,#10,(#340,#1729,#3119));
```

The station value is not stored on the signal: it is turned into the distance 50, which is what IFC stores.

The two directions of `IfcAxis2PlacementLinear` (`#343`, `#344`) are the up and forward directions of the object, in the coordinate system of the alignment, the same as those of `CartesianPosition`. IfcHopper always writes them: without them, applications differ on whether an object on a gradient tilts with it. The signal stands upright, so up is `(0,0,1)` even though the track rises 2 % here. IFC 4.3 does not say clearly whether these directions are measured in the coordinate system of the alignment or relative to the line; IfcHopper writes them as IfcOpenShell (and so Bonsai) reads them, and software that reads them relative to the line turns the objects by the direction of the alignment.

## 4. Draw it

![Plan, profile and 3D views of the track](/img/getting-started/alignment-4-views.png)

Three components draw an alignment in the viewport. They take an **Interval** between labelled stations and a **Text Size**; left empty, both are chosen to give about ten labels. Here the interval is 50 m, and the profile draws the heights 20 times larger while the 3D view stays at true scale.

- **Alignment Plan View**: the line in plan, coloured by segment type (blue straights, red arcs, purple transitions), with station ticks, the type, radii and length of each segment, and the referents.

![Plan view](/img/getting-started/alignment-4-plan.png)

- **Alignment Profile View**: a long section on a **Plane**: distance along to the right, height up, with gradients, vertical curves with their tangents and PVI, and the referents. **Vertical Scale** exaggerates the heights.

![Profile view, heights ×20](/img/getting-started/alignment-4-profile.png)

- **Alignment 3D View**: the line with the profile as a transparent surface down to a datum, station posts and the referents. It also has a **Vertical Scale**, at 1 unless connected.

![3D view, true scale](/img/getting-started/alignment-4-3d.png)

Stations follow the referents, including jumps: `1+234.5` in metres, `12+34.5` in feet. **Bake** adds the drawing with its text to the Rhino document; each bake adds new objects. The **Distances** output gives the distances of the labelled stations, for Linear Placement.

## 5. Read and edit alignments in a file

![Read the file, give the track other heights and write it](/img/getting-started/alignment-5-edit.png)

**Read IFC** and **Deconstruct Project** give the alignments of a file in the last output, Alignments. **Deconstruct Layout** lists the segments of a layout, **Deconstruct Referent** the distance and station of a referent, and **Deconstruct Linear Placement** the alignment, distance, offsets and station of an object placed along one.

**Modify Alignment** changes the name, type, layouts, start station, referents and child alignments of an alignment of the file. Connect it to **Apply Edits**, as for the other Modify components. Here a new Vertical Layout gives the track 1.5 % up from 1 m, a longer crest and 1 % down.

When the file is written, only the segments of the changed layout are written anew; the alignment, its other layouts, its curves and the objects along it keep their entities. The objects along the alignment move with it, with their geometry and parts, and keep their links. Compared with step 3, the gradient curve `#100` has new segments, and the signal at the same distance gets the new height in its Cartesian position and its directions written again, as they turn with the line where it changes direction:

```
#100=IFCGRADIENTCURVE((#4523,#4531,#4539,#4547),.U.,#18,$);
...
#340=IFCSIGNAL('1oEJEJ7U5H7Apd2uNw81Z8',$,'Signal',$,$,#345,#1728,$,$);
#341=IFCAXIS2PLACEMENTLINEAR(#342,#4587,#4588);
#342=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(50.),-3.,$,$,#100);
#345=IFCLINEARPLACEMENT(#11,#341,#4589);
...
#4513=IFCALIGNMENTVERTICALSEGMENT($,$,0.,150.,1.,0.015,0.015,$,.CONSTANTGRADIENT.);
#4514=IFCALIGNMENTVERTICALSEGMENT($,$,150.,200.,3.25,0.015,-0.01,-8000.,.PARABOLICARC.);
#4515=IFCALIGNMENTVERTICALSEGMENT($,$,350.,120.,3.75,-0.01,-0.01,$,.CONSTANTGRADIENT.);
...
#4560=IFCRELNESTS('3rY_z2iijUVANIB3KJaiw_',$,$,$,#99,(#4548,#4551,#4554,#4557));
#4587=IFCDIRECTION((0.,0.,1.));
#4588=IFCDIRECTION((1.,0.,0.));
#4589=IFCAXIS2PLACEMENT3D(#4590,$,$);
#4590=IFCCARTESIANPOINT((50.,-3.,1.75));
```

The drainage channel keeps its own heights, on the plan of the track. A child alignment has the horizontal layout of its parent, so its plan can only be changed there. An alignment left out of the Alignments input of **Modify Project** is deleted, and the objects along it keep their position, with a warning.

**Move Model** moves files with alignments too: the objects along them stay linked.

## 6. Fit a layout to a sketched line

The second part, the [road definition](pathname:///files/getting-started-alignment-road.gh), starts from a line drawn freely rather than designed: here an interpolated curve through four points. Horizontal Layout refuses such a curve, because IFC layouts are lines, arcs and transitions only.

![A sketched curve fitted with a layout, and heights that end at the end of it](/img/getting-started/alignment-6-fit.png)

**Horizontal Layout from Curve** fits lines, circular arcs and transitions to the plan of a curve, within a **Tolerance** (here 5 cm; by default ten times the document tolerance). **Transition** sets the transition type: clothoid by default, or Bloss, cosine, sine or Helmert. **Min Length** is the shortest line or arc it makes. A remark lists the segments it found, here seven clothoids, and **Deviation** gives the largest distance from the curve to the layout. A line designed with lines, arcs and transitions comes back with its own segments; a free sketch, whose curvature changes all along, becomes a chain of transitions. Sharp corners cannot be followed: the component then warns and the Deviation shows by how much the layout misses.

The heights come from **Vertical Layout from Vertices**, as in [Design from vertices](#design-from-vertices): an alignment with only the fitted plan gives its **Length** through **Deconstruct Alignment**, so the last vertical vertex is at the end of the plan.

## 7. Widths, cross slopes and edges

![Width and superelevation events, the edges they give and a footpath at an offset](/img/getting-started/alignment-7-events.png)

A road has a width and a cross slope that change along it. IFC stores them as referents along the alignment:

- **Width Event** makes referents of type WIDTHEVENT with `Pset_Width`: at each **Distance**, the **Width** from the line to the edge on the **Side** (BOTH, LEFT or RIGHT). With the LINEAR **Transition**, the default, the width changes evenly from the event before; with CONST, the width before holds up to the event. Here 3.5 m each side, widening to 4.5 m at 150 m and back to 3.5 m at 300 m.
- **Superelevation Event** makes referents of type SUPERELEVATIONEVENT with `Pset_Superelevation`: the cross slope as a ratio, positive rising away from the line. Here a 2.5 % fall to both sides, and from 120 m a slope of 3 % into the curve: up on the left, down on the right.

Connect both to the **Referents** input of the alignment. **Road Edges** turns the events into the two edges, as offset alignments: the edge is at the width, at the height that the cross slope gives there, straight up. Connect Left and Right to the **Alignments** input of the road alignment.

**Offset Alignment** makes any other line at an offset from an alignment: a kerb, a cable trough, or here a footpath 7 m to the left and 0.15 m up. Give one Lateral and Vertical offset for the whole length, or lists with **Distances** where they change; between them they change evenly. Connect it to the **Alignments** input of the alignment it follows.

A vertical offset is perpendicular to the line by default, as IFC measures it: on a gradient it tilts back with the line, so the point lies a little behind and below one straight up (3.5 mm behind for 10 cm on a 3.5 % grade). That suits a cable trough under a track. The footpath is 15 cm above the road whatever the gradient, so its **Perpendicular** input, the last one, is set to false. **Linear Placement** has the same input.

In the file, an offset alignment is aggregated to the road and its line is an `IfcOffsetCurveByDistances` on the gradient curve of the road (`#126`), with the lateral (to the left) and vertical offsets at each distance. An offset straight up is written as a vertical offset perpendicular to the line and a longitudinal one along it, which add up to straight up at the gradient of the point; the road rises 2 % at the start. The width events are referents with their property set:

```
#126=IFCGRADIENTCURVE((#138,#146,#154,#162),.U.,#18,$);
...
#240=IFCREFERENT('2FWXg2lJ1PXPXf2YDZkQbb',$,'Width 2',$,$,#245,$,.WIDTHEVENT.);
#242=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(150.),$,$,$,#126);
...
#250=IFCPROPERTYSET('2VlwtUHaTOL8$ayEPeYTHI',$,'Pset_Width',$,(#251,#252,#253));
#251=IFCPROPERTYENUMERATEDVALUE('Side',$,(IFCLABEL('BOTH')),$);
#252=IFCPROPERTYENUMERATEDVALUE('TransitionWidth',$,(IFCLABEL('LINEAR')),$);
...
#271=IFCALIGNMENT('139V1_ydfSoAfISebbTRg0',$,'Left edge',$,$,#272,#283,$);
#275=IFCOFFSETCURVEBYDISTANCES(#126,(#276,#277,#278,#279,#280,#281,#282),$);
#276=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(0.),3.5,-0.08748250524825063,-0.0017496501049650128,#126);
#277=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(30.),3.7,-0.0416166774966678,-0.0008323335499333561,#126);
...
#281=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(150.),4.5,0.13497300809730098,0.0026994601619460194,#126);
#282=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(300.),3.5,0.10499608853165181,-0.0009063073725481783,#126);
...
#296=IFCALIGNMENT('2nE9WCRVTTTQauyWh5ylXy',$,'Footpath',$,$,#297,#302,$);
#300=IFCOFFSETCURVEBYDISTANCES(#126,(#301),$);
#301=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(0.),7.,0.14997000899700105,0.0029994001799400214,#126);
...
#304=IFCRELAGGREGATES('3KcBnGbvzVlP6KVHni5_oN',$,$,$,#10,(#271,#285,#296));
```

The left edge starts 3.5 m out and 8.75 cm down (2.5 % of 3.5 m), written as 8.748 cm perpendicular to the road and 1.7 mm back along it; at 150 m it is 4.5 m out and 13.5 cm up, in the curve. Road Edges adds a point between two events where the edge would otherwise not follow the width and slope within the tolerance, here every 30 m while both change.

## 8. Reference the alignment from the facility

![The road alignment, the Road facility that references it, and the file](/img/getting-started/alignment-8-facility.png)

An alignment belongs to the project: connect it to the **Alignments** input of Project. The facility it runs through, here a **Road**, refers to it with its own **Alignments** input, the last one, shown with the advanced parameters (the arrow at the bottom of the component). The facility part components, **Modify Facility** and **Modify Facility Part** have it too, and Deconstruct Facility and Deconstruct Facility Part give it. In the file this is an `IfcRelReferencedInSpatialStructure`:

```
#10=IFCALIGNMENT('3N9Iy9xL9KORYcl1eXoF0Z',$,'Road',$,'Road',#11,#177,.USERDEFINED.);
...
#309=IFCROAD('3H7tgh$3PRk9YPntYdZbXB',$,'Road',$,$,#310,$,$,.ELEMENT.,$);
#313=IFCRELREFERENCEDINSPATIALSTRUCTURE('0yRI9iq5bVKeIS8fHvA8LU',$,$,$,(#10),#309);
```

The alignment must be in the model, or Write IFC reports an error. Referencing is written to IFC4X3 files only.

## Limits

- Alignments exist in IFC4X3 files only. Converting a model to IFC4 or IFC2X3 leaves them out, with a warning, and objects along them get a fixed position.
- `IfcOffsetCurveByDistances` is in no IFC implementation level, so fewer applications read offset alignments. IFC does not say how offsets change between their points: IfcHopper changes them evenly and writes a point wherever that is not close enough. Objects placed on an offset alignment are written along the alignment it follows, with the offsets added, so that more applications place them.
- Vertical offsets straight up rely on the longitudinal offset of IFC, which applications that ignore it place perpendicular to the line instead. Along an offset alignment IFC changes both values evenly between their points, so where the gradient changes a line straight up can be off by a fraction of a millimetre.
- Horizontal Layout from Curve fits the plan only, and cubic transitions and Viennese bends cannot be fitted.
