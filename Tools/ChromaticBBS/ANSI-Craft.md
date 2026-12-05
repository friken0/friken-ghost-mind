# ANSI++ / paint a place, not a diagram

The terminal is a real bounded cell buffer. The boot uses80×25; the reply
adds rows/columns to fit its viewport while keeping16×32 glyph proportions.
Scene art is authored in `ansi-scenes.mjs`, not generated bitmap artwork.

1. **Choose the subject from the current question.** A slit eye meets the
caller; Bitcoin Billionaire gets its real screenshots and a night office;
shared minds get a packet constellation; memory gets its archive; model
selection gets interchangeable cores; the shipyard gets an assembled hull.
Do not paste the same skyline underneath unrelated conversations.
2. **Block silhouette first.** Work in an80-column source painting inside44 display columns beside the single
choice pane. Thumbnail-test the silhouette in monochrome. Name its subject
before adding glow. Keep the pupil inside a circular iris, not a stripe that
cuts through the entire eye. Overlap tapered scales instead of tiling boxes.
3. **Use the whole cell.** `▀` encodes two vertical palette pixels. Quadrants
`▘▝▖▗▞▚▛▜▙▟` encode four samples with two colours per cell. The painter
chooses the least-error pair from those samples. Draw block geometry exactly
in the cell printer; don't depend on an OS font's box spacing.
4. **Design values and materials.** Separate dark contour, midtone, lit edge
and a small highlight. Use three or four related inks per material and an
opposing focal colour. Keep text legible on quiet black. Reserve white for
reflections and sparks. Keep highlights out of the pupil.
5. **Dither deliberately.** `░▒▓` create intermediate values and grain;
checker/interleaved samples should follow form and lighting, not blanket the
whole painting. A metal rim, curved scale and night sky need different marks.
6. **Animate a cause.** Six authored frames can move an iris reflection,
flame tip, travelling packet or curve. Use one caller-owned20Hz clock, a
192-cell art budget, and at most256 registered cells including hotkeys.
No independent scene timers. Don't turn every pixel into unrelated flicker.
7. **ANSI palette → hue travel.** A cell frame may carry `hue:0..360`.
`hue-shift` interpolates the shortest angle between frames while preserving
the source palette colour's saturation/lightness. Source cells remain ANSI
indices. Greys remain grey. This is an ANSI++ display extension; raw ANSI
exports retain the original16 colours. Session themes choose a coordinated
palette and tempo once from a local seed. They never change game randomness.
8. **Interaction has a visual rhythm.** All bracket keys share one breathing
phase; only the key flips while its option or detail is focused. The label
stays stationary and wraps completely. Overflow paginates. Pictures enter
from the centre with a short overshoot/wobble, then use the retained Krex
ImageCamera pan/scan and anchored wheel zoom. Controls remain still.
9. **Keep the serial contract.** Default14400bps /8N1. Offer300,1200,2400,
9600,14400,21100 and56000 as selectable simulation rates. The21100 label is
Prime's requested intermediate setting, not a historical modem standard.
Show a measured local modem-progress bar. Double-click skips the handshake
only, then streams GhostLink. After the physical-screen camera approach,
promote the same canvas into fullscreen, clear it, and stream the new scene.
No animation before its source cell arrives; no spoken overlay before the
whole current program completes. Preparation may run ahead silently.
10. **Witness it.** Capture boot, first meeting, every art subject, a long
wrapped choice, image arrival, live fight, actor overlay, ending and typed
return. Check tall and wide windows, reduced motion, exact hit regions,
actual serial completion and the caller clock. Screenshot quality and
readable choreography are separate from arithmetic/unit-test success.

The glyph fight belongs to the privateer boarding route in MAILRUN2400.
It is not a utility/menu toggle. Blue is the courier crew; red is the raiders.
Cosmetic critical hits keep contenders alive until the exact Causality
receipt resolves the winner, then the losing bodies fall through physics.

## Finished-painting rigs / ANSI++ mesh layer

`ansi-mesh.mjs` captures only the completed painting region from the retained
terminal. Its source cells, text and action rectangles remain unchanged.
A10×10quad grid (200triangles) carries UVs and up to four bone influences per
point. Segment distance computes smooth weights; boundary vertices are fixed.
Short cyclic endpoint keys use smoothstep interpolation. Each posed segment
rotates/stretches its bound points; residual identity weight holds other areas.
Blink uses the two V-shaped lid pairs as its controls and a monotone lid cage
constraint to prevent texture inversion while closing the iris. This is a
CPU2D canvas display layer over ANSI artwork, not an exported ANSI escape.

| Preset | Bones / intent |
|---|---|
| blink | Upper/lower V lids, anchored corners, close/hold/open |
| breathe | One chest/root expansion, rest at cycle boundary |
| serpent | Three phased chain bones, travelling bend |
| flame | Anchored root, delayed curling/stretching tip |
| water | Four phased bones along the lower surface |
| ripple | Four radial bones, outward pulse |
| flutter | Paired wing bones, lift and settle |
| hover | Gentle rise/return with fixed outside frame |
| recoil | Impulse, return and deliberate rest |

Program metadata: `sprite:{row,column,width,height,effect,period,amplitude}`.
Rows/columns share the terminal grid. One painting sprite per screen. Period
is0.5–60seconds, amplitude0–1.5, grid2..24quads/axis, at most12bones. The host
paints the terminal first, then samples the sprite on that same20Hz clock.
Hidden/incomplete pictures do no work; motion hold uses the undeformed source.
The More→ANSI++ motion lab demonstrates all ten rigs. Do not deform choice
text or make the text's hit region follow the illustration's bones.

## Working Door refinement / C26.28

Family portraits use three silhouettes and shaded material planes: steel cell-keyed eyes/mouth, bronze localized lid/jaw bones, and hooded glass with both. The `faces` rig confines influence to the last two faces; its 24x20 grid is the sole denser preset. Other pictures remain 10x10. Every preset must declare row/column/width/height; a missing capture rectangle produces a zero-size sprite, even if its bones are valid. The serpent rest chain follows its authored picture centreline and carries a phased bend.

Beacon is a shore receiver beneath a banded planet, with reflected signal light; shipyard is a swept corvette between service rails, with twin nacelles and exhaust. Use source-cell material boundaries, bevels and local animation, rather than recolouring one silhouette. Current rig/image/aptitude has a persistent CURRENT marker, separate from pointer focus.

## Whole-scene audio and causal workshop contract

Every art field has composed atmosphere, architecture or ground, with local voids kept for pupils and cut-outs. The shared `ansiCymaticCell` maps the existing music bus to bounded hue and material movement. Normal scenes sample128cells; the garden instead uses one coherent audio-driven mesh field per plant, with no scattered cell animation. It changes display layers only, never source glyphs, hit boxes or story state. Silence and reduced motion restore source. The existing20Hz host clock supplies time and measured audio; no extra FFT, microphone or RAF.

All risky workshop routes/orders use exact Causality receipts with balanced GUTS/FOCUS/GLITCH/AWE/INSIGHT5. Display costs, aptitude, target and odds first. Save the sampled outcome before rendering its battle. Failure costs the declared extra resources; resonance refunds one fuel on mail routes. Crew success/failure produces a concrete trial report. A Continue action returns to the same workshop with its result. Back may skip the spectacle but cannot erase or redraw its sampled outcome.

Voice status is explicit in the terminal header: queued/preparing partN ofM/speaking/finished/retry. Starting playback preserves matching in-flight synthesis. The actual M1 measurement still shows about1.68seconds compute per second of uncached audio; this display reports preparation honestly rather than pretending it has finished. No diagnostic actor fixture is present in the production voiceFrame.


## Rendered art and local speech persistence / C26.28

A normal picture occupies44 terminal columns but has an80-column source
painting, sized to the same physical aspect. The retained parser paints that
source into the sprite texture; authored cells, hue travel, music bands and
weighted bones share the host clock. Choices retain their original grid.
The eight-recipe immutable LRU avoids recomputing six art frames on every
hover, resource update or battle tick. A held/hidden painting does no work.

