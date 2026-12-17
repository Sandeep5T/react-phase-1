import { useState } from "react";
import styles from "./ListGroup.module.css";
import styled from "styled-components";

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

interface ListItemProps {
  active: boolean;
}

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li<ListItemProps>`
  padding: 5px 0;
  background: ${(props) => (props.active ? "blue" : "none")};
`;

function ListGroup({ items, heading, onSelectItem }: Readonly<Props>) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No item found</p>}
      <ul style={{ backgroundColor: "yellow" }}>
        {items.map((item, index) => (
          <ListItem active={selectedIndex === index} key={item}>
            <button
              type="button"
              className={
                selectedIndex === index
                  ? "list-group-item active"
                  : "list-group-item"
              }
              onClick={() => {
                setSelectedIndex(index);
                onSelectItem(item);
              }}
            >
              {item}
            </button>
          </ListItem>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
