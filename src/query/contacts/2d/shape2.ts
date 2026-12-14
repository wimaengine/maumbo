import {
  Circle,
  Capsule,
  Ellipse,
  Line2,
  Rectangle,
  ConvexPolygon,
  Triangle,
  CompoundShape2,
  type Shape2
} from '../../../shapes'
import { Affine2 } from 'hisabati'
import { Contact2D } from '../../../core'
import {
  circleContact,
} from './circle.js'
import {
  linesContact,
  lineRectangleContact,
  lineTriangleContact,
  lineConvexPolygonContact,
  lineCircleContact
} from './line.js'
import {
  rectangleContacts,
  circleRectangleContacts
} from './rectangle.js'
import {
  triangleContacts,
  circleTriangleContacts,
  triangleRectangleContacts
} from './triangle.js'
import {
  polygonContacts,
  polygonRectangleContacts,
  polygonTriangleContacts,
  circlePolygonContact
} from './polygon.js'
import {
  capsuleContacts,
  capsuleCircleContact,
  capsuleRectangleContact,
  capsuleTriangleContact,
  capsuleConvexPolygonContact,
  capsuleLineContact
} from './capsule.js'
import {
  ellipseEllipseContacts, ellipseCircleContacts, ellipseCapsuleContacts, ellipseLineContacts,
  ellipseRectangleContacts, ellipsePolygonContacts, ellipseTriangleContacts
} from './ellipse.js'

/**
 * @param {Shape2} shapeA
 * @param {Shape2} shapeB
 * @param {Affine2} transformA
 * @param {Affine2} transformB
 */
