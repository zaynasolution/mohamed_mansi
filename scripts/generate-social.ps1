# Regenerate both social cards from the single content source. Windows/.NET only.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$workspace = Split-Path -Parent $PSScriptRoot
$json = & node --input-type=module -e "import {content} from './src/data/portfolio.ts'; console.log(JSON.stringify(content))"
if ($LASTEXITCODE -ne 0) { throw 'Unable to read portfolio content.' }
$content = $json | ConvertFrom-Json
$ink = [System.Drawing.ColorTranslator]::FromHtml('#172b39')
$paper = [System.Drawing.ColorTranslator]::FromHtml('#faf9f6')
$gold = [System.Drawing.ColorTranslator]::FromHtml('#cdb080')
$muted = [System.Drawing.ColorTranslator]::FromHtml('#c4ced1')

foreach ($language in @('en', 'ar')) {
  $copy = $content.$language
  $bitmap = New-Object System.Drawing.Bitmap 1200,630
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.Clear($ink)
  $goldPen = New-Object System.Drawing.Pen $gold,1
  $graphics.DrawRectangle($goldPen,36,36,1128,558)
  $brush = New-Object System.Drawing.SolidBrush $paper
  $goldBrush = New-Object System.Drawing.SolidBrush $gold
  $mutedBrush = New-Object System.Drawing.SolidBrush $muted
  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Near
  $family = 'Georgia'
  $bodyFamily = 'Segoe UI'
  if ($language -eq 'ar') {
    $family = 'Tahoma'
    $bodyFamily = 'Tahoma'
    $format.FormatFlags = [System.Drawing.StringFormatFlags]::DirectionRightToLeft
  }
  $nameFont = New-Object System.Drawing.Font $family,64,([System.Drawing.FontStyle]::Regular),([System.Drawing.GraphicsUnit]::Pixel)
  $bodyFont = New-Object System.Drawing.Font $bodyFamily,25,([System.Drawing.FontStyle]::Regular),([System.Drawing.GraphicsUnit]::Pixel)
  $labelFont = New-Object System.Drawing.Font $bodyFamily,18,([System.Drawing.FontStyle]::Regular),([System.Drawing.GraphicsUnit]::Pixel)
  $graphics.DrawString($copy.hero.eyebrow.ToUpper(),$labelFont,$goldBrush,([System.Drawing.RectangleF]::new(90,90,1020,50)),$format)
  $graphics.DrawString($copy.nameLines[0],$nameFont,$brush,([System.Drawing.RectangleF]::new(85,198,1030,100)),$format)
  $graphics.DrawString($copy.nameLines[1],$nameFont,$brush,([System.Drawing.RectangleF]::new(85,282,1030,100)),$format)
  $graphics.DrawString(($copy.roles -join '  |  '),$bodyFont,$mutedBrush,([System.Drawing.RectangleF]::new(90,400,1020,55)),$format)
  $graphics.DrawLine($goldPen,90,489,1110,489)
  $graphics.DrawString($copy.location,$labelFont,$goldBrush,([System.Drawing.RectangleF]::new(90,517,1020,50)),$format)
  $output = Join-Path $workspace "public/social-preview-$language.png"
  $bitmap.Save($output,[System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $bitmap.Dispose()
  $goldPen.Dispose()
  $brush.Dispose()
  $goldBrush.Dispose()
  $mutedBrush.Dispose()
  $nameFont.Dispose()
  $bodyFont.Dispose()
  $labelFont.Dispose()
  $format.Dispose()
  Write-Output "Created $output"
}
