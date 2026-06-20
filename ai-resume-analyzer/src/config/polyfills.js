/**
 * Vercel Serverless Polyfills for PDF parsing
 * These must be defined before any other imports that might pull in pdfjs-dist
 */

if (typeof global.DOMMatrix === 'undefined') {
    global.DOMMatrix = class DOMMatrix {
        constructor() {
            this.m11 = 1; this.m12 = 0; this.m21 = 0; this.m22 = 1;
            this.m41 = 0; this.m42 = 0;
        }
    };
}

if (typeof global.Path2D === 'undefined') {
    global.Path2D = class Path2D {};
}

if (typeof global.ImageData === 'undefined') {
    global.ImageData = class ImageData {
        constructor(width, height) {
            this.width = width;
            this.height = height;
            this.data = new Uint8ClampedArray(width * height * 4);
        }
    };
}

if (typeof global.HTMLCanvasElement === 'undefined') {
    global.HTMLCanvasElement = class HTMLCanvasElement {};
}

if (typeof global.HTMLVideoElement === 'undefined') {
    global.HTMLVideoElement = class HTMLVideoElement {};
}

console.log("🛠️  DOM Polyfills initialized for Serverless environment");
