import Card from "./Card";
import styles from "./index.module.css";

function App() {
  const showWarning = (mensage) => {
    alert(mensage);
  };
  return (
    <div>
      <h1 className={styles.title}>All Cards</h1>
      <Card showWarning={showWarning} title="React" />
      <Card showWarning={showWarning} title="Front-end" />
      <Card showWarning={showWarning} title="Back-end" />
    </div>
  );
}

export default App;
