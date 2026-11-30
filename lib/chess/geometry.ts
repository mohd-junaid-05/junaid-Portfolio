import * as THREE from 'three';
import type { PieceType } from './types';

function latheFromProfile(points: Array<[number, number]>, segments = 24): THREE.LatheGeometry {
  const vectors = points.map(([r, y]) => new THREE.Vector2(r, y));
  const geom = new THREE.LatheGeometry(vectors, segments);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Merges an array of non-indexed or indexed BufferGeometries into a single
 * indexed-free BufferGeometry so each piece type uses minimal draw calls.
 */
function mergeSimpleGeometries(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const nonIndexed = geometries.map((g) => (g.index ? g.toNonIndexed() : g));
  let totalVerts = 0;
  for (const g of nonIndexed) {
    totalVerts += g.attributes.position.count;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);

  let offset = 0;
  for (const g of nonIndexed) {
    const pos = g.attributes.position;
    let norm = g.attributes.normal;
    if (!norm) {
      g.computeVertexNormals();
      norm = g.attributes.normal;
    }
    positions.set(pos.array as Float32Array, offset * 3);
    normals.set(norm.array as Float32Array, offset * 3);
    offset += pos.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return merged;
}

function createPawnGeometry(): THREE.BufferGeometry {
  return latheFromProfile([
    [0.0, 0.0],
    [0.29, 0.0],
    [0.29, 0.06],
    [0.25, 0.1],
    [0.26, 0.14],
    [0.19, 0.19],
    [0.14, 0.35],
    [0.1, 0.56],
    [0.17, 0.6],
    [0.17, 0.64],
    [0.1, 0.66],
    [0.15, 0.74],
    [0.16, 0.84],
    [0.11, 0.93],
    [0.0, 0.96],
  ]);
}

function createRookGeometry(): THREE.BufferGeometry {
  const body = latheFromProfile([
    [0.0, 0.0],
    [0.33, 0.0],
    [0.33, 0.07],
    [0.28, 0.12],
    [0.29, 0.16],
    [0.22, 0.22],
    [0.19, 0.5],
    [0.17, 0.8],
    [0.24, 0.86],
    [0.25, 0.98],
    [0.16, 0.98],
    [0.16, 0.92],
    [0.0, 0.92],
  ]);

  const parts: THREE.BufferGeometry[] = [body];
  // 4 crisp parapet battlements around the crown
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const tooth = new THREE.BoxGeometry(0.12, 0.11, 0.1);
    tooth.translate(Math.cos(angle) * 0.19, 1.03, Math.sin(angle) * 0.19);
    tooth.rotateY(-angle);
    parts.push(tooth);
  }
  return mergeSimpleGeometries(parts);
}

function createBishopGeometry(): THREE.BufferGeometry {
  return latheFromProfile([
    [0.0, 0.0],
    [0.32, 0.0],
    [0.32, 0.07],
    [0.27, 0.12],
    [0.28, 0.16],
    [0.2, 0.22],
    [0.15, 0.45],
    [0.11, 0.74],
    [0.2, 0.79],
    [0.2, 0.83],
    [0.12, 0.86],
    [0.18, 0.98],
    [0.17, 1.12],
    [0.1, 1.24],
    [0.04, 1.3],
    [0.07, 1.35],
    [0.0, 1.39],
  ]);
}

function createQueenGeometry(): THREE.BufferGeometry {
  return latheFromProfile([
    [0.0, 0.0],
    [0.35, 0.0],
    [0.35, 0.08],
    [0.3, 0.13],
    [0.31, 0.17],
    [0.22, 0.24],
    [0.16, 0.56],
    [0.12, 0.94],
    [0.22, 1.0],
    [0.22, 1.05],
    [0.14, 1.09],
    [0.23, 1.28],
    [0.25, 1.36],
    [0.16, 1.4],
    [0.09, 1.44],
    [0.1, 1.5],
    [0.04, 1.54],
    [0.0, 1.56],
  ]);
}

function createKingGeometry(): THREE.BufferGeometry {
  const body = latheFromProfile([
    [0.0, 0.0],
    [0.37, 0.0],
    [0.37, 0.08],
    [0.31, 0.14],
    [0.32, 0.18],
    [0.23, 0.26],
    [0.17, 0.6],
    [0.13, 1.04],
    [0.24, 1.1],
    [0.24, 1.16],
    [0.15, 1.2],
    [0.23, 1.42],
    [0.24, 1.48],
    [0.14, 1.52],
    [0.0, 1.54],
  ]);

  const vCross = new THREE.BoxGeometry(0.08, 0.24, 0.08);
  vCross.translate(0, 1.66, 0);

  const hCross = new THREE.BoxGeometry(0.2, 0.075, 0.08);
  hCross.translate(0, 1.69, 0);

  return mergeSimpleGeometries([body, vCross, hCross]);
}

function createKnightGeometry(): THREE.BufferGeometry {
  const base = latheFromProfile([
    [0.0, 0.0],
    [0.33, 0.0],
    [0.33, 0.07],
    [0.28, 0.12],
    [0.29, 0.16],
    [0.22, 0.23],
    [0.2, 0.3],
    [0.0, 0.3],
  ]);

  // Sculpted equine profile facing +Z when rotated cleanly
  const shape = new THREE.Shape();
  shape.moveTo(-0.18, 0.26);
  shape.lineTo(0.16, 0.26);
  shape.quadraticCurveTo(0.2, 0.45, 0.14, 0.64); // chest
  shape.lineTo(0.26, 0.72); // jaw
  shape.lineTo(0.32, 0.79); // muzzle bottom
  shape.lineTo(0.27, 0.9); // nose tip
  shape.lineTo(0.11, 1.02); // bridge of nose
  shape.lineTo(0.09, 1.16); // ear tip
  shape.lineTo(0.0, 1.08); // crown
  shape.quadraticCurveTo(-0.16, 1.02, -0.22, 0.8); // mane curve
  shape.quadraticCurveTo(-0.24, 0.52, -0.18, 0.26); // back of neck

  const head = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 10,
  });

  // Center extrusion along Z, then rotate so horse faces +Z (toward opponent when rotated appropriately)
  head.translate(0, 0, -0.09);
  head.rotateY(-Math.PI / 2);
  head.computeVertexNormals();

  return mergeSimpleGeometries([base, head]);
}

export type PieceGeometryMap = Record<PieceType, THREE.BufferGeometry>;

export function createPieceGeometryMap(): PieceGeometryMap {
  return {
    p: createPawnGeometry(),
    r: createRookGeometry(),
    n: createKnightGeometry(),
    b: createBishopGeometry(),
    q: createQueenGeometry(),
    k: createKingGeometry(),
  };
}

export function disposePieceGeometryMap(map: PieceGeometryMap): void {
  Object.values(map).forEach((g) => g.dispose());
}
