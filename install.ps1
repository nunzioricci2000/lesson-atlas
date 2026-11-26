# Install the tagged Lesson Atlas wheel into an isolated environment for this user.
& {
    $ErrorActionPreference = 'Stop'
    $wheel = $env:LESSON_ATLAS_WHEEL
    if (-not $wheel) {
        $wheel = 'https://github.com/nunzioricci2000/lesson-atlas/releases/download/v1.0.0/lesson_atlas-1.0.0-py3-none-any.whl'
    }
    $uvVersion = '0.13.10'
    $uvDir = Join-Path $env:LOCALAPPDATA "LessonAtlas\bootstrap\uv-$uvVersion"
    $uv = Join-Path $uvDir 'uv.exe'
    $found = Get-Command uv.exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($found) {
        & $found.Source --version *> $null
        if ($LASTEXITCODE -eq 0) { $uv = $found.Source }
    }

    if (-not (Test-Path -LiteralPath $uv -PathType Leaf)) {
        $installer = Join-Path ([IO.Path]::GetTempPath()) ("lesson-atlas-uv-{0}.ps1" -f [Guid]::NewGuid())
        $priorDir = $env:UV_UNMANAGED_INSTALL
        try {
            $env:UV_UNMANAGED_INSTALL = $uvDir
            Invoke-WebRequest -UseBasicParsing -Uri "https://astral.sh/uv/$uvVersion/install.ps1" -OutFile $installer
            & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer
            if ($LASTEXITCODE -ne 0) { throw 'uv installation failed.' }
        } finally {
            $env:UV_UNMANAGED_INSTALL = $priorDir
            Remove-Item -LiteralPath $installer -Force -ErrorAction SilentlyContinue
        }
    }

    & $uv tool install --upgrade --python '>=3.10' $wheel
    if ($LASTEXITCODE -ne 0) { throw 'Lesson Atlas installation failed.' }
    $binDir = & $uv tool dir --bin
    if ($LASTEXITCODE -ne 0) { throw 'Could not locate the installed executable.' }
    if (($env:PATH -split ';') -notcontains $binDir) {
        & $uv tool update-shell
        if ($LASTEXITCODE -ne 0) {
            Write-Warning 'Add the executable directory below to your PATH to use the short command.'
        }
    }
    Write-Host "Installed. Open a new terminal and run: lesson-atlas"
    Write-Host (Join-Path $binDir 'lesson-atlas.exe')
}