Use `render-ansi-review.py --output <folder>` to inspect22 subjects and two
source frames each. Then inspect the actual browser: source sheets do not
prove bone motion, hue interpolation, speech or click geometry. Do not cover
flat skies and hulls in density glyphs. Group shadow/midtone/highlight, give
the subject a readable silhouette and keep texture at material boundaries.
The review follows the block-first/light-first advice in Lord Soth/iCE's
[ANSI art tutorial](https://www.roysac.com/tutorial/LordSothAnsiTips.html),
with original source artwork rather than copied reference pictures.

[L] cycles ANSI++, ICE, EMBER, PHOSPHOR and NOIR. Remap all16 display inks
for current/future cells, dense art and captions; do not mutate source indices,
serial progress, input geometry, actor voices or RNG. Source ANSI remains
portable16-colour data. The selected theme survives topic navigation.

Pinned runtime/model/voice assets use their existing CacheStorage buckets.
Generated PCM has a separate local `friken-kokoro-generated-pcm-v1` bucket.
Its SHA256 key binds runtime hash, model revision, execution profile, exact
text, actor and speed. Binary metadata retains phonemes and float32 samples;
a body checksum and bounded shape validation reject damage before playback.
A disk hit is checked before starting an inference worker. RAM holds at most
192clips/900seconds; disk holds512clips/256MiB. Storage failures leave memory
playback working and report the limitation. Nothing is uploaded. Same-origin
reloads reuse clips; another device/origin, changed text/cast/profile, browser
storage clearing or eviction needs preparation again.

Connection prepares the entire current/saved reply first, then three opening
passages for each likely next screen, then deeper passages across the rest.
One speculative job runs at a time. Foreground speech has priority and its
own three-job look-ahead; exact clips are deduplicated. Resume the remaining
plan after a hidden tab returns. Explicit Voice OFF stops voice compute.
Preparation runs while the page is open; closing the app cannot keep a web
worker alive. Persistent PCM makes later plays immediate where prepared;
it does not make uncached CPU inference real-time. The actual M1 witness is
about1.68RTF in isolation and2.65RTF under the live face, with some cold
connection passages slower. Retain the performance investigation as OPEN.


## Last-mile drawing and aptitude treatments

The dense painting exists from its first arriving cell. `revealOffsets`
binds each display cell to the exact parser byte count; row masks expose the
same80-column source throughout drawing. Motion starts at completion, from
its rest phase. Do not draw a coarse version and replace it with a finer
texture. Pointer focus changes must not reset art identity or its rig.

GUTS uses a kinetic ram (impacts), FOCUS a precision lance (locks), GLITCH
identity spoof packets, AWE gravity folds, and INSIGHT weak-point traces.
Names, projectiles, gate contact and sound profiles follow the aptitude.
The exact receipt still determines pass/failure/resonance; the spectacle
never changes the probability sample or rewards. Workshop routes use the
same techniques and return to their exact retained resource/result state.


For the Bitcoin Billionaire topic, use its own celebration rather than a
reused castle backdrop: gold Bitcoin disc with a cut-out symbol; original
5x7 block-letter BITCOIN / BILLIONAIRE marquees with moving highlights and
extruded shadow; a readable office skyline; one large colour-cycling office;
quiet staggered ordinary windows; widening gold and office-colour reflections.
The retained source remains cell/block artwork, not an image-model output.

The source workbench links directly to the ANSI++ Animation Workbench and
the music-reactive garden. More lists the animation examples first. Do not
hide the framework demonstration behind an unexplained second menu page.


## Garden clarity refinement

The garden uses three outlined flowers, gold centres, stems and leaves on a
quiet night field. The central flower owns the composition. Its source has
no sparse per-cell tracks or colour-noise overlay. `poseAnsiGarden` maps real
bass to petal expansion and mids to coherent stem/leaf sway. Each plant has
one smooth field, pinned outer bounds and positive triangles. Attack120ms /
release380ms smoothing avoids abrupt movement. Silence/hold returns to rest.
The same20Hz host clock owns this field; no random noise or extra analyser.
Use `render-ansi-review.py --rows 18 --only trip --output <folder>` to inspect
its actual wide source aspect. A static source render does not prove live
music playback; after Prime's stop instruction no further GUI test is made.


## First meeting / reward and picture review

The retained host owns `reward({from,to,label,bonus})` on its existing20Hz
clock. Serial completion, actor overlays and pending Causality resolution
hold the payoff; reduced motion keeps a steady card. Labels, source inputs
and hit regions remain fixed. See Turn-Out-Of-Time.md for the shared
first-meeting, local-discovery and one-time reward contract.

### Time-addressed plates

A reply node can name an existing scene with `ansiArt`. The opening still
travels through the same ANSI serial stream. A scene with a `frame(seconds)`
sampler then animates its glyph positions in the retained art aperture.
The host supplies time, caps sampling at 15 Hz, and holds the visible
frame when motion is paused. The display frame leaves the serial buffer,
hit regions and transcript intact.

`spiral-galaxy` projects two spiral arms into a tilted plane. Dust trails
sit behind the bright arm ridges. Each star carries its own radius,
phase, height and angular drift. The outer stars move faster for this
illustration. `monsoon-ridge` stages layered silhouettes and distant
lightning. Both emit ANSI quarter blocks with indexed colours, including
when the viewer selects another terminal palette.

## Nested glyph detail and tall arrivals

`ansi-detail-plane.mjs` keeps one authored world-coordinate sampler and
three bounded glyph levels. Each level doubles both axes: one parent
cell becomes four children. A viewport samples only visible cells;
the default cache holds at most 24,000 cells. This reveals new structure,
not a stretched bitmap, and is not unlimited detail or infinite zoom.
`ansiQuadrant` encodes four subcell samples as a glyph plus two indexed
colours. These modern quadrant glyphs require the ANSI++ renderer;
they are not a claim of byte-for-byte CP437 compatibility.

Keep the subject recognizable at level zero. Add ribs, seams and joints
at level one, small fasteners at level two. Keep coordinates and material
boundaries consistent across levels. A finer pass must clarify an object,
not fill its quiet areas with checkerboard noise. Account for physical
cell aspect before sampling circles or tilted surfaces. HQ's original station sampler remains an early consumer; HQ now uses
mathematical fractal fields for its main art.

`ansi-scroll-document.mjs` builds a bounded tall file: clear once at its
start, then write rows with CRLF. Linefeed at the bottom scrolls naturally.
Do not clear for each incoming row. Its retained `window(top, rows)`
provides scrollback without replaying the entire transmission. HQ uses
this for its welcome illustration, separate from normal board-room
navigation. Space holds/resumes the serial clock without catching up
on resume; Enter reaches the board; Page Up/Down inspect received art.
Reduced motion receives the still immediately. New scenes still replace
old animation tracks: scrollback must not resurrect obsolete overlays.


## HQ mathematical ANSI fields

`ansi-fractal.mjs` exports Unity menu-family escape sampling, shade-cell
encoding and a retained-host overlay. Maintain the same world bounds and
physical cell aspect across 1×, 2×, 4× and 8× grids. Receive the coarse ANSI
plate, then stream each finer grid over it in the same baud-driven duration.
The terminal keeps command ownership. The plate owns reception progress,
and the camera owns sampling. Zoom and pan preserve progress, while drag
can reproject the current raster until the new view settles. Cache field
values for palette flow. The fourth grid reduces the per-cell shade mask
to keep the overall backing raster bounded. Reduced motion receives a still.

### Refinement after reception

Keep the base ANSI stream as the source of hit regions and text layout.
Refine only art rectangles. The shared mesh stage can refine a procedural
palette sampler before deformation and composite the original keyed cells
back over it. This keeps the blink, water glints and machine lights on
their authored clocks. Galaxy, weather and aurora plates expose the same
scene to both the base ANSI receiver and the finer sampler. The music-driven
garden refines its texture before the cymatic mesh bends it. The bespoke
point-and-click relay still owns its own live animation.

The HQ fractal separates the camera, the color clock and the courier.
Retain the actual painted layers, including a partial fine pass. Reproject
that ink at the current palette phase. During a drag only exposed areas
show the coarse preview. After release, the retained ink remains until
new samples of equal or higher detail cover it. Draw the courier over that
composition, with a distinct silhouette, bevel, plating and lights.
The Detail filter stays within the selected ANSI palette and uses the
fraction of escaping probes to dither the boundary. At eight passes the
last four tiers increase spatial density within a 1536×768 sampling
budget. Tiers seven and eight spend extra probes at mixed edges and
narrow escape bands. Print strokes follow local contour samples and
decrease in size at higher tiers. Field and illustration samples run in
short slices.

The lower-left ink loupe magnifies the composed art 12×. Its separate
glyph strips show cells from the received base, intermediate, and latest
passes at the same point. The mesh presentation reuses the same control
and reads its received art or the source ANSI cells. Pointer motion or
arrows move the inspection point, and Escape closes it.

## ANSI++ local lighting

Keep the serial stream in ordinary ANSI. The renderer accepts optional
`animation.ink` entries addressed by 1-based `row` and `column`.

```js
{
  row: 9, column: 22,
  dim: 11, dither: 'ordered', bloom: 7, pass: 4,
  light: { kind: 'point', color: 14, power: 9, radius: 1.5, flicker: 6 }
}
```

Brightness and bloom take integer values 0–15. Dither offers checker,
ordered, diagonal, reverse diagonal, crosshatch and scanlines. Use it
on a material or an edge where it helps the eye. Flicker 0 holds the
light steady. The remaining 15 profiles range from a slow breath to
relay and storm pulses. A light accepts its numeric mode or name, including
`slow-flow` and `candle`. Optional `rate` scales time (0.05–8) and `depth`
sets modulation strength (0–1). Reduced motion settles lamps to steady.

A cell can carry `bloomShape: {core, halo, white, falloff, aspect}`.
The core and halo are independent radius multipliers, and `white` sets
the size of the white center. `falloff` accepts `tight`, `soft`, or
`mist`. The same object can replace the aspect argument to `put.bloom`
for a projected region or be attached to a surface fixture.

Use a broad halo on the base pass and tighter white-centered blooms
as the details come in. A few lights should name the focal points of
a scene. The renderer caps terminal lights at 64 and caches its
gradient kernels and dither masks. It leaves the received cells and
their hit regions intact.

For sampled artwork, `packAnsiInk(paletteIndex, dim, ditherIndex)`
carries material ink in the artwork pass. `packAnsiGlyph(ink, glyph)`
adds an authored character stroke in the same sample word. Station
recipes place material dither, hardware marks, local point or area lights,
and short color cycles on their fixtures. Signals wait for the fixture's
own pass to arrive. The courier dims the same
hull in cutaway and leaves the corridor lights, LIFE bay and walking
captain at full exposure.

### Retained glyphs and surface light

The sampled plate carries two kinds of detail. The opaque samples refine
color, silhouette and dither coverage. Authored `inkLayers` carry transparent
glyph strokes that accumulate over that sampled paint. Each band has a
1-based `pass` and world-space `marks` with `u`, `v`, `size`, `glyph` and
palette `ink`. Optional `alpha`, `bloom`, `pulse` and `hue` affect the
mark only. Place a coarse rail or emblem first, then engrave smaller
strokes beside or across it. An empty fine cell leaves the earlier art
visible. Still glyphs share a cached raster across actor, audio and
light updates. Only animated marks and actual artwork changes repaint.

Use `surfaceLighting` for lights that belong to the physical plate.
World-space radius survives both camera zoom and later ink passes.
Paint the wash onto the sampled color before glyphs and people.
Use `down` for a soft directional wash and a point lamp for a compact
pool. Small glyph blooms remain tied to the emitting pass. Keep a dark
or neutral surface close to the source so the light has contrast.
The existing per-cell light and mesh composers retain their own paths.

## Local morphs and layered particles

[Life Arena](life-arena.html) is the browser witness for the ANSI++ creature
plates, local morphs, and particle passes. Serve the Chromatic BBS directory
over loopback and open the study. Its ten creature plates are RGB ANSI++
quadrant cells with transparent edges. Weighted idle and attack rigs use
the same bone interpolation and mesh painter as the ANSI lesson.

A local morph uses its own bounds and pose on the caller's clock. In
[ansi-scale-region.mjs](ansi-scale-region.mjs), scale rows overlap, shift
with flex, and catch local glints as the face changes shape. The iris has
its own lid mesh. Keep the scales behind the aperture so the eye can shut
without stretching the whole face. [ansi-wave-region.mjs](ansi-wave-region.mjs)
defines an anchored wave for sampled fields or captured plates. Use it
on cloth, banners, signs, or other bounded regions. The Bio Arena pennant
and New Earth merchant projections reuse the station's retained overlay.

[ansi-particles.mjs](ansi-particles.mjs) takes a finite age in seconds, a seed,
and source and target coordinates. Recipes select a jet, arc, bolt, burst,
orbit, cut, or storm, with a particle count, lifetime, spread, gravity, and up to
four ordered glyph passes. The sample presets use three passes:

1. Haze lays down smoke, snow, interference, or dust in light shade blocks.
2. Body carries the flame, shard, lightning stroke, or rock silhouette.
3. Core adds the bright pixels and sharpest glyphs.

Each pass has its own glyph playlist, RGB ink, size, opacity, and optional
hue or bloom. The painter visits passes in compositing order. Lowering
the pass count preserves positions, timing, and seed. The same passes
paint onto the arena canvas or into the retained field's glyph callbacks.
New Earth uses them for projection motes and Bio Arena impacts.

Budget at most 192 particles per emitter. Sampling is deterministic and
returns no particles outside the emitter lifetime. Reduced motion
samples a smaller set and omits particle bloom. Presentation consumes a
saved hit or miss in the game, or an explicit preview action in the study.
Keep damage, stamina, and other battle state with the combat owner.


## Reviewing ANSI++ art and effects

Use the retained ANSI++ viewer for art studies and visual engine tests.
[Life Arena](life-arena.html) and Station Studies use
[mountAnsiFractal](ansi-fractal.mjs) and the shared
[Station Studies camera](ansi-review-camera.mjs). The camera supports
Wide, Near, Detail, wheel zoom at the pointer, hold to aim, drag to pan,
right-click to zoom out, and keyboard zoom and pan. The viewer provides
progressive pass limits, pass replay, and the 12× ink loupe.

For bounded in-scene captions, use `put.textBlock(text, x, y, width,
height, size, ink, {maxSize, maxLines})`. The shared compositor measures
the active font, wraps words and long tokens, fits the available height,
and clips to the requested rectangle. Coordinates share the retained
camera. Font `size` is a fraction of the projected art height; `maxSize`
caps physical font pixels. Use a front depth region for scene subtitles.

Feed authored art through the renderer's sample callback. For raster
references, [ansiReviewSource](ansi-review-source.mjs) samples the original
pixels as RGB ink, so zoom and refinement can read the source again.
Composite moving ANSI ink with the retained foreground layer. It shares the
same camera, clipping, and loupe as the background. Check the whole frame
and an actual close-up before handing off a review.

### Calibrating painted relief

In Bio Arena use `?specimen=brine-kite&yaw=16&hold=1&view=near`.
Compare `pom=mixed`, `pom=whole`, `pom=regional`, and `pom=off` at
the same pose. Keep the pointer off the artwork during the comparison.
`bodyGain` and `regionGain` are optional review multipliers, both
defaulting to 1, capped at 1.60 and 1.50 respectively.

Give the body its broad form first. The silhouette and interior move
together under a soft hull projection. Then add radial relief in the
source painting where a membrane, shoulder, or plate should stand proud.
Keep the ray inside the silhouette and give an eye core about 28% of
the local safe movement. Fade the extra relief around floor contacts.
At +16° Brine Kite requests a ray of 27.3% of its texture width before
material, pass, and clearance limits. Its median interior limit is
6.0%; Seep Drill is 5.2% and Dune Tripod 4.2%. These are ray spans,
not how far the artwork moves on screen. If an important feature has
too little clearance or its relief bends incoherently, revise its plate.

For rooms, put depth in the architecture and give movable props a clean
plate, their own matte, and a floor contact. In Aldari Arrivals, walk
across the aisle and zoom to compare the window, passage, and cart.
`pom=off` in the Aldari review isolates the same painting. The planet
stays procedural and is sampled behind the window.

### Depth in retained ANSI++ overlays

A glyph can carry `{depth}` in the style argument to `put.glyph`.
Use `put.depthRegion(depth, paint)` to give a cell plate and its ink and
bloom the same depth, or pass depth as the sixth argument of `put.layer`.
Depth is a finite number from −1 to +1. Zero shares the art plane.
Depth commands draw from lowest to highest, keeping authored order at equal
depth. The host can pass `depthOffset: [x, y]` in normalized art coordinates.
Each depth command moves by that vector multiplied by its depth before camera
projection. These values are retained overlay metadata for occlusion and
parallax. The serial ANSI stream continues to carry glyphs and colors.

[The Frik arena](life-arena.html?view=frik) combines separate shell and fluid
plates, lights, and particles with both kinds of depth. At each render pass it
fits RGB foreground and background colors to quadrant glyphs. The loupe reads
the cells used to paint the visible regions and lists their depth. The original
ten animated plates still use their authored fixed-resolution cell grid.

[Shalehook](krex-fauna.html) uses the same review renderer and camera to
sample projected body sections, folded mineral patterns, and interlocking
armor seams procedurally. Its anatomy and surface finish are seeded independently.

### Articulated supports

[ansi-limb.mjs](ansi-limb.mjs) separates a leg's pose from its visible
sections. The two-bone solve takes a hip, a target foot, two lengths, and a
knee direction in model coordinates. A reachable target stays exactly
planted when the hip shifts. Beyond the reach limits the returned foot
stays on the valid extension of the limb. Use that returned foot for the
sole and digits as well as for the lower section.

Each projected section has an independent taper, bend, and belly. At an
ANSI sample it returns front depth, a surface normal, and coordinates
along and across the bone. Use those coordinates for material boundaries
so armor follows the leg as it bends. Shalehook's neutral, crouch, and
brace share the same foot anchors. Compare them in Clay to review the
silhouette and the socket, knee, and sole connections.

### Procedural World Fauna

Build a body from sections along its load path. A loft station sets its
position, lateral offset, width and front height. The section profile then
sets the surface between its ridge and edge. These controls let a part
change silhouette when it bends, without enlarging a generic dome.

Each planet rolls from seven shared profiles and seven local ones:

- Krex has imbricate plates, split keels, dovetail bearings, obsidian
  blades, shards, furnace channels and wedge soles. Lap seams catch
  light at the plate edge; keyed shoulders seat into darker joints.
- Frik has nacre lobes, capillaries, valves, hydrofoils, gill combs,
  cisterns and pedal folds. Pairs of raised lips frame gaskets and
  channels. A membrane hem follows its actual scalloped free edge.
- New Earth has bark folds, tendons, knuckles, quills, bracts, seed pods
  and split hooves. Grain branches at growth seams, and interrupted
  stitches articulate collars and hinges.

[The loft profiles](ansi-fauna-profiles.mjs) and
[articulated sections](ansi-limb.mjs) return front depth, normal and
local ink coordinates. The renderer resolves them with the existing
depth bins and material sampling. Living Form bevels, lofts, cuts and
crystals supply local assemblies such as inlet and sensory housings.
Seed body asymmetry separately from the InfiniTexture finish. Verify
the silhouette in clay and keep the same attachments in the attack
and guard poses. Treat these as projected ANSI geometry.

[World Fauna](world-fauna.html) uses thirteen mathematical body plans across
the Krex homeworld, the Frik homeworld, and New Earth. Each specimen
samples its current pose through the retained ANSI++ renderer. Shalehook
reuses its planted support rig. The other bodies combine projected shells,
tapered sections, and membrane panels. [Fauna finishes](ansi-fauna-surface.mjs) combine InfiniTexture height,
pigment, wear and roughness with planet tissue rules and a distinct
procedural motif for each creature. Cinder Ram grows offset cinder
scales, Glass Lancer shows fracture arcs, Cistern Snail lays down
spiral growth bands, and Voltlynx grows staggered tufts. Each uses
part coordinates, so the relief moves with the creature. Each creature has a light
at an anatomical feature, a regional glow, and its own particle preset
and attack timing.

The retained viewer accepts a numeric `artFrame` and an `artPose(frame)`
callback for sampled geometry. The pose is captured once per in-progress
sheet and passed to its sampler. Completed animated sheets swap into view
together with their pose, which an overlay can read as `put.artPose`.
The alternate buffer is reused after each swap. Enable `quadrantInk` to
fit each sampled cell to two RGB inks and a quadrant mask. A sampled
`packAnsiGlyph` mark can print over that base in contrasting ink. Fine
passes share one print area across adjacent sample cells. The loupe reads
the base mask and the actual selected stroke. Plain RGB samples in the
color renderer show as swatches in the loupe. Higher passes sample finer
geometry and material detail. Clay isolates the form. Hold motion, then
press Attack or Miss to inspect an impact pose.

### Anatomy, move stacks, and target turns

World Fauna adds eight articulated legs on Riftskitter, a traveling support
wave on Drillback, hocks and a striking forepaw on Voltlynx, and four
independent arms on Choirhand. The attack pose exposes an anatomical socket
for its light and effect tracks. Shalehook bends its tail, Cinder Ram opens
its jaw after a neck windup, and Glass Lancer swings its foreblades.

An effect track names a motion law, a start time relative to impact, a
duration, an origin, glyphs, a depth, and optional bloom. Stacks can combine
ground wakes, fracture bursts, flame, cuts, wavefronts, orbiting bindings,
notes, and other laws without creating another particle painter. Level 2
scales reach and adds authored tracks to the same move. A miss excludes
target-only impact tracks. The arena owns hit resolution and status
durations. Target turn advances burn and poison ticks, skips disabled
turns, redirects controlled attacks, or resolves the creature's chosen
guard. Sound uses the existing battle audio bus.

### Carved anatomy in World Fauna

The close-up arena is a hybrid depth sampler. Swept limbs and membrane
panels still resolve analytically. Major faces, pockets, and shell
assemblies use bounded local ray queries against the existing Living Form
distance fields. The author specifies positive masses, their blend radius,
and cutters that affect only those masses. A cutter can expose its own
lining, a recessed lens, or an opening through to the next depth region.
There is no bitmap input. The same ANSI pass samples both representations
and reduces the visible ink to quadrant characters.

World Fauna uses species-specific finishes and local InfiniTexture samples
for height and roughness. Repeated structural marks follow the part
coordinates. The Clay control suppresses most material response to expose
the geometry. Move stacks can start before release, travel through the
scene, and leave separate contact-only traces. A miss skips contact tracks
while keeping the release. Level 2 keeps its authored follow-through.

### Painted relief plates / Tidelock Amphitheatre

The painted arena batches RGBA color, body depth and material height at the
quadrant probe locations. Its linear POM tangent ray and secant crossing
follow StarDiverShade. StarDiverSpom's grazing and groove tests contribute
an internal dark lip and occlusion. The posed coverage is sampled before
the relief ray, and a clearance map limits travel toward any alpha edge,
including teeth, tendrils, and open jaws. The ray cannot punch through the
matte. Height gradients supply moving highlights; the overlapping fighters
also resolve their order from height. See [the art kit](art/frik-station/README.md)
for channel definitions and reproduction instructions.

The optional `sampleArtBatch` receiver takes the same bounds, refinement
jitter and pose as scalar artwork, and writes interleaved packed RGB probes
for the received cell range. The renderer still prints the glyph grid,
receives all passes, and supplies inspection bands to the shared Ink Loupe.
Only the top complete sheet receives new animation frames after reception.
The host measures new presented poses as art FPS separately from callbacks.

Fifteen authored pose scores use separate body paths, two soft anatomy
zones, and signature move timings. The compositor keeps the texture and
alpha in the same posed coordinates. Effect stacks print glyph particles,
lights, hit and miss readouts in the arena coordinate space. This is a
single-view relief study; it cannot reveal an unpainted side. It lives
beside the previous Frik study and procedural World Fauna.

The [Tidelock motion audit](ANSI-Motion-Audit.md) traces the shared terminal,
retained receiver, deformation, lighting, and combat paths. Fine ink can
opt into native backing resolution independently of the motion display
filter. Painted material profiles stay attached in posed source coordinates
while the pass selects relief frequency and ray budget. The arena's second
tier is a separate score with a body contact hold and staged glyph paths.

### Living volume arena

[Living Volume Arena](organism-arena.html) puts bounded 3D Living Form
bodies into the painted Tidelock room. Its joint graph poses child limbs
and effect sockets in 3D. The room uses the Painted Relief study's
shared smooth-height room projection, while both bodies use real
nearest-depth queries.
The retained receiver composes progressive quadrant ink, optional GPU
batch marks and effect characters. The same camera and loupe inspect
every source. See [the growth grammar and depth contract](ANSI-Living-Volume.md).

### Tagged plate rig and painted particles

[The plate rig](ansi-plate-rig.mjs) puts tags in rest UV and ground contacts
in stage coordinates. Named two-segment chains weight the sampled ANSI ink
by distance from the posed segments. Fixed foot targets use the existing
two-bone solver; a launch releases the plant constraint. Tendrils carry
independent phase and follow their root. The Wyrm's lower jaw and the
Raker's foreground claw have feathered masks and hinge transforms. The jaw
opens on the action envelope and briefly samples a previous hinge angle at
release; the eye has a local blink. Texture displacement never decides
whether a tagged part covers the pixel.

[The particle kit](art/frik-station/effects/README.md) describes the atlas,
emitter recipes and depth compositing. The four relief region modes are
center falloff, stronger rim, traveling radial pulse, and angular spiral.
Their gain and frequency are per specimen. Pass weights still control the
budget. Painted effects use a short interior height trace and preserve the
source matte, including open spaces between branches and tendrils.

### Shared arena relief and effects

Painted Relief and Living Volume import the same POM ray walk, regional
waves and SPOM shadow function from [ansi-parallax.mjs](ansi-parallax.mjs).
The painted source provides body and material height. The volume source
provides the ray hit, local texture coordinates and view direction.
Clay leaves the volume surface exposed for comparison. The arena keeps
world-space displacement and the matte consistent across zoom crops. Fine
passes bring in material lighting, specular and groove shadow as the
ink grid can resolve them. An already-received arena redraws the current
grade at a new camera crop without restarting reception.

Both studies use [ansi-painted-fx.mjs](ansi-painted-fx.mjs) for the shared
atlas, emitter timing, particle fragments and depth composition. An
emitter follows the posed socket. Strike and target effects enter the
same ANSI sample as the arena and fighters. The painted actor supplies
plate depth and the volume actor supplies projected ray-hit depth.
The latter uses a smaller sampled raster during live motion and refines
the full sheet while held.

The [action score painter](ansi-action-score.mjs) receives the attack
timeline, source, destination and hit result from its host. Painted
Relief, Living Volume, and the HQ Bio Arena all use it for glyph phrases
and particles. HQ uses its existing turn and hit receipts as input.

### World-reference roster and hybrid performance

The [performance audit](ANSI-Arena-Performance.md) covers the three
lineage kits, independent anatomy clocks, the living room, modular
paint on SDF geometry, and the ten priorities for an offline creature
compiler. The painted studio retains the original exhibition alongside
the new fifteen-member world roster. Living Volume contains three
seeded test families with swappable pose-bound art modules.

### Arena exchanges and smooth room relief

The shared room rounds search-height cliffs at bake time and bounds the
slope for the maximum pointer ray. The result is a single crossing
throughout the view. Bisection and subpixel refinement resolve the
projection; crisp material still lights the grooves. A flat room does
not use the Unity silhouette cutaway.

[Painted attack scores](ansi-arena-attack-motion.mjs) use independent
root, head, rear, jaw, plant, tail and organ tracks, rather than one
attack squash. Every creature has two moves at two levels, plus a
defense. The [exhibition receipt](ansi-station-exchange.mjs) owns the
block and counter clocks. [Living Volume scores](ansi-volume-attack-motion.mjs)
apply the same action landmarks to actual joints; the bout receipt
selects the move, reach, cost and impact.

## Mirroring authored ink

[ansi-mirror.mjs](ansi-mirror.mjs) mirrors a normalized scene or layer
horizontally, vertically, or on both axes. Use the same coordinate transform
for ink, opacity, material depth, and attachment points. The optional
`region` bounds the transform to a rectangle. Coordinates outside it
continue to sample their original source. Latch uses this to face the
terrain in Amber Moon while keeping the rest of the scene in place.

### Pixel-bounded and unthrottled studies

A retained study may supply physical `pixelBounds`, including display
pixel ratio. Progressive sampled quadrants and the backing stop at that
ceiling. Requested grades retain their detail language as the world
window changes. `instantPasses` lets diagnostic studies receive each
available pass immediately. Normal carrier-driven Doors keep their own
transfer clock. Frik Infinizoom exposes all eight grades and a Filtering
toggle using the shared `smoothInk` and `smoothSprites` controls.


### Live sound and staged subjects in the Frik review

The Frik study's native cymatic overlay is available at every selected
pass and reads current analyser bands over the last complete RGB frame.
Its Memory controls compare three authored editions using the same camera.
Actor transforms own eye gates, glyph marks, lamps and contact positions;
move that common transform rather than nudging each dependent separately.


### Frik procedural GPU field backend

Frik Infinizoom now evaluates authored scene math, inverse body deformation,
colour grading and relief in WebGL 2. The existing put.layer presents its
GPU-resident canvas. Native cell plates, glyph marks, lights, camera and
loupe remain in the shared viewer; its pass and physical bounds stay fixed.
Normal playback has no pixel workers or framebuffer readback. The loupe
requests only its small inspected region. A bounded GPU queue retains a
complete frame under pressure instead of lowering the selected grade.

Run compile-frik-field.mjs after changing an authored field function;
--check verifies the generated shader matches source. The compiler accepts
only the documented numeric subset and rejects unsupported syntax. The
CPU reference remains in explicit accuracy/performance diagnostics, never
as an automatic runtime fallback. See ANSI-GPU-Performance.md for current
measurements, reproducible fixture URLs and scope.

## Native world renderer / 2026-11-20 quality pass

`renderCells` (ansi-native.mjs) fits every cell from its four quadrant
samples. Where quadrants disagree (a silhouette, or light crossing a ramp
step inside one material) the cell takes the least-error pair of ramp inks
and the matching `▀▄▌▐▘▝▖▗▞▚▛▜▙▟`, so blocks carry light as well as outline.
Uniform cells stay solid; a neighbour on another step of the same ramp makes
a one-cell `░▒▓` seam (thresholds at the 12.5/37.5/62.5/87.5% midpoints).
Outlines darken a quadrant, not a whole cell, facing the brighter neighbour,
so their weight is the same at FINE, CLASSIC and CHUNKY.

Options: `stable:'key'` holds each quadrant's ramp step until the light moves
past the rounding midpoint by 0.12 (no shimmer while animating);
`gradient:[mat]` (or `ramp.gradient`) shades that material by a 4x4 ordered
dither anchored to `anchor:[col,row]` instead of flat plateaus. Use it for
large smooth fields only (the room sky). `accent:[mat]` (or `ramp.accent`)
lets thin features win any quadrant they touch under 2x2 edge passes.

Painting is whole-pixel. `cellGrid(W,H,dpr)` (render-settings.mjs) gives
cells of `round(cell*dpr)` device pixels, centred with at most a quarter cell
of over/underscan; `paintCells`/`paintGlyphs` lay every cell, block split and
VGA shade lattice on integer pixels (even cells of 12px+ at half resolution,
doubled). Glyph tiles are rasterised at the cell's real size: centre sampling
when enlarging, any-pixel coverage below 8px so FINE keeps its strokes.
Use `gridPoint` for exact pointer-to-cell hits on such a grid.

Edge passes: `passGovernor()` returns the samples to use; AUTO remembers the
measured cost of one and two passes, switches only after a dwell, and doubles
the dwell each time two passes overrun. Every native scene honours it.

Themes: `ansi-ramps.mjs` holds shared `MATERIALS` ramps and the theme grade.
The board's theme (F2 → Theme) remaps its 16 inks and also sets an affine RGB
grade, fitted from the ANSI++ inks to the theme's inks, that renderCells
applies to every authored ramp. ANSI++ is the identity. `rampLint` flags
ramps whose luminance does not rise step to step.

## Heavy lifting off the main thread / 2026-11-20

Fractal loops run on the GPU: `gpu-escape.mjs` computes a whole escape grid in
one draw and one `readPixels` of w*h floats (the only bus traffic). Mandelbrot
uses perturbation (float64 reference orbit, float32 deltas with rebasing), so
the room poster keeps exact counts past a million-fold zoom; other families
iterate in float32 and refuse spacing too fine for it (the descent's worker
pool covers that case). The room poster reads its own renderer sample from the
grid; the descent's `escapeGrid` uses it before its workers.

Scene sampling runs on CPU threads: `renderCells` is split into `sampleQuads`
(the authored sampler, the expensive half) and the fit. `ansi-scene-pool.mjs`
deals bands of rows to workers that import a scene module exporting a sampler
factory (`roomSampler(state)` in `room-world.mjs`) and return transferred
quad buffers; the page fits the newest finished frame. A scene module must be
pure: per-frame values arrive as plain data (`roomState` in first-room.mjs).
The next step is the GPU port of these samplers through compile-frik-field.mjs.

Text is never shrunk with the art: `textLayer` (ansi-text.mjs) is a native 8x16
VGA grid for HUD, panels and captions at every cell size.

## The GPU road / 2026-11-25

A scene on the CPU road is a JS `sample(x, y)` run for every quadrant on the
pool's threads, then fitted on more threads, then painted. Measured on
Prime's M1 (the perf log, `/api/perf`), the InfinityEye at EXTREME spent
about 300 ms sampling and 50 ms fitting a picture: 9 pictures a second,
with the display idle. The cost is the road, not the scene: a quarter of a
million JS calls a picture, on a laptop whose efficiency cores set the pace
of an even deal (`Pool.ThreadFast` / `Pool.ThreadSlow` now record that spread).

`ansi-gpu-cells.mjs` is the second road. A scene says its sample in GLSL
(`vec2 sceneAt(vec2 uv)` -> ramp row, light) and the card draws three passes:

1. SAMPLE: a fragment a sub-cell; the light takes its ramp step (inks still
   come only from authored ramps, graded by the theme).
2. FIT: a fragment a cell; the two inks furthest apart are the cell's pair.
3. PAINT: a fragment a device pixel; its sub-cell takes the nearer ink.

Every display frame is a new picture; there is no pool and no warp. A cell
is still two inks and a block glyph. Sub-cells are quadrants (2 x 2) or
octants (2 x 4, the Unicode octant blocks: square sub-cells, twice the detail
down the screen); SETUP's Edge passes picks them on this road (ONE:
quadrants; TWO or AUTO: octants). There is no supersampling: a painting's
smaller copies are filtered ahead of time (a block keeps its commonest colour
family), and closer than a texel a sample the lookup is dithered on the 4 x 4
lattice so magnified texels weave instead of standing as squares.

