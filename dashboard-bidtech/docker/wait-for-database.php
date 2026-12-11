<?php

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\DB;

define('LARAVEL_START', microtime(true));

require __DIR__.'/../vendor/autoload.php';

$app = require __DIR__.'/../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

$maxAttempts = 20;

for ($attempt = 1; $attempt <= $maxAttempts; $attempt++) {
    try {
        DB::connection()->getPdo()->query('SELECT 1');
        fwrite(STDOUT, "Database connection is ready.\n");
        exit(0);
    } catch (PDOException $exception) {
        if ($attempt === $maxAttempts) {
            fwrite(STDERR, "Database connection failed after {$maxAttempts} attempts (SQLSTATE {$exception->getCode()}).\n");
            exit(1);
        }

        fwrite(STDERR, "Waiting for the database ({$attempt}/{$maxAttempts}).\n");
        sleep(3);
    }
}
