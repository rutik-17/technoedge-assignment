<?php
$servername = "sql304.infinityfree.com"; 
$username = "if0_39616803";      
$password = "fcwb3wiMGE6B61";     
$database = "if0_39616803_contactform"; 

$conn = new mysqli($servername, $username, $password, $database);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
