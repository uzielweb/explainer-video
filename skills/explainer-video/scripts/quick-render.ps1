param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Target,

  [Parameter(Mandatory = $true, Position = 1)]
  [string]$OutMp4,

  [Parameter(Position = 2)]
  [ValidateSet("16:9", "9:16")]
  [string]$Aspect = "16:9"
)

$ErrorActionPreference = "Stop"
$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..\..\..")).Path

& node (Join-Path $RepoRoot "core\build-film.mjs") $Target --aspect $Aspect --out $OutMp4
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}
