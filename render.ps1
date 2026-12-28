#requires -Version 5.1
<#
.EXAMPLE
  .\render.ps1 preview
  .\render.ps1 status
  .\render.ps1 wait -RunId 123456
  .\render.ps1 download -Mode final -Episode Krampus
  .\render.ps1 download -RunId 123456
#>
[CmdletBinding()]
param(
    [Parameter(Position=0, Mandatory)]
    [ValidateSet('preview','draft','final','status','wait','download')]
    [string]$Action,
    [ValidateRange(1, [long]::MaxValue)]
    [long]$RunId,
    [ValidateSet('preview','draft','final')]
    [string]$Mode,
    [ValidatePattern('^[\p{L}\p{N}_-][\p{L}\p{N} _-]{0,79}$')]
    [string]$Episode = 'Krampus'
)
$ErrorActionPreference = 'Stop'
$Action = $Action.ToLowerInvariant()
$origin = git -C $PSScriptRoot remote get-url origin
if ($LASTEXITCODE -ne 0 -or $origin -notmatch '^(?:https://github\.com/|git@github\.com:|ssh://git@github\.com/)([a-zA-Z0-9-]+/AnomalyStudio)(?:\.git)?/?$') {
    throw 'Expected origin on github.com with repository name AnomalyStudio.'
}
$repo = "github.com/$($Matches[1])"
$gh = Get-Command gh.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty Source
$tools = Join-Path $PSScriptRoot '.tools'
$env:GH_NO_UPDATE_NOTIFIER='1'
$env:GH_CACHE_DIR=Join-Path $tools 'cache'
if (Test-Path "$tools/config/hosts.yml") { $env:GH_CONFIG_DIR=Join-Path $tools 'config' }
if (!$gh -and (Test-Path -LiteralPath $tools)) {
    $gh = Get-ChildItem -LiteralPath $tools -Filter gh.exe -File -Recurse | Select-Object -First 1 -ExpandProperty FullName
}
if (!$gh) { throw 'GitHub CLI is required. Install gh or extract its portable release under .tools.' }

function Invoke-RenderGitHub {
    & $gh @args --repo $repo
    if ($LASTEXITCODE -ne 0) { throw "GitHub CLI failed (exit $LASTEXITCODE)." }
}

if ($Action -in 'preview','draft','final') {
    if ($RunId -or $Mode) { throw 'Use -RunId and -Mode only with status, wait or download.' }
    $choice = if ($Episode -in 'ep02','ep03','ep04','ep05','ep06','krampus') { $Episode.ToLowerInvariant() } else { throw 'Unknown episode' }
    Invoke-RenderGitHub workflow run render.yml --ref main -f "mode=$Action" -f "episode=$choice"
    Write-Host "Requested $Action on remote main. https://$repo/actions/workflows/render.yml"
    return
}

$fields = 'databaseId,attempt,createdAt,status,conclusion,displayTitle,url,headBranch,event'
if ($RunId) {
    $run = Invoke-RenderGitHub run view $RunId --json $fields | ConvertFrom-Json
} else {
    $filters = @()
    if ($Action -eq 'download') { $filters = @('--status','success') }
    $runs = Invoke-RenderGitHub run list --workflow render.yml --branch main --event workflow_dispatch --limit 100 @filters --json $fields | ConvertFrom-Json
    $run = $runs | Where-Object { !$Mode -or $_.displayTitle -eq "Render $Mode" } | Select-Object -First 1
}
if (!$run) { throw 'No matching run in the latest 100 results. Specify -RunId for older runs.' }
if ($run.headBranch -ne 'main' -or $run.event -ne 'workflow_dispatch' -or $run.displayTitle -notmatch '^Render (preview|draft|final)$') {
    throw 'Expected a manually dispatched Render run on main.'
}
$actual = $Matches[1].ToLowerInvariant()
if ($Mode -and $Mode -ne $actual) { throw "Run mode is $actual." }
$RunId = $run.databaseId
Write-Host "$($run.displayTitle) $($run.status) $($run.conclusion) $($run.url)"
if ($Action -eq 'status') { return }
if ($run.status -ne 'completed') {
    Invoke-RenderGitHub run watch $RunId --interval 20 --exit-status
} elseif ($run.conclusion -ne 'success') {
    throw "Run $RunId ended with $($run.conclusion)."
}
if ($Action -eq 'wait') { return }

$destination = 'E:\Видосы\RenderedVideos'
$stamp = ([datetimeoffset]$run.createdAt).UtcDateTime.ToString('yyyyMMdd-HHmmssZ')
$base = "${Episode}_${actual}_${stamp}_${RunId}_$($run.attempt)"
$video = Join-Path $destination "$base.mp4"
if (Test-Path -LiteralPath $video) { Write-Output $video; return }
$folder = Join-Path $destination "$base-checks"
if (Test-Path -LiteralPath $folder) { $folder += '-' + [guid]::NewGuid().ToString('N') }
[void][IO.Directory]::CreateDirectory($folder)
$savedTmp, $savedTemp = $env:TMP, $env:TEMP
try {
    $env:TMP = $env:TEMP = $folder
    Invoke-RenderGitHub run download $RunId --name "video-$actual" --dir $folder
    $file = Get-Item -LiteralPath (Join-Path $folder 'output.mp4')
    if (!$file.Length) { throw 'Empty MP4 in artifact.' }
    [IO.File]::Move($file.FullName, $video)
    Write-Output $video
} finally {
    $env:TMP, $env:TEMP = $savedTmp, $savedTemp
}

