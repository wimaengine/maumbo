import {
  ArcBound2D,
  Circle,
  CompoundShape2,
  Rectangle,
  Segment2D,
  Triangle,
  getShape2Contacts
} from 'maumbo'
import {
  Canvas2D,
  Gizmo2D,
  drawContacts
} from 'maumbo'
import { Vector2, Affine2, Rotary } from 'hisabati'
import { Color } from 'marangi'

const canvas2d = new Canvas2D()
canvas2d.start([
  compound1,
  compound2,
  compound3,
  compound4,
  compound5,
  compoundCircle1,
  compoundCircle2,
  compoundCircle3,
  compoundCircle4,
  compoundCircle5,
  compoundRectangle1,
  compoundRectangle2,
  compoundRectangle3,
  compoundRectangle4,
  compoundRectangle5,
  compoundCompound1,
  compoundCompound2,
  compoundCompound3,
  compoundCompound4,
  compoundCompound5
])

/**
 * @returns {CompoundShape2}
 */
function createCompound() {
  return new CompoundShape2()
    .add(
      new Circle(26),
      new Affine2().translate(new Vector2(-42, 0))
    )
    .add(new Rectangle(28, 22))
    .add(
      new Circle(26),
      new Affine2().translate(new Vector2(42, 0))
    )
}

/**
 * @returns {CompoundShape2}
 */
function createStarCompound() {
  const halfHeight = 26
  const triangle = new Triangle(30, halfHeight)
  const centerTriangle = new Affine2().translate(new Vector2(0, halfHeight / 3))
  return new CompoundShape2()
    .add(triangle, centerTriangle)
    .add(
      triangle,
      new Affine2()
        .translate(new Vector2(0, halfHeight / 3))
        .rotate(Rotary.fromAngle(Math.PI))
    )
}

/**
 * @param {Gizmo2D} gizmo
 * @param {CompoundShape2} compound
 * @param {Affine2} transform
 */
function drawCompound(gizmo, compound, transform) {
  for (const part of compound.parts) {
    const partTransform = part.transform
      ? Affine2.multiply(transform, part.transform, new Affine2())
      : transform

    for (const boundary of part.shape.getBoundary()) {
      gizmo.setTransform(partTransform)

      if (boundary instanceof Segment2D) {
        gizmo.line(boundary.start, boundary.end, Color.WHITE)
      } else if (boundary instanceof ArcBound2D) {
        const span = boundary.endAngle - boundary.startAngle
        const steps = Math.max(12, Math.ceil(Math.abs(span) / (Math.PI / 12)))
        const points = Array.from({ length: steps + 1 }, (_, index) => {
          const angle = boundary.startAngle + span * index / steps
          return new Vector2(
            boundary.center.x + Math.cos(angle) * boundary.radius,
            boundary.center.y + Math.sin(angle) * boundary.radius
          )
        })

        gizmo.lineStrip(points, Color.WHITE, false)
      }
    }
  }

  gizmo.setTransform(transform)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compound1(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createCompound()
  const center = new Vector2(100, 100)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformB)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compound2(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createCompound()
  const center = new Vector2(300, 100)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformB)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compound3(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createCompound()
  const center = new Vector2(500, 100)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformB)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compound4(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createCompound()
  const center = new Vector2(700, 100)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(55, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformB)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compound5(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createCompound()
  const center = new Vector2(900, 100)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(35, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformB)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformB,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCircle1(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Circle(34)
  const center = new Vector2(100, 400)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .circle(34, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCircle2(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Circle(34)
  const center = new Vector2(300, 400)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .circle(34, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCircle3(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Circle(34)
  const center = new Vector2(500, 400)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .circle(34, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCircle4(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Circle(22)
  const center = new Vector2(700, 400)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(55, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .circle(22, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCircle5(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Circle(12)
  const center = new Vector2(900, 400)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(35, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .circle(12, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundRectangle1(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Rectangle(42, 24)
  const center = new Vector2(100, 700)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(78, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .aabb(42, 24, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundRectangle2(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Rectangle(42, 24)
  const center = new Vector2(300, 700)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(78, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .aabb(42, 24, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundRectangle3(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Rectangle(42, 24)
  const center = new Vector2(500, 700)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(78, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .aabb(42, 24, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundRectangle4(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Rectangle(24, 14)
  const center = new Vector2(700, 700)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(55, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .aabb(24, 14, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundRectangle5(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = new Rectangle(12, 8)
  const center = new Vector2(900, 700)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(35, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  gizmo
    .setTransform(transformB)
    .aabb(12, 8, Color.WHITE)
    .axes(30)
    .reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCompound1(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createStarCompound()
  const center = new Vector2(100, 1000)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  drawCompound(gizmo, shapeB, transformB)
  gizmo.setTransform(transformB).axes(30).reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCompound2(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createStarCompound()
  const center = new Vector2(300, 1000)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  drawCompound(gizmo, shapeB, transformB)
  gizmo.setTransform(transformB).axes(30).reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCompound3(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createStarCompound()
  const center = new Vector2(500, 1000)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(72, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  drawCompound(gizmo, shapeB, transformB)
  gizmo.setTransform(transformB).axes(30).reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCompound4(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createStarCompound()
  const center = new Vector2(700, 1000)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(55, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  drawCompound(gizmo, shapeB, transformB)
  gizmo.setTransform(transformB).axes(30).reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}

/**
 * @param {Gizmo2D} gizmo
 * @param {number} time
 */
function compoundCompound5(gizmo, time) {
  const elapsed = time * 0.001
  const shapeA = createCompound()
  const shapeB = createStarCompound()
  const center = new Vector2(900, 1000)
  const transformA = new Affine2()
    .rotate(Rotary.fromAngle(-elapsed * 0.4))
    .translate(center)
  const transformB = new Affine2()
    .translate(new Vector2(35, 0))
    .rotate(Rotary.fromAngle(elapsed * 0.4))
    .translate(center)

  const contacts = getShape2Contacts(shapeA, shapeB, transformA, transformB)

  gizmo
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(-42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
    .setTransform(transformA)
    .aabb(28, 22, Color.WHITE)
    .setTransform(
      Affine2.multiply(
        transformA,
        new Affine2().translate(new Vector2(42, 0)),
        new Affine2()
      )
    )
    .circle(26, Color.WHITE)
  drawCompound(gizmo, shapeB, transformB)
  gizmo.setTransform(transformB).axes(30).reset()

  if (contacts) drawContacts(gizmo, contacts, transformA, transformB)
}
