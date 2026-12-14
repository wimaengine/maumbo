import { ArcBound2D, BoundingBox2D, BoundingCircle, type BoundaryPrimitive2D, type Boundable2D } from '../../bounds/index.js'
import { Affine2, Vector2, TAU } from 'hisabati'
import { projectSupportMapToAxis, type Feature, type SupportMapped2d } from '../../core/clipping.js'
import type { PointQuery2D } from '../../core/query.js'

export class Circle implements Boundable2D, SupportMapped2d, PointQuery2D {
  radius = 0

  constructor(radius: number) {
    this.radius = radius
  }

  getVertices(axis: Vector2): [Vector2, Vector2] {
    const v1 = Vector2.setMagnitude(axis, this.radius)
    const v2 = Vector2.setMagnitude(axis, -this.radius)

    return [v1, v2]
  }

  getPoints(resolution = 32): Vector2[] {
    const vertices = []

    for (let i = 0; i < resolution; i++) {
      const angle = TAU * i / resolution

      vertices.push(
        new Vector2(
          Math.cos(angle),
          Math.sin(angle)
        )
          .multiplyScalar(this.radius)
      )
    }

    return vertices
  }

  getBoundary(): BoundaryPrimitive2D[] {
    return [new ArcBound2D({
      center: new Vector2(),
      radius: this.radius,
      startAngle: 0,
      endAngle: TAU
    })]
  }

  getSupportPoint2d(direction: Vector2): Vector2 {
    const axis = direction.magnitudeSquared() === 0
      ? Vector2.X.clone()
      : direction.clone()

    return axis.setMagnitude(this.radius)
  }

  project(axis: Vector2): [number, number] {
    return projectSupportMapToAxis(this, axis)
  }

  getFeature2d(direction: Vector2): Feature {
    const normal = direction.magnitudeSquared() === 0
      ? Vector2.X.clone()
      : direction.clone().normalize()

    return {
      type: 'point',
      point: this.getSupportPoint2d(direction),
      normal
    }
  }

  localaabb2d(): BoundingBox2D {
    return new BoundingBox2D(
      -this.radius,
      -this.radius,
      this.radius,
      this.radius
    )
  }

  aabb2d(affine: Affine2): BoundingBox2D {
    const extentX = this.radius * Math.hypot(affine.a, affine.c)
    const extentY = this.radius * Math.hypot(affine.b, affine.d)

    return new BoundingBox2D(
      affine.x - extentX,
      affine.y - extentY,
      affine.x + extentX,
      affine.y + extentY
    )
  }

  boundingCircle(): BoundingCircle {
    return new BoundingCircle(
      0,
      0,
      this.radius
    )
  }

  queryPointLocal(point: Vector2, tolerance = 0): boolean {
    return this.queryPointDistance(point, tolerance) <= 0
  }

  queryPoint(point: Vector2, transform: Affine2, tolerance = 0): boolean {
    return this.queryPointLocal(
      Affine2.inverse(transform, new Affine2()).transform(point.clone()),
      tolerance
    )
  }

  queryPointDistance(point: Vector2, tolerance = 0): number {
    return point.magnitude() - this.radius - tolerance
  }
}