The InfinityEye is the first scene on it (`infinity-eye-shader.mjs`, its
data written into the shader as constants; `infinity-eye-gpu.mjs` loads the
paintings as array textures). It has no CPU sampler any more. At the M1's
screen (2880 x 1608, 480 x 131 cells, octants) the card's time on the
authoring machine's 7900 XT is 0.2 to 0.3 ms a frame.

Text in the picture stays in the picture: the room's plaques are GhostVGA
glyph bits in a texture, engraved by the shader, resolving as the camera
comes close. Nothing is stamped over the art but the caption strip and the
camera's own aim box.

Moving another scene here means saying its sampler in GLSL. The room, the
station and the BBS scenes are large JS samplers; they stay on the CPU road
until each is ported.

### Porting a CPU scene: hybrid layers, a stage at a time (2026-11-26)

A big scene is a heavy backdrop over the whole picture and small, intricate
things over it (a ship, people, trams). It moves to the card a stage at a
time, never in one rewrite, as two stacked canvases:

- the card (a WebGL canvas, under): the stage's backdrop in GLSL, a new
  picture every display frame at the live camera;
- the pool (the scene's 2D canvas, over it, cleared each frame): the same
  scene sampler asked for its sprites alone (a `layer` in its state; null
  everywhere else), fitted onto a transparent ground (`background:
  '#00000000'`), so a sprite's edge cells leave their empty quadrants clear.
  A sampler that sets `sample.bounds` ([x0, y0, x1, y1]) is asked only for the
  cells inside them (`sampleQuads`): a ship costs her own cells, not a screen.

Which layer is drawn follows what has landed from the pool, not what was
asked: a sprite picture goes over the card's backdrop (drawn at this camera),
a whole picture is the picture. A stage change never flashes.

The card's ramp table may be the scene's own table by material id (row = id),
so a ported stage names the same materials as its CPU sampler; the engine's
noise (`GLSL_NOISE`: hash2, noise2, fbm) is bit for bit the JS, so grain,
stars and clouds land where they did. A sampler's shared plan (positions,
lists, per-frame constants) is one function both renderers call
(`galaxyPlan`): the card receives it as uniforms.

