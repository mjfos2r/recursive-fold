# Recursive Fold

What changes when we classify an attribution instead of attributing a classification?

[Read the essay](essay.md) · [Download the interactive explorer](https://raw.githubusercontent.com/mjfos2r/recursive-fold/main/index.html) · [Download the 3D model](https://raw.githubusercontent.com/mjfos2r/recursive-fold/main/recursive-fold.glb)

![Projection of a folded tree with the path AC selected. Teal branches attribute, violet branches classify and amber branches negate.](preview.png)

## Try it

Save **index.html** and open the local file in a browser. GitHub shows the source in its file viewer. The explorer runs offline with no packages, server, or build. The only links out are to this repository and its essay.

1. Enter **I heard you.** Choose Alice and the label **conjecture**.
2. Select **To seed**, then **Attribute** and **Classify**. The path is AC. The classification concerns the claim that Alice gets credit.
3. Return to the seed and try **Classify** followed by **Attribute**. The path is CA. Alice now gets credit for the classification. In both cases the quoted pronouns retain their original context.
4. Select **Start at S**, then **Step F**. Reset and compare with **Step E**. Drag to orbit, select any point to trace its history, or use the colored buttons to walk the tree. Select **Save SVG** to capture the current view.

## Two meanings of fold

**Step F** changes the set of expressions. It expands a statement and also expands the attribution and classification of that statement. **Spatial fold** changes only the geometry. It rolls a radial tree into a shell in three dimensions. Moving points closer together makes no claim about their semantic similarity.

| Last operation | Color | Question |
| --- | --- | --- |
| A · Attribute | Teal | Who receives credit for the enclosed statement? |
| C · Classify | Violet | Which label is attached to the enclosed statement? |
| N · Negate | Amber | What does it mean to deny the enclosed statement as a whole? |

The seed is S. A path records operations left to right, so AC denotes C(A(S)). Each new operation wraps the entire previous expression. A label is a hypothetical assignment. The explorer never evaluates whether the label is deserved.

| Step from S | New paths | Total including S |
| --- | --- | ---: |
| E | A, C, N | 4 |
| F | A, C, N, AA, AC, AN, CA, CC, CN | 10 |

Each step operates on a snapshot of the current set. Identical paths merge. Different paths remain distinct even when logically equivalent, so NN and the seed occupy separate points. The visualization caps path length at five, giving 1 + 3 + 9 + 27 + 81 + 243 = **364** expressions. Iteration count and expression depth are different quantities.

The tree illustrates nested references. It has no directed cycles. An explicit reference back to the rule itself would require an additional edge or a named reference. No path supplies new external evidence.

## Work with the geometry

Open **recursive-fold.glb** in Blender or any glTF 2.0 viewer. It contains the entire tree at a spatial fold of 76%. Objects carry path names and each point stores its formula in glTF extras. The mesh uses straight connectors between node positions. The browser draws curved connectors to separate overlapping paths in projection.

The mathematical functions and viewer live in [index.html](index.html). [model.mjs](model.mjs) loads those same functions for the exporter and tests. With Node.js 20 or newer, run these commands from the repository root.

```sh
node build.mjs
node test.mjs
```

The first rebuilds the binary glTF. The second checks operator order, expansion counts, projection, model structure and UI handlers with a simulated DOM.
