<#
 Moves media files that the site no longer uses (original JPEG/PNG photos, duplicates and unused
 seasonal images) out of the Website folder into ..\_Archive\unused-media so they are not published.
 Nothing is deleted: files are moved, keeping their sub-folders, and can be moved back.

 Usage (from the Website folder, in PowerShell):
   .\scripts\archive-unused-media.ps1           # preview only, shows what would move
   .\scripts\archive-unused-media.ps1 -Apply    # actually move the files
#>
param([switch]$Apply)
$site    = Split-Path -Parent $PSScriptRoot
$archive = Join-Path (Split-Path -Parent $site) '_Archive\unused-media'
$files = @(
  'media/1729 Cricket References in Norwich Newspapers.jpg',
  'media/club/cricketer-exchange.png',
  'media/club/ecb-accredited-club-status.png',
  'media/history/1723 Club Crest.jpeg',
  'media/history/1747.webp',
  'media/history/2021 Finals day at Beckenham.jpeg',
  'media/history/2024 President''s Day.jpeg',
  'media/seasonal/easter-social-panel.webp',
  'media/seasonal/green-christmas-wrapping-paper.webp',
  'media/seasonal/victorian-christmas-decorations.webp',
  'media/seasonal/victorian-social-panel.webp',
  'media/sponsors/Penshurst Fine Foods.jpeg',
  'media/sponsors/sevenoaks-window-cleaning.jpg',
  'media/teams/2021 Ladies softball Kent Winners 2021.jpeg',
  'media/teams/2022 Ladies softball 2 time winners 2021 and 2022.jpeg',
  'media/teams/2023 Ladies softball 3 time winners 2021, 2022, 2023..jpeg',
  'media/teams/2023 Tour - Boys go Dutch.jpeg',
  'media/teams/2024 Ladies softball team go to Lords.jpeg',
  'media/teams/2024-presidents-day.webp',
  'media/teams/U13 Kent Champions.jpeg',
  'media/teams/ladies-1st-xi-2026.webp',
  'media/teams/ladies-softball-team-2026.webp',
  'media/teams/sunday-1st-xi-2026.webp',
  'media/teams/sunday-2nd-xi-2026.webp',
  'media/teams/team-3.webp',
  'media/teams/u13-girls-kent-champions.webp'
)
$moved = 0
foreach ($f in $files) {
  $src = Join-Path $site $f
  if (-not (Test-Path -LiteralPath $src)) { continue }
  $dest = Join-Path $archive $f
  if ($Apply) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
    Move-Item -LiteralPath $src -Destination $dest
    Write-Host "Moved   $f"
  } else {
    Write-Host "Would move $f"
  }
  $moved++
}
if ($Apply) { Write-Host "`n$moved file(s) moved to $archive" }
else { Write-Host "`n$moved file(s) would move. Run again with -Apply to move them." }