export function getShape2Contacts(
  shapeA: Shape2,
  shapeB: Shape2,
  transformA: Affine2,
  transformB: Affine2
): Contact2D[] | undefined {
  const transform = Affine2.inverse(transformA).multiply(transformB)
  const transformInv = Affine2.inverse(transform)

  if (shapeA instanceof Circle && shapeB instanceof Circle) {
    const contact = circleContact(shapeA, shapeB, transform, transformInv)

    if (contact) return [contact]

    return undefined
  } else if (shapeA instanceof Capsule && shapeB instanceof Capsule) {
    return capsuleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof Rectangle) {
    return rectangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof ConvexPolygon) {
    return polygonContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Triangle && shapeB instanceof Triangle) {
    return triangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Ellipse && shapeB instanceof Ellipse) {
    return ellipseEllipseContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Line2 && shapeB instanceof Circle) {
    return lineCircleContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Line2 && shapeB instanceof Line2) {
    const contact = linesContact(shapeA, shapeB, transform, transformInv)

    if (contact) {
      return [contact]
    }

    return undefined
  } else if (shapeA instanceof Line2 && shapeB instanceof Rectangle) {
    return lineRectangleContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof Line2) {
    const contacts = lineRectangleContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Line2 && shapeB instanceof Triangle) {
    return lineTriangleContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Triangle && shapeB instanceof Line2) {
    const contacts = lineTriangleContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Line2 && shapeB instanceof Capsule) {
    const contacts = capsuleLineContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Capsule && shapeB instanceof Line2) {
    return capsuleLineContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Line2 && shapeB instanceof ConvexPolygon) {
    return lineConvexPolygonContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof Line2) {
    const contacts = lineConvexPolygonContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Circle && shapeB instanceof Line2) {
    const contacts = lineCircleContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Triangle && shapeB instanceof Rectangle) {
    return triangleRectangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof Triangle) {
    const contacts = triangleRectangleContacts(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof Triangle) {
    return polygonTriangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Triangle && shapeB instanceof ConvexPolygon) {
    const contacts = polygonTriangleContacts(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof Rectangle) {
    return polygonRectangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof ConvexPolygon) {
    const contacts = polygonRectangleContacts(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Circle && shapeB instanceof Triangle) {
    return circleTriangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Triangle && shapeB instanceof Circle) {
    const contacts = circleTriangleContacts(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Circle && shapeB instanceof Rectangle) {
    return circleRectangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof Circle) {
    const contacts = circleRectangleContacts(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Circle && shapeB instanceof ConvexPolygon) {
    return circlePolygonContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof Circle) {
    const contacts = circlePolygonContact(shapeB, shapeA, transformInv, transform)

    if(contacts){
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Capsule && shapeB instanceof Circle) {
    const contact = capsuleCircleContact(shapeA, shapeB, transform, transformInv)

    if (contact){ 
      return [contact]
    }

    return undefined
  } else if (shapeA instanceof Capsule && shapeB instanceof Rectangle) {
    return capsuleRectangleContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Rectangle && shapeB instanceof Capsule) {
    const contacts = capsuleRectangleContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Capsule && shapeB instanceof Triangle) {
    return capsuleTriangleContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof Triangle && shapeB instanceof Capsule) {
    const contacts = capsuleTriangleContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Capsule && shapeB instanceof ConvexPolygon) {
    return capsuleConvexPolygonContact(shapeA, shapeB, transform, transformInv)
  } else if (shapeA instanceof ConvexPolygon && shapeB instanceof Capsule) {
    const contacts = capsuleConvexPolygonContact(shapeB, shapeA, transformInv, transform)

    if (contacts) {
      contacts.forEach((c) => c.flip())
    }

    return contacts
  } else if (shapeA instanceof Circle && shapeB instanceof Capsule) {
    const contact = capsuleCircleContact(shapeB, shapeA, transformInv, transform)

    if (contact){
      return [contact.flip()]
    }

    return undefined
  } else if (shapeA instanceof Ellipse && shapeB instanceof Circle) {
    return ellipseCircleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof Circle) {
    const contacts = ellipseCircleContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof Ellipse && shapeB instanceof Capsule) {
    return ellipseCapsuleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof Capsule) {
    const contacts = ellipseCapsuleContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof Ellipse && shapeB instanceof Line2) {
    return ellipseLineContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof Line2) {
    const contacts = ellipseLineContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof Ellipse && shapeB instanceof Rectangle) {
    return ellipseRectangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof Rectangle) {
    const contacts = ellipseRectangleContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof Ellipse && shapeB instanceof ConvexPolygon) {
    return ellipsePolygonContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof ConvexPolygon) {
    const contacts = ellipsePolygonContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof Ellipse && shapeB instanceof Triangle) {
    return ellipseTriangleContacts(shapeA, shapeB, transform, transformInv)
  } else if (shapeB instanceof Ellipse && shapeA instanceof Triangle) {
    const contacts = ellipseTriangleContacts(shapeB, shapeA, transformInv, transform)
    if (contacts) contacts.forEach((contact) => contact.flip())
    return contacts
  } else if (shapeA instanceof CompoundShape2) {
    return compoundContacts(shapeA, shapeB, transformA, transformB)
  } else if (shapeB instanceof CompoundShape2) {
    return compoundContacts(shapeB, shapeA, transformB, transformA, true)
  }

  return undefined
}

/**
 * Gets contacts by testing every leaf shape in a compound against the other
 * shape. Nested compounds are handled by dispatching back through this
 * function, so a compound is never reduced to its convex-hull support map.
 */
function compoundContacts(
  compound: CompoundShape2,
  other: Shape2,
  compoundTransform: Affine2,
  otherTransform: Affine2,
  flip = false
): Contact2D[] | undefined {
  const contacts: Contact2D[] = []

  for (const part of compound.parts) {
    const childTransform = part.transform
      ? Affine2.multiply(compoundTransform, part.transform, new Affine2())
      : compoundTransform
    const partContacts = flip
      ? getShape2Contacts(other, part.shape as Shape2, otherTransform, childTransform)
      : getShape2Contacts(part.shape as Shape2, other, childTransform, otherTransform)

    if (partContacts) {
      // The recursive query returns contacts in the child shape's local space.
      // Convert that side back into the compound's local space before exposing
      // the contacts to the caller. `childTransform` is for collision testing;
      // using it here would incorrectly return world-space points.
      if (part.transform) {
        for (const contact of partContacts) {
          const point = flip ? contact.pointB : contact.pointA
          const normal = flip ? contact.normalB : contact.normalA
          Affine2.transform(part.transform, point, point)
          Affine2.transformWithoutTranslation(part.transform, normal, normal)
        }
      }

      contacts.push(...partContacts)
    }
  }

  return contacts.length ? contacts : undefined
}
