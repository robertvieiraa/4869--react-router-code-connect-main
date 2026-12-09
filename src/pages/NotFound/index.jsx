import { Link } from "react-router";
import Typography from "../../components/Typography";
import NotFoundImage from "./404.svg";
import styles from "./notfound.module.css";

export const NotFound = () => {
  return (
    <main className={styles.main}>
      <img src={NotFoundImage} alt="" />
      <div className={styles.wrapper}>
        <Typography variant="h1" color="--offwhite">
          Ops, estamos perdidos
        </Typography>
        <Typography>
          Não conseguimos encontrar a página que você procura.
        </Typography>
      </div>
      <Link to={"/"} className={styles.a}>
        Voltar à página inicial
      </Link>
    </main>
  );
};