Done: StarDiver's hyperspace and galaxy map (voyage-gpu.mjs, friktal-shell.mjs), and since 2026-11-27 its system map
(the worlds' fractal ground, clouds, rings, moons, orbits; the star from forgePlan) and orbit up to the flight (the
globe's ground as two passes ahead of the scene: the escape fields, then the settled coast and the heights its relief
light reads) and your ship's hull (ship-forge-gpu.mjs: shipField in GLSL, equal to the JS at every sample), the pool
drawing only the station and her cutaway deck over them (voyage-layer.test.mjs). That card runs in a worker
(ansi-gpu-card-worker.mjs, `createCardWorker(canvas, {module, factory})`, any GPU road engine): ANGLE on D3D compiles a
program at its first draw, which froze the page for 25 s while the voyage's compiled; in a worker the page never waits
(the longest stall measured on a cold start: about 0.1 s) and shows the card once the worker has drawn a frame;
the room's deep tier past the planets (room-gpu.mjs, first-room.mjs: the real
sky and its figures, the procedural stars, the band and the galaxy, the Sun
forged on the pool as the sprite), its Earth tier (the globe from the planet
atlas texture; the Moon, the city's lamps and the Knight as the sprite layer) and
the film's hyperspace (the pool draws only what its iris opens on; 2026-11-27).
The station walk's bare deck, stage one (station-gpu.mjs, station-walk.mjs; 2026-11-27): station-world.mjs's ceilings,
walls with every area program (airlock ring, dock struts, freight door, arc, garden, lantern bays, terraces, imprint
pods, the landing's board and kiosk, the cinema's marquee, arcade, rain, sun court), each race's props, lamps, plating
and windows, the floor with its sheen and contact shadows, the slab, the hull's band, the planet behind the glass, and
the lit print of door signs and boards (each string's vector field and small form baked once into a text atlas from
station-print.mjs printField). Both renderers draw from one plan (station-world.mjs deckPlan). The pool's sprite layer
(S.layer 'sprites') is the people, the trams, every site screen with its own art (station-screens-art.mjs), the
dressing, a door's room, the posters and overlays, a site's lift shafts and the station outside. The card holds only
while float32 does (station-gpu.mjs cardView: a sub-cell at least 48 float steps of the view's largest coordinate);
deeper, the pool's whole picture. On D3D11 its program takes about a minute to build the first time (the pool draws
meanwhile; Chrome keeps the binary after).
Next, in Prime's order (2026-11-26): the rest of the room's zoom-out (Sol,
the Earth, the city, the house and the room); StarDiver's system map, orbit
and stations (the planet ground may go back to the fractal surfaces); the
station walk's architecture under its people and trams.

An overlay goes on the card too (2026-11-27): `createGpuCells(canvas, {scene,
ramps, overlay: true})` draws onto a clear ground, the GPU form of the CPU's
`background: '#00000000'`. A `sceneAt` row of -1 is nothing there, an edge
cell keeps its empty sub-cells clear, and the canvas is kept between draws.
Friken.Ghost is drawn this way (`ghost-actor-gpu.mjs`), both the big face and
the corner face. Neither has a scene pool any more.

Mind the D3D compiler (Windows: ANGLE on D3D11). It inlines every call and
unrolls every loop it can see the end of. Ghost's program took 22 s to build
from cold. Two changes brought it to 3.4 s: one call site of each heavy
function inside loops bounded by `n * uOne` (a uniform 1), and `pow(abs(x),
6.)` in place of `x*x*x*x*x*x`, which alone had cost 18 s. Time a new
scene's cold build in a fresh profile; Chrome caches the build after that.

A deep zoom never hands the card a world coordinate. The room's camera goes
to a view 2^62 world units tall and the card works in float32, so the main
thread (doubles) works out each layer's own frame at the view's centre (a star
octave's base cell as an int and the fraction into it, the sky point under the
centre, the galaxy's kiloparsecs) and the card adds only the screen's offset in
that layer's units. Whatever a sampler builds once a frame from data (the real
sky's quadrant grid from 9,000 catalogue stars) is built on the main thread
and uploaded as a texture.

The card keeps the CPU's edge pass: `draw({vote: 2})` takes a 2 x 2 vote in
every sub-cell (the material most samples found, at their mean light; an
accent wins wherever any sample found it), so a star a quadrant wide shows as
it does at TWO. A ramp's flags ride in the ramp table: `gradient` (a glow)
takes the full ordered dither between its steps, `accent` wins the vote
(`setRamps(table, accentIds)` for a scene that lists its accents apart).

A light past 1 is a burn: the sample pass takes the ramp's ink toward white
by the excess. A lightning strike, a glint on water, the heart of a flame
read as light, not as a paler paint.

A scene a page opens straight onto may name how it is best seen
(`sceneDefaults` in render-settings.mjs): those apply wherever the player
has not chosen, for the visit, and are never saved over their choices.

### Living pictures: an image in, a 2.5D scene out

Any flat image (a painting, a photograph, a render) becomes a picture the
engine can light, move and look into. Three steps:

1. `python depth-maps.py <dir>` writes a depth map beside each image
   (Depth Anything V2, on this machine). Skip it when the art has its own.
2. `python prepare-living-pictures.py --set art/<set>` reads
   `art/<set>/features.json` (the pictures, and optionally their living
   regions and windows) and writes each picture as colour families, light
   along each family's ramp, depth, bloom and region masks.
3. `ansi-living-picture.mjs` loads a set as array textures and gives a scene
   `paintAt(v, uv, t, q, par)` in GLSL: parallax through the depth, the
   regions' motion, filtered smaller copies, dithered magnification, relief
   light, bloom, sparkle, a storm's strikes, suns with rays, window shafts.

`/studies/living-picture.html?set=<set>` shows any prepared set on a mat
(`living-picture-view.mjs`): look at a new set there before building a scene
round it. Two sets exist: `art/infinity-eye` (Masha's four chapters, with
regions and windows; the InfinityEye is the scene built round it) and
`art/living-visitors` (the five visitors' portraits, from images and depth
the repo already had, no regions). A picture with no regions still gets the
depth sway, relief light and bloom.

Regions are authored by hand from the picture (`features.json`; the kinds are
listed at the top of the prepare script). Measure them on the image: an orb
or an eye a few hundredths off reads as wrong at once.


## The room's sky traffic / 2026-11-20

`room-sky.mjs` flies things past the room's window: airliners (nav lights and
cabin windows by night, a contrail by day), small planes, a biplane towing a
banner (the sampler paints the cloth band; `bannerText` in first-room paints
its words crisp on device pixels once a glyph is 10 px tall, like the spines), a pigeon close to the glass, a V of geese, a striped
balloon, a UFO and shooting stars by night, and a rainbow for a while after
the rain. It is pure: each 30 s slot hashes (slot, per-visit seed) into one
candidate or a quiet slot, weighted by day, night, rain/snow and storm; a
candidate that would make a third in the sky is dropped, so every worker
agrees with no shared state. `roomState` places the events once a frame
(`skyNow`, plain data); the sampler tests their boxes and inks them in depth
order: the pigeon in front of the skyline, craft and the Black Knight behind
it, the rainbow and meteors behind the clouds too. Shapes never shrink below
one quadrant. `?debug` pins one: `__hq.room.sky('biplane', .4)`; `sky()` lists them.
The Black Knight is a derelict satellite (foil body, solar wings, mast and
dish) whose rings roll out thin and dithered behind the city. The city itself
turns with the clock: `R.CITY` and `R.CITYGLASS` ramps are mixed per frame
night to day to golden hour, and citySample gives facades a sunlit and a
shaded side, glass holding the sky, and hardly a lamp on by day.

The window frame resolves as you lean in (it now zooms to 90x): casing,
groove and bevelled sash, mitred corners, wood grain, chipped paint, a brass
latch with slotted screws and tarnish, beads on the sill and fog on the glass
in the rain, a smiley sticker, and initials scratched into the sill.

## The house around the room / 2026-11-20

Wheel out past the room's wide view (minZoom is now -4) and the camera keeps
pulling back: the bedroom is `ROOM_BOX` ([-2,-1,2,1], the room's own world,
untouched) inside a cut-away two-storey 1990s house (`room-house.mjs`). The
room sampler hands every point outside the box to `houseLayer(S, k)`, made
once a frame. Walls, floors and the roof are drawn in section: hatched poché
with siding or brick, pink batts, joists and drywall in the cut, shingles on
sheathing over the rafter. The other rooms keep their own life: the hall's
night-light, the parents asleep in the TV's flicker, the den's embers and a
VCR blinking 12:00, the microwave's clock (the room's hour), Dad at the open
fridge now and then, the car in the garage, boxes and the tree box in the
attic. Outside: chimney and smoke, a fishbone antenna and a DSS dish, the
teen's side window glowing CRT cyan onto the garage roof while the PC is on,
lawn, picket fence, tree, mailbox (flag up), a sodium streetlamp (cone, pool,
moths), a passing car, neighbours' dark facades, the treeline, and downtown on
the horizon (citySample at a distance, tallest behind the garage, where the
bedroom window looks). Outside skins are `HOUSE_SKIN` ramps mixed night to day
per frame like the city. Detail is gated by `qw`: lines never go below a
quadrant, courses, joints and print appear when they resolve. Parallax fades
below z -1 so the room sits still in its cut. `?debug`: `__hq.room.clock(h)`
holds the room's clock (null: real time).

