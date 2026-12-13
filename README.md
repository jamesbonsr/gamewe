# CLEO 3D Viewer

Standalone Android model inspector. This branch is independent from the original gamewe project.

One finger orbits; move two fingers together to pan; pinch to zoom. Supports GLB, uncompressed GLTF, OBJ (optional MTL), STL and PLY. Select external assets together. Geometry counts are position entries and rendered mesh triangles, including instances. The model is centered horizontally and grounded without changing units. Material + triangles overlay is available for static meshes. Wireframe mode is available for animated meshes. Animation clips, axis views, orthographic camera, screenshot, mesh selection, bounding box, grid and sample rover included. No Android internet permission.

Build: JDK 17, Android SDK 35, Gradle 8.7 and Node 20. Run npm install, npm run build, gradle -p android :app:assembleDebug. Debug signing is not production signing. Physical device validation remains necessary.

## 1.1 — ZIP import
Open ZIP packages directly, choose a model if several exist, resolve relative textures, BIN and MTL within the package. Standard ZIP stored/deflate only; no passwords, split or nested archives. Limits: 80 MiB compressed, 192 MiB extracted supported assets, 96 MiB per supported asset, 4096 entries. No external path extraction or network fetching. Tests: npm test. Debug APK signing can differ between CI runs, so uninstall a previous debug build if Android reports signature conflict.
