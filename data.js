
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CyberWatch Dashboard</title>

  <link rel="stylesheet" href="styles/main.css">
  <link rel="stylesheet" href="styles/layout.css">
  <link rel="stylesheet" href="styles/components.css">
</head>
<body>

<div class="orb2"></div>

<header>
  <div class="logo">
    <div class="logo-icon">🛡</div>
    <div>
      <div class="logo-text">Cyber<span>Watch</span></div>
      <div class="logo-sub">THREAT INTELLIGENCE PLATFORM</div>
    </div>
  </div>
</header>

<main>
  <section class="hero-panel">
    <h1>Cyber Security Intelligence Dashboard</h1>
    <p>Separated project structure with dedicated style and script files.</p>
  </section>

  <section class="stat-grid">
    <div class="stat-card">
      <div class="stat-value" id="totalAttacks">10,000</div>
      <div class="stat-label">Total Attacks</div>
    </div>

    <div class="stat-card">
      <div class="stat-value">$25.2B</div>
      <div class="stat-label">Total Damage</div>
    </div>

    <div class="stat-card">
      <div class="stat-value">505K</div>
      <div class="stat-label">Affected Systems</div>
    </div>

    <div class="stat-card">
      <div class="stat-value">2,545</div>
      <div class="stat-label">Critical Incidents</div>
    </div>
  </section>

  <section class="panel">
    <h2>Attack Types</h2>
    <div id="attackList"></div>
  </section>

</main>

<script src="scripts/data.js"></script>
<script src="scripts/charts.js"></script>
<script src="scripts/table.js"></script>
<script src="scripts/app.js"></script>

</body>
</html>
