import Like from "./components/Like";
import Message from "./components/Message";
import { useState } from "react";
import produce from "immer";
import NavBar from "./components/NavBar";
import Cart from "./components/Cart";
import ExpandableText from "./components/ExpandableText";
import Form from "./components/Form";
import ControlledComponents from "./components/ControlledComponents";
import ReactHookForm from "./components/ReactHookForm";

function App() {
  const [drink, setDrink] = useState({
    title: "cappuccino",
    price: 5,
  });

  const [address, setAddress] = useState({
    name: "John",
    address: {
      city: "London",
      zipCode: 94111,
    },
  });

  const [tags, setTags] = useState(["happy", "sad"]);

  const [bugs, setBugs] = useState([
    { id: 1, title: "bug 1", fixed: false },
    { id: 2, title: "bug 2", fixed: false },
    { id: 3, title: "bug 3", fixed: false },
  ]);

  const handleClick = () => {
    setDrink({ ...drink, price: 6 });
    setAddress({ ...address, address: { ...address.address, zipCode: 94222 } });

    setTags([...tags.filter((tag) => tag !== "happy"), "cheerful"]);

    setTags(tags.map((tag) => (tag === "sad" ? "joyful" : tag)));

    // setBugs(bugs.map((bug) => (bug.id === 1 ? { ...bug, fixed: true } : bug)));

    setBugs(
      produce((draft) => {
        const bug = draft.find((bug) => bug.id === 1);
        if (bug) bug.fixed = true;
      }),
    );
  };

  const [cartItems, setCartItems] = useState([
    "product1",
    "product2",
    "product3",
  ]);

  const [game, setGame] = useState({ id: 1, player: { name: "John" } });

  const [pizza, setPizza] = useState({
    title: "Spicy Pepperoni",
    toppings: ["Mushroom"],
  });

  const addTopping = () => {
    if (pizza.toppings.includes("Capsicum")) return;
    // setPizza({ ...pizza, toppings: [...pizza.toppings, "Capsicum"] });

    setPizza(
      produce((draft) => {
        draft.toppings.push("Capsicum");
      }),
    );
  };
  // return <Like onClick={() => console.log("Liked!")} />;

  const updateName = () => {
    // setGame({ ...game, person: { ...game.person, name: "Jane" } });
    setGame(
      produce((draft) => {
        draft.player.name = "Jane";
      }),
    );
  };

  const [cart, setCart] = useState({
    discount: 0.1,
    items: [
      { id: 1, title: "product 1", quantity: 1 },
      { id: 2, title: "product 2", quantity: 2 },
    ],
  });

  const addItem = () => {
    // setCart({
    //   ...cart,
    //   items: [
    //     ...cart.items.map((item) =>
    //       item.id === 1 ? { ...item, quantity: item.quantity + 1 } : item,
    //     ),
    //   ],
    // });

    setCart(
      produce((draft) => {
        const firstItem = draft.items.find((item) => item.id === 1);
        if (firstItem) firstItem.quantity = firstItem.quantity + 1;
      }),
    );
  };

  return (
    <>
      {/* <Message />
      <Message />
      <Message /> */}
      {/* {drink.price}
      {address.name} - {address.address.city} - {address.address.zipCode}
      {tags.join(", ")}
      <ul>
        {bugs.map((bug) => (
          <li key={bug.id}>
            {bug.title} - {bug.fixed ? "fixed" : "New"}
          </li>
        ))}
      </ul>
      <button onClick={handleClick}>Click me</button> */}

      {/* <NavBar cartItemsCount={cartItems.length} /> */}
      {/* <Cart cartItems={cartItems} onClear={()=>setCartItems([])}> */}
      {/* <Cart cartItems={cartItems} onClear={() => setCartItems([])} /> */}

      {/* <button onClick={updateName}>Update Name</button>

      <h1>{game.player.name}</h1> */}

      {/* <h1>{pizza.title}</h1>
      <p>{pizza.toppings.join(", ")}</p>

      <button onClick={addTopping}>Add Topping</button> */}

      {/* <button onClick={addItem}>Add one more item 1</button>

      <ul>
        {cart.items.map((item) => (
          <li key={item.id}>
            {item.title} - {item.quantity}
          </li>
        ))}
      </ul> */}

      {/* <ExpandableText maxChars={25}>
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since 1966, when designers at Letraset and James Mosley, the librarian
        at St Bride Printing Library in London, took a 1914 Cicero translation
        and scrambled it to make dummy text for Letraset's Body Type sheets. It
        has survived not only many decades, but also the leap into electronic
        typesetting, remaining essentially unchanged. It was popularised thanks
        to these sheets and more recently with desktop publishing software like
        Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.
      </ExpandableText> */}

      {/* <Form /> */}
      {/* <ControlledComponents /> */}
      <ReactHookForm />
    </>
  );
}

export default App;