## One sky, and the flat across the street / 2026-11-20

The room's window and the house's exterior share one sky: `skyDome` in
room-sky.mjs (gradient by elevation, sun or moon on one arc by the hour, the
star field, cloud banks), made once a frame. The house samples it in its own
world; the window maps its glass onto the same world (west toward downtown,
the city's ground on the house's horizon, 20 house units to one room unit), so
at any hour the moon or sun and the stars agree inside and out.

The flat (`micro-flat.mjs`) is distance-gated: under 28 quadrants tall it is
one window lit unlike the city's (FGLOW rose, the screen's green flicker, his
silhouette once it resolves); closer, `flatLayer` draws his room under one
light (a clamp lamp with a spot, falloff and his shadow on the wall, the
monitor's spill and bias halo), with the steel casement, a brick reveal, a
stone sill, and a sheen on the glass. His monitor runs BITCOIN BILLIONAIRE
by FIZZPOW, a homage Prime (its author) asked for, all our own pixel art and
driven by createFlatGame: a pixel guy tapping his PC under a gold marquee,
coins off the PC, auto miners (second monitor, USB sticks, rig, bot crew,
ASIC farm) filling his game's room, investments framed on its wall that
multiply every tap, and a parcel drone crossing his screen and, the other way,
the window outside; tap either for coins, a x7 tap frenzy or a x4 miner
overclock. On his wall: an award plate, BITCOIN BILLIONAIRE N YEARS RUNNING
(yearsRunning from the 6 November 2014 iOS release), a PANDAMANIA BOW QUEST
poster and a MUMMY'S TREASURE print under the shelf. Every word in the flat is
painted into its art (pixText, resolving once a font pixel spans ~1.2
quadrants, an ink smudge before that): no crisp print is laid over it. `flatFacade`
(via citySample's `keep`) builds his brick walk-up: stacked loft windows,
lintels, sills, a fire escape, a water tank. Sky labels name an object only
while the pointer is on it. The UFO resolves up close: shaded hull with seams and
rivets, round running lamps chasing the rim, a glowing belly, a glass dome over a
faint pilot (turns, blinks, works a console, waves), and a tractor beam
(`ufoBeam`: bands rolling down, rising motes) that lights the roofs it falls on.
The moon (`moon` in room-sky.mjs, inside skyDome) is an infinite zoom, each
layer gated by its radius in quadrants: a phased moon (the real lunar cycle,
`daylight().moon`) with maria, craters, earthshine and a halo; a sleepy face
that winks and follows the pointer; Swiss-cheese holes with two mice; a kid
in a bobble hat fishing off the lit limb, a star on the hook (a shooting star
gets caught every 37 s); and inside the star another sky with another moon,
round again. `placeMoon` moves the camera zone `moon` (max zoom 44) with it.

Charlotte lives in the antenna's guy wire: an orb web (frame on the triangle of
mast, guy and roof, uneven spokes, a capture spiral with broken strands, dew)
that resolves with zoom. `charlotteStep` (pure, room-house.mjs) runs her on
the main thread from the pointer in world units; she flees along spokes and
the spiral, and a pointer that catches her is wrapped into a cocoon (the OS
cursor hides over the canvas) until `wiggleOf` sees enough back-and-forth.
The mailbox spills its mail (`MAIL`); its print is painted crisp glyph by
glyph, skipping glyphs under the box or a piece on top (no clip masks: they
cost 60 fps). The microwave's clock is sized to its display window.

## Things to handle in the room / 2026-11-21

`room-floppies.mjs` lays nine disks (two 5.25", seven 3.5") in three piles on
the desk left of the keyboard; each pile cascades back toward the wall so the
front strip of every label shows. The layout is pure and shared: the sampler
paints shells, shutters (steel with a streak of shine), hub rings, slots,
write-protect tabs and label paper; `room-desk.mjs` (main thread) paints the
label print crisp, clipped to what the disk above leaves showing, and runs the
game: tap a pile to lift its top disk (it lifts, casts a shadow, a dashed
outline shows where it lands), tap or drop on another pile; a click and a knock
in WebAudio. Points for the first move and for one pile of all nine in release
order, oldest at the bottom. Saved in localStorage. Crisp print is rasterised
once per (text, size, ink) and blitted; a clip under the hand stays one rect
(an even-odd clip made every glyph pixel a stencil draw and cost 70% of the frame).

Print that lives on a surface is sampled into it, not overlaid: the mug's
WORLD'S OKAYEST SYSOP wraps round the cylinder (u = asin(dx)), bold VGA bits
once a letter spans 7 quadrants, a row of print before; the X-WING box's title
is a 3x5 face on its foreshortened cover. Shelf spines, the post-it, the
poster's line and the Life caption stay crisp text (flat, facing you).

The bed (`room-den.mjs` bed()) is drawn in the floor's one-point perspective:
x = X sc(w), y = HORIZON + (E - h) sc(w). Faces are found by inverting that per
plane (front, mattress top, headboard's inner face); the pillow is a height
field marched front to back along the view ray. A box on the shelf shows its
top and right side receding toward the vanishing point (`BOX_K`).
`?debug`: `__hq.room.look(rect)`, `__hq.room.desk` (piles, lift(p), put(p),
life(), jump(i), quip()).

## Fred, the house gecko on the chimney / 2026-11-21

`room-gecko.mjs` puts a Mediterranean house gecko on the den's chimney stack
(`FRED_WALL` in room-house.mjs, crown to flare), seen flat to the brick:
a broad head with lidless copper eyes (vertical slits, wide at night and on the
hunt, pinched into pinholes by day, a glint toward the moon), the bridle stripe,
nostrils, ear holes, pale lip scales; blotches and rows of pale tubercles bound
to his body frame; the pale belly at the flanks; sprawled legs with five digits
ending in oval lamellate pads and a claw; a tail in bands. About two bricks long
(`FRED_U`): a lizard squiggle with a gold eye from the street, pads and iris
veins at the room's 2.4 max zoom. Night and day skins mix like `HOUSE_SKIN`.

He is Charlotte's pattern: `fredStep` (pure, main thread, first-room `fredNow`)
on the pointer in world units; his plain-data state rides `roomState().fred` to
the workers, where `fredLayer` poses him once a frame (gait, bent spine, tail
chain, legs, blink, lick, tongue) and returns a box-culled sampler and a cheap
brick shadow. Idle: blinks (the eye drawn into its socket: geckos have no lids),
looks about, curls his tail, licks an eye, darts to a new brick and settles head
up or down. A pointer within `notice` is stalked (turn, creep, freeze, pupils
wide, tail tip twitching); in `reach` the tongue flicks out. If the cursor is
still there it sticks to the pad, the OS cursor hides, and it shows through his
belly while he digests; he burps it back to the pointer after a moment, sooner
if the mouse is shaken well away (`wiggleOf`, path only), or when the house
leaves the screen. Points: `fred:eaten`, `fred:close`. The label
`FRED · HOUSE GECKO · KEEPS THE CHIMNEY BUG-FREE` shows near the pointer or when
he is big. `?debug`: `__hq.room.fred` (assign to merge, e.g. `{next: 0}` darts).

## One UI / 2026-11-21

Every scene's chrome is one framework. Nobody draws their own bar, menu
box or settings box again.

- **The bar** ([ansi-topbar.mjs](ansi-topbar.mjs)): one row of native VGA
  cells pinned to the top of the viewport, over every scene and the board,
  always on screen (the room, inside the monitor, the voyage, board pages,
  full scenes). `topBar().scene(id, {priority, active, subjects, center,
  setupRows, setupApply})` registers a scene; `.set({place, status, left,
  right, zoom, fps})` publishes its readouts (values or functions read at
  paint). The highest-priority active scene is in front: room 20, board
  page in a panel 15, voyage 10, board 1. `topBar().set({score})` is
  game-wide. Items are `{id, key, label, icon, on, act}`: clickable, and
  a keydown flashes its item. Scenes keep row 0 clear (`BAR_PX`).
- **Panels and options** ([ansi-panel.mjs](ansi-panel.mjs), pure): a panel
  is a spec `{title, rows, footer, prefer, modal}` of prose, heads, gaps
  and option rows `{id, key, label, value, hint, primary, keep, act}`.
  Options are written the BBS way, `[K] Label`: gold keycap in dim
  brackets, the primary keycap pulses (740 ms), the selected row is lit
  and marked ▶, an activated row flashes inverse (220 ms). A panel is
  sized to its content, scrolls when taller than the screen, and a cursor
  types it in at `TYPE_CPS` (captions `CAPTION_CPS`), one rate for the
  whole game. `topBar().open/toggle/close(name, specFn)` and
  `.caption({title, text})`; arrows, Enter, Esc and the option keys work
  while it is open, over its own rect only: the scene keeps its camera.
- **Placement** is still [ui-place.mjs](ui-place.mjs): the front scene's
  subjects (and `center`: in hyperspace, between the portal ball and the
  bottom edge), the bar and anything registered with `topBar().avoid()`
  (the corner Ghost) are walls.
- **SETUP** is `settingsSpec()` in [render-settings.mjs](render-settings.mjs):
  F2 anywhere opens the same list (render, board and scene rows, every one
  a keyboard shortcut), the bar's one panel; no scene draws its own (the
  ship deck too: it is a bar scene, its F1 story from place-story.mjs).
- **Board pages** ([board-program.mjs](../FriktalHQ/public/board-program.mjs)):
  no title row, Back/Paint/Setup footer or settings strip; `pageChrome()`
  hands title, line state, back and paint key to the bar. In a panel a page
  is laid out on a tall sheet, its blank row runs collapse and the panel
  gets exactly its rows and columns (`panelGridFor()` in board.mjs).

## The seamless station / 2026-11-21

A station is walked, not ridden: the tram overlay is gone from HQ. One camera
runs from the system to the arrivals ring. In orbit the wheel (or a click)
closes on the station (`v.sz`, `stationCamera` in voyage.mjs), and plating
seams resolve with zoom. Docking flies your courier onto the arm (`v.berth`),
then the camera goes on into the hub window. The window holds the station's
painted plate in the voyage's own cells. Each pixel is binned to grey or one
of 12 hues at two saturations (`PLATE_RAMPS`), shaded by ordered dither.
Its glass shows the live planet. HQ supplies the plate (`stationPane` in
station-paint.mjs) and the rect where its walking station paints it. At
`stationZoomEnd` the window is that rect, and the walking station takes
over on the same pixels.

Inside, the decks are one strip of plates. The plate you stand on is
`sceneArt[0]`; the one beside it is `sceneArt[1]` (`art.strip`, its place in
plates; `stationNeighbour` in station-program.mjs). Walking, that is the next
screen the way you face (near a deck's end, the deck its lift reaches). It
warms up off screen, and near its seam its people are drawn once and held, so
a pan never waits on it. Off a screen edge the camera pans on along the deck.
Both plates are drawn abutting at what each shows, and you keep walking
through the seam. Your captain is drawn on both plates at one place on the
strip (`panCaptain`), so the seam never cuts him. A lift moves the camera
down or up the cross-section with both decks drawn, and you ride it holding
your place on screen (`liftCaptain`). The pan is a compositor move:
`view.setShift` (ansi-fractal.mjs) translates the two retained plates,
`panProgress` is the one curve, and plates keep their views across renders
(`assignViews` in board.mjs). Never clip a moving plate every frame. A
`clip-path` that changes per frame repaints the layer and cost a third of
the frame. A venue still zooms in through its door and back out of it.

Fullscreen, the painting fills the screen under the one top bar (`bleed`: the
plate covers its host edge to edge, at the host's aspect). The station is a
One UI scene (`station`, priority 17). Its place is on the bar with the keys
[J] Menu, [M] Directory, [B] Inventory, [K] Keepsakes, [V] Classic and
[I] Framed. The key for what is right here floats over your captain's head
(`bar.prompt`): [E] Talk to…, [E] Enter…, [U] Release clamps. Everything the
station says is a panel over the live painting: talk, moments, counters, the
directory, the menu, inventory, keepsakes and transit. The page's own
put/prose/action calls become the panel's rows (`stationSheet`). Panels are
placed around the captain and whoever he talks to, and Esc is the page's way
back. Only the soul's callsign, a text field, still uses the page. A wheel-out at
the widest view goes back out through the window. Another fresh wheel-out
past the hull, U at the helm or the airlock, or U outside undocks. The ship
backs off the arm into orbit. A soul or an impounded ship is refused, and
the refusal is shown on screen. The ship's deck opens as a zoom from the
ship and closes as the zoom back out.

## One flight: orbit to the fractal ground / 2026-11-21

A world is its fractal, at every altitude, on one canvas and one camera
(`planet-ground.mjs`). The body's escape field (`body.field`) is wrapped onto
its sphere: (lon, lat) map to `origin + K * (lon, lat)`, the front
hemisphere carries the portrait and the back one mirrors it, so there is no
seam. From orbit the set reads as a continent on its sea. The globe radius
`globeR(D)` doubles every 1/2.2 of voyage depth from orbit down. The sphere is
exact until it is flat to half a pixel (`R_FLAT`). After that the ground is a
plane, and every octave of descent is an octave of zoom into the same field.
The coastline (an escape-count contour that rises with zoom) keeps resolving
without end.

The cloud shell sits a little above the ground (`R_CLOUD`), so it swells
faster than the ground. It passes the camera as a white-out and thins away
below; a low haze shell does the same. Escape values come from the GPU per
3-row band inside whichever scene-pool worker samples it.
`gpu-escape.mjs` gained a globe mapping for the curved part; perturbation
covers the deep flat Mandelbrot. The CPU loop covers only what the GPU
refuses.

The ship is one object (`shipPose`). She rides hyperspace at the eye, sits
beside home on the galaxy map, then by her world on the system map. She
flies to the parking orbit with a retro burn, then down to the screen
centre. Her position, heading and scale only ever blend; there is never a
cut. `planet-flight.test.mjs` sweeps D and fails on any jump.

Landing is the descent game riding that camera (`fractal-descent.mjs`).
The entry turns the world under you onto the landing zone on the seam, with
heat, charge, storms, thermals, samples, pings and fauna. It ends in a hover.
The lander is the last stretch: Enter lands and Space brakes. The drop shadow
is the ship's own outline cast away from the sun. It is far and faint when
high, then crisp under her at touchdown. Dust kicks up in the ground's own
colour on landing and take-off. Touchdown is graded PERFECT, SOFT, HARD or
CRASH, and the first one banks the haul (HQ `bankDescent`).

Hovering, the ground camera is exactly HQ's field camera (`groundView`;
`state.detail` follows it). The courier survey (Q: ping, cut, tractor; B:
life and drones; X / R: drone weapon and recall) runs and paints on the same
ground. Contacts sit where the ground changes class: the seam and the coast
(`view.coast`). The wheel is altitude, deeper without end; wheel out past the
first hover, or Esc, climbs back to orbit. Altitude rates are capped
(`MAX_DD`, `MAX_UP`) so a pooled frame never needs more than a fraction of an
octave of reprojection.

## The great zoom-out / 2026-11-21

Wheel out of the 3 AM room past the cut-away house and the camera keeps going,
one `{x, y, z}` with no cuts, down to z -50 (`room-zoomout.mjs`). Each tier
works in the room's own units (about 1.3 m) from the house as origin, so z can
go far negative without losing precision; `roomSampler` hands everything past
the house's band to `zoomSampler` (pure, pooled like the room). Handovers are
the room's ANSI move, an ordered dither on the quadrant grid: from the house the
street opens in from the corners as a dithered ring closing on the centre.

| z | tier | module |
|---|---|---|
| -4 .. -5.6 | the house in section | room-house.mjs |
| -5 .. -13 | your street, the neighbourhood, the city | zoom-city.mjs |
| -13 .. -30 | the region from orbit, the Earth, the Earth and Moon | zoom-earth.mjs |
| -29 .. -43 | Sol, tonight | zoom-sol.mjs |
| below -40 | just stars and the Milky Way, without end | zoom-stars.mjs |

The city is an oblique parallel view from the south that cranes to a plan as you
go out (`obliqueK`): a sample takes the nearest thing standing over it (houses
with side or front gables, garages, chimneys, trees, lamp heads, downtown towers
lit floor by floor with beacons) and only then the ground (lawns, drives, pools,
streets with cars and headlight beams, the freeways' streams, river, bay, docks,
farmland). Street rows start at their own offsets (T junctions, not a grid);
whole districts burn LED white, the rest sodium; far off a lamp only wins its
quadrant with chance `3.2 / qw`. Our house uses the house tier's geometry and
its lit windows (the teen's CRT, the den's TV).

The Earth is the Black Knight crossing's own globe: `globeChannel` reads
`globeAtlas` (Natural Earth land, two cloud layers) and `cloudGrain` folds the
clouds, the coast and clouds gaining octaves on the way down; down at the region
the atlas's slow fields come from a 33x33 table over the view. One orthographic
globe straight down over the house, so the region and the whole Earth share the
house as centre and north as up. The room's hour is local solar time; the date
sets the season and the Moon. Night lights are lamp densities: a quadrant
holding n lamps shows light with chance 1 - e^-n, so the suburbs are a speckle
from the street and a solid glow from orbit (the city's own map up close, towns
seeded inside a table of the world's lit regions beyond it).

Sol uses JPL's mean elements for the real date; 1 AU is 2^33 units (13x
compressed so the Sun arrives soon after the Moon); sizes are true or a readable
minimum that keeps ratios and never outgrows the orbit. The ecliptic is turned so
the Sun lies the way the globe was lit, and the Moon keeps the Earth tier's
offset; then the system glides from the Earth to the Sun, the planets fade, and
the Sun becomes a star. Beyond, `starOctaves` keeps an even density at every
depth (an octave per doubling, fading in and out) under a Milky Way laid at
infinity in screen space: no lanes, no links, no names.

Names: `zoomUI` shows the tier's name for a few seconds on arrival and names
what the pointer is on (YOUR HOUSE, THE RIVER, DOWNTOWN, THE MOON, JUPITER...).
The camera (`extent`, `wheelRate` in ansi-scene-camera.mjs) keeps the house in
reach below -6 (half a screen), lets you wander the whole city around -6 to -13,
stops at -5.8 away from the house (the way back in is over it), and pulls the
wheel harder the further out you are. The scene pool now posts the newest
request the moment a frame lands, and the pass governor counts the pool's time.
`?debug`: `__hq.room.view`, `__hq.room.state`, `perf.art` (new pictures a second).

## The asteroid belt / 2026-11-21

`zoom-belt.mjs` (hooked into `solLayer` by one call) makes the main belt and
Jupiter's Trojans zoomable all the way down. Rocks are seeded on polar cells
round the Sun, an octave per doubling (cells 2^35 units down to whatever the
view resolves); each ring of cells turns rigidly at the Kepler rate of its own
radius from a fixed epoch, so rocks keep their real orbital speeds while the
lookup stays exact. Density follows the real belt (4:1 edge, Kirkwood gaps at
3:1, 5:2, 7:3, 2:1, the big families as bumps) times a clumping noise; the
Trojans' cells turn with Jupiter. A rock under a quadrant is a speck in its
centre's own quadrant (an accent ink, so it survives the 2x2 vote; no shimmer);
from about a quadrant it is a tumbling triaxial ellipsoid with lumps, crater
octaves and regolith grain whose weights are set once a frame from its size on
screen, lit from the Sun with a crisp terminator; some carry a moonlet. Each
frame builds the items over the view and puts them in 8-quadrant buckets.
Ceres (Occator's faculae, Kerwan, Ahuna Mons), Vesta (Rheasilvia and its peak),
Pallas, Hygiea and Ida with Dactyl are bodies the camera settles on (titles,
Ghost lines, awards). Over the belt the wheel has no pull home; the camera may
go to z 1 anywhere in it. Off the Earth, Sol's tiers now draw past the house's
own depths (`roomSampler` and `roomPrepare` ask `zoomSpace`), and while the
clock is held the room keeps the held instant itself (`solWhen`): a
millisecond is 18 m at Ceres. Something trails Ceres; it shows only to the
patient (`zoom-belt.test.mjs`).

## The star forge / 2026-11-21

Every star the game draws comes from one pure engine, `star-forge.mjs`:
`forgeStar({kind, seed, T, R, rot, act, age, companion})` is plain data
(it crosses to the scene workers); `starRamps(star)` gives eleven inks, one
per `ROLE` (photosphere, spot, prominence, corona, glow, flare, dust, nebula,
band, beam, spike) from its blackbody colour (`blackbody` through the CIE
observer, `starColour` at the eye's saturation: the Sun reads yellow, an M
dwarf red, an O star blue). `forgeField(star, {t, q, mats, res, glare})` is
built once a frame (spots, flare, prominences, streamers, octave weights)
and sampled per point in the star's radii; `q` is one quadrant in radii.

Kinds (`STAR_KINDS`): O, B, A (hot: oblate, gravity-darkened, wind rays),
F, G, K, M (dwarfs: boiling granulation, supergranular faculae, spot groups
in the belts on differential rotation, prominences, spicules, flares with
two ribbons and an ejection, helmet streamers; M flare stars with huge
starspots and frequent strong flares), RG and RSG (a few huge convective
cells, a ragged breathing limb, dust), WD, NS (sweeping beams, a wind
nebula), BD (banded), WR (expanding clumpy shells, a dust pinwheel), PROTO
(edge-on disc, lit hourglass lobes, jets with moving knots), and a
`companion` for binaries.

Detail is world-anchored: every octave fades in between 1.6 and 4.5
quadrants and out once it is wider than the view, so zooming never
shimmers. The light is a dithered gradient: a bloom in screen quadrants
(tight core, long wing) plus a glow in radii, a lens ring and diffraction
spikes while the star is small, the dust around it lit in its colour; its
faint edge dissolves on an ordered dither anchored to the star.

Where it draws: the great zoom-out's Sun (`zoom-sol.mjs` `SOL_STAR`,
`SOL_MATS`; its inks are `SOL_<ROLE>` in room-world.mjs) and the Sun as a
star past Sol (`room-zoomout.mjs` sunStar); the Sun's surface goes down to
a view 1/180 of its radius (`SUN_GROUND`). The voyage forges each system's
star (`voyage.mjs` STARS, HQ's kinds by `starKindOf`) and draws it in the
system view, in the orbit sky and as a star-coloured point on the galaxy
map (`V.SUN`, `V.KIND`). Review sheet: `star-forge.html` (all kinds,
`?t=` holds the clock, `?only=KIND&r=` one filling the screen).

Second pass (2026-11-22): granules are a weighted (Apollonius) Voronoi field
whose cells breathe in size, warped by crossed table waves, with lanes only
once cells are about eleven quadrants wide (smaller, they are soft domes);
supergranules are a coarser cell network whose borders carry the faculae.
Prominences are arcades of glowing threads, orange-gold at feet planted a
hair into the disc, rose-orange and translucent higher up; they sway, twist,
and some tear open at the crown and fling blobs that cool and fade. The
corona, polar plumes, god rays and outward flow come from per-frame angular
tables (a diamond angle, no atan2). Ejections are expanding loops of
white-gold to orange plasma that fade smoothly; flare ribbons are hot and
fibrous. Inside a bright star's glare the sky is black. The pulsar's wind
nebula has a tilted torus with wisps, kinked knotted jets, synchrotron haze
and a filament cage. HQ's galaxy map passes each system's star kind
(`courierStarKind`, courier-universe.mjs).

Third pass (2026-11-22): prominences and ejections are drawn as light in
the Sun's own inks, not as strokes: arches are soft dense tubes (brightest
at a glowing base that rises out of the limb, streaked along the field,
translucent aloft) whose feathered light is laid over the corona; a torn
arch's crown pinches off into lava-lamp metaballs (merging, stretching into
lobes, cooling white-gold to orange to rose-amber, fading smoothly), and
both cast a wide glow on the corona and the limb under them. Arcades also
stand on the face of the disc, leaning with the curve and with the eye
(`forgeField(..., {eye: [x, y, viewHeight]})`, zoom-sol passes the view),
pooling light below and casting their shadow down-light. The photosphere is
a height field: granule domes shaded against an upper-left light and read
again where the parallax-leaned view ray lands (so relief slides as you pan),
sunspot pits with lit far walls; the finer octaves (6x convective sub-cells
with magnetic bright points and fibrous threads in the lanes, 36x and 216x
turbulence) take the same shift, at most three cell lookups a point.
`/studies/star-forge` serves the type sheet (server.mjs).

## Story deck / 2026-11-22

Every story the game tells (the PC booting, Ghost and Else talking, the
board's sign-on, a reply, a film) is one kind of thing: a timeline of beats
on one clock, story time T, played by the one story stage on the page.

- `story-timeline.mjs` (pure): `compileStory(spec)` turns beats `{who, say |
  text, take, type | cps, hold, dur, scene, cues, retell, when, log}` into
  beats on the clock and reading UNITS (sentences; a tape line is one unit).
  `storyAt`, `spokenChars`, `lineBack` / `lineForward` (finish the typing,
  then the next sentence) / `snapToUnit`, `sceneAt`, `crossedCues`,
  `withBeat` (a measured clip and its sentence marks; the reader never jumps).
- `story-transport.mjs` (pure): play, pause, shuttle x2/x4/x8 both ways,
  hurry, scrub, step, speed; `epoch` bumps on every discontinuity;
  `ffPastHigh: false` is the watch-it-once policy.
- `story-log.mjs` (pure): the sentence splitter and the stable wrap; the
  rolling view (the current sentence spoken white / unspoken dim, earlier
  lines dimmer, the line being read kept for its reading grace); the full log
  (no spoilers past the furthest point heard); the visit's journal.
- `story-telling.mjs` (pure): a story is a graph, a telling is its decisions,
  `retell(story, {at, alt | choice})` keeps the prefix byte-identical and
  recompiles the rest under the new facts (`when` beats appear or vanish).
  Alternatives may `require` a skill: StarDiver's skill tree plugs in there.
- `story-voice.mjs`: one voice channel a page, keyed (story, telling, beat,
  epoch); the playing take is the master clock; pause resumes at the offset;
  a seek replays the sentence's acted audio from its mark (`voice-marks.mjs`:
  predicted from the cue script, moved to the nearest real silence); a
  shuttle skims through a low-pass, never the acted voice stretched.
- `story-deck.mjs` + `story-player.mjs`: the deck is cells on the one UI
  plane (`topBar().surface`), claimed in ui-layout (`story:deck` PRIORITY.story,
  `story:log` storyLog, `story:chip` storyChip), bottom centre above the nav
  line. Keys (one capture listener, mounted before the page's own, live only
  while a story is): SPACE/ENTER next (hold: hurry), K play/pause, J/L back /
  forward (hold: rewind / skim), `,` `.` step, `[` `]` speed, H the log, R
  retell, ESC collapse the log, else skip. F1 lists them; F2 has story speed,
  caption rows, auto-advance, skim sound.

The single clock rule: a host paints a story's scene from T only (the PC's
CRT is `tapeAt(tapeOf(story), T)`); impure effects (the POST beep, a stored
flag) are cues, fired only on forward play. First adopter: the room's PC
boot and Ghost's connection (`postStorySpec` / `connectStorySpec` in
room-boot.mjs); with `?retell` or `?debug`, R at Ghost's echo login retells
it his way. `story-adoption.test.mjs` lists every surface, what moved and
what is still pending.

