import type { NormalizedReleaseAsset } from '@/types/releases';

export interface DetectedPlatformPackages {
  isoAsset: NormalizedReleaseAsset | null;
  x64IsoAsset: NormalizedReleaseAsset | null;
  arm64IsoAsset: NormalizedReleaseAsset | null;
  allIsoAssets: NormalizedReleaseAsset[];
  virtualBoxAsset: NormalizedReleaseAsset | null;
  vmwareAsset: NormalizedReleaseAsset | null;
}

export function detectVmPackageAssets(
  assets: ReadonlyArray<NormalizedReleaseAsset>,
): DetectedPlatformPackages {
  const allIsoAssets = assets.filter((a) => a.isIso || a.name.toLowerCase().endsWith('.iso'));

  const x64IsoAsset =
    allIsoAssets.find((a) => a.architecture === 'x86_64' || /(x86_64|x64|amd64)/i.test(a.name)) ??
    null;

  const arm64IsoAsset =
    allIsoAssets.find((a) => a.architecture === 'arm64' || /(arm64|aarch64)/i.test(a.name)) ?? null;

  const isoAsset = x64IsoAsset ?? arm64IsoAsset ?? allIsoAssets[0] ?? null;

  const virtualBoxAsset =
    assets.find((a) => {
      const lower = a.name.toLowerCase();
      return (
        lower.includes('virtualbox') ||
        lower.includes('vbox') ||
        lower.endsWith('.vdi') ||
        lower.endsWith('.ova')
      );
    }) ?? null;

  const vmwareAsset =
    assets.find((a) => {
      const lower = a.name.toLowerCase();
      return lower.includes('vmware') || lower.endsWith('.vmdk');
    }) ?? null;

  return {
    isoAsset,
    x64IsoAsset,
    arm64IsoAsset,
    allIsoAssets,
    virtualBoxAsset,
    vmwareAsset,
  };
}
