---
sidebar_position: 6
title: Work with alignments
sidebar_label: Work with alignments
---

This guide creates a railway alignment with stations and a drainage channel along it, places signals by station, draws it in plan, profile and 3D, and then gives the alignment of the written file other heights. Alignments are an IFC 4.3 concept: they are read from and written to IFC4X3 files only. Download the [definition](pathname:///files/getting-started-alignment.gh) and the [edit definition](pathname:///files/getting-started-alignment-edit.gh); sample **18 Alignment** on the [samples](../samples) page builds a larger example. The components are in the **6 - Alignment** panel.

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
#10=IFCALIGNMENT('1K9pfJ0zXPYeo$uScAERnQ',$,'Track 1',$,'Railway',#11,#232,.USERDEFINED.);
#17=IFCALIGNMENTHORIZONTAL('1izu8sp_DHaQkvb2GeD1VV',$,$,$,$,#14,$);
#18=IFCCOMPOSITECURVE((#38,#46,#54,#62,#70,#78),.U.);
#21=IFCALIGNMENTHORIZONTALSEGMENT($,$,#22,0.,0.,0.,100.,$,.LINE.);
#23=IFCALIGNMENTHORIZONTALSEGMENT($,$,#24,0.,0.,500.,60.,$,.CLOTHOID.);
#25=IFCALIGNMENTHORIZONTALSEGMENT($,$,#26,0.06,500.,500.,150.,$,.CIRCULARARC.);
...
#39=IFCCLOTHOID(#40,173.20508075688772);
#46=IFCCURVESEGMENT(.CONTSAMEGRADIENTSAMECURVATURE.,#43,IFCLENGTHMEASURE(0.),IFCLENGTHMEASURE(60.),#39);
...
#99=IFCALIGNMENTVERTICAL('1Y$HRrX1DP0wUJmmWpmVvf',$,$,$,$,#14,$);
#100=IFCGRADIENTCURVE((#112,#120,#128,#136),.U.,#18,$);
#102=IFCALIGNMENTVERTICALSEGMENT($,$,0.,200.,0.,0.02,0.02,$,.CONSTANTGRADIENT.);
#103=IFCALIGNMENTVERTICALSEGMENT($,$,200.,100.,4.,0.02,-0.02,-2500.,.PARABOLICARC.);
...
#150=IFCALIGNMENTCANT('2R1dqiz9DJlu61v11_hC2s',$,$,$,$,#14,$,1.5);
#151=IFCSEGMENTEDREFERENCECURVE((#166,#175,#184,#193,#202,#211),.U.,#100,$);
#154=IFCALIGNMENTCANTSEGMENT($,$,100.,60.,0.,0.,0.,0.1,.LINEARTRANSITION.);
...
#231=IFCRELNESTS('1ochf4KvTS6g0LHqn9zSSK',$,$,$,#10,(#17,#99,#150));
#233=IFCSHAPEREPRESENTATION(#82,'Axis','Curve3D',(#151));
#234=IFCSHAPEREPRESENTATION(#82,'FootPrint','Curve2D',(#18));
#244=IFCREFERENT('3IZHZu5pfTQ9_j$GdAHSlp',$,'km 1+100',$,$,#247,$,.STATION.);
#246=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(100.),$,$,$,#100);
#251=IFCPROPERTYSINGLEVALUE('Station',$,IFCLENGTHMEASURE(1100.),$);
...
#286=IFCRELNESTS('2mcuECdeLP48x961Zmqza8',$,$,$,#10,(#235,#244,#253,#264,#275));
#287=IFCALIGNMENT('0GsPEm_M1LdgyvGpl9gZmU',$,'Track 1 drainage',$,$,#288,#322,$);
#295=IFCGRADIENTCURVE((#305,#313),.U.,#18,$);
#297=IFCALIGNMENTVERTICALSEGMENT($,$,0.,470.,-1.,-0.005,-0.005,$,.CONSTANTGRADIENT.);
#321=IFCRELNESTS('3clCWEat1KYfLsTv0oAYnw',$,$,$,#287,(#294));
#325=IFCRELAGGREGATES('1gYkp89uLI5wxfzNY64$UU',$,$,$,#10,(#287));
```

Each layout ends with a segment of length 0, as IFC 4.3 requires.

## 3. Place objects along it

![Signals placed by station, written to an IFC4X3 file](/img/getting-started/alignment-3-placement.png)

**Linear Placement** places an object along the alignment, either at a **Distance**, measured on the horizontal curve from its start, or at a **Station**, a value of the stationing that the referents give. Here the signals stand at stations 1050, 1235 and 1420, which are the distances 50, 235 and 420 m. Where a station occurs twice, after a jump back in the stationing, the first place is used, with a warning; a station in the gap of a jump forward is an error. **Lateral** and **Vertical** offsets move the object to the left and up; here the signals stand 3 m to the right. Objects stay upright unless **Follow Cant** is set, which tilts them with the track, like sleepers.

Connect the result to the **Placement** input of Object, Site, Facility, Facility Part or Space. To place many objects, give a list of distances or stations: each one gives a placement. Graft the output, as here, to make one object per placement. **Deconstruct Linear Placement** gives the alignment, distance, offsets and station of a placement.

In an IFC4X3 file the object stays linked to the alignment: it is written as an `IfcLinearPlacement` on the gradient curve, with its position in `CartesianPosition` for applications that do not evaluate alignments, and the alignment positions it with an `IfcRelPositions`. The alignment must be in the same project. In IFC4 and IFC2X3 files the object is written at a fixed position, with a warning.

```
#330=IFCSIGNAL('3j5A6krKXHDPn5_5Kdd49S',$,'Signal',$,$,#333,#1716,$,$);
#331=IFCAXIS2PLACEMENTLINEAR(#332,$,$);
#332=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(50.),-3.,$,$,#100);
#333=IFCLINEARPLACEMENT(#11,#331,#334);
#334=IFCAXIS2PLACEMENT3D(#335,$,$);
#335=IFCCARTESIANPOINT((50.,-3.,1.));
...
#4495=IFCRELPOSITIONS('0nZl8L7uzK8fdvWdKtoRQ5',$,$,$,#10,(#330,#1717,#3105));
```

The station value is not stored on the signal: it is turned into the distance 50, which is what IFC stores.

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

When the file is written, only the segments of the changed layout are written anew; the alignment, its other layouts, its curves and the objects along it keep their entities. The objects along the alignment move with it, with their geometry and parts, and keep their links. Compared with step 3, the gradient curve `#100` has new segments, and the signal at the same distance gets the new height in its Cartesian position:

```
#100=IFCGRADIENTCURVE((#4507,#4515,#4523,#4531),.U.,#18,$);
...
#330=IFCSIGNAL('3j5A6krKXHDPn5_5Kdd49S',$,'Signal',$,$,#333,#1716,$,$);
#331=IFCAXIS2PLACEMENTLINEAR(#332,$,$);
#332=IFCPOINTBYDISTANCEEXPRESSION(IFCLENGTHMEASURE(50.),-3.,$,$,#100);
#333=IFCLINEARPLACEMENT(#11,#331,#4561);
...
#4497=IFCALIGNMENTVERTICALSEGMENT($,$,0.,150.,1.,0.015,0.015,$,.CONSTANTGRADIENT.);
#4498=IFCALIGNMENTVERTICALSEGMENT($,$,150.,200.,3.25,0.015,-0.01,-8000.,.PARABOLICARC.);
#4499=IFCALIGNMENTVERTICALSEGMENT($,$,350.,120.,3.75,-0.01,-0.01,$,.CONSTANTGRADIENT.);
...
#4544=IFCRELNESTS('3JjwSCh6DUkxUB_Lh1XR6F',$,$,$,#99,(#4532,#4535,#4538,#4541));
#4561=IFCAXIS2PLACEMENT3D(#4562,$,$);
#4562=IFCCARTESIANPOINT((50.,-3.,1.75));
```

The drainage channel keeps its own heights, on the plan of the track. A child alignment has the horizontal layout of its parent, so its plan can only be changed there. An alignment left out of the Alignments input of **Modify Project** is deleted, and the objects along it keep their position, with a warning.

**Move Model** moves files with alignments too: the objects along them stay linked.

## Limits

- Alignments exist in IFC4X3 files only. Converting a model to IFC4 or IFC2X3 leaves them out, with a warning, and objects along them get a fixed position.
