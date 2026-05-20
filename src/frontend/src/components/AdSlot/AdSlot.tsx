import { useEnabledAdSlots } from "../../hooks/useBackend";
import type { AdSlotPosition } from "../../types";

interface AdSlotProps {
  position: AdSlotPosition;
  className?: string;
}

export default function AdSlot({ position, className }: AdSlotProps) {
  const { data: adSlots } = useEnabledAdSlots();

  const slot = adSlots?.find((s) => s.position === position);

  if (!slot || !slot.adCode) return null;

  // eslint-disable-next-line react/no-danger
  return (
    <div
      className={className}
      data-position={position}
      data-ocid={`adslot.${position.toLowerCase()}`}
      // Ad code from trusted admin input — intentional
      // biome-ignore lint/security/noDangerouslySetInnerHtml: Ad code is admin-controlled
      dangerouslySetInnerHTML={{ __html: slot.adCode }}
    />
  );
}
