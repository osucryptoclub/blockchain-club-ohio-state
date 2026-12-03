import QRCode from "qrcode";

/** A QR code for `url`, drawn as an SVG on the server. Black on white so every phone camera reads it. */
export async function QrCode({ url, label, className }: { url: string; label: string; className?: string }) {
  const svg = await QRCode.toString(url, { type: "svg", margin: 2, color: { dark: "#000000", light: "#ffffff" } });
  return (
    <div
      role="img"
      aria-label={label}
      className={`bg-white [&_svg]:block [&_svg]:size-full ${className ?? ""}`}
      // The SVG comes from the qrcode package, built from our own configured URL.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
