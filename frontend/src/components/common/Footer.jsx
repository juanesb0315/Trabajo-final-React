import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <motion.footer
            className="footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="footer-container">
                <p>&copy; {new Date().getFullYear()} NovaTech - Tienda de Tecnología</p>
                <p>Desarrollado con React + Vite + JSON Server</p>
            </div>
        </motion.footer>
    );
}
