# apathyos UI

**One set of components for every apathyos desktop surface.**

`@apathyos/ui` is the shared UI library of the apathyos desktop environment. It provides reusable GTK4 widgets, reactive hooks, helpers, types and SCSS design tokens for applications built with [AGS](https://github.com/Aylur/ags) (Aylur's GTK Shell) and [GNIM](https://github.com/Aylur/gnim).

The library is meant to be composed: apathyos applications import the primitives and widgets they need instead of reimplementing the same bar, list, button, window or toast. It is not an application, a GTK replacement or a design system with its own runtime.

## What it provides

- **Layered components:** low-level primitives (`ButtonBase`, `InputBase`, `ListBase`, `ModalBase`, `Window` and friends) plus composed widgets (`Button`, `List`, `NotificationToast`, `PlayerControls`, `Calendar`, `ActionModal` and more).
- **Reactive props:** widget properties accept plain values or GNIM accessors (`PropertyValue<T>`, `Reactive<T>`), so state can drive the UI without manual subscriptions.
- **Hooks:** reusable reactive behavior such as delayed values and loading states, visibility handling and GTK event-controller setup.
- **Utilities and types:** accessor helpers, style helpers, type guards, widget types and shared enums for spacing, sizing, transitions and margins.
- **SCSS design tokens:** colors, fonts, geometry, animation timings and mixins exported as Sass entry points.
- **Native GTK4/AGS behavior:** components are ordinary GTK widgets; AGS/Astal windows, layers, monitors and controllers remain available to the consumer.
- **Typed public API:** TypeScript declarations are emitted for every export, and the package ships its Sass sources.

## How it works

The following is a conceptual layout, not an exact call graph.

```text
lib/
├── components/
│   ├── base/        # primitives: buttons, inputs, lists, modals, revealers, sliders, spinners
│   ├── buttons/     # composed button variants
│   └── ...          # feature widgets: Bar, Window, List, NotificationToast, PlayerControls, ...
├── hooks/           # reactive hooks used by components and applications
├── styles/          # SCSS tokens, mixins and the aggregated stylesheet
├── types/           # shared prop, widget and utility types
└── utils/           # accessor, display, style and widget helpers
```

Components are written as TSX and rendered through `ags/gtk4` with the GNIM JSX runtime. A component typically:

1. accepts a typed props object with reactive `PropertyValue` fields;
2. normalizes values with accessor helpers (`toAccessor`, `unpackAccessor`, `updateAccessor`);
3. attaches GTK controllers through `useSetupControllers` and cleans them up with `onCleanup`;
4. returns a GTK widget with optional default CSS classes that the caller can extend through `classes`.

The package exposes several entry points:

| Import | Contents |
| --- | --- |
| `@apathyos/ui/components` | All components and their prop types |
| `@apathyos/ui/hooks` | Reactive hooks |
| `@apathyos/ui/utils` | Helper functions |
| `@apathyos/ui/types` | Shared TypeScript types |
| `@apathyos/ui/styles` | Aggregated Sass stylesheet |
| `@apathyos/ui/styles/{animation,colors,fonts,geometry,mixins}` | Individual Sass modules |

## Get started

The project is TypeScript ESM and is developed against the AGS/Astal stack. A pinned Nix flake provides a development shell with AGS, GJS and Node.js:

```sh
nix develop
npm install
npm run typecheck       # type-check the sources
npm run build           # emit JavaScript and declarations into dist/
npm run types           # regenerate GObject type definitions into @girs/
```

Consume the library from another apathyos project:

```ts
import { Button, List, Window } from '@apathyos/ui/components';
import { useDelayedValue } from '@apathyos/ui/hooks';
import { Spacing } from '@apathyos/ui/types';
```

```scss
@use '@apathyos/ui/styles' as *;
// or a single module
@use '@apathyos/ui/styles/colors' as colors;
```

`gnim` is a peer dependency and must be provided by the host application. GObject type definitions (`@girs/`) and build output (`dist/`) are generated locally and are not committed.

## Contributing and license

Changes should follow the existing structure: keep components small and composable, extend primitives under `lib/components/base`, type every public prop, and add styles next to the component they belong to.

The repository is licensed under the [GNU Affero General Public License, version 3](LICENSE) (`AGPL-3.0-only`). See the actual license text for its terms.
