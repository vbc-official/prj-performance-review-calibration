<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-performance-review-calibration.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-performance-review-calibration'
)

$ErrorActionPreference = 'Stop'
$SkillId = '437'
$SkillSlug = 'prj-performance-review-calibration'
$RepoUrl = 'https://github.com/vbc-official/prj-performance-review-calibration.git'

$RequiredInputs = @(
    @{ Field = 'Rating Scale & Definitions'; Detail = 'Company rating tiers (e.g., 1-4 or 1-5) and level rubric expectations.' },
    @{ Field = 'Review Period & Scope'; Detail = 'Start/end dates and list of employees/managers in the calibration cohort.' },
    @{ Field = 'Evidence Inputs'; Detail = 'Self-reviews, peer feedback, OKR attainment, and project delivery records.' },
    @{ Field = 'Distribution Guidelines'; Detail = 'Expected rating distribution or calibration norms (without forced-ranking quotas unless mandated).' }
)
$Checklist = @(
    'Performance Review Evidence Packet template (OKRs, peer input, full-year timeline).',
    'Calibration Session Facilitator Guide and cohort grouping sheet.',
    'Bias-check audit checklist (recency, leniency, demographic parity).',
    'Post-calibration review delivery script and growth plan template.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Conducting Bias-Checked Performance Reviews and Calibration Sessions'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
