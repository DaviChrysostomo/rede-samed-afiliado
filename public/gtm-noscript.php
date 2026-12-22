<?php
header('Cache-Control: private, no-store');
if (($_COOKIE['samed_measurement'] ?? '') === 'granted') {
    header('Location: https://www.googletagmanager.com/ns.html?id=GTM-TGX4H8ZM', true, 302);
    exit;
}
http_response_code(204);
