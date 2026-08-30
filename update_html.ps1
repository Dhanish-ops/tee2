$htmlFile = "E:\tee2\index.html"
$content = Get-Content $htmlFile -Raw

# Add animations.css if not already there
if ($content -notmatch 'animations.css') {
    $content = $content -replace '(<link rel="stylesheet" href="style.css" />' , '$0`r`n    <link rel="stylesheet" href="animations.css" />'
}

# Create SVG content
$svgContent = @'
          <div class="algorithm-core-container">
            <svg class="algorithm-core" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <filter id="algorithmGlow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(217,255,74,0.3)" stroke-width="2" class="algo-ring-outer" />
              <circle cx="100" cy="100" r="65" fill="none" stroke="rgba(217,255,74,0.25)" stroke-width="2" class="algo-ring-inner" />
              <circle cx="100" cy="100" r="35" fill="rgba(217,255,74,0.15)" class="algo-core-center" filter="url(#algorithmGlow)" />
              <g class="algo-particles">
                <circle cx="100" cy="25" r="3" fill="rgba(217,255,74,0.9)" class="algo-particle" />
                <circle cx="175" cy="100" r="3" fill="rgba(217,255,74,0.7)" class="algo-particle" />
                <circle cx="100" cy="175" r="3" fill="rgba(217,255,74,0.9)" class="algo-particle" />
                <circle cx="25" cy="100" r="3" fill="rgba(217,255,74,0.7)" class="algo-particle" />
              </g>
            </svg>
          </div>
'@

# Add SVG if not already there
if ($content -notmatch 'algorithm-core-container') {
    $content = $content -replace '(<div class="hero-visual"[^>]*>\s*)', ('$1' + "`r`n" + $svgContent + "`r`n")
}

$content | Set-Content $htmlFile
Write-Host "HTML file updated successfully"
