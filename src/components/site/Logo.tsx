import verticalAssetUrl from "@/assets/actcd-logo-vertical.jpg?url";
const verticalAsset = { url: verticalAssetUrl };
const vertical = verticalAsset.url;
import horizontalAssetUrl from "@/assets/actcd-logo-horizontal.png?url";
const horizontalAsset = { url: horizontalAssetUrl };
const horizontal = horizontalAsset.url;
import reverseAssetUrl from "@/assets/actcd-logo-horizontal-reverse.png?url";
const reverseAsset = { url: reverseAssetUrl };
const reverse = reverseAsset.url;

/**
 * Approved ACTCD logo variants (brand guidelines p.10):
 * - "horizontal": full colour, white/light surfaces only
 * - "reverse": reverse colour, sits on its own brand-green field
 * - "vertical": full colour stacked, white/light surfaces only
 */
const VARIANTS = {
  horizontal: { src: horizontal, w: 335, h: 110 },
  reverse: { src: reverse, w: 334, h: 110 },
  vertical: { src: vertical, w: 1040, h: 990 },
} as const;

export function Logo({
  className = "h-12",
  variant = "horizontal",
}: {
  className?: string;
  variant?: keyof typeof VARIANTS;
}) {
  const v = VARIANTS[variant];
  return (
    <img
      src={v.src}
      alt="Africa Conference on Tobacco Control and Development"
      className={`${className} w-auto`}
      width={v.w}
      height={v.h}
    />
  );
}
