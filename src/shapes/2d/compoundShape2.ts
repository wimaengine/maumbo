import { Affine2, Vector2 } from 'hisabati'
import { transformFeature2d, type Feature, type SupportMapped2d } from '../../core/clipping.js'
import { BoundingBox2D, BoundingCircle, type BoundaryPrimitive2D, type Boundable2D } from '../../bounds/index.js'
import type { PointQuery2D } from '../../core/query.js'

type CompoundShape2Child = SupportMapped2d & Boundable2D & PointQuery2D & {
  getBoundary(): BoundaryPrimitive2D[]
}

export class CompoundShape2Part implements SupportMapped2d {
  shape: CompoundShape2Child
  transform?: Affine2
  inverseTransform?: Affine2

  constructor(shape: CompoundShape2Child, transform?: Affine2) {
    this.shape = shape
    this.setTransform(transform)
  }

  setTransform(transform?: Affine2): this {
    this.transform = transform
    this.inverseTransform = transform
      ? Affine2.invert(transform, new Affine2())
      : undefined
    return this
  }

  getSupportPoint2d(direction: Vector2): Vector2 {
    if (!this.transform) return this.shape.getSupportPoint2d(direction)

    const localDirection = Affine2.transformWithoutTranslation(
      this.inverseTransform!,
      direction.clone()
    )
    return Affine2.transform(
      this.transform,
      this.shape.getSupportPoint2d(localDirection)
    )
  }

  project(axis: Vector2): [number, number] {
    const maxPoint = this.getSupportPoint2d(axis)
    const minPoint = this.getSupportPoint2d(axis.clone().reverse())
    const max = Vector2.dot(axis, maxPoint)
    const min = Vector2.dot(axis, minPoint)
    return min <= max ? [min, max] : [max, min]
  }

  getFeature2d(direction: Vector2): Feature {
    if (!this.transform) return this.shape.getFeature2d(direction)

    const localDirection = Affine2.transformWithoutTranslation(
      this.inverseTransform!,
      direction.clone()
    )
    return transformFeature2d(
      this.shape.getFeature2d(localDirection),
      this.transform
    )
  }
}

/**
 * A collection of 2D shapes in one local coordinate system.
 */
export class CompoundShape2 implements SupportMapped2d, Boundable2D, PointQuery2D {
  parts: CompoundShape2Part[]

  constructor(parts: CompoundShape2Part[] = []) {
    this.parts = parts.slice()
  }

  add(shape: CompoundShape2Child, transform?: Affine2): this {
    this.parts.push(new CompoundShape2Part(shape, transform))
    return this
  }

  getSupportPoint2d(direction: Vector2): Vector2 {
    let best = new Vector2()
    let bestProjection = -Infinity

    for (const part of this.parts) {
      const point = part.getSupportPoint2d(direction)
      const projection = Vector2.dot(point, direction)

      if (projection > bestProjection) {
        bestProjection = projection
        best = point
      }
    }

    return best
  }

  project(axis: Vector2): [number, number] {
    const maxPoint = this.getSupportPoint2d(axis)
    const minPoint = this.getSupportPoint2d(axis.clone().reverse())
    const max = Vector2.dot(axis, maxPoint)
    const min = Vector2.dot(axis, minPoint)
    return min <= max ? [min, max] : [max, min]
  }

  getFeature2d(direction: Vector2): Feature {
    let bestPart: CompoundShape2Part | undefined
    let bestProjection = -Infinity

    for (const part of this.parts) {
      const point = part.getSupportPoint2d(direction)
      const projection = Vector2.dot(point, direction)

      if (projection > bestProjection) {
        bestProjection = projection
        bestPart = part
      }
    }

    if (!bestPart) {
      return { type: 'point', point: new Vector2(), normal: direction.clone().normalize() }
    }

    return bestPart.getFeature2d(direction)
  }

  getBoundary(): BoundaryPrimitive2D[] {
    return this.parts.flatMap(({ shape, transform }) =>
      shape.getBoundary().map(boundary => transform ? boundary.transform(transform) : boundary)
    )
  }

  localaabb2d(): BoundingBox2D {
    if (this.parts.length === 0) return new BoundingBox2D()

    let bounds: BoundingBox2D | undefined
    for (const { shape, transform } of this.parts) {
      const partBounds = transform ? shape.aabb2d(transform) : shape.localaabb2d()
      bounds = bounds ? BoundingBox2D.union(bounds, partBounds) : partBounds.clone()
    }
    return bounds ?? new BoundingBox2D()
  }

  aabb2d(transform: Affine2): BoundingBox2D {
    return this.localaabb2d().transform(transform)
  }

  boundingCircle(): BoundingCircle {
    const bounds = this.localaabb2d()
    const radius = Math.max(
      Math.hypot(bounds.min.x, bounds.min.y),
      Math.hypot(bounds.min.x, bounds.max.y),
      Math.hypot(bounds.max.x, bounds.min.y),
      Math.hypot(bounds.max.x, bounds.max.y)
    )
    return new BoundingCircle(0, 0, radius)
  }

  queryPointLocal(point: Vector2, tolerance = 0): boolean {
    return this.parts.some(part => {
      const localPoint = part.inverseTransform
        ? part.inverseTransform.transform(point.clone())
        : point
      return part.shape.queryPointLocal(localPoint, tolerance)
    })
  }

  queryPoint(point: Vector2, transform: Affine2, tolerance = 0): boolean {
    return this.queryPointLocal(Affine2.invert(transform, new Affine2()).transform(point.clone()), tolerance)
  }

  queryPointDistance(point: Vector2, tolerance = 0): number {
    if (this.parts.length === 0) return Infinity
    return Math.min(...this.parts.map(part => {
      const localPoint = part.inverseTransform
        ? part.inverseTransform.transform(point.clone())
        : point
      return part.shape.queryPointDistance(localPoint, tolerance)
    }))
  }
}
