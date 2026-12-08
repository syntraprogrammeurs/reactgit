function App() {
  const shopName = "TECHSTORE";
  const productCount = 6;

  return (
    <main>
      <h1>{shopName}</h1>
      <p>Welkom bij onze webshop voor technologieproducten.</p>
      <p>Vandaag staan er {productCount} producten in de kijker.</p>
      <p>Twee keer zoveel zou {productCount * 2} producten zijn.</p>
    </main>
  );
}

export default App;
