const Footer = () => {
  return (
    <footer className="bg-gray-100 text-center py-4 border-t border-gray-200">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} TicketWave. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
