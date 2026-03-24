import '../components/css/Footer.css';

function Footer() {
  const trenutnaGodina = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>Sjenica, {trenutnaGodina}.</p>
    </footer>
  );
}

export default Footer;
