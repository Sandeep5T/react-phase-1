import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import styles from "./Like.module.css";

interface Props {
  onClick: () => void;
}

function Like({ onClick }: Props) {
  const [liked, setLiked] = useState(false);

  const handleClick = () => {
    setLiked((liked) => !liked);
    console.log("Liked state:", liked);
    onClick();
  };
  return liked ? (
    <FaHeart
      className={styles.like}
      color="red"
      size={40}
      onClick={handleClick}
    />
  ) : (
    <FaRegHeart className={styles.like} size={40} onClick={handleClick} />
  );
}

export default Like;
