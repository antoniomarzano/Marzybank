// Componente Footer
const Footer = () => {
    return (
        <footer className="bg-light p-3 text-center">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <p>&copy; {new Date().getFullYear()} MarzyBank</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;