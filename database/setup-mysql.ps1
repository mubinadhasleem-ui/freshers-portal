$ErrorActionPreference = 'Stop'

$mysqlUser = Read-Host 'MySQL username (usually root)'
$mysqlPassword = Read-Host 'MySQL password' -AsSecureString

$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($mysqlPassword)
try {
    $mysqlPasswordPlain = [System.Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
    $env:MYSQL_PWD = $mysqlPasswordPlain

    $schemaPath = Join-Path $PSScriptRoot 'schema.sql'
    $seedPath = Join-Path $PSScriptRoot 'seed.sql'

    mysql -u $mysqlUser -e "CREATE DATABASE IF NOT EXISTS freshers_portal;"
    mysql -u $mysqlUser freshers_portal < $schemaPath
    mysql -u $mysqlUser freshers_portal < $seedPath

    Write-Host 'Database setup completed.'
}
finally {
    if ($bstr -ne [IntPtr]::Zero) {
        [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
    }
}
