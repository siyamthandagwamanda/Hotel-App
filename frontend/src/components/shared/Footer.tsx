import Logo from './Logo';
import '../../styles/Footer.css';

const footerColumns = [
  { title: 'Explore', items: ['Beach stays', 'City stays', 'Safari lodges', 'Under R1000'] },
  { title: 'Customer', items: ['My trips', 'Favourites', 'Help centre', 'Cancellation policy'] },
  { title: 'Company', items: ['About StayHop', 'Contact', 'Privacy', 'Terms'] },
];

// One footer for every page, so they all match
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Logo colour="light" />
          <p>Independent stays across South Africa.</p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title} className="site-footer-col">
            <h3 className="site-footer-title">{column.title}</h3>
            <ul>
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default Footer;