import classes from "./footer.module.css";
export default function Footer() {
  return (
    <footer className={classes.footer}>
      Made with ❤️ in London.
      <p>
        Note: This was a practice project from{" "}
        <a id="note" href="https://appbrewery.com/">
          Appbrewery.com
        </a>
        , I just wrote the js for it 😊
        <br />
        <br />
        Edit: I recreated this using react.
      </p>
    </footer>
  );
}
