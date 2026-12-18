<#
Runs the release workflow (.github/workflows/release.yml) on this PC.

  powershell -ExecutionPolicy Bypass -File scripts/release-runner.ps1            # dry run on master
  powershell -ExecutionPolicy Bypass -File scripts/release-runner.ps1 -Publish   # publish the release
  ... -Ref some-branch                                                          # dry run on a branch

It registers a just-in-time GitHub Actions runner on this PC, starts the
workflow, and runs the runner in this window. A just-in-time runner takes one
job and then unregisters itself, so nothing waits for jobs on this PC between
releases. The repo is public, and a runner that stayed online could be given a
job from a workflow in a stranger's pull request.

Needs gh, signed in with admin rights on iamzubin/holdem, and the tools the
build uses (Rust, Node). The runner lives in %LOCALAPPDATA%\holdem-release-runner
and runs as you. Cargo keeps its build folder there too, so later releases build
faster.
#>
param(
  [switch]$Publish,
  [string]$Ref = 'master'
)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$repo = 'iamzubin/holdem'
$dir = Join-Path $env:LOCALAPPDATA 'holdem-release-runner'

function Invoke-Gh {
  $output = & gh @args
  if ($LASTEXITCODE) { throw "gh $($args -join ' ') failed with exit code $LASTEXITCODE" }
  $output
}

if ($Publish -and $Ref -ne 'master') { throw 'Only master can be published. Leave out -Publish for a dry run.' }

# The runner takes the first queued job with its labels. Only the release
# workflow asks for them, but a pull request could add a workflow that does, so
# start only when no other job is waiting for this runner.
$waiting = (Invoke-Gh run list -R $repo --status queued --json 'databaseId' | ConvertFrom-Json) | ForEach-Object {
  Invoke-Gh api "repos/$repo/actions/runs/$($_.databaseId)/jobs" --jq '.jobs[] | select(.status == \"queued\" and (.labels | index(\"holdem-release\"))) | .html_url'
}
if ($waiting) {
  $waiting | ForEach-Object { Write-Output "Waiting for a holdem-release runner: $_" }
  throw 'Other jobs are waiting for this runner. Check them and cancel them before releasing.'
}

# Install or update the runner. GitHub stops giving jobs to old runner versions.
$release = Invoke-Gh api repos/actions/runner/releases/latest | ConvertFrom-Json
$version = $release.tag_name.TrimStart('v')
$installed = if (Test-Path "$dir\bin\Runner.Listener.exe") { (Get-Item "$dir\bin\Runner.Listener.exe").VersionInfo.ProductVersion } else { '' }
if ($installed -notlike "$version*") {
  $sha = [regex]::Match($release.body, 'BEGIN SHA win-x64 -->([0-9a-f]{64})').Groups[1].Value
  if (-not $sha) { throw "No win-x64 checksum in the notes for runner $version" }
  $zip = Join-Path $env:TEMP "actions-runner-win-x64-$version.zip"
  Write-Output "Downloading the Actions runner $version"
  Invoke-WebRequest "https://github.com/actions/runner/releases/download/v$version/actions-runner-win-x64-$version.zip" -OutFile $zip
  if ((Get-FileHash $zip -Algorithm SHA256).Hash -ne $sha) { Remove-Item $zip; throw 'The runner download does not match its published checksum' }
  if (Test-Path "$dir\bin") { Remove-Item "$dir\bin", "$dir\externals" -Recurse -Force }
  Expand-Archive $zip $dir -Force
  Remove-Item $zip
}

$name = "holdem-release-$env:COMPUTERNAME-$(Get-Date -Format yyyyMMddHHmmss)"
$jit = Invoke-Gh api -X POST "repos/$repo/actions/runners/generate-jitconfig" `
  -f "name=$name" -F runner_group_id=1 -f work_folder=_work `
  -f 'labels[]=self-hosted' -f 'labels[]=Windows' -f 'labels[]=X64' -f 'labels[]=holdem-release' | ConvertFrom-Json

try {
  $started = (Get-Date).ToUniversalTime()
  Invoke-Gh workflow run release.yml -R $repo --ref $Ref -f "publish=$($Publish.IsPresent.ToString().ToLower())" | Out-Null
  $run = $null
  for ($try = 0; -not $run -and $try -lt 15; $try++) {
    Start-Sleep 2
    # Parentheses make Windows PowerShell pass on the array's items, not the array.
    $run = (Invoke-Gh run list -R $repo --workflow release.yml --event workflow_dispatch -L 5 --json 'databaseId,url,createdAt' |
      ConvertFrom-Json) | Where-Object { ([datetime]$_.createdAt).ToUniversalTime() -ge $started.AddSeconds(-5) } | Select-Object -First 1
  }
  if (-not $run) { throw 'Started the workflow but could not find its run' }
  Write-Output "$(if ($Publish) { 'Release' } else { 'Dry run' }) of $Ref`: $($run.url)"

  & "$dir\run.cmd" --jitconfig $jit.encoded_jit_config
  $result = Invoke-Gh run view $run.databaseId -R $repo --json 'conclusion,url' | ConvertFrom-Json
  Write-Output "Run finished: $($result.conclusion) $($result.url)"
  if ($result.conclusion -ne 'success') { exit 1 }
} finally {
  # The runner unregisters itself after its job. This covers Ctrl+C and errors;
  # after a normal run the runner is gone already and the call fails with 404.
  try { & gh api -X DELETE "repos/$repo/actions/runners/$($jit.runner.id)" 2>$null | Out-Null } catch {}
}
