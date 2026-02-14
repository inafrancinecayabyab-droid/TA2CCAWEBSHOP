<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>InaWear - Contact Us</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="grid-container">

        <header class="header">
            <img src="logo.jpg" alt="Company Logo" class="logo">
            <h2>InaWear</h2>
            <p>Get in Touch With Us</p>
        </header>

       <nav class="sidebar left">
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact Us</a>
    <a href="products.html">Products</a>
    <a href="cart.html">Cart</a>
</nav>


        <main class="content">
            <h2>Contact Us</h2>

            <form id="contactForm">
                <label for="name">Name</label>
                <input type="text" id="name" required>

                <label for="message">Message</label>
                <textarea id="message" rows="5" required></textarea>

                <button type="submit">Submit</button>
            </form>

            <p id="response"></p>
        </main>

        <aside class="sidebar right">
            <h3>Contact Info</h3>
            <p>Social: inawear@</p>
            <p>Phone: 0912345678</p>
        </aside>

        <footer class="footer">
            <p>© 2026 InaWear</p>
        </footer>

    </div>

    <script src="script.js"></script>
</body>
</html>