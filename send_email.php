<?php
// Temporarily enable display_errors to debug the crash
ini_set('display_errors', 1);
error_reporting(E_ALL);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/Exception.php';
require 'phpmailer/PHPMailer.php';
require 'phpmailer/SMTP.php';

// Set response header to JSON
header('Content-Type: application/json');

// SMTP configuration (Update these values)
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587); // 587 for TLS, 465 for SSL
define('SMTP_ENCRYPTION', PHPMailer::ENCRYPTION_STARTTLS); // SSL or TLS encryption
define('SMTP_USERNAME', 'jehieltuan@gmail.com'); // Your email address
define('SMTP_PASSWORD', 'jat1234567890'); // Your Gmail App Password (not your account password!)
define('RECEIVER_EMAIL', 'jehieltuan@gmail.com'); // Where you want to receive the messages

// Get JSON post data
$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, TRUE); // Convert JSON into associative array

// If input is empty (e.g. not sent as JSON), fall back to $_POST
if (empty($input)) {
    $input = $_POST;
}

$name = isset($input['name']) ? trim($input['name']) : '';
$email = isset($input['email']) ? trim($input['email']) : '';
$message = isset($input['message']) ? trim($input['message']) : '';

// Validate inputs
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Please fill in all fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Please enter a valid email address.']);
    exit;
}

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_PASSWORD;
    $mail->SMTPSecure = SMTP_ENCRYPTION;
    $mail->Port       = SMTP_PORT;

    // Bypass SSL certificate verification for local environments (XAMPP/localhost)
    $mail->SMTPOptions = [
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        ]
    ];

    // Recipients
    $mail->setFrom($email, $name);
    $mail->addAddress(RECEIVER_EMAIL);
    $mail->addReplyTo($email, $name); // Clicking 'Reply' will send to the visitor's email

    // Content
    $mail->isHTML(true);
    $mail->Subject = 'New Portfolio Contact Message from ' . $name;
    
    // Email body template
    $mail->Body    = "
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>
        <p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>
        <p><strong>Message:</strong><br>" . nl2br(htmlspecialchars($message)) . "</p>
    ";
    
    // Plain text version
    $mail->AltBody = "New Contact Message\nName: {$name}\nEmail: {$email}\nMessage:\n{$message}";

    $mail->send();
    echo json_encode(['status' => 'success', 'message' => 'Your message has been sent successfully.']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => "Mailer Error: " . $e->getMessage()]);
} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => "System Error: " . $e->getMessage()]);
}
