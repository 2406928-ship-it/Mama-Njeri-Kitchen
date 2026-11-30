<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Invalid request method.'
    ]);
    exit;
}

$fullName        = trim($_POST['name'] ?? '');
$email           = trim($_POST['email'] ?? '');
$phone           = trim($_POST['phone'] ?? '');
$reservationDate = trim($_POST['date'] ?? '');
$guests          = (int) ($_POST['guests'] ?? 0);
$preferredMeal   = trim($_POST['meal'] ?? '');
$specialRequests = trim($_POST['requests'] ?? '');

$errors = [];

if ($fullName === '' || strlen($fullName) < 2) {
    $errors[] = 'Please enter your full name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}
if ($phone === '' || !preg_match('/^[0-9+\-\s()]{7,20}$/', $phone)) {
    $errors[] = 'Please enter a valid telephone number.';
}
if ($reservationDate === '' || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $reservationDate)) {
    $errors[] = 'Please select a valid reservation date.';
}
if ($guests < 1 || $guests > 30) {
    $errors[] = 'Number of guests must be between 1 and 30.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'status'  => 'error',
        'message' => implode(' ', $errors)
    ]);
    exit;
}

try {
    $sql = "INSERT INTO reservations 
            (full_name, email, phone, reservation_date, guests, preferred_meal, special_requests) 
            VALUES 
            (:full_name, :email, :phone, :reservation_date, :guests, :preferred_meal, :special_requests)";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':full_name'        => $fullName,
        ':email'            => $email,
        ':phone'            => $phone,
        ':reservation_date' => $reservationDate,
        ':guests'           => $guests,
        ':preferred_meal'   => $preferredMeal !== '' ? $preferredMeal : null,
        ':special_requests' => $specialRequests !== '' ? $specialRequests : null,
    ]);

    echo json_encode([
        'status'  => 'success',
        'message' => 'Asante, ' . htmlspecialchars($fullName, ENT_QUOTES, 'UTF-8') . '! Your table reservation request has been saved.'
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status'  => 'error',
        'message' => 'Could not save your reservation right now. Please try again later.'
    ]);
}