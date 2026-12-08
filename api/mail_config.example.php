<?php
/**
 * Copy this file to api/mail_config.php (gitignored) and fill in your SMTP credentials.
 *
 * Gmail SMTP example (recommended: use a Google Account App Password, NOT your regular password):
 *   'dsn' => 'smtp://roche.mapait%40gmail.com:YOUR_16_CHAR_APP_PASSWORD@smtp.gmail.com:587?encryption=tls',
 *
 * cPanel / Custom domain SMTP example:
 *   'dsn' => 'smtps://noreply%40rocheannmapait.com:YOUR_EMAIL_PASSWORD@mail.rocheannmapait.com:465',
 */
return [
    'dsn' => '',
    'from' => 'roche.mapait@gmail.com',
    'to' => 'roche.mapait@gmail.com',
];
