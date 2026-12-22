---
sidebar_position: 1
title: Installation
sidebar_label: Installation
---

## Requirements

- Grasshopper 1 in Rhino 8.20+ using .NET 8 or .NET 10 (depending on the host runtime), or Rhino 9 using .NET 10, on Windows or Mac.
- On Windows, Rhino 8 in .NET Framework mode (set with `SetDotNetRuntime`), which some Tekla Live Link setups require, is also supported.

IfcHopper needs nothing else: no Python and no IfcOpenShell.

IfcHopper 1.0 includes separate `net8.0`, `net10.0` and `net48` builds; Rhino loads the one for its runtime. See the [release notes](https://github.com/IfcHopper/grasshopper-code/blob/main/docs/RELEASE_NOTES.md) for what was tested and the testing limits.

## Install with Rhino Package Manager

Run `_PackageManager` in Rhino 8 or Rhino 9 and search for **ifchopper**. Install the latest version, then restart Rhino and open Grasshopper 1. The same package serves both Rhino versions.

## Manual ZIP installation

1. Download the ZIP or matching Yak from the [1.0.2 GitHub release](https://github.com/IfcHopper/grasshopper-code/releases/tag/v1.0.2). To install the Yak, drag it into Rhino and restart. For the ZIP, continue below.
2. On Windows, unblock the zip before unzipping it: right-click it, choose **Properties** and tick **Unblock**. Otherwise Windows may stop Grasshopper from loading the plugin.
3. Open Grasshopper and choose **File > Special Folders > Components Folder**. Unzip the zip into that folder. Keep the `IfcHopper/net8.0`, `IfcHopper/net10.0` and `IfcHopper/net48` folders and their dependencies together; Rhino selects the matching framework.
4. Restart Rhino and open Grasshopper. The components are in the **IfcHopper** tab.

## Update or uninstall

If you installed with the Package Manager, update or uninstall IfcHopper there and restart Rhino.

If you installed from the ZIP, close Rhino and replace the folder with the one of the new version; to uninstall, delete it. Keep only one installation: remove the ZIP folder before installing with the Package Manager.

:::warning[Breaking change]
IfcHopper 1.0 is not compatible with IfcHopperShell 0.1. Definitions made with 0.1 do not work with 1.0 and have to be rebuilt with the 1.0 components.
:::