## Characters as impostors, and what a real 60 costs / 2026-11-23

How every kind of art is made, and when it is made:

| Art | Made by | Cost a sample | When it is sampled |
| --- | --- | --- | --- |
| Room, station decks, planets, stars, ships | authored samplers (`room-world.mjs`, `station-world.mjs`, `voyage.mjs`...) on the scene pool's threads | well under a microsecond | every frame |
| Fractal fields | `gpu-escape.mjs` on the GPU, one draw a grid | (GPU) | on camera change |
| Bodies (`body-forge.mjs` + `head-loft`, `torso-loft`, `limb-loft`) | a distance field ray-marched per sample | ~18 us a hit (100-1000x a room's) | **once**: baked into impostor tiles, read ever after |
| The study's backdrop (the height charts) | its sampler, kept as a still layer | one array read once kept | on camera change only |

The ANSI++ pipeline itself is unchanged: samples per quadrant on the scene pool
(`ansi-scene-pool.mjs`), the fit on its fit threads, `paintCells` on the page.
A "60" means the pool lands 60 fitted frames a second with the moving things in
them changed, not that the page repaints an old frame 60 times.

**Impostors (`figure-bake.mjs`, `figure-bake-worker.mjs`, `figure-bank.mjs`).**
A body is baked into G-buffer tiles: 32x32 samples a tile in the figure's own
metres at a power-of-two spacing (`exp`: 2^exp metres a sample), each sample
its material slot, body-forge's own shading (so its painted detail survives),
the normal's view-plane x and y (for the scene's relight: key, rim) and depth.
A pose is keyed (`poseKey`) by the spec's hash, the yaw bucket, the look
(outfit, splices, layer, modesty, soft-tissue gain), the pose, its cycle frame
(walk and run: 16 frames a cycle, the soft tissue's bounce baked in) and a
variant (`mouth1`, `mouth2`, `blink`: only the head's box is re-baked; the
lookup reads the rest from the base pose). The walk frame comes from the
distance walked over the body's own stride (`strideFrame`, `strideOf`: twice
the ankle's sweep a cycle), so feet hold the floor at any speed.

- **The bank** (main thread, one a page: `sharedFigureBank()`): a scene says
  each frame what it shows (`bank.want`: pose, exp, the visible rect); the bank
  bakes on 2-4 threads of its own (half the cores: 4 on an M1), coarse first
  (exp+2: the figure is complete in a frame or two) then exact, the current
  frame before the rest of its cycle. A whole pose is baked at once up to 64
  tiles; past that (a close-up) only the tiles in view: the deep zoom's
  on-demand bake. Tiles go to every scene thread through `pool.send` (the
  pool's new `receive` hook) and to IndexedDB, keyed by a hash of the body's
  code (body-forge, its lofts, the baker): a second visit reads its bodies back
  (measured: 3438 tiles, 20 walking bodies ready in 1.0 s instead of 4.9 s),
  and changed anatomy never shows a stale bake.
- **The lookup** (`impostorLook`, scene threads): the pose's own box first (no
  body there: null at once), then the tile at exp, coarser mips, finer ones,
  then stand-ins (the nearest frames of the cycle, a turning body's last yaws).
  Nothing covers it: `MISS`, and the scene draws that sample its old way (the
  study marches two tiers coarse; the station draws its 2D figure) until the
  bake lands. A scene thread never waits on a bake.
- **Relight** (`relight`): body-forge's shading times the place's key, plus a
  rim on the side the normal faces. Depth of field in the station's two-shot is
  unchanged: it scatters sample positions, which an impostor reads like any.

**Per-layer timing.** Moving bodies are re-read every frame (a lookup);
the study's backdrop is a still layer kept per thread while the camera holds
(a walking lineup re-reads only its bodies); the pass governor
(`passGovernor`) drops to one pass when two do not fit the frame (the
study now uses it: on 6 threads a walking lineup holds 60 at one pass; two
passes come back when they fit). Not done:
reprojecting a still layer on a pan (a pan re-samples it: cheap layers only).

**Into the game.** The station walk's residents are their seeds' rolled
characters (`rollCharacter`: job, fad, plan, kit) and your captain is the body
bought at the clone lab (`captainSpec` over `port.body.edits`, sent as
`captainBody` in the walk model), drawn as impostors (`walkBodiesFrame` in
station-walk.mjs, `figureAt` in station-world.mjs): profile while walking,
three-quarter standing, mouths from the talk variants, a finer exp in focus.
A soul, a spacesuit and a seated captain keep the drawn 2D figure (body-forge
has no seated pose). The clone lab's try-on booth reads the same bank: a
browsed holo bakes once (its first moments marched), then the booth is tiles.
`?impostors=0` on the study or the walk shows the old way, for comparison.

**Measured** (this PC, headless, `hardwareConcurrency` 8 so the pool runs 6
threads like an M1; landed frames a second, 1600x900):

| Scene | Before | Impostors |
| --- | --- | --- |
| Study, 20 bodies walking, FINE | 6.3 (pan 6.5, zoom 3.3) | 60 (pan 60, zoom 58) |
| Study, 20 bodies walking, EXTRA FINE | 6.0 (pan 6.8, zoom 4.0) | 59 (pan 59.5, zoom 56) |
| Study, 20 bodies standing, FINE pan / zoom | 48 / 41 | 60 / 60 |
| Study, 60 bodies (3 views each) walking, FINE | - | 60 (pan 60, zoom 60; one pass: the governor's call) |
| Study, 20 bodies turning and walking (spin) | - | 42-45 (bake-bound) |
| Try-on booth (you and a holo) | 8 | 60 |
| Station two-shot (drawn figures vs bodies) | 74 | 132 |
| Station deck, a crowd of residents (near / wide) | 124 / 129 (drawn figures) | 143 / 121 (bodies) |

Cold bake costs (CPU, 4 bake threads): a standing lineup of 20 in ~0.3 s of
wall time, their 16-frame walk cycles in ~5 s (every figure shows a coarse
pose within a frame or two and sharpens); IndexedDB serves the rest after.
Machine noise matters: other work on this PC halved some runs; numbers above
are clean repeats. The M1 itself was not measured here.

**What is left.** The bake is CPU (`figure-bake-worker.mjs`); a WebGL2 port of
body-forge's field (the `gpu-escape.mjs` pattern, MRT G-buffer) would make
bakes milliseconds and lift the one case still bake-bound (bodies turning
continuously while walking: 48 yaws x 16 frames each). Tattoo animation and
the study's cutaway are drawn the direct way (keyed per time, not baked), as
is a zoom past `EXP_MIN` (half a millimetre a sample) in the study. A still
layer is not reprojected on pans. There is no seated pose; the baker's `blink`
variant exists but no scene asks for it yet (the station's bodies hold their eyes open).

## The tram ride / 2026-11-24

Ride New Earth's two lines in [the tram study](tram-ride.html)
(`tram-ride.mjs`, `tram-ride-view.mjs`). Pick a stop on your line to ride there,
or a stop on the other line to stand on its platform. The camera is the shot's
own (`rideShot`): close on the captain while the doors close; out as the car
gets going; back in to the arrival platform as the doors open. A hop under
eight seconds plays in real time. A longer one fast-forwards through its
middle, so the whole Long Line plays in 18 s. Review a moment with
`?line=&from=&to=&t=&hold=1`. `__tram.look(dz, dx, dy)` looks closer or wider
than the shot, and `__tram.rest(line, stop, time)` stands you on a platform at
a moment of the timetable.

Platforms stand in front of the car, on the walk plane. Their edge hides the
bogies, the people wait in front of the car, and name boards hang on the far
wall over the roof. Through the windows you see the enamel name panels on the
far wall. A Loop stop on the hull wall is its deck's floor crossing the front
of the shaft, with a gate that folds aside as the doors open. As the cab
climbs, every deck's floor passes in front of it. Each car draws at three
distances. Close, it has seams, rivets, turning wheels, the pantograph and its
sparks. Further out it is a silhouette with warm lit windows. Far off it is a
lit bead with a comet tail, on a track that reads as a lit thread in the
line's colour. Pass labels are decluttered for the view each moment plans, so
the wide shots carry only stops, districts and gems.

## Berth Nine: the arrival / 2026-11-27

Walk it at [the concept-station study](concept-station.html) with
`?site=arrival`. It is three screens, then the canopy deck: your own ship
at the dock, the arrivals hall with its customs check, and the Arbor. Prime
asked for new-earth sci-fi, cyberpunk with Star Control 2's fun and Space
Quest's quirk, and no old-world stone or arches. `arrival-site.mjs` holds the
site, its Rootlift and its machinery. `arrival-kit.mjs` holds the one palette
and the one architectural language. Each screen has its own art module:
`arrival-berth.mjs`, `arrival-customs.mjs` and `arrival-arbor.mjs`.
`arrival-art.mjs` joins them, and `arrival-hull.mjs` is the section around
them. The study's frame (`concept-station-view.mjs`) takes site packs, so
Halcyon Reach and Berth Nine share one topBar, scene camera, panels and
cast.

- **Cohesion is a kit, not a habit.** Every wall is cool composite in tall
  vertical slats, with reveals and teal LED ribs. Masonry proportions read
  as stone, so walls never use them. Every wall carries graphite trim and
  chamfered portals, and the same ceiling: conduit, cable tray, strip
  lights and a clerestory onto the far ring. Wayfinding stripes in teal,
  magenta and amber run at one height (y -5.6) through every hall and
  round the Arbor's foot. The far ring of Halcyon Reach shows through
  every glass, and it ties the skies together.
- **Seamless pans: one strip.** The three screens are one continuous art
  function (`stripAt`). Anything that straddles an edge is drawn by one
  function that both sides call. At berth | customs that is the ARRIVALS ›
  CUSTOMS sign; at customs | arbor it is the hall's end wall. The floor
  shears its plates the same everywhere: an oblique view, not a vanishing
  point, so seams line up across screens.
- **Machinery is page state, drawn by the art.** `createArrivalMachine`
  holds the captain at a shut door. The airlock seals, sprays decon mist
  under sweeping amber beams, runs its board and opens the far door. The
  customs arch holds him in its light curtain while the wall readout
  scans his hold and his pockets line by line, then stamps CLEARED* and
  slides the barrier. The world reads it through `S.live` and
  `setLive`, and the page resamples only the regions that move (`fresh`).
- **The tree is strands, not shapes.** The trunk is eleven tapered strands
  twisting round a flaring bundle, with climber roots fused over them. The
  front strands part round the Rootlift door and round two windows onto
  its glass shaft. Main roots are drawn by hand as S-curve buttresses, and
  their children always turn down into the soil. Each root's tip sinks
  into a moss mound, or goes through a collar in the deck's edge into the
  pit under it. Bark is plates between furrows that wander and break off,
  mottled, with knots, moss where the bark faces up, fungi underneath and
  a keyline at the silhouette. The canopy is nine masses built of clumps.
  It is lit at two scales, mass then clump, with the grow light's magenta
  only on the top rims. Lantern strings hang under it, and cyber-graft
  sockets sit in the bark where the data cables plug in.
- **A figure behind a counter** (the customs officer) carries a `cut`:
  the world hides it below that height, so the art's desk shows in front.
- **Cost.** Leaf blades come from a 64 × 64 table, and a leaf search reads
  only the 2 × 2 cells that can reach the sample. A rim gap falls through
  to at most two clumps. Drones are placed once a frame. Tests:
  `arrival-site.test.mjs`, `arrival-art.test.mjs`. Bench rows: `berth9`,
  `customs9`, `arbor9`.

Exploratory notes on StarDiver rooms, planetary sites and walkable depth are in [StarDiver location art](StarDiver-Location-Art.md).
