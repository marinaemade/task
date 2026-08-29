import Button from './../components/ui/Button';
import Card from './../components/ui/Card';
import Table from './../components/ui/Table';

function Home() {

  const handleLogin = () => {
    alert("Login clicked!");
  };

  const handleDelete = () => {
    alert("Delete clicked!");
  };

  const handleBuy = () => {
    alert("Product added to cart!");
  };

  const students = [
    {
      Name: "Ahmed",
      Age: 21,
      City: "Cairo",
    },
    {
      Name: "Mariam",
      Age: 22,
      City: "Giza",
    },
    {
      Name: "Omar",
      Age: 20,
      City: "Alexandria",
    },
  ];

  const products = [
    {
      Name: "Laptop",
      Price: "$900",
      Category: "Electronics",
    },
    {
      Name: "Phone",
      Price: "$600",
      Category: "Electronics",
    },
    {
      Name: "Headphones",
      Price: "$100",
      Category: "Accessories",
    },
  ];

  return (
    <div className="home">

      <h1>Reusable Components Demo</h1>

      {/* BUTTONS */}

      <section>
        <h2>Buttons</h2>

        <Button
          text="Login"
          variant="primary"
          onClick={handleLogin}
        />

        <Button
          text="Delete"
          variant="danger"
          onClick={handleDelete}
        />

        <Button
          text="Disabled"
          variant="secondary"
          disabled
          onClick={() => {}}
        />
      </section>


      {/* CARDS */}

      <section>
        <h2>Cards</h2>

        <Card
          title="Laptop"
          description="A powerful laptop for work and study."
          image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
        />

        <Card
          title="Smartphone"
          description="A modern smartphone with great performance."
        >
          <Button
            text="Buy Now"
            variant="primary"
            onClick={handleBuy}
          />
        </Card>

      </section>


      {/* TABLES */}

      <section>
        <h2>Students</h2>

        <Table
          columns={["Name", "Age", "City"]}
          data={students}
          striped
        />
      </section>


      <section>
        <h2>Products</h2>

        <Table
          columns={["Name", "Price", "Category"]}
          data={products}
        />
      </section>

    </div>
  );
}

export default Home;