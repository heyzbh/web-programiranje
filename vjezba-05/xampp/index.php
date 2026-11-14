<?php
  

    date_default_timezone_set("Europe/Sarajevo");

    $ime = "posjetioče";
    $sat = (int) date("G");

    // pozdrav zavisno od doba dana
    if ($sat < 12) {
        $pozdrav = "Dobro jutro";
    } elseif ($sat < 18) {
        $pozdrav = "Dobar dan";
    } else {
        $pozdrav = "Dobro veče";
    }

    // date() vraca engleske nazive, pa pravimo nase
    $dani = ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"];
    $mjeseci = ["", "januar", "februar", "mart", "april", "maj", "juni",
                "juli", "august", "septembar", "oktobar", "novembar", "decembar"];

    $danas = $dani[date("w")] . ", " . date("j") . ". " . $mjeseci[date("n")] . " " . date("Y") . ".";

    $naucili = ["HTML struktura i elementi", "CSS stilovi i rasporedi", "JavaScript i forme", "PHP na serveru"];
?>
<!DOCTYPE html>
<html lang="bs">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja prva PHP stranica</title>
    <style>
        body {
            margin: 0;
            padding: 30px 15px;
            background-color: #f1ede8;
            font-family: Arial, Helvetica, sans-serif;
            color: #333;
        }

        .content {
            max-width: 760px;
            margin: 0 auto;
            padding: 25px 35px;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
        }

        h1 {
            color: #7a4a2a;
        }

        .datum {
            display: inline-block;
            padding: 4px 12px;
            background-color: #f6e7d8;
            border-radius: 15px;
            font-size: 14px;
        }

        img {
            display: block;
            max-width: 60%;
            margin: 25px auto 5px;
            border-radius: 8px;
        }

        footer {
            margin-top: 25px;
            text-align: center;
            font-size: 13px;
            color: #888;
        }
    </style>
</head>
<body>
    <div class="content">
        <h1>Dobrodošli na moju PHP stranicu!</h1>

        <?php
            echo "<p>" . $pozdrav . ", " . $ime . "!</p>";
            echo "<p class=\"datum\">Danas je " . $danas . "</p>";
        ?>

        <p>Ovaj tekst je obični HTML, a pozdrav i datum iznad generiše PHP na serveru prije nego što stranica dođe do browsera.</p>

        <h3>Šta smo do sada radili na vježbama:</h3>
        <ul>
            <?php foreach ($naucili as $stavka): ?>
                <li><?php echo $stavka; ?></li>
            <?php endforeach; ?>
        </ul>

        <img src="my_coffee.jpg" alt="Laptop i šoljica kafe">
    </div>

    <footer>
        <p>&copy; <?php echo date("Y"); ?> Web programiranje - IPI Tuzla</p>
    </footer>
</body>
</html>
