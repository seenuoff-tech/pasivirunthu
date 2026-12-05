Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot "..\src\assets\images"
foreach ($n in "icon_gopuram","icon_vanakkam","icon_banana_leaf","icon_plant_bowl") {
  $path = Join-Path $dir "$n.png"
  $src = [System.Drawing.Bitmap]::FromFile($path)
  $bmp = New-Object System.Drawing.Bitmap $src.Width, $src.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp); $g.DrawImage($src, 0, 0, $src.Width, $src.Height); $g.Dispose(); $src.Dispose()
  $rect = New-Object System.Drawing.Rectangle 0, 0, $bmp.Width, $bmp.Height
  $data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, $bmp.PixelFormat)
  $len = $data.Stride * $bmp.Height
  $buf = New-Object byte[] $len
  [System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $buf, 0, $len)
  for ($i = 0; $i -lt $len; $i += 4) {
    $b = $buf[$i]; $gr = $buf[$i+1]; $r = $buf[$i+2]
    $lum = (0.299*$r + 0.587*$gr + 0.114*$b)
    # ink darkness -> alpha (white = 0, dark = 255)
    $a = [Math]::Min(255, [Math]::Max(0, [int]((235 - $lum) * 1.6)))
    $buf[$i+3] = [byte]$a
  }
  [System.Runtime.InteropServices.Marshal]::Copy($buf, 0, $data.Scan0, $len)
  $bmp.UnlockBits($data)
  $bmp.Save($path + ".tmp", [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
  Move-Item -Force ($path + ".tmp") $path
  Write-Output "done $n"
}
