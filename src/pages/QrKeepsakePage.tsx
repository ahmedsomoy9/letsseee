import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { Check, Copy, Download, ExternalLink, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { RajnigandhaSprig } from '../components/BotanicalMotifs';
import { AUDIO_TRACKS, getDefaultWebsiteUrl, PHOTO_ASSETS } from '../config/site';

export function QrKeepsakePage() {
  const [targetUrl, setTargetUrl] = useState<string>(() => getDefaultWebsiteUrl());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const normalizedUrl = targetUrl.trim() || getDefaultWebsiteUrl();

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(normalizedUrl, {
      width: 520,
      margin: 2,
      color: {
        dark: '#382128',
        light: '#FFFDF9',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
          setQrError('');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrError('Please enter a valid website URL (including https://).');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [normalizedUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(normalizedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard permission error
    }
  };

  const handleDownloadQrOnly = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'nivrity-qr-code.png';
    link.click();
  };

  const handleDownloadPrintableCard = async () => {
    if (!qrDataUrl) return;

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Soft cream stationery background
    ctx.fillStyle = '#FBF7F2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle dusty rose inner card
    ctx.fillStyle = '#FFFDF9';
    ctx.strokeStyle = '#E2C8D1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(70, 70, 940, 1260, 44);
    ctx.fill();
    ctx.stroke();

    // Inner delicate border line
    ctx.strokeStyle = '#EFE2E7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(104, 104, 872, 1192, 32);
    ctx.stroke();

    // Header text
    ctx.fillStyle = '#8F3D57';
    ctx.font = '500 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('FOR NIVRITY', 540, 210);

    // Main romantic instruction
    ctx.fillStyle = '#382128';
    ctx.font = 'italic 48px Georgia, serif';
    ctx.fillText('Scan this little code.', 540, 295);
    ctx.fillText('Someone has something to tell you.', 540, 355);

    // Draw QR image inside framed box
    const qrImg = new Image();
    qrImg.src = qrDataUrl;
    await new Promise<void>((resolve) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => resolve();
    });

    const qrBoxSize = 540;
    const qrX = (canvas.width - qrBoxSize) / 2;
    const qrY = 445;

    ctx.fillStyle = '#FFFDF9';
    ctx.strokeStyle = '#DFC2CC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(qrX - 24, qrY - 24, qrBoxSize + 48, qrBoxSize + 48, 28);
    ctx.fill();
    ctx.stroke();

    ctx.drawImage(qrImg, qrX, qrY, qrBoxSize, qrBoxSize);

    // Footer caption
    ctx.fillStyle = '#6C4E57';
    ctx.font = '400 24px sans-serif';
    ctx.fillText('Open on your phone with sound on whenever you have a quiet minute.', 540, 1125);

    ctx.fillStyle = '#B35672';
    ctx.font = 'italic 32px Georgia, serif';
    ctx.fillText('With love, your favourite idiot', 540, 1215);

    const cardDataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = cardDataUrl;
    link.download = 'nivrity-keepsake-qr-card.png';
    link.click();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Decorative QR Frame */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#E2C8D1] bg-[#FFFDF9] p-8 sm:p-10 text-center shadow-[0_24px_60px_rgba(92,48,64,0.09)]">
            <RajnigandhaSprig className="pointer-events-none absolute -left-8 -top-6 w-36 opacity-55" />
            <RajnigandhaSprig flip className="pointer-events-none absolute -right-8 -bottom-6 w-36 opacity-55" />

            <div className="relative z-10 flex flex-col items-center">
              <p className="text-xs font-medium text-[#8F3D57]">For Nivrity</p>
              <h1 className="mt-2 font-editorial italic text-3xl sm:text-4xl font-semibold text-[#382128] text-balance">
                Scan this little code. Someone has something to tell you.
              </h1>

              <div className="mt-7 rounded-2xl border-2 border-[#E8D7DD] bg-[#FFFDF9] p-4 shadow-sm">
                {qrError ? (
                  <div className="w-56 h-56 flex items-center justify-center text-xs text-[#8F3D57] px-4">
                    {qrError}
                  </div>
                ) : qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR code linking to ${normalizedUrl}`}
                    className="w-56 h-56 sm:w-64 sm:h-64 block rounded-lg"
                  />
                ) : (
                  <div className="w-56 h-56 flex items-center justify-center text-xs text-[#6C4E57]">
                    Generating QR code...
                  </div>
                )}
              </div>

              <p className="mt-5 text-xs text-[#6C4E57] break-all max-w-xs">
                {normalizedUrl}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Configuration, Downloads, and Asset Paths */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] p-6 sm:p-8 shadow-[0_14px_40px_rgba(92,48,64,0.06)]">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#382128]">
              QR Code & Print Studio
            </h2>
            <p className="mt-2 text-sm text-[#6C4E57] leading-relaxed">
              Scanning this QR code opens the Welcome Letter directly. If you move to a custom domain later, paste the final URL below and download a fresh PNG.
            </p>

            <div className="mt-5">
              <label
                htmlFor="website-url-input"
                className="block text-xs font-medium text-[#382128] mb-2"
              >
                Deployed website URL
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="website-url-input"
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://your-deployed-url.com"
                  className="flex-1 min-h-[44px] rounded-xl border border-[#DFC2CC] bg-[#FBF7F2] px-3.5 py-2 text-sm text-[#382128] focus:border-[#B35672] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setTargetUrl(getDefaultWebsiteUrl())}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E2C8D1] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#6C4E57] hover:text-[#382128] transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void handleDownloadPrintableCard()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B35672] hover:bg-[#9D4560] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Keepsake Card (PNG)</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadQrOnly}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DFC2CC] bg-[#FFFDF9] hover:bg-[#F8EAEF] px-5 py-2.5 text-sm font-medium text-[#382128] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#B35672]" />
                <span>QR Only (PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DFC2CC] bg-[#FFFDF9] hover:bg-[#F8EAEF] px-5 py-2.5 text-sm font-medium text-[#382128] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2E6B4E]" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#B35672]" />
                    <span>Copy link</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E8D7DD]">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8F3D57] hover:text-[#382128] transition-colors"
              >
                <span>Open Welcome Letter preview</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Asset Folder Guide */}
          <div className="rounded-3xl border border-[#E8D7DD] bg-[#FFFDF9] p-6 sm:p-7">
            <h3 className="font-editorial text-xl font-semibold text-[#382128]">
              Photo & Audio File Locations
            </h3>
            <p className="mt-1 text-xs text-[#6C4E57]">
              Your three uploaded photographs are already wired in. Replace or add custom MP3 tracks anytime at these exact paths:
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#452A32]">
              <div className="flex justify-between gap-2 border-b border-[#F3E7EC] pb-1.5">
                <span className="font-medium">Photo 1 (Begging)</span>
                <span className="font-mono text-[#6C4E57] truncate">{PHOTO_ASSETS.begging.fileLocation}</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#F3E7EC] pb-1.5">
                <span className="font-medium">Photo 2 (Kiss)</span>
                <span className="font-mono text-[#6C4E57] truncate">{PHOTO_ASSETS.kiss.fileLocation}</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#F3E7EC] pb-1.5">
                <span className="font-medium">Photo 3 (Crying)</span>
                <span className="font-mono text-[#6C4E57] truncate">{PHOTO_ASSETS.crying.fileLocation}</span>
              </div>
              <div className="flex justify-between gap-2 pt-1">
                <span className="font-medium">Optional MP3 Music</span>
                <span className="font-mono text-[#6C4E57] truncate">
                  {AUDIO_TRACKS.welcome.fileLocation.replace('welcome.mp3', '{welcome|begging|kiss|crying|letter}.mp3')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
