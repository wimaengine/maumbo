export class Ellipsoid {
    radiusX: number
    radiusY: number
    radiusZ: number

    constructor(radiusX = 0.5, radiusY = 0.5, radiusZ = 0.5) {
        this.radiusX = radiusX
        this.radiusY = radiusY
        this.radiusZ = radiusZ
    }
}
