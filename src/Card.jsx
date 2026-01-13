function Card(props) {
  return (
    <article>
      <img src="squidward.jpg" alt="squidward" />
      <div>
        <h2>{props.title}</h2>
        <p>I'm just a description</p>
      </div>
      <button onClick={() => props.showWarning(props.title)}>
        Show Warning
      </button>
    </article>
  );
}

export default Card;

// A new component must always start with an uppercase letter.

// If you write it like this: onClick={props.exibirAviso(props.title)} // JavaScript interprets the parentheses () as a command to execute the function right away, at the exact moment the component is being rendered on the screen.
