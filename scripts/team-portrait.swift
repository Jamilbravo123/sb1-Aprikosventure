// Team portrait: removes the background (macOS Vision, fully local), frames the face
// consistently and composites onto the shared backdrop. Output 640x800 (card is 4:5).
// Usage: swift scripts/team-portrait.swift <input> src/assets/images/team/<name>.jpg 2c3a52 0f141d
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 5 else { fatalError("usage: input output centerHex edgeHex") }
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

func color(_ hex: String) -> CIColor {
  let v = Int(hex, radix: 16)!
  return CIColor(red: CGFloat((v >> 16) & 0xff) / 255, green: CGFloat((v >> 8) & 0xff) / 255, blue: CGFloat(v & 0xff) / 255)
}

let ctx = CIContext()
guard let src = CIImage(contentsOf: inURL, options: [.applyOrientationProperty: true]) else { fatalError("cannot read \(inURL.path)") }
let cg = ctx.createCGImage(src, from: src.extent)!
let W = CGFloat(cg.width), H = CGFloat(cg.height)

// 1. Foreground mask
let handler = VNImageRequestHandler(cgImage: cg)
let maskReq = VNGenerateForegroundInstanceMaskRequest()
let faceReq = VNDetectFaceRectanglesRequest()
try handler.perform([maskReq, faceReq])
guard let obs = maskReq.results?.first else { fatalError("no foreground found") }
let maskBuf = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
var mask = CIImage(cvPixelBuffer: maskBuf)

// erode ~1px to drop the bright fringe from the old background, then soften
let erode = CIFilter.morphologyMinimum()
erode.inputImage = mask
erode.radius = 1.2
mask = erode.outputImage!.applyingGaussianBlur(sigma: 0.7).cropped(to: src.extent)

// 2. Face → framing (Vision coords: normalized, origin bottom-left)
guard let face = faceReq.results?.max(by: { $0.boundingBox.width < $1.boundingBox.width })?.boundingBox else { fatalError("no face") }
let faceH = face.height * H
let faceCX = face.midX * W
let faceCY = face.midY * H // from bottom

let outW: CGFloat = 640, outH: CGFloat = 800
let targetFaceH: CGFloat = outH * 0.20     // face height as share of card
let targetFaceY: CGFloat = outH * 0.66     // face centre, measured from bottom (≈34 % from top)
var scale = targetFaceH / faceH
// Never let the crop run past the source at the sides or bottom (would cut the body)
// Allow the photo to end up to 22 % above the card bottom (hidden by the card's text gradient); fade it there
let maxGap: CGFloat = outH * 0.22
scale = max(scale, outW / W, (targetFaceY - maxGap) / faceCY)
var tx = outW / 2 - faceCX * scale
tx = min(0, max(outW - W * scale, tx))     // keep source covering width
let ty = targetFaceY - faceCY * scale

let t = CGAffineTransform(scaleX: scale, y: scale).concatenating(CGAffineTransform(translationX: tx, y: ty))
let outRect = CGRect(x: 0, y: 0, width: outW, height: outH)
let fg = src.transformed(by: t)
var m = mask.transformed(by: t)
let srcBottom = ty // where the source's bottom edge lands in the card
if srcBottom > 0 {
  let fade = CIFilter.linearGradient()
  fade.point0 = CGPoint(x: 0, y: srcBottom)
  fade.point1 = CGPoint(x: 0, y: srcBottom + outH * 0.12)
  fade.color0 = CIColor.black
  fade.color1 = CIColor.white
  let mul = CIFilter.multiplyCompositing()
  mul.inputImage = m
  mul.backgroundImage = fade.outputImage!.cropped(to: outRect)
  m = mul.outputImage!
}

// 3. Uniform backdrop: soft radial gradient behind the head
let grad = CIFilter.radialGradient()
grad.center = CGPoint(x: outW / 2, y: outH * 0.62)
grad.radius0 = 0
grad.radius1 = Float(outH * 0.75)
grad.color0 = color(args[3])
grad.color1 = color(args[4])
let bg = grad.outputImage!.cropped(to: outRect)

let blend = CIFilter.blendWithMask()
blend.inputImage = fg
blend.backgroundImage = bg
blend.maskImage = m
let result = blend.outputImage!.cropped(to: outRect)

let cs = CGColorSpace(name: CGColorSpace.sRGB)!
try ctx.writeJPEGRepresentation(of: result, to: outURL, colorSpace: cs, options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.86])
print("ok \(outURL.lastPathComponent) scale=\(String(format: "%.2f", scale))")
