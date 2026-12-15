
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --black: #08090c;
  --panel: #14161b;
  --gold: #d6b46a;
  --white: #f5f2e9;
  --muted: #a5a5a5;
}

body {
  background: var(--black);
  color: var(--white);
  font-family: Arial, sans-serif;
  line-height: 1.6;
}

.header {
  min-height: 75px;
  padding: 15px 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #101115;
  border-bottom: 1px solid #393022;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: var(--gold);
}

.logo span {
  color: white;
}

#menuBtn {
  display: none;
  background: transparent;
  color: var(--gold);
  border: 1px solid var(--gold);
  padding: 8px 13px;
  border-radius: 6px;
}

.container {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
}

aside {
  background: #101115;
  border-right: 1px solid #292929;
  padding: 30px 18px;
}

aside h3 {
  color: var(--gold);
  font-size: 12px;
  letter-spacing: 2px;
  margin-bottom: 25px;
}

aside a {
  display: block;
  color: #ccc;
  text-decoration: none;
  padding: 13px;
  margin-bottom: 8px;
  border-radius: 7px;
}

aside a:hover {
  background: #292315;
  color: var(--gold);
}

main {
  padding: 45px 5%;
  min-width: 0;
}

.gold {
  color: var(--gold);
  font-size: 11px;
  letter-spacing: 2px;
}

h1 {
  font-size: clamp(32px, 5vw, 55px);
  margin: 15px 0;
}

h1 span {
  color: var(--gold);
}

#dashboard > p:not(.gold) {
  color: var(--muted);
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-top: 35px;
}

.cards article {
  background: var(--panel);
  border: 1px solid #34302a;
  border-radius: 12px;
  padding: 24px;
  transition: 0.3s;
}

.cards article:hover {
  border-color: var(--gold);
  transform: translateY(-4px);
}

.cards small {
  color: var(--gold);
  letter-spacing: 1px;
}

.cards h2 {
  margin: 12px 0;
  font-size: 25px;
}

.cards p {
  color: var(--muted);
  font-size: 13px;
}

section:not(#dashboard) {
  margin-top: 55px;
  padding: 25px;
  background: var(--panel);
  border: 1px solid #302c25;
  border-radius: 12px;
}

section h2 {
  color: var(--gold);
  margin-bottom: 10px;
}

section p {
  color: var(--muted);
}

footer {
  margin-top: 60px;
  padding: 25px 0;
  border-top: 1px solid #333;
  color: var(--gold);
  text-align: center;
  letter-spacing: 2px;
  font-size: 12px;
}

footer p {
  margin-top: 8px;
  font-size: 10px;
}

@media (max-width: 760px) {
  .container {
    display: block;
  }

  #menuBtn {
    display: block;
  }

  aside {
    display: none;
    border-bottom: 1px solid var(--gold);
  }

  aside.open {
    display: block;
  }

  main {
    padding: 30px 5%;
  }

  .cards {
    grid-template-columns: 1fr;
  }

  .logo {
    font-size: 16px;
  }
}
